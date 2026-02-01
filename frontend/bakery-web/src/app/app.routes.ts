import { Routes } from '@angular/router';

import { HomePage } from './features/home/home.page';
import { MenuPage } from './features/menu/menu.page';
import { AboutPage } from './features/about/about.page';
import { ContactPage } from './features/contact/contact.page';
import { CheckoutPage } from './features/checkout/checkout.page';

import { AdminLoginPage } from './features/admin/admin-login.page';
import { AdminShellPage } from './features/admin/admin-shell.page';
import { AdminOrdersPage } from './features/admin/orders.page';
import { AdminProductsPage } from './features/admin/products.page';
import { AdminCategoriesPage } from './features/admin/categories.page';
import { AdminOrderDetailPage } from './features/admin/order-detail.page';

import { CollectionPage } from './features/collection/collection.page';

export const routes: Routes = [
  { path: '', component: HomePage },

  // Public collections (showcase pages)
  {
    path: 'pastry',
    component: CollectionPage,
    data: {
      kicker: 'Pastry shop',
      title: 'Cakes & Pastries',
      subtitle: 'Elegant classics, seasonal specials and small bites.',
      heroImage: 'assets/images/hero-home.jpg',
      intro:
        'Our pastry counter changes with the seasons, but the goal stays the same: balanced sweetness, fresh ingredients, and a beautiful finish.',
      tiles: [
        {
          title: 'Cakes',
          description: 'Signature cakes, slices and celebration favorites.',
          image: 'assets/images/cat-pastry.jpg',
          link: '/pastry/cakes',
        },
        {
          title: 'Pastries',
          description: 'Croissants, danishes, mille-feuille and more.',
          image: 'assets/images/cat-pastry-2.jpg',
          link: '/pastry/pastries',
        },
        {
          title: 'Cookies & Bites',
          description: 'Butter cookies, bars, mini treats and assortments.',
          image: 'assets/images/cat-cookies.jpg',
          link: '/pastry/cookies',
        },
        {
          title: 'Cupcakes',
          description: 'Small, fun, and perfect for gifting.',
          image: 'assets/images/cat-cupcakes.jpg',
          link: '/pastry/cupcakes',
        },
      ],
    },
  },
  {
    path: 'breads-pizzas',
    component: CollectionPage,
    data: {
      kicker: 'Baked daily',
      title: 'Breads & Pizzas',
      subtitle: 'Handmade dough, long fermentation, big flavor.',
      heroImage: 'assets/images/hero-breads.jpg',
      intro:
        'From crusty artisan loaves to party-ready pizzas, everything starts with our dough. Fermented slowly for taste and texture.',
      tiles: [
        {
          title: 'Artisan Breads',
          description: 'Sourdough, baguettes and rustic loaves.',
          image: 'assets/images/cat-bread.jpg',
          link: '/breads-pizzas/breads',
        },
        {
          title: 'Pizzas',
          description: 'Classic slices, family trays and specials.',
          image: 'assets/images/cat-pizza.jpg',
          link: '/breads-pizzas/pizzas',
        },
        {
          title: 'Focaccia',
          description: 'Olive oil, herbs, and seasonal toppings.',
          image: 'assets/images/cat-focaccia.jpg',
          link: '/breads-pizzas/focaccia',
        },
        {
          title: 'Party Trays',
          description: 'Mini pizzas, breads and mixed trays.',
          image: 'assets/images/cat-trays.jpg',
          link: '/breads-pizzas/trays',
        },
      ],
    },
  },
  {
    path: 'custom-cakes',
    component: CollectionPage,
    data: {
      kicker: 'Made to order',
      title: 'Custom Cakes',
      subtitle: 'Designed for your moment — elegant, personal, unforgettable.',
      heroImage: 'assets/images/hero-custom.jpg',
      intro:
        'Tell us your theme, serving size, flavors and dietary needs. We’ll propose a design and confirm the order details.',
      tiles: [
        {
          title: 'Wedding Cakes',
          description: 'Tiered cakes, modern finishes and floral designs.',
          image: 'assets/images/cat-wedding.jpg',
          link: '/custom-cakes/wedding',
        },
        {
          title: 'Religious Cakes',
          description: 'Special designs for meaningful celebrations.',
          image: 'assets/images/cat-religious.jpg',
          link: '/custom-cakes/religious',
        },
        {
          title: 'Kids Birthdays',
          description: 'Fun themes, colors and characters.',
          image: 'assets/images/cat-kids.jpg',
          link: '/custom-cakes/kids',
        },
        {
          title: 'Special Occasions',
          description: 'Anniversaries, graduations, corporate events.',
          image: 'assets/images/cat-occasion.jpg',
          link: '/custom-cakes/occasions',
        },
      ],
    },
  },

  // Basic pages
  { path: 'menu', component: MenuPage },
  { path: 'about', component: AboutPage },
  { path: 'contact', component: ContactPage },
  { path: 'checkout', component: CheckoutPage },

  // Admin
  { path: 'admin/login', component: AdminLoginPage },
  {
    path: 'admin',
    component: AdminShellPage,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'orders' },
      { path: 'orders', component: AdminOrdersPage },
      { path: 'orders/:id', component: AdminOrderDetailPage },
      { path: 'products', component: AdminProductsPage },
      { path: 'categories', component: AdminCategoriesPage },
    ],
  },

  { path: '**', redirectTo: '' },
];
