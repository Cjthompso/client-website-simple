import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'admin_auth';
  
  private credentials = {
    username: 'admin',
    password: 'changeme123'
  };

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    if (username === this.credentials.username && password === this.credentials.password) {
      localStorage.setItem(this.STORAGE_KEY, 'true');
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.STORAGE_KEY);
    this.router.navigate(['/admin/login']);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.STORAGE_KEY) === 'true';
  }

  updateCredentials(newUsername: string, newPassword: string) {
    this.credentials.username = newUsername;
    this.credentials.password = newPassword;
  }
}