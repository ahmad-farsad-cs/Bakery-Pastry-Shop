import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  standalone: true,
  selector: 'app-admin-login',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <div class="admin-login">
    <div class="card">
      <h1>Admin Login</h1>
      <p class="muted">Use your admin credentials to access the back-office.</p>

      <div class="form">
        <label>Email</label>
        <input [(ngModel)]="email" type="email" placeholder="admin@bakery.local" />

        <label>Password</label>
        <input [(ngModel)]="password" type="password" placeholder="••••••••" />

        <button class="btn" (click)="onLogin()" [disabled]="loading">
          {{ loading ? 'Signing in…' : 'Sign in' }}
        </button>

        <div class="error" *ngIf="error">{{ error }}</div>
        <div class="hint">
          <a routerLink="/">Back to website</a>
        </div>
      </div>
    </div>
  </div>
  `,
  styles: [`
    .admin-login{min-height:calc(100vh - 80px);display:grid;place-items:center;padding:24px;}
    .card{width:100%;max-width:440px;background:#fff;border:1px solid #eee;border-radius:16px;padding:20px;box-shadow:0 10px 30px rgba(0,0,0,.06)}
    h1{margin:0 0 6px 0;font-size:22px}
    .muted{color:#666;margin:0 0 16px 0}
    .form{display:grid;gap:10px}
    label{font-size:12px;color:#444}
    input{padding:10px 12px;border:1px solid #ddd;border-radius:10px;font-size:14px}
    .btn{margin-top:6px;padding:10px 12px;border-radius:12px;border:none;background:#111;color:#fff;cursor:pointer}
    .btn:disabled{opacity:.6;cursor:not-allowed}
    .error{color:#b00020;font-size:13px}
    .hint{margin-top:6px;font-size:13px}
  `]
})
export class AdminLoginPage {
  email = 'admin@bakery.local';
  password = 'Admin123!';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.error = '';
    this.loading = true;
    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        this.auth.saveToken(res.token);
        this.loading = false;
        this.router.navigateByUrl('/admin');
      },
      error: () => {
        this.loading = false;
        this.error = 'Invalid email or password.';
      }
    });
  }
}
