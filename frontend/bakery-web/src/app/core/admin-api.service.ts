import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Category, Product } from './api.types';

export type AdminOrderListItem = {
  id: number;
  createdAtUtc: string;
  customerName: string;
  email: string;
  phone: string;
  status: string;
  total: number;
  itemCount: number;
};

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  constructor(private http: HttpClient) {}

  // Categories
  createCategory(payload: Partial<Category>) {
    return this.http.post<Category>(`/api/admin/categories`, payload);
  }
  updateCategory(id: number, payload: Partial<Category>) {
    return this.http.put<Category>(`/api/admin/categories/${id}`, payload);
  }
  deleteCategory(id: number) {
    return this.http.delete(`/api/admin/categories/${id}`);
  }

  // Products
  createProduct(payload: Partial<Product>) {
    return this.http.post<Product>(`/api/admin/products`, payload);
  }
  updateProduct(id: number, payload: Partial<Product>) {
    return this.http.put<Product>(`/api/admin/products/${id}`, payload);
  }
  deleteProduct(id: number) {
    return this.http.delete(`/api/admin/products/${id}`);
  }

  // Orders
  listOrders() {
    return this.http.get<AdminOrderListItem[]>(`/api/admin/orders`);
  }
  getOrder(id: number) {
    return this.http.get<any>(`/api/admin/orders/${id}`);
  }
  updateOrderStatus(id: number, status: string) {
    return this.http.patch<{ id: number; status: string }>(`/api/admin/orders/${id}/status`, { status });
  }
}
