import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminApiService, AdminOrderListItem } from '../../core/admin-api.service';

@Component({
  standalone: true,
  selector: 'app-admin-orders',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page">
      <div class="top">
        <h1>Orders</h1>
        <div class="muted">Latest orders placed from the website checkout.</div>
      </div>

      <div class="card table">
        <div class="thead">
          <div>ID</div><div>Created (UTC)</div><div>Customer</div><div>Status</div><div>Total</div><div>Actions</div>
        </div>
        <div class="trow" *ngFor="let o of orders">
          <div>#{{ o.id }}</div>
          <div>{{ o.createdAtUtc | date:'yyyy-MM-dd HH:mm' }}</div>
          <div>
            <div class="name">{{ o.customerName }}</div>
            <div class="small">{{ o.email }}</div>
          </div>
          <div><span class="badge">{{ o.status }}</span></div>
          <div>{{ o.total | currency:'CAD' }}</div>
          <div class="actions">
            <a class="btn" [routerLink]="['/admin/orders', o.id]">View</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    h1{margin:0;font-size:22px}
    .muted{color:#666;margin-top:4px}
    .page{display:grid;gap:16px}
    .card{background:#fff;border:1px solid #eee;border-radius:16px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.04)}
    .table{padding:0}
    .thead,.trow{display:grid;grid-template-columns:.5fr 1.1fr 1.6fr .8fr .7fr .7fr;gap:10px;align-items:center;padding:10px 14px}
    .thead{border-bottom:1px solid #eee;font-size:12px;color:#666;text-transform:uppercase;letter-spacing:.05em}
    .trow{border-bottom:1px solid #f3f3f3}
    .trow:last-child{border-bottom:none}
    .name{font-weight:600}
    .small{font-size:12px;color:#666}
    .badge{display:inline-block;padding:4px 8px;border:1px solid #ddd;border-radius:999px;font-size:12px}
    .actions{display:flex;justify-content:flex-end}
    .btn{padding:8px 10px;border-radius:10px;border:1px solid #ddd;background:#fff;text-decoration:none;color:#111}
  `]
})
export class AdminOrdersPage implements OnInit {
  orders: AdminOrderListItem[] = [];
  constructor(private admin: AdminApiService) {}

  ngOnInit() {
    this.admin.listOrders().subscribe({ next: (o) => (this.orders = o) });
  }
}
