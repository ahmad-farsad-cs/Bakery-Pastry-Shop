import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './core/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="topbar">
        <div class="container topbar-inner">
          <div class="topbar-left">
            <span class="pill">Montréal • Fresh daily</span>
            <span class="muted">Call: (514) 555-0134</span>
          </div>
          <div class="topbar-right">
            <a class="link" routerLink="/contact">Contact</a>
            <a class="btn btn-dark btn-sm" routerLink="/order-online">Order Online</a>
          </div>
        </div>
      </div>

      <div class="navwrap">
        <div class="container nav-inner">
          <a class="brand" routerLink="/">
            <img class="brand-logo" src="assets/images/logo.png" alt="Cream & Puff logo" />
            <div class="brand-text">
              <div class="brand-title">Cream & Puff</div>
              <div class="brand-sub">Pastry • Bakery • Café</div>
            </div>
          </a>

          <nav class="nav">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
            <a routerLink="/about" routerLinkActive="active">About us</a>

            <div class="drop">
              <a routerLink="/pastry" routerLinkActive="active">Pastry Shop ▾</a>
              <div class="dropmenu">
                <a routerLink="/pastry/cakes">Cakes</a>
                <a routerLink="/pastry/pastries">Pastries</a>
                <a routerLink="/pastry/cookies">Cookies & Bites</a>
                <a routerLink="/pastry/cupcakes">Cupcakes</a>
              </div>
            </div>

            <div class="drop">
              <a routerLink="/breads-pizzas" routerLinkActive="active">Breads & Pizzas ▾</a>
              <div class="dropmenu">
                <a routerLink="/breads-pizzas/breads">Artisan Breads</a>
                <a routerLink="/breads-pizzas/pizzas">Pizzas</a>
                <a routerLink="/breads-pizzas/focaccia">Focaccia</a>
                <a routerLink="/breads-pizzas/party">Party trays</a>
              </div>
            </div>

            <div class="drop">
              <a routerLink="/custom-cakes" routerLinkActive="active">Custom Cakes ▾</a>
              <div class="dropmenu">
                <a routerLink="/custom-cakes/weddings">Weddings</a>
                <a routerLink="/custom-cakes/bridal-showers">Bridal Showers</a>
                <a routerLink="/custom-cakes/religious">Religious Cakes</a>
                <a routerLink="/custom-cakes/baby-showers">Baby Showers</a>
                <a routerLink="/custom-cakes/special-occasions">Special Occasions</a>
                <a routerLink="/custom-cakes/kids">Kids Birthdays</a>
              </div>
            </div>

            <a routerLink="/catering" routerLinkActive="active">Catering</a>
            <a routerLink="/cafe-bistro" routerLinkActive="active">Café Bistro</a>
            <a routerLink="/order-online" routerLinkActive="active">Order Online</a>
          </nav>

          <a class="cart" routerLink="/checkout" [attr.aria-label]="'Cart: ' + cartCount() + ' items'">
            🛒 <span class="cart-count">{{ cartCount() }}</span>
          </a>
        </div>
      </div>
    </header>

    <main class="site-main">
      <router-outlet></router-outlet>
    </main>

    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <div class="footer-title">Cream & Puff</div>
          <p class="muted" style="margin: 10px 0 0;">
            A neighborhood bakery in Montréal offering pastries, artisan breads, pizzas and custom cakes.
          </p>
          <div class="social">
            <a aria-label="Instagram" href="#" rel="noopener">📷</a>
            <a aria-label="Facebook" href="#" rel="noopener">f</a>
            <a aria-label="TikTok" href="#" rel="noopener">♪</a>
          </div>
        </div>

        <div>
          <div class="footer-title">Opening Hours</div>
          <ul class="list">
            <li>Mon–Fri: 7:30–18:00</li>
            <li>Sat: 8:00–17:00</li>
            <li>Sun: 9:00–15:00</li>
          </ul>
        </div>

        <div>
          <div class="footer-title">Quick Links</div>
          <ul class="list">
            <li><a routerLink="/terms">Terms & Conditions</a></li>
            <li><a routerLink="/contact">Contact</a></li>
            <li><a routerLink="/order-online">Order Online</a></li>
            <li><a routerLink="/admin">Admin</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-title">Newsletter</div>
          <p class="muted" style="margin: 10px 0 12px;">
            Subscribe for seasonal menus and preorder reminders.
          </p>
          <form class="newsletter" (submit)="$event.preventDefault()">
            <input placeholder="Email address" type="email" />
            <button class="btn btn-dark btn-sm" type="submit">Subscribe</button>
          </form>

          <div class="payments" aria-label="Payment methods">
            <span title="Visa">VISA</span>
            <span title="Mastercard">MC</span>
            <span title="Amex">AMEX</span>
            <span title="Interac">INTERAC</span>
          </div>
        </div>
      </div>

      <div class="container footer-bottom">
        <span class="muted">© {{ year() }} Cream & Puff. All rights reserved.</span>
      </div>
    </footer>
  `,
  styles: [`
    :host { display: block; color: #2b2420; }

    .container { max-width: 1120px; margin: 0 auto; padding: 0 16px; }

    .topbar { background: #2b2420; color: #fff; }
    .topbar-inner { display:flex; align-items:center; justify-content:space-between; gap:12px; padding: 10px 0; }
    .pill { background: rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.18); padding: 4px 10px; border-radius: 999px; font-size: 12px; }
    .topbar .muted { opacity: .85; font-size: 12px; }
    .topbar-right { display:flex; align-items:center; gap:12px; }
    .topbar .link { color:#fff; opacity:.9; text-decoration:none; font-size:12px; }
    .topbar .link:hover { opacity:1; }

    .navwrap { background: rgba(255,255,255,.92); backdrop-filter: blur(8px); border-bottom: 1px solid #eee; }
    .nav-inner { display:flex; align-items:center; justify-content:space-between; gap: 16px; padding: 14px 0; }
    .brand { display:flex; align-items:center; gap: 12px; text-decoration:none; color: inherit; }
    .brand-logo { width: 52px; height: 52px; object-fit: contain; border-radius: 12px; background:#fff; border:1px solid #eee; padding: 4px; }
    .brand-title { font-weight: 800; letter-spacing: .2px; line-height: 1.1; }
    .brand-sub { font-size: 12px; opacity: .72; margin-top: 2px; }

    .nav { display:flex; align-items:center; gap: 14px; flex-wrap: wrap; justify-content: center; }
    .nav > a, .drop > a { color: inherit; text-decoration:none; font-size: 14px; padding: 8px 10px; border-radius: 10px; }
    .nav > a:hover, .drop > a:hover { background: #f7f4f2; }
    .nav a.active { background: #2b2420; color: #fff; }

    .drop { position: relative; display:inline-flex; }
    .dropmenu {
      position:absolute; top: 38px; left: 0; min-width: 220px;
      background:#fff; border:1px solid #eee; border-radius: 14px;
      box-shadow: 0 12px 28px rgba(0,0,0,.10);
      padding: 8px; display:none; z-index: 10;
    }
    .drop:hover .dropmenu { display:block; }
    .dropmenu a { display:block; text-decoration:none; color: inherit; padding: 10px 12px; border-radius: 10px; font-size: 14px; }
    .dropmenu a:hover { background:#f7f4f2; }

    .cart { text-decoration:none; color: inherit; background:#f7f4f2; border:1px solid #eee; border-radius: 999px; padding: 8px 12px; font-size: 14px; }
    .cart-count { font-weight: 800; margin-left: 6px; }

    .site-main { min-height: 70vh; background: #fff; }

    .site-footer { background: #2b2420; color: #fff; padding: 42px 0 18px; margin-top: 40px; }
    .footer-grid { display:grid; grid-template-columns: 1.2fr 1fr 1fr 1.2fr; gap: 22px; }
    .footer-title { font-weight: 800; letter-spacing: .2px; }
    .list { list-style:none; padding:0; margin: 10px 0 0; }
    .list li { margin: 8px 0; opacity: .92; }
    .list a { color: #fff; opacity: .92; text-decoration:none; }
    .list a:hover { opacity: 1; text-decoration: underline; }

    .social { display:flex; gap: 10px; margin-top: 12px; }
    .social a { width: 34px; height:34px; display:grid; place-items:center; border-radius: 10px; border:1px solid rgba(255,255,255,.2); color:#fff; text-decoration:none; }
    .social a:hover { background: rgba(255,255,255,.08); }

    .newsletter { display:flex; gap: 8px; }
    .newsletter input { flex:1; border-radius: 10px; border:1px solid rgba(255,255,255,.25); background: rgba(255,255,255,.08); color:#fff; padding: 10px 12px; outline:none; }
    .newsletter input::placeholder { color: rgba(255,255,255,.7); }

    .payments { display:flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
    .payments span { font-size: 12px; border:1px solid rgba(255,255,255,.22); border-radius: 10px; padding: 6px 8px; opacity: .9; }

    .footer-bottom { border-top: 1px solid rgba(255,255,255,.15); padding-top: 14px; margin-top: 18px; display:flex; justify-content:space-between; gap: 12px; }

    .btn { border:none; border-radius: 10px; padding: 10px 12px; cursor:pointer; font-weight: 700; }
    .btn-sm { padding: 8px 10px; font-size: 12px; }
    .btn-dark { background:#fff; color:#2b2420; }
    .btn-dark:hover { background:#f6f1ee; }

    .muted { opacity: .75; }

    @media (max-width: 980px) {
      .footer-grid { grid-template-columns: 1fr 1fr; }
      .nav-inner { align-items:flex-start; }
      .nav { justify-content:flex-start; }
    }
    @media (max-width: 560px) {
      .footer-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class AppComponent {
  private cart = inject(CartService);
  cartCount = computed(() => this.cart.count());

  year = signal(new Date().getFullYear());
}
