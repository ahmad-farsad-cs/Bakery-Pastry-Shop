import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <section class="hero">
      <div class="container">
        <h1>About Cream & Puff</h1>
        <p class="muted">
          We bake with the idea that great pastry should feel light, balanced and approachable.
          Our menu combines classic French-inspired desserts with everyday bakery staples — and a few savory surprises.
        </p>
      </div>
    </section>

    <section class="container section">
      <div class="grid">
        <div class="card">
          <div class="title">What we do</div>
          <p class="muted">Pastries, cakes, artisan breads, pizzas, catering trays and custom cake design.</p>
        </div>
        <div class="card">
          <div class="title">How we work</div>
          <p class="muted">Fresh daily production, seasonal rotation, and clear ordering for events and preorders.</p>
        </div>
        <div class="card">
          <div class="title">Where to find us</div>
          <p class="muted">Montréal • Pickup & in-store café seating available.</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .container { max-width: 1120px; margin: 0 auto; padding: 0 16px; }
    .hero { background: #faf7f5; border-bottom: 1px solid #eee; padding: 44px 0; }
    h1 { margin: 0 0 10px; font-size: 40px; }
    .muted { opacity: .78; }
    .section { padding: 34px 0 10px; }
    .grid { display:grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .card { border:1px solid #eee; border-radius: 18px; padding: 16px; background:#fff; box-shadow: 0 12px 28px rgba(0,0,0,.06); }
    .title { font-weight: 900; margin-bottom: 6px; }
    @media (max-width: 980px) { .grid { grid-template-columns: 1fr; } }
  `]
})
export class AboutPage {}
