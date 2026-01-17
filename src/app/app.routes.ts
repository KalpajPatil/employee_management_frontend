import { Routes } from '@angular/router';
import { EmployeesComponent } from './components/employees/employees.component';
import { HomeComponent } from './components/home/home.component';
import { ScheduleComponent } from './components/schedule/schedule.component';
import { AnalyticsComponent } from './components/analytics/analytics.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './guards/auth.guard'; // Import the guard

export const routes: Routes = [
    // 1. Public Route: The Login page is the default starting point
    { path: 'login', component: LoginComponent },

    // 2. Protected Routes: canActivate ensures state is checked before loading
    {
        path: 'home',
        component: HomeComponent,
        canActivate: [authGuard]
    },
    {
        path: 'employees',
        component: EmployeesComponent,
        canActivate: [authGuard]
    },
    {
        path: 'schedule',
        component: ScheduleComponent,
        canActivate: [authGuard]
    },
    {
        path: 'analytics',
        component: AnalyticsComponent,
        canActivate: [authGuard]
    },

    // 3. Redirects and Wildcards
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: '**', redirectTo: 'login' }
];