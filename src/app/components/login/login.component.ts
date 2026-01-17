import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  loading = false;
  error: string | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.loading = true;
    this.error = null;

    // Simulate API delay
    setTimeout(() => {
      if (this.auth.login(this.credentials)) {
        // Navigates to dashboard
        this.router.navigate(['/home']);
      } else {
        this.error = "Invalid credentials";
        this.loading = false;
      }
    }, 800);
  }
}