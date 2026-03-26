# VELURA — Contemporary Fashion E-Commerce

A modern clothing e-commerce website built with **Next.js 14**, **Tailwind CSS**, and **TypeScript**.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square)

##  Features

- **Home Page** — Hero section, featured products, promo banner
- **Shop Page** — All products with category filter & sort
- **Product Detail** — Large images, size selector, add to cart
- **Cart System** — localStorage-powered cart with quantity controls
- **Checkout** — Mock checkout UI with order confirmation
- **Login / Register** — Frontend-only auth (no backend)
- **User Profile** — Account info, order history, stats
- **Admin Panel** — Add products (updates in memory)

##  Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   ├── providers.tsx       # Context providers wrapper
│   ├── globals.css         # Global styles
│   ├── shop/page.tsx       # Shop page
│   ├── product/[id]/page.tsx  # Product detail
│   ├── cart/page.tsx       # Cart page
│   ├── checkout/page.tsx   # Checkout page
│   ├── login/page.tsx      # Login page
│   ├── register/page.tsx   # Register page
│   ├── profile/page.tsx    # User profile
│   └── admin/page.tsx      # Admin panel
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Responsive navigation
│   │   └── Footer.tsx      # Site footer
│   ├── ProductCard.tsx     # Product card component
│   └── ProductGrid.tsx     # Responsive grid
├── context/
│   ├── CartContext.tsx      # Cart state management
│   ├── AuthContext.tsx      # Auth state management
│   ├── ProductContext.tsx   # Product data management
│   └── ToastContext.tsx     # Toast notifications
├── data/
│   └── products.json       # Product catalog data
├── types/
│   └── index.ts            # TypeScript interfaces
└── README.md
```
