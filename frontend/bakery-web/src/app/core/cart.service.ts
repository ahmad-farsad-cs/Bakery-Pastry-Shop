import { Injectable, signal } from '@angular/core';
import { CartItem, Product } from './api.types';

const STORAGE_KEY = 'bakery_cart_v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  private itemsSig = signal<CartItem[]>(this.load());

  items() { return this.itemsSig(); }

  count() {
    return this.itemsSig().reduce((sum, i) => sum + i.quantity, 0);
  }

  total() {
    return this.itemsSig().reduce((sum, i) => sum + i.quantity * i.product.price, 0);
  }

  add(product: Product, qty = 1) {
    const q = Math.max(1, qty);
    const items = [...this.itemsSig()];
    const idx = items.findIndex(x => x.product.id === product.id);
    if (idx >= 0) items[idx] = { ...items[idx], quantity: items[idx].quantity + q };
    else items.push({ product, quantity: q });
    this.itemsSig.set(items);
    this.save();
  }

  setQuantity(productId: number, qty: number) {
    const q = Math.max(1, qty);
    const items = this.itemsSig().map(i => i.product.id === productId ? { ...i, quantity: q } : i);
    this.itemsSig.set(items);
    this.save();
  }

  remove(productId: number) {
    this.itemsSig.set(this.itemsSig().filter(i => i.product.id !== productId));
    this.save();
  }

  clear() {
    this.itemsSig.set([]);
    this.save();
  }

  private save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.itemsSig())); } catch {}
  }

  private load(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as CartItem[];
    } catch {
      return [];
    }
  }
}
