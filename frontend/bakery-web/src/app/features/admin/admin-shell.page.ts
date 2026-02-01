import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  standalone: true,
  selector: 'app-admin-shell',
  imports: [CommonModule, RouterLink, RouterOutlet],
  template: `
    <div class="admin-shell">
      <header class="admin-header">
        <div class="brand">
          <span class="dot"></span>
          <strong>Bakery Back-Office</strong>
        </div>
        <nav class="nav">
          <a routerLink="/admin/orders" routerLinkActive="active">Orders</a>
          <a routerLink="/admin/products" routerLinkActive="active">Products</a>
          <a routerLink="/admin/categories" routerLinkActive="active">Categories</a>
        </nav>
        <div class="actions">
          <button class="btn" (click)="logout()">Logout</button>
        </div>
      </header>

      <main class="admin-main">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    .admin-header{position:sticky;top:0;z-index:10;display:flex;align-items:center;gap:16px;justify-content:space-between;padding:14px 18px;background:#fff;border-bottom:1px solid #eee}
    .brand{display:flex;align-items:center;gap:10px}
    .dot{width:10px;height:10px;border-radius:999px;background:#111;display:inline-block}
    .nav{display:flex;gap:14px;flex-wrap:wrap}
    .nav a{color:#444;text-decoration:none;padding:8px 10px;border-radius:10px}
    .nav a.active{background:#111;color:#fff}
    .btn{padding:8px 10px;border-radius:10px;border:1px solid #ddd;background:#fff;cursor:pointer}
    .admin-main{padding:18px;max-width:1100px;margin:0 auto}
  `]
})
export class AdminShellPage {
  constructor(private auth: AuthService, private router: Router) {}
  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/admin/login');
  }
}
