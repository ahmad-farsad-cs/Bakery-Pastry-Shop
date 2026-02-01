import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

type Tile = { title: string; description: string; image: string; link?: string };

@Component({
  standalone: true,
  imports: [NgFor, RouterLink],
  template: `
    <section class="hero" [style.backgroundImage]="'url(' + heroImage + ')'">
      <div class="hero-overlay"></div>
      <div class="container hero-inner">
        <div class="hero-card">
          <div class="kicker">{{ kicker }}</div>
          <h1>{{ title }}</h1>
          <p class="muted">{{ subtitle }}</p>
          <div class="cta">
            <a class="btn btn-dark" routerLink="/order-online">Order Online</a>
            <a class="btn btn-ghost" routerLink="/contact">Request a quote</a>
          </div>
        </div>
      </div>
    </section>

    <section class="container section">
      <div class="intro" *ngIf="intro">
        <p class="muted">{{ intro }}</p>
      </div>

      <div class="grid" *ngIf="tiles?.length">
        <a class="tile" *ngFor="let t of tiles" [routerLink]="t.link || null" [class.clickable]="!!t.link">
          <img [src]="t.image" [alt]="t.title" />
          <div class="tile-body">
            <div class="tile-title">{{ t.title }}</div>
            <div class="tile-desc muted">{{ t.description }}</div>
          </div>
        </a>
      </div>

      <div class="content" *ngIf="paragraphs?.length">
        <p *ngFor="let p of paragraphs" class="muted">{{ p }}</p>
      </div>
    </section>
  `,
  styles: [`
    .container { max-width: 1120px; margin: 0 auto; padding: 0 16px; }
    .section { padding: 34px 0 10px; }

    .hero { position: relative; min-height: 420px; background-size: cover; background-position: center; }
    .hero-overlay { position:absolute; inset:0; background: linear-gradient(90deg, rgba(43,36,32,.82), rgba(43,36,32,.22)); }
    .hero-inner { position: relative; padding: 56px 0; }

    .hero-card { max-width: 560px; background: rgba(255,255,255,.90); border:1px solid rgba(255,255,255,.65);
      border-radius: 20px; padding: 22px 22px 18px; box-shadow: 0 18px 35px rgba(0,0,0,.15); }
    h1 { margin: 8px 0 10px; font-size: 40px; letter-spacing: .2px; }
    .kicker { display:inline-flex; background:#2b2420; color:#fff; border-radius: 999px; padding: 6px 10px; font-size: 12px; }
    .cta { display:flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }

    .grid { display:grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 22px; }
    .tile { text-decoration:none; color: inherit; border: 1px solid #eee; border-radius: 18px; overflow:hidden; background:#fff;
      box-shadow: 0 12px 28px rgba(0,0,0,.06); }
    .tile.clickable:hover { transform: translateY(-2px); transition: 160ms; }
    .tile img { width:100%; height: 220px; object-fit: cover; display:block; }
    .tile-body { padding: 14px 14px 16px; }
    .tile-title { font-weight: 800; }
    .tile-desc { margin-top: 6px; font-size: 14px; line-height: 1.35; }

    .content { margin-top: 24px; max-width: 860px; }
    .intro { max-width: 860px; }
    .muted { opacity: .78; }

    .btn { border:none; border-radius: 10px; padding: 10px 12px; cursor:pointer; font-weight: 800; text-decoration:none; display:inline-flex; align-items:center; }
    .btn-dark { background:#2b2420; color:#fff; }
    .btn-dark:hover { background:#201b18; }
    .btn-ghost { border:1px solid rgba(43,36,32,.25); color:#2b2420; background:transparent; }
    .btn-ghost:hover { background: rgba(43,36,32,.06); }

    @media (max-width: 980px) { .grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 560px) { .grid { grid-template-columns: 1fr; } h1 { font-size: 32px; } }
  `]
})
export class CollectionPage {
  title = '';
  subtitle = '';
  kicker = '';
  heroImage = 'assets/images/hero-home.jpg';
  intro = '';
  tiles: Tile[] = [];
  paragraphs: string[] = [];

  constructor(route: ActivatedRoute) {
    const d = route.snapshot.data as any;

    this.title = d.title ?? 'Collection';
    this.subtitle = d.subtitle ?? '';
    this.kicker = d.kicker ?? 'Cream & Puff';
    this.heroImage = d.heroImage ?? this.heroImage;
    this.intro = d.intro ?? '';
    this.tiles = d.tiles ?? [];
    this.paragraphs = d.paragraphs ?? [];
  }
}
