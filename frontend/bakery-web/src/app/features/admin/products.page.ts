import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { AdminApiService } from '../../core/admin-api.service';
import { Category, Product } from '../../core/api.types';

@Component({
  standalone: true,
  selector: 'app-admin-products',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="top">
        <h1>Products</h1>
        <div class="muted">Create and edit products that appear in the Menu.</div>
      </div>

      <div class="card">
        <div class="grid">
          <input [(ngModel)]="create.name" placeholder="Product name" />
          <select [(ngModel)]="create.categoryId">
            <option [ngValue]="0">Select category…</option>
            <option *ngFor="let c of categories" [ngValue]="c.id">{{ c.name }}</option>
          </select>
          <input [(ngModel)]="create.price" type="number" step="0.01" placeholder="Price" />
          <input [(ngModel)]="create.slug" placeholder="Slug (optional)" />
          <input [(ngModel)]="create.imageUrl" placeholder="Image URL" />
          <input [(ngModel)]="create.description" placeholder="Short description" />
          <label class="chk"><input type="checkbox" [(ngModel)]="create.isFeatured" /> Featured</label>
          <label class="chk"><input type="checkbox" [(ngModel)]="create.isAvailable" /> Available</label>
          <button class="btn" (click)="createProduct()">Add product</button>
        </div>
        <div class="error" *ngIf="error">{{ error }}</div>
      </div>

      <div class="card table">
        <div class="thead">
          <div>Name</div><div>Category</div><div>Price</div><div>Featured</div><div>Avail.</div><div>Actions</div>
        </div>
        <div class="trow" *ngFor="let p of products">
          <div><input [(ngModel)]="p.name" /></div>
          <div>
            <select [(ngModel)]="p.categoryId">
              <option *ngFor="let c of categories" [ngValue]="c.id">{{ c.name }}</option>
            </select>
          </div>
          <div><input [(ngModel)]="p.price" type="number" step="0.01" /></div>
          <div class="center"><input type="checkbox" [(ngModel)]="p.isFeatured" /></div>
          <div class="center"><input type="checkbox" [(ngModel)]="p.isAvailable" /></div>
          <div class="actions">
            <button class="btn" (click)="save(p)">Save</button>
            <button class="btn danger" (click)="remove(p)">Delete</button>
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
    .grid{display:grid;grid-template-columns:1.4fr 1fr .5fr 1fr 1.6fr 2fr auto auto auto;gap:10px;align-items:center}
    @media (max-width:1100px){.grid{grid-template-columns:1fr 1fr;}}
    input,select{padding:10px 12px;border:1px solid #ddd;border-radius:10px}
    .chk{display:flex;gap:8px;align-items:center;font-size:13px;color:#444}
    .btn{padding:10px 12px;border-radius:12px;border:1px solid #ddd;background:#fff;cursor:pointer;white-space:nowrap}
    .btn.danger{border-color:#f2b8b5;color:#b00020}
    .error{color:#b00020;margin-top:8px;font-size:13px}
    .table{padding:0}
    .thead,.trow{display:grid;grid-template-columns:2fr 1.3fr .7fr .6fr .6fr 1.2fr;gap:10px;align-items:center;padding:10px 14px}
    .thead{border-bottom:1px solid #eee;font-size:12px;color:#666;text-transform:uppercase;letter-spacing:.05em}
    .trow{border-bottom:1px solid #f3f3f3}
    .trow:last-child{border-bottom:none}
    .actions{display:flex;gap:8px;justify-content:flex-end}
    .center{display:flex;justify-content:center}
  `]
})
export class AdminProductsPage implements OnInit {
  categories: Category[] = [];
  products: Product[] = [];
  error = '';

  create: any = {
    name: '',
    categoryId: 0,
    price: 0,
    slug: '',
    imageUrl: '',
    description: '',
    isFeatured: false,
    isAvailable: true,
  };

  constructor(private api: ApiService, private admin: AdminApiService) {}

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    this.api.getCategories().subscribe({ next: (c) => (this.categories = c) });
    this.api.getProducts().subscribe({ next: (p) => (this.products = p) });
  }

  createProduct() {
    this.error = '';
    this.admin.createProduct(this.create).subscribe({
      next: () => {
        this.create = { name: '', categoryId: 0, price: 0, slug: '', imageUrl: '', description: '', isFeatured: false, isAvailable: true };
        this.refresh();
      },
      error: (e) => (this.error = e?.error?.error ?? 'Failed to create product'),
    });
  }

  save(p: Product) {
    this.error = '';
    this.admin.updateProduct(p.id, p).subscribe({
      next: () => this.refresh(),
      error: () => (this.error = 'Failed to save product'),
    });
  }

  remove(p: Product) {
    if (!confirm(`Delete product "${p.name}"?`)) return;
    this.error = '';
    this.admin.deleteProduct(p.id).subscribe({
      next: () => this.refresh(),
      error: () => (this.error = 'Failed to delete product'),
    });
  }
}
