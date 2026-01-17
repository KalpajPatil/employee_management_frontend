import { CommonModule } from '@angular/common';
import { Component, Renderer2 } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  isDarkTheme = false;

  constructor(private renderer: Renderer2, private authService: AuthService) { }

  // toggleTheme() {
  //   this.isDarkTheme = !this.isDarkTheme;

  //   if (this.isDarkTheme) {
  //     this.renderer.addClass(document.body, 'dark-theme');
  //   } else {
  //     this.renderer.removeClass(document.body, 'dark-theme');
  //   }
  // }

  onLogout() {
    if (confirm('Are you sure you want to log out?')) {
      this.authService.logout(); // Trigger state reset and redirection
    }
  }
}
