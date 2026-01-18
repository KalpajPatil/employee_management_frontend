import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { ScheduleService } from '../../services/schedule.service';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, FormsModule],
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.scss']
})
export class ScheduleComponent implements OnInit {
  scheduleForm: FormGroup;
  employees: any[] = [];
  assignedShifts: any[] = [];
  loading = false;
  error: string | null = null;
  // New properties to add to your class
  showEditDrawer = false;
  editShiftData: any = null;
  isSubmitting = false;
  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private scheduleService: ScheduleService
  ) {
    this.scheduleForm = this.fb.group({
      employee_id: ['', Validators.required],
      shift_date: ['', Validators.required],
      shift: ['morning', Validators.required],
      start_time: ['09:00', Validators.required],
      end_time: ['17:00', Validators.required],
      note: ['']
    });
  }

  ngOnInit() {
    this.loadInitialData();
  }

  loadInitialData() {
    this.loading = true;
    this.employeeService.getEmployees().subscribe({
      next: (emps) => {
        this.employees = emps;
        this.fetchShifts();
      },
      error: () => this.showError('Could not load employees list.')
    });
  }

  fetchShifts() {
    this.loading = true; // Start loading
    this.error = null;   // Clear previous errors
    this.scheduleService.getShifts().subscribe({
      next: (data) => {
        this.assignedShifts = data;
        this.loading = false;
      },
      error: () => {
        this.showError('Could not load existing shifts.');
        this.loading = false;
      }
    });
  }

  onSubmit() {
    if (this.scheduleForm.invalid) return;
    this.loading = true;

    const val = this.scheduleForm.value;

    // payload matching your ShiftCreate schema
    const payload = {
      employee_id: Number(val.employee_id),
      shift_date: val.shift_date,
      shift: val.shift,
      note: val.note,
      start_time: `${val.shift_date}T${val.start_time}:00`,
      end_time: `${val.shift_date}T${val.end_time}:00`
    };

    this.scheduleService.createShift(payload).subscribe({
      next: (response: any) => {
        // 1. Update the local list with the new shift
        // We use the spread operator to trigger Angular change detection
        this.assignedShifts = [...this.assignedShifts, response];

        // 2. Reset the form
        this.scheduleForm.reset({
          shift: 'morning',
          start_time: '09:00',
          end_time: '17:00',
          employee_id: ''
        });

        this.loading = false;
      },
      error: (err) => this.error = err.error?.message || err.error?.detail || "An unexpected error occurred."
    });
  }

  deleteShift(id: number) {
    if (!confirm('Are you sure you want to delete this shift?')) return;
    this.loading = true;
    this.scheduleService.deleteShift(id).subscribe({
      next: () => this.fetchShifts(),
      error: () => this.showError('Failed to delete shift.')
    });
  }

  getEmployeeName(id: number): string {
    const emp = this.employees.find(e => e.id === id);
    return emp ? emp.name : `ID: ${id}`;
  }

  editShift(shift: any) {
    this.editShiftData = { ...shift };
    // Convert ISO string back to HH:mm for the HTML time input
    this.editShiftData.start_time_picker = shift.start_time.split('T')[1].substring(0, 5);
    this.editShiftData.end_time_picker = shift.end_time.split('T')[1].substring(0, 5);
    this.showEditDrawer = true;
  }

  closeEditDrawer() {
    this.showEditDrawer = false;
    this.editShiftData = null;
  }

  updateShift() {
    if (!this.editShiftData) return;
    this.isSubmitting = true;
    this.error = null;

    const payload = {
      employee_id: Number(this.editShiftData.employee_id),
      shift_date: this.editShiftData.shift_date,
      shift: this.editShiftData.shift,
      note: this.editShiftData.note,
      start_time: `${this.editShiftData.shift_date}T${this.editShiftData.start_time_picker}:00`,
      end_time: `${this.editShiftData.shift_date}T${this.editShiftData.end_time_picker}:00`
    };

    this.scheduleService.updateShift(this.editShiftData.id, payload).subscribe({
      next: (updated) => {
        // Update local array immutably
        this.assignedShifts = this.assignedShifts.map(s => s.id === updated.id ? updated : s);
        this.closeEditDrawer();
      },
      error: (err) => {
        console.error(err);
        this.error = err.error?.message || err.error?.detail || "An unexpected error occurred.";
        this.closeEditDrawer();
      },
      complete: () => {
        // This runs whether the request succeeded or failed
        this.isSubmitting = false;
      }
    });
  }

  private showError(msg: string) {
    this.error = msg;
    this.loading = false;
  }


}