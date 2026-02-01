import { Component, computed, inject, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { ApiService } from '../../core/api.service';
import { PricePipe } from '../../shared/price.pipe';

@Component({
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, RouterLink, PricePipe],
  template: `
    <section class="container" style="padding: 28px 0 46px;">
      <div class="head">
        <div>
          <h1>Checkout</h1>
          <div class="muted">Review your cart and place an order.</div>
        </div>
        <a class="btn" routerLink="/menu">Continue shopping</a>
      </div>

      <div class="grid layout" *ngIf="items().length; else empty">
        <div class="card cart">
          <div class="row" *ngFor="let i of items()">
            <div class="thumb" [style.backgroundImage]="'url(' + i.product.imageUrl + ')'" ></div>
            <div class="meta">
              <div class="name">{{ i.product.name }}</div>
              <div class="muted">{{ i.product.price | price }}</div>
            </div>
            <div class="qty">
              <input type="number" min="1" [ngModel]="i.quantity" (ngModelChange)="setQty(i.product.id, $event)" />
            </div>
            <div class="line">{{ (i.product.price * i.quantity) | price }}</div>
            <button class="btn" type="button" (click)="remove(i.product.id)">Remove</button>
          </div>

          <div class="sum">
            <div class="muted">Total</div>
            <div class="total">{{ total() | price }}</div>
          </div>
        </div>

        <form class="card form" (ngSubmit)="placeOrder()">
          <div class="title">Customer info</div>
          <div class="grid" style="gap: 10px;">
            <div>
              <label>Name</label>
              <input [(ngModel)]="customerName" name="customerName" required />
            </div>
            <div class="two">
              <div>
                <label>Email</label>
                <input [(ngModel)]="email" name="email" type="email" required />
              </div>
              <div>
                <label>Phone</label>
                <input [(ngModel)]="phone" name="phone" />
              </div>
            </div>

            <div>
              <label>Pickup option</label>
              <select [(ngModel)]="pickupOption" name="pickupOption">
                <option value="pickup">Pickup</option>
                <option value="delivery">Delivery</option>
              </select>
            </div>

            <div class="two" *ngIf="pickupOption === 'delivery'">
              <div>
                <label>Address</label>
                <input [(ngModel)]="addressLine1" name="addressLine1" />
              </div>
              <div>
                <label>City</label>
                <input [(ngModel)]="city" name="city" />
              </div>
            </div>

            <div *ngIf="pickupOption === 'delivery'">
              <label>Postal code</label>
              <input [(ngModel)]="postalCode" name="postalCode" />
            </div>

            <div>
              <label>Notes</label>
              <textarea [(ngModel)]="notes" name="notes" rows="4"></textarea>
            </div>

            <div class="actions">
              <button class="btn primary" type="submit" [disabled]="loading()">Place order</button>
              <button class="btn" type="button" (click)="clear()">Clear cart</button>
              <div class="muted" *ngIf="success()">Order placed! Your order id is <b>{{ orderId() }}</b>.</div>
              <div class="muted" *ngIf="error()" style="color: var(--danger);">{{ error() }}</div>
            </div>
          </div>
        </form>
      </div>

      <ng-template #empty>
        <div class="card empty">
          <div class="muted">Your cart is empty.</div>
          <a class="btn primary" routerLink="/menu">Go to menu</a>
        </div>
      </ng-template>
    </section>
  `,
  styles: [`
    h1{ font-family:'Playfair Display', serif; margin:0; }
    label{ display:block; font-size: 12px; color: rgba(246,241,234,.75); margin: 0 0 6px; }
    .head{ display:flex; align-items:flex-end; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
    .layout{ grid-template-columns: 1.2fr .8fr; gap: 18px; align-items: start; margin-top: 16px; }

    .cart{ padding: 16px; }
    .row{ display:grid; grid-template-columns: 64px 1fr 90px 110px 90px; gap: 12px; align-items:center;
      padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,.08);
    }
    .thumb{ width:64px; height:64px; border-radius: 14px; background-size: cover; background-position: center; }
    .name{ font-weight: 800; }
    .qty input{ width: 90px; }
    .line{ font-weight: 800; text-align:right; }

    .sum{ display:flex; align-items:center; justify-content: space-between; padding-top: 14px; }
    .total{ font-weight: 900; font-size: 18px; }

    .form{ padding: 16px; }
    .title{ font-weight: 900; margin-bottom: 10px; }
    .two{ display:grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .actions{ display:flex; gap: 10px; align-items:center; flex-wrap: wrap; }

    .empty{ padding: 18px; display:flex; align-items:center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }

    @media (max-width: 980px){
      .layout{ grid-template-columns: 1fr; }
      .row{ grid-template-columns: 64px 1fr 90px; grid-auto-rows: auto; }
      .line{ text-align:left; }
    }
  `]
})
export class CheckoutPage {
  private cart = inject(CartService);
  private api = inject(ApiService);

  items = computed(() => this.cart.items());
  total = computed(() => this.cart.total());

  customerName = '';
  email = '';
  phone = '';
  pickupOption: 'pickup' | 'delivery' = 'pickup';
  addressLine1 = '';
  city = '';
  postalCode = '';
  notes = '';

  loading = signal(false);
  success = signal(false);
  error = signal<string | null>(null);
  orderId = signal<number | null>(null);

  setQty(productId: number, qty: number) {
    this.cart.setQuantity(productId, Number(qty));
  }

  remove(productId: number) {
    this.cart.remove(productId);
  }

  clear() {
    this.cart.clear();
  }

  placeOrder() {
    this.success.set(false);
    this.error.set(null);

    const items = this.cart.items().map(i => ({ productId: i.product.id, quantity: i.quantity }));
    if (items.length === 0) return;

    this.loading.set(true);
    this.api.checkout({
      customerName: this.customerName,
      email: this.email,
      phone: this.phone,
      pickupOption: this.pickupOption,
      addressLine1: this.pickupOption === 'delivery' ? this.addressLine1 : undefined,
      city: this.pickupOption === 'delivery' ? this.city : undefined,
      postalCode: this.pickupOption === 'delivery' ? this.postalCode : undefined,
      notes: this.notes,
      items
    }).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.success.set(true);
        this.orderId.set(res.orderId);
        this.cart.clear();
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(e?.error?.error ?? 'Checkout failed.');
      }
    });
  }
}
