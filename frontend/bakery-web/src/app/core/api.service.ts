import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Category, Product } from './api.types';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  health() {
    return this.http.get<{ status: string }>(`/api/health`);
  }

  getCategories() {
    return this.http.get<Category[]>(`/api/categories`);
  }

  getProducts(opts?: { categoryId?: number; q?: string }) {
    let params = new HttpParams();
    if (opts?.categoryId) params = params.set('categoryId', String(opts.categoryId));
    if (opts?.q) params = params.set('q', opts.q);
    return this.http.get<Product[]>(`/api/products`, { params });
  }

  // Backwards-compatible alias used by some pages
  listProducts(opts?: { categoryId?: number; q?: string }) {
    return this.getProducts(opts);
  }

  getFeatured() {
    return this.http.get<Product[]>(`/api/products/featured`);
  }

  getProductBySlug(slug: string) {
    return this.http.get<Product>(`/api/products/${slug}`);
  }

  checkout(payload: {
    customerName: string;
    email: string;
    phone: string;
    pickupOption: 'pickup' | 'delivery';
    addressLine1?: string;
    city?: string;
    postalCode?: string;
    notes: string;
    items: { productId: number; quantity: number }[];
  }) {
    return this.http.post<{ orderId: number; total: number }>(`/api/checkout`, payload);
  }

  contact(payload: { name: string; email: string; message: string }) {
    return this.http.post(`/api/contact`, payload);
  }
}
