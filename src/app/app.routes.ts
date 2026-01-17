import { Routes } from '@angular/router';
import { EmployeesComponent } from './components/employees/employees.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
    { path: '', component: HomeComponent }, // Cards live here now
    { path: 'employees', component: EmployeesComponent },
    { path: 'calendar', component: EmployeesComponent }, // Placeholder
    { path: 'summary', component: EmployeesComponent },  // Placeholder
    { path: '**', redirectTo: '' }
];
