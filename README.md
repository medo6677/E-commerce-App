# FreshCart — E-Commerce Store

A modern, full-featured e-commerce web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## Features

- **Home & Discovery:** Hero slider, benefits strip, shop-by-category carousel, deal banners, featured products, and scroll-reveal animations.
- **Products & Filtering:** Advanced filtering by categories, brands, price range, sorting, and keyword search with pagination.
- **Categories & Brands:** Browse categories → subcategories → products, and brand-specific product listings.
- **Product Details:** Image gallery slider, specs & reviews tabs, quantity/stock status, wishlist & cart toggles, copy-link share button, and related products carousel.
- **Cart & Wishlist:** Real-time context-synced cart and wishlist management with loading states and toast notifications.
- **Checkout & Orders:** Cash on delivery and online payment checkout with saved shipping addresses, plus an order history page (`/allorders`).
- **Authentication & Profile:** Sign in, registration, 3-step forgot-password flow (email → OTP → reset password), route protection via `proxy.ts`, and profile settings (info update, password change, saved addresses).
- **Performance & UX:**
  - **Next.js 16 Cache Components** (`"use cache"` + `cacheLife`) for categories, brands, and product data.
  - **Offline Support** (`experimental.useOffline` + `OfflineBanner` with automatic retry on reconnect).
  - **Loading Skeletons** across routes and custom **404 Not Found** page.
  - **SEO Metadata** with dynamic `generateMetadata` for products, categories, subcategories, and brands.

---

## Tech Stack

- **Framework:** Next.js 16 (`App Router`, `Turbopack`) & React 19
- **Language:** TypeScript
- **Styling & UI:** Tailwind CSS v4, Shadcn UI (`radix-ui`), Lucide React
- **Forms & Validation:** React Hook Form + Zod
- **Authentication:** NextAuth.js v4 (`Credentials` provider + JWT)
- **Animations & Carousels:** Motion (`motion/react`), Swiper
- **Notifications:** Sileo

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

API_BASE_URL=https://ecommerce.routemisr.com/api/v1
API_BASE_URL_V2=https://ecommerce.routemisr.com/api/v2
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Project Structure

```text
src/
├── app/
│   ├── (auth)/          # Login, register, forget-password
│   ├── (pages)/         # Products, categories, brands, cart, wishlist, checkout, profile, allorders
│   ├── actions/         # Server Actions (cart, wishlist, checkout, profile, orders, password reset)
│   ├── api/auth/        # NextAuth API route handler
│   ├── layout.tsx       # Root layout, providers, navbar, footer, offline banner
│   ├── loading.tsx      # Global loading screen
│   ├── not-found.tsx    # Custom 404 page
│   └── page.tsx         # Home page
├── components/          # Modular UI & feature components
├── context/             # Cart and Wishlist React Context providers
├── lib/                 # Auth options, token helper, API base URLs, Zod schemas
├── services/            # Data-fetching services (categories, brands, products, auth)
├── types/               # TypeScript interfaces and types
└── proxy.ts             # Route protection & auth redirects
```

---

## Deploying on Vercel

Add these environment variables in **Vercel → Project Settings → Environment Variables**:

- `NEXTAUTH_URL` (`https://your-app.vercel.app`)
- `NEXTAUTH_SECRET`
- `API_BASE_URL` (`https://ecommerce.routemisr.com/api/v1`)
- `API_BASE_URL_V2` (`https://ecommerce.routemisr.com/api/v2`)
