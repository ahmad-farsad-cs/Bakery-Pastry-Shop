import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const TOKEN_KEY = 'bakery_admin_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }

  login(email: string, password: string) {
    return this.http.post<{ token: string }>(`/api/auth/login`, { email, password });
  }

  saveToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
  }
}
