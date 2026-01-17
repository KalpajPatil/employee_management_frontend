// src/app/services/schedule.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export enum ShiftType {
  MORNING = 'Morning',
  AFTERNOON = 'Afternoon',
  NIGHT = 'Night'
}

export interface Shift {
  id?: number;
  employee_id: number;
  shift_date: string; // YYYY-MM-DD
  shift: ShiftType;
  note?: string;
  start_time: string; // ISO String
  end_time: string;   // ISO String
}

@Injectable({ providedIn: 'root' })
export class ScheduleService {
  private apiUrl = 'http://localhost:8000/schedule'; // Match your FastAPI port

  constructor(private http: HttpClient) {}

  getShifts(filters?: any): Observable<Shift[]> {
    let params = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) params = params.append(key, filters[key]);
      });
    }
    return this.http.get<Shift[]>(this.apiUrl, { params });
  }

  createShift(shift: Shift): Observable<Shift> {
    return this.http.post<Shift>(this.apiUrl, shift);
  }

  updateShift(id: number, shift: Partial<Shift>): Observable<Shift> {
    return this.http.put<Shift>(`${this.apiUrl}/${id}`, shift);
  }

  deleteShift(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}