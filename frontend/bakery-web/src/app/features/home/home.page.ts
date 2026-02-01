import { firstValueFrom } from 'rxjs';
import { Component, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { CartService } from '../../core/cart.service';
import { Product } from '../../core/api.types';
import { ProductCardComponent } from '../../shared/product-card.component';

@Component({
  standalone: true,
  imports: [NgIf, NgFor, RouterLink, ProductCardComponent],
  template: `
    <section class="hero" style="background-image:url('assets/images/hero-home.jpg')">
      <div class="hero-overlay"></div>
      <div class="container hero-inner">
        <div class="hero-card">
          <div class="kicker">Original pastries • baked daily</div>
          <h1>Welcome to Cream & Puff</h1>
          <p class="muted">
            A Montréal bakery for pastries, artisan breads, pizzas and custom cakes — with a café corner to enjoy it all.
          </p>
          <div class="cta">
            <a class="btn btn-dark" routerLink="/order-online">Order Online</a>
            <a class="btn btn-ghost" routerLink="/custom-cakes">Custom Cake Request</a>
          </div>
        </div>
      </div>
    </section>

    <section class="container section">
      <div class="welcome">
        <h2>Fresh, balanced, and made for real life</h2>
        <p class="muted">
          Instead of repeating an “About us” story on the homepage, we focus on what customers care about right now:
          what’s available today, how to order, and what we can create for your next event.
        </p>
      </div>

      <div class="tiles">
        <a class="tile" routerLink="/pastry">
          <img src="assets/images/cat-pastry.jpg" alt="Cakes and pastries" />
          <div class="tile-body">
            <div class="tile-title">Cakes & Pastries</div>
            <div class="tile-desc muted">Cream puffs, tarts, éclairs, slices and seasonal specials.</div>
          </div>
        </a>
        <a class="tile" routerLink="/breads-pizzas">
          <img src="assets/images/cat-breads.jpg" alt="Breads" />
          <div class="tile-body">
            <div class="tile-title">Breads & Pizzas</div>
            <div class="tile-desc muted">Artisan loaves, focaccia and pizza made to share.</div>
          </div>
        </a>
        <a class="tile" routerLink="/custom-cakes">
          <img src="assets/images/cat-custom.jpg" alt="Custom cakes" />
          <div class="tile-body">
            <div class="tile-title">Custom Cakes</div>
            <div class="tile-desc muted">Weddings, religious events, baby showers and birthdays.</div>
          </div>
        </a>
      </div>
    </section>

    <section class="container section split">
      <div class="split-left">
        <h2>Custom cakes, made simple</h2>
        <p class="muted">
          Tell us your theme, number of guests and your favorite flavors. We’ll suggest a design, confirm a quote,
          then deliver a cake that looks great and tastes even better.
        </p>
        <ul class="bullets muted">
          <li>Design + quote confirmation before production</li>
          <li>Color matching and light customization options</li>
          <li>Pickup scheduling for busy weekends</li>
        </ul>
        <div style="margin-top: 14px;">
          <a class="btn btn-dark" routerLink="/custom-cakes">Explore custom cakes</a>
          <a class="btn btn-ghost" routerLink="/contact" style="margin-left: 10px;">Contact us</a>
        </div>
      </div>
      <div class="split-right">
        <img class="split-img" src="assets/images/hero-custom.jpg" alt="Custom cakes banner" />
      </div>
    </section>

    <section class="container section" *ngIf="featured?.length">
      <div class="section-head">
        <h2>Featured today</h2>
        <a class="link" routerLink="/order-online">See full menu →</a>
      </div>
      <div class="grid">
        <app-product-card *ngFor="let p of featured" [p]="p" (add)="add(p)"></app-product-card>
      </div>
    </section>

    <section class="container section">
      <div class="info-grid">
        <div class="info-card">
          <div class="info-title">Café Bistro</div>
          <p class="muted">Coffee, desserts and a cozy place to sit.</p>
          <a class="link" routerLink="/cafe-bistro">Learn more →</a>
        </div>
        <div class="info-card">
          <div class="info-title">Catering</div>
          <p class="muted">Pastry trays, cookies & bites, and savory options for events.</p>
          <a class="link" routerLink="/catering">Request catering →</a>
        </div>
        <div class="info-card">
          <div class="info-title">Pickup & preorders</div>
          <p class="muted">Order online for pickup, or contact us for custom requests.</p>
          <a class="link" routerLink="/order-online">Order online →</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .container { max-width: 1120px; margin: 0 auto; padding: 0 16px; }
    .section { padding: 34px 0 10px; }

    .hero { position: relative; min-height: 520px; background-size: cover; background-position: center; }
    .hero-overlay { position:absolute; inset:0; background: linear-gradient(90deg, rgba(43,36,32,.82), rgba(43,36,32,.18)); }
    .hero-inner { position: relative; padding: 72px 0; }

    .hero-card { max-width: 620px; background: rgba(255,255,255,.92); border:1px solid rgba(255,255,255,.65);
      border-radius: 22px; padding: 22px 22px 18px; box-shadow: 0 18px 35px rgba(0,0,0,.15); }
    h1 { margin: 10px 0 12px; font-size: 48px; letter-spacing: .2px; }
    h2 { margin: 0 0 10px; font-size: 28px; }
    .kicker { display:inline-flex; background:#2b2420; color:#fff; border-radius: 999px; padding: 6px 10px; font-size: 12px; }
    .cta { display:flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
    .muted { opacity: .78; }

    .btn { border:none; border-radius: 10px; padding: 10px 12px; cursor:pointer; font-weight: 800; text-decoration:none; display:inline-flex; align-items:center; }
    .btn-dark { background:#2b2420; color:#fff; }
    .btn-dark:hover { background:#201b18; }
    .btn-ghost { border:1px solid rgba(43,36,32,.25); color:#2b2420; background:transparent; }
    .btn-ghost:hover { background: rgba(43,36,32,.06); }
    .link { text-decoration:none; color:#2b2420; font-weight: 800; }
    .link:hover { text-decoration: underline; }

    .tiles { display:grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 18px; }
    .tile { text-decoration:none; color: inherit; border: 1px solid #eee; border-radius: 18px; overflow:hidden; background:#fff;
      box-shadow: 0 12px 28px rgba(0,0,0,.06); }
    .tile:hover { transform: translateY(-2px); transition: 160ms; }
    .tile img { width:100%; height: 220px; object-fit: cover; display:block; }
    .tile-body { padding: 14px 14px 16px; }
    .tile-title { font-weight: 900; }
    .tile-desc { margin-top: 6px; font-size: 14px; line-height: 1.35; }

    .split { display:grid; grid-template-columns: 1.1fr .9fr; gap: 18px; align-items: center; }
    .split-img { width: 100%; border-radius: 18px; border: 1px solid #eee; box-shadow: 0 12px 28px rgba(0,0,0,.06); }
    .bullets { margin: 10px 0 0; padding-left: 18px; }

    .section-head { display:flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 12px; }

    .grid { display:grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 12px; }

    .info-grid { display:grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .info-card { border: 1px solid #eee; border-radius: 18px; padding: 16px; background:#fff; box-shadow: 0 12px 28px rgba(0,0,0,.06); }
    .info-title { font-weight: 900; margin-bottom: 6px; }

    @media (max-width: 980px) {
      .tiles, .grid, .info-grid { grid-template-columns: 1fr 1fr; }
      .split { grid-template-columns: 1fr; }
      h1 { font-size: 38px; }
    }
    @media (max-width: 560px) {
      .tiles, .grid, .info-grid { grid-template-columns: 1fr; }
      h1 { font-size: 32px; }
    }
  `]
})
export class HomePage {
  private api = inject(ApiService);
  private cart = inject(CartService);

  featured: Product[] = [];

  async ngOnInit() {
    const prods = await firstValueFrom(this.api.listProducts());
    this.featured = (prods ?? []).slice(0, 6);
  }

  add(p: Product) {
    this.cart.add(p, 1);
  }
}
