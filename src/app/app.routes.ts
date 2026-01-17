import { Routes } from '@angular/router';
import { EmployeesComponent } from './components/employees/employees.component';
import { HomeComponent } from './components/home/home.component';
import { ScheduleComponent } from './components/schedule/schedule.component';
import { AnalyticsComponent } from './components/analytics/analytics.component';

export const routes: Routes = [
    { path: '', component: HomeComponent }, // Cards live here now
    { path: 'employees', component: EmployeesComponent },
    { path: 'schedule', component: ScheduleComponent }, // Placeholder
    { path: 'analytics', component: AnalyticsComponent },  // Placeholder
    { path: '**', redirectTo: '' }
];
