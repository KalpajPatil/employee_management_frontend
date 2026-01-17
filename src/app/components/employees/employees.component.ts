import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';  // Remove RouterModule duplicate
import { EmployeeService } from '../../services/employee.service';
import { Employee, CreateEmployee } from '../../models/employee.model';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],  // Clean imports
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.scss']
})
export class EmployeesComponent implements OnInit {
  employees: Employee[] = [];
  newEmployee: CreateEmployee = { name: '', role: '' };
  loading = false;
  error: string | null = null;
  showEditDrawer = false;
  editingEmployeeId: number | null = null;
  editEmployeeData: Employee | null = null;
  showDeleteModal = false;
  deletingEmployeeId: number | null = null;
  constructor(private employeeService: EmployeeService) { }

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.loading = true;
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load employees';
        this.loading = false;
        console.error(err);
      }
    });
  }

  addEmployee() {
    if (!this.newEmployee.name || !this.newEmployee.role) return;
    this.loading = true;
    this.employeeService.createEmployee(this.newEmployee).subscribe({
      next: (employee) => {
        this.employees.push(employee);
        this.newEmployee = { name: '', role: '' };
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to add employee';
        this.loading = false;
        console.error(err);
      }
    });
  }

  editEmployee(employee: Employee) {
    console.log('Edit:', employee);  // Debug
    this.editEmployeeData = { ...employee };
    this.editingEmployeeId = employee.id!;
    this.showEditDrawer = true;
    document.body.style.overflow = 'hidden';
  }

  closeEditDrawer(saveChanges = false) {
    if (saveChanges && this.editEmployeeData) {
      this.updateEmployee();  // Start update
      return;  // DON'T close yet - wait for update
    }

    // Regular close (no save)
    this.showEditDrawer = false;
    this.editEmployeeData = null;
    this.editingEmployeeId = null;
    document.body.style.overflow = '';
  }

  updateEmployee() {
    if (!this.editEmployeeData?.id || !this.editEmployeeData.name || !this.editEmployeeData.role) {
      this.closeDrawerCleanly();
      return;
    }

    this.loading = true;
    this.employeeService.updateEmployee(this.editEmployeeData.id, this.editEmployeeData)
      .subscribe({
        next: (updated) => {
          // Update list immediately
          const index = this.employees.findIndex(e => e.id === updated.id);
          if (index !== -1) {
            this.employees[index] = updated;
          }

          // Close + reset (NO RECURSION)
          this.closeDrawerCleanly();
        },
        error: (err) => {
          console.error('Update failed:', err);
          this.error = 'Failed to update employee';
          this.loading = false;  // ← CRITICAL: Reset loading
        }
      });
  }

  // ← NEW: Safe drawer close (no recursion)
  private closeDrawerCleanly() {
    this.showEditDrawer = false;
    this.editEmployeeData = null;
    this.editingEmployeeId = null;
    document.body.style.overflow = '';
    this.loading = false;  // ← INSTANT RESET
    this.error = null;
  }

  trackById(index: number, emp: Employee): number {
    return emp.id!;
  }

  resetForm() {
    this.newEmployee = { name: '', role: '' };
  }

  deleteEmployee(employeeId: number) {  // Pass ID directly
    this.deletingEmployeeId = employeeId;
    this.showDeleteModal = true;
    document.body.style.overflow = 'hidden';
  }

  confirmDelete() {
  if (!this.deletingEmployeeId) return;
  
  this.loading = true;
  this.employeeService.deleteEmployee(this.deletingEmployeeId).subscribe({
    next: () => {
      // Remove from list immediately
      this.employees = this.employees.filter(e => e.id !== this.deletingEmployeeId);
      
      // Close modal + reset loading CRITICALLY
      this.closeDeleteModalCleanly();
    },
    error: (err) => {
      console.error('Delete failed:', err);
      this.error = 'Failed to delete employee';
      this.loading = false;  // ← RESET HERE
      this.closeDeleteModalCleanly();
    }
  });
}

// NEW: Safe delete modal close
private closeDeleteModalCleanly() {
  this.showDeleteModal = false;
  this.deletingEmployeeId = null;
  document.body.style.overflow = '';
  this.loading = false;  // ← INSTANT RESET
  this.error = null;
}

closeDeleteModal() {  // Cancel button
  this.closeDeleteModalCleanly();
}
}
