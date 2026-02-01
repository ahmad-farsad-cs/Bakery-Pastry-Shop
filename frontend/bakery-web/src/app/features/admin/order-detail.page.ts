import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/admin-api.service';

@Component({
  standalone: true,
  selector: 'app-admin-order-detail',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page" *ngIf="order">
      <div class="top">
        <div>
          <h1>Order #{{ order.id }}</h1>
          <div class="muted">Placed {{ order.createdAtUtc | date:'yyyy-MM-dd HH:mm' }} (UTC)</div>
        </div>
        <a class="btn" routerLink="/admin/orders">Back</a>
      </div>

      <div class="grid">
        <div class="card">
          <h3>Customer</h3>
          <div><strong>{{ order.customerName }}</strong></div>
          <div class="muted">{{ order.email }}</div>
          <div class="muted">{{ order.phone }}</div>
          <div class="line"></div>
          <div><strong>Pickup:</strong> {{ order.pickupOption }}</div>
          <div *ngIf="order.pickupOption === 'delivery'" class="muted">
            {{ order.addressLine1 }}, {{ order.city }} {{ order.postalCode }}
          </div>
          <div class="line"></div>
          <div class="row">
            <label>Status</label>
            <select [(ngModel)]="status">
              <option value="new">new</option>
              <option value="paid">paid</option>
              <option value="preparing">preparing</option>
              <option value="ready">ready</option>
              <option value="completed">completed</option>
              <option value="cancelled">cancelled</option>
            </select>
            <button class="btn" (click)="saveStatus()">Update</button>
          </div>
          <div class="error" *ngIf="error">{{ error }}</div>
        </div>

        <div class="card">
          <h3>Items</h3>
          <div class="items">
            <div class="item" *ngFor="let i of order.items">
              <div>
                <div class="name">{{ i.product?.name ?? ('Product #' + i.productId) }}</div>
                <div class="muted">{{ i.quantity }} × {{ i.unitPrice | currency:'CAD' }}</div>
              </div>
              <div class="price">{{ (i.quantity * i.unitPrice) | currency:'CAD' }}</div>
            </div>
          </div>
          <div class="total">
            <span>Total</span>
            <strong>{{ order.total | currency:'CAD' }}</strong>
          </div>
          <div class="note" *ngIf="order.notes">
            <div class="muted">Notes</div>
            <div>{{ order.notes }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    h1{margin:0;font-size:22px}
    .muted{color:#666}
    .page{display:grid;gap:16px}
    .top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
    .grid{display:grid;grid-template-columns:1fr 1.4fr;gap:16px}
    @media (max-width:900px){.grid{grid-template-columns:1fr}}
    .card{background:#fff;border:1px solid #eee;border-radius:16px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.04)}
    .btn{padding:8px 10px;border-radius:10px;border:1px solid #ddd;background:#fff;text-decoration:none;color:#111;cursor:pointer}
    .line{height:1px;background:#eee;margin:12px 0}
    .row{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center}
    select{padding:8px 10px;border:1px solid #ddd;border-radius:10px}
    .items{display:grid;gap:10px;margin-top:10px}
    .item{display:flex;justify-content:space-between;gap:10px;padding:10px;border:1px solid #f0f0f0;border-radius:12px}
    .name{font-weight:600}
    .price{font-weight:600}
    .total{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:12px;border-top:1px solid #eee}
    .note{margin-top:12px;padding:10px;border:1px dashed #ddd;border-radius:12px}
    .error{color:#b00020;margin-top:10px;font-size:13px}
  `]
})
export class AdminOrderDetailPage implements OnInit {
  order: any = null;
  status = 'new';
  error = '';

  constructor(private route: ActivatedRoute, private admin: AdminApiService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.admin.getOrder(id).subscribe({
      next: (o) => {
        this.order = o;
        this.status = o.status ?? 'new';
      },
      error: () => (this.error = 'Order not found')
    });
  }

  saveStatus() {
    this.error = '';
    this.admin.updateOrderStatus(this.order.id, this.status).subscribe({
      next: (res) => (this.order.status = res.status),
      error: () => (this.error = 'Failed to update status')
    });
  }
}
