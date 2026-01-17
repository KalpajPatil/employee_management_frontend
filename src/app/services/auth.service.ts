import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Hardcoded User
  private readonly MOCK_USER = { username: 'admin', password: 'password123' };

  // App state management using BehaviorSubject
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private router: Router) {
    // Check if user was already logged in (persistence)
    const savedUser = localStorage.getItem('user');
    if (savedUser) this.currentUserSubject.next(JSON.parse(savedUser));
  }

  login(credentials: any): boolean {
    if (credentials.username === this.MOCK_USER.username &&
      credentials.password === this.MOCK_USER.password) {
      const user = { username: credentials.username, role: 'Admin' };
      localStorage.setItem('user', JSON.stringify(user));
      this.currentUserSubject.next(user);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);

    // 2. Prevent Back Button
    // replaceUrl: true overwrites the current history entry (the management page)
    // with the login page, so clicking 'Back' won't return here.
    this.router.navigate(['/'], { replaceUrl: true }).then(() => {
    // 3. Prevent further back navigation by pushing a dummy state
    window.history.pushState(null, '', window.location.href);
    window.onpopstate = () => {
      window.history.pushState(null, '', window.location.href);
    };
  });
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }


}