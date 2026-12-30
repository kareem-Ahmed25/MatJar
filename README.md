# 🛒 MatJar

A modern, responsive e-commerce frontend built with Angular 22, with server-side rendering and deployment on Vercel.

**Live demo:** https://matjar-ten.vercel.app/products/all

## ✨ Features

- Browse products by category: Fashion, Electronics, Home, Sports and Books
- Product details with stock status, ratings and reviews
- Write reviews and see the product rating update
- Wishlist: add, remove, or move all items to the cart
- Shopping cart with quantity control and order summary
- Sign up and sign in dialogs
- Checkout with shipping and payment forms
- Toast notifications and page view transitions
- Responsive design for mobile and desktop

> **Note:** This is a frontend-only project. Authentication, payment and orders are simulated, and data is reset when the page is reloaded.

## 🛠 Tech Stack

- Angular 22 and TypeScript
- NgRx Signal Store and Immer
- Angular Material and CDK
- Tailwind CSS
- Angular SSR and Express
- Vercel

## 📚 Angular Topics Used

- Standalone components
- Signals, computed values and signal inputs
- Lazy loading, route parameters and view transitions
- Reactive Forms
- Content projection and custom directives
- Services and dependency injection

## ⚡ Rendering and SEO

| Pages | Render mode |
| --- | --- |
| Category pages | Prerendering (SSG) |
| Product pages | Server-Side Rendering (SSR) |
| Cart, wishlist, checkout, order success | Client-Side Rendering |

Titles, meta descriptions, Open Graph tags and canonical URLs are updated dynamically.

## 🚀 Getting Started

You need npm and a Node.js version supported by Angular 22.

```bash
git clone https://github.com/kareem-Ahmed25/MatJar.git
cd MatJar
npm install
npm start
```

Then open `http://localhost:4200`.

To build and run the SSR version:

```bash
npm run build
npm run serve:ssr:MatJar
```

Then open `http://localhost:4000`.

## 📁 Project Structure

```
src/app/
├── components/          Reusable UI components
├── directives/          Custom directives
├── layout/              Header and header actions
├── models/              TypeScript models
├── pages/               Application pages
├── services/            SEO, toast, layout and category services
├── ecommerce-store.ts   NgRx Signal Store
└── app.routes.ts        Application routes
```

## 👤 Author

**Kareem Ahmed**

- GitHub: [kareem-Ahmed25](https://github.com/kareem-Ahmed25)
- Portfolio: [kareem-career-showcase](https://kareem-career-showcase.lovable.app/)
