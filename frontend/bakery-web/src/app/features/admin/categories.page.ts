import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { AdminApiService } from '../../core/admin-api.service';
import { Category } from '../../core/api.types';

@Component({
  standalone: true,
  selector: 'app-admin-categories',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="top">
        <h1>Categories</h1>
        <div class="muted">Manage product categories shown on the Menu page.</div>
      </div>

      <div class="card">
        <div class="row">
          <input [(ngModel)]="createName" placeholder="New category name" />
          <input [(ngModel)]="createSlug" placeholder="Slug (optional)" />
          <button class="btn" (click)="create()">Add</button>
        </div>
        <div class="error" *ngIf="error">{{ error }}</div>
      </div>

      <div class="table card">
        <div class="thead">
          <div>Name</div><div>Slug</div><div>Actions</div>
        </div>
        <div class="trow" *ngFor="let c of categories">
          <div>
            <input [(ngModel)]="c.name" />
          </div>
          <div>
            <input [(ngModel)]="c.slug" />
          </div>
          <div class="actions">
            <button class="btn" (click)="save(c)">Save</button>
            <button class="btn danger" (click)="remove(c)">Delete</button>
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
    .row{display:grid;grid-template-columns:1fr 1fr auto;gap:10px;align-items:center}
    input{padding:10px 12px;border:1px solid #ddd;border-radius:10px}
    .btn{padding:10px 12px;border-radius:12px;border:1px solid #ddd;background:#fff;cursor:pointer}
    .btn.danger{border-color:#f2b8b5;color:#b00020}
    .error{color:#b00020;margin-top:8px;font-size:13px}
    .table{padding:0}
    .thead,.trow{display:grid;grid-template-columns:2fr 2fr 1.2fr;gap:10px;align-items:center;padding:10px 14px}
    .thead{border-bottom:1px solid #eee;font-size:12px;color:#666;text-transform:uppercase;letter-spacing:.05em}
    .trow{border-bottom:1px solid #f3f3f3}
    .trow:last-child{border-bottom:none}
    .actions{display:flex;gap:8px;justify-content:flex-end}
  `]
})
export class AdminCategoriesPage implements OnInit {
  categories: Category[] = [];
  createName = '';
  createSlug = '';
  error = '';

  constructor(private api: ApiService, private admin: AdminApiService) {}

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    this.api.getCategories().subscribe({
      next: (c) => (this.categories = c),
    });
  }

  create() {
    this.error = '';
    this.admin.createCategory({ name: this.createName, slug: this.createSlug }).subscribe({
      next: () => {
        this.createName = '';
        this.createSlug = '';
        this.refresh();
      },
      error: (e) => (this.error = e?.error?.error ?? 'Failed to create category')
    });
  }

  save(c: Category) {
    this.error = '';
    this.admin.updateCategory(c.id, { name: c.name, slug: c.slug }).subscribe({
      next: () => this.refresh(),
      error: () => (this.error = 'Failed to save category')
    });
  }

  remove(c: Category) {
    if (!confirm(`Delete category "${c.name}"?`)) return;
    this.error = '';
    this.admin.deleteCategory(c.id).subscribe({
      next: () => this.refresh(),
      error: () => (this.error = 'Failed to delete category (it may be used by products)')
    });
  }
}
