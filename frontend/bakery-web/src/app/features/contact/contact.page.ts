import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { NgIf } from '@angular/common';

@Component({
  standalone: true,
  imports: [FormsModule, NgIf],
  template: `
    <section class="container" style="padding: 28px 0 46px;">
      <div class="grid contact">
        <div>
          <h1>Contact</h1>
          <p class="muted">Custom cakes, catering, or questions — send a message and we’ll get back to you.</p>

          <div class="card info">
            <div><b>Address</b><div class="muted">123 Demo St, Montréal, QC</div></div>
            <div><b>Phone</b><div class="muted">(514) 555-0133</div></div>
            <div><b>Email</b><div class="muted">hello&#64;creamandpuff.example</div></div>
          </div>
        </div>

        <form class="card form" (ngSubmit)="submit()">
          <div class="row">
            <div>
              <label>Name</label>
              <input [(ngModel)]="name" name="name" required />
            </div>
            <div>
              <label>Email</label>
              <input [(ngModel)]="email" name="email" type="email" required />
            </div>
          </div>

          <div>
            <label>Message</label>
            <textarea [(ngModel)]="message" name="message" rows="6" required></textarea>
          </div>

          <div class="actions">
            <button class="btn primary" type="submit" [disabled]="loading()">Send message</button>
            <div class="muted" *ngIf="success()">Thanks! Message received.</div>
            <div class="muted" *ngIf="error()" style="color: var(--danger);">{{ error() }}</div>
          </div>
        </form>
      </div>
    </section>
  `,
  styles: [`
    h1{ font-family:'Playfair Display', serif; margin:0 0 10px; }
    .contact{ grid-template-columns: .9fr 1.1fr; gap: 18px; align-items:start; }
    .info{ padding: 18px; display:grid; gap: 14px; }
    .form{ padding: 18px; display:grid; gap: 14px; }
    label{ display:block; font-size: 12px; color: rgba(246,241,234,.75); margin: 0 0 6px; }
    .row{ display:grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .actions{ display:flex; align-items:center; gap: 12px; flex-wrap: wrap; margin-top: 4px; }
    @media (max-width: 920px){ .contact{ grid-template-columns: 1fr; } .row{ grid-template-columns: 1fr; } }
  `]
})
export class ContactPage {
  private api = inject(ApiService);

  name = '';
  email = '';
  message = '';

  loading = signal(false);
  success = signal(false);
  error = signal<string | null>(null);

  submit() {
    this.success.set(false);
    this.error.set(null);

    this.loading.set(true);
    this.api.contact({ name: this.name.trim(), email: this.email.trim(), message: this.message.trim() }).subscribe({
      next: () => {
        this.loading.set(false);
        this.success.set(true);
        this.name = ''; this.email = ''; this.message = '';
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(e?.error?.error ?? 'Failed to send message.');
      }
    });
  }
}
