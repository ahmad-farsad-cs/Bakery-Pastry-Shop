import { Component, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { CartService } from '../../core/cart.service';
import { Category, Product } from '../../core/api.types';
import { ProductCardComponent } from '../../shared/product-card.component';

@Component({
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, ProductCardComponent],
  template: `
    <section class="container" style="padding: 24px 0 34px;">
      <div class="head">
        <div>
          <h1>Menu</h1>
          <div class="muted">Browse products, add to cart, and checkout online.</div>
        </div>
        <div class="search">
          <input placeholder="Search…" [(ngModel)]="q" (input)="reload()" />
        </div>
      </div>

      <div class="filters">
        <button class="btn" [class.primary]="!selectedCategoryId" (click)="setCategory(undefined)">All</button>
        <button class="btn" *ngFor="let c of categories" [class.primary]="selectedCategoryId === c.id" (click)="setCategory(c.id)">
          {{ c.name }}
        </button>
      </div>

      <div class="grid products" *ngIf="products.length; else empty">
        <app-product-card
          *ngFor="let p of products"
          [product]="p"
          (addToCart)="add(p)"
          (open)="add(p)"
        />
      </div>

      <ng-template #empty>
        <div class="card empty">
          <div class="muted">No products found. Try a different search.</div>
        </div>
      </ng-template>
    </section>
  `,
  styles: [`
    h1{ font-family:'Playfair Display', serif; margin:0; }
    .head{ display:flex; align-items:flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    .search{ width: min(360px, 100%); }
    .filters{ display:flex; gap: 10px; flex-wrap: wrap; margin: 18px 0 16px; }
    .products{ grid-template-columns: repeat(3, 1fr); }
    .empty{ padding: 22px; }
    @media (max-width: 920px){ .products{ grid-template-columns: 1fr; } }
  `]
})
export class MenuPage {
  private api = inject(ApiService);
  private cart = inject(CartService);

  categories: Category[] = [];
  products: Product[] = [];
  selectedCategoryId?: number;
  q = '';

  ngOnInit() {
    this.api.getCategories().subscribe({ next: (x) => this.categories = x });
    this.reload();
  }

  setCategory(id?: number) {
    this.selectedCategoryId = id;
    this.reload();
  }

  reload() {
    this.api.getProducts({ categoryId: this.selectedCategoryId, q: this.q.trim() || undefined })
      .subscribe({ next: (x) => this.products = x, error: () => this.products = [] });
  }

  add(p: Product) {
    this.cart.add(p, 1);
  }
}
