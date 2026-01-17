import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if the hardcoded user state exists in the service
  if (authService.isLoggedIn()) {
    return true; // Authorized access
  } else {
    // Redirect to login and replace the URL to prevent back-button bypass
    router.navigate(['/login'], { replaceUrl: true });
    return false;
  }
};