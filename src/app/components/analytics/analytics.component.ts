import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, RouterLink],
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss']
})
export class AnalyticsComponent implements OnInit {
  analyticsData: any[] = [];
  loading = false;
  error: string | null = null;

  // Filter states matching backend logic
  period: string = 'week';
  ref_date: string = new Date().toISOString().split('T')[0];
  startDate: Date | null = null;
  endDate: Date | null = null;
  private apiUrl = 'http://localhost:8000/analytics';

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.fetchAnalytics();
  }

  calculateDisplayRange() {
    if (!this.ref_date) return;

    const ref = new Date(this.ref_date);
    const dayOfWeek = ref.getDay(); // 0 is Sunday, 1 is Monday...

    if (this.period === 'day') {
      this.startDate = ref;
      this.endDate = ref;
    }
    else if (this.period === 'week') {
      // Assuming Monday is the first day of the week
      const diffToMonday = (dayOfWeek === 0 ? 6 : dayOfWeek - 1);
      const monday = new Date(ref);
      monday.setDate(ref.getDate() - diffToMonday);

      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);

      this.startDate = monday;
      this.endDate = sunday;
    }
    else if (this.period === 'month') {
      // Start is the first day of the month
      this.startDate = new Date(ref.getFullYear(), ref.getMonth(), 1);
      // End is the last day of the month
      this.endDate = new Date(ref.getFullYear(), ref.getMonth() + 1, 0);
    }
  }

  fetchAnalytics() {
    this.calculateDisplayRange();
    this.loading = true;
    this.error = null;

    // Construct query parameters for the FastAPI endpoint
    const params = {
      period: this.period,
      ref_date: this.ref_date
    };

    this.http.get<any[]>(this.apiUrl, { params }).subscribe({
      next: (data) => {
        this.analyticsData = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || "Failed to load analytics data.";
        this.loading = false;
      }
    });
  }

  fetchAllTime() {
    this.loading = true;
    this.error = null;

    // Clear local range variables for "All Time" view
    this.startDate = null;
    this.endDate = null;

    // According to backend logic, if period and ref_date are null, 
    // it fetches all-time data
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.analyticsData = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || "Failed to load all-time analytics.";
        this.loading = false;
      }
    });
  }
}