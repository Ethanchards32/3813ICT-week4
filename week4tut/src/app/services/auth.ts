import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface User {
  username: string;
  birthdate: string;
  age: number;
  email: string;
  valid: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private api = 'http://localhost:3000/api/auth';
  private key = 'currentUser';

  login(email: string, password: string) {
    return this.http.post<User | { valid: false }>(this.api, { email, password });
  }

  setCurrentUser(email: User) {
    localStorage.setItem(this.key, JSON.stringify(email));
  }

  getCurrentUser(): User | null {
    const raw = localStorage.getItem(this.key);
    return raw ? (JSON.parse(raw) as User) : null;
  }

  clear() {
    localStorage.removeItem(this.key);
  }

  isLoggedIn(): boolean {
    return !!this.getCurrentUser();//forces it to be a bool  !!
  }

  logout() {
    this.clear();
  }
}
