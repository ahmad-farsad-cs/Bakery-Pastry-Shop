import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgIf } from '@angular/common';
import { Product } from '../core/api.types';
import { PricePipe } from './price.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [NgIf, PricePipe],
  template: `
    <div class="card p" (click)="open.emit(product)">
      <div class="img" [style.backgroundImage]="'url(' + product.imageUrl + ')'">
        <span class="badge" *ngIf="product.isFeatured">Featured</span>
      </div>
      <div class="body">
        <div class="name">{{ product.name }}</div>
        <div class="desc muted">{{ product.description }}</div>
        <div class="row">
          <div class="price">{{ product.price | price }}</div>
          <button class="btn" type="button" (click)="addToCart.emit(product); $event.stopPropagation()">Add</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .p{ overflow:hidden; cursor:pointer; }
    .img{ height: 170px; background-size: cover; background-position: center; position: relative; }
    .badge{ position:absolute; left: 12px; top: 12px; }
    .body{ padding: 14px; }
    .name{ font-weight: 800; letter-spacing: .2px; }
    .desc{ font-size: 13px; margin-top: 6px; line-height: 1.35; height: 36px; overflow:hidden; }
    .row{ display:flex; align-items:center; justify-content: space-between; margin-top: 12px; gap: 10px; }
    .price{ font-weight: 800; }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<Product>();
  @Output() open = new EventEmitter<Product>();
}
