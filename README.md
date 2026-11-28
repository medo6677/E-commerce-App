<div align="center">

# 🛒 FreshCart — Modern E-Commerce Storefront

**A full-featured, production-ready e-commerce web application built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.**

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/NextAuth.js-v4-7C3AED?style=for-the-badge" alt="NextAuth v4" />
  <img src="https://img.shields.io/badge/Motion-14-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Motion" />
</p>

<p>
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-deploy-on-vercel">Deployment</a>
</p>

</div>

---

## ✨ Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🛍️ Storefront &amp; Discovery</h3>
      <ul>
        <li><strong>Dynamic Home Page:</strong> Hero slider, benefits strip, category carousel, deal banners, and featured products.</li>
        <li><strong>Smart Filtering &amp; Search:</strong> Filter by categories, brands, price range, sorting, and debounced keyword search with pagination.</li>
        <li><strong>Categories &amp; Brands:</strong> Hierarchical browsing (<code>Categories → Subcategories → Products</code>) and dedicated brand pages.</li>
        <li><strong>Rich Product Details:</strong> Multi-image gallery slider, specs &amp; reviews tabs, stock indicators, one-click share link, and related products carousel.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🔐 Cart, Checkout &amp; Auth</h3>
      <ul>
        <li><strong>Real-Time Cart &amp; Wishlist:</strong> Context-synced state across all pages with instant toast feedback (Sileo).</li>
        <li><strong>Flexible Checkout:</strong> Cash on Delivery and Online Payment with saved shipping addresses.</li>
        <li><strong>Orders &amp; Profile:</strong> Track past orders (<code>/allorders</code>), manage addresses, update profile info, and change password.</li>
        <li><strong>Complete Auth Flow:</strong> Sign in, register, 3-step forgot password (Email → OTP → Reset), and route protection via <code>proxy.ts</code>.</li>
      </ul>
    </td>
  </tr>
</table>

### ⚡ Performance, Resilience & SEO

- **Next.js 16 Cache Components:** Uses `"use cache"` and `cacheLife` profiles (`hours` for categories/brands, `minutes` for product lists/details) with `partialPrefetching`.
- **Offline-Aware UX:** Powered by `experimental.useOffline` and a custom animated `OfflineBanner` that detects connectivity drops and retries pending requests automatically on reconnect.
- **Smooth Motion:** Scroll-triggered section reveals (`ScrollReveal`) and tactile spring micro-interactions on action buttons using `motion/react`.
- **Route-Level Loading Skeletons & 404:** Matching skeleton UIs for routes plus a custom SVG-illustrated `404` page.
- **Dynamic SEO Metadata:** `generateMetadata` for products, categories, subcategories, and brands using a unified `%s | FreshCart` title template.

---

## 🧰 Tech Stack

| Category | Technology |
|---|---|
| **Framework** | Next.js 16 (`App Router`, `Turbopack`, `Cache Components`) |
| **UI Library** | React 19, Shadcn UI (`radix-ui`), Lucide React |
| **Styling** | Tailwind CSS v4, `tw-animate-css` |
| **Forms & Validation** | React Hook Form, Zod, `@hookform/resolvers` |
| **Authentication** | NextAuth.js v4 (`Credentials` + JWT) |
| **Animations & Sliders** | Motion (`motion/react`), Swiper |
| **Notifications** | Sileo |

---

## 🗺️ Architecture

```mermaid
flowchart LR
    U[Browser / Client] --> P[proxy.ts Route Guard]
    P --> App[Next.js 16 App Router]
    App --> SC[Server Components + 'use cache']
    App --> SA[Server Actions]
    SC --> API[(Route E-Commerce REST API)]
    SA --> API
    U --> Ctx[Cart & Wishlist Context]
    Ctx --> SA
```

### Project Structure

```text
src/
├── app/
│   ├── (auth)/              # /login, /register, /forget-password
│   ├── (pages)/             # /products, /categories, /brands, /cart, /wishlist, /checkout, /profile, /allorders
│   ├── actions/             # Server Actions (cart, wishlist, checkout, profile, orders, password reset)
│   ├── api/auth/            # NextAuth [...nextauth] route handler
│   ├── layout.tsx           # Root layout, providers, navbar, footer, offline banner
│   ├── loading.tsx          # Global loading screen
│   ├── not-found.tsx        # Custom 404 page
│   └── page.tsx             # Home page
├── components/              # Modular UI & feature components
├── context/                 # CartContext & WishlistContext providers
├── lib/                     # authOptions, getUserToken, api.ts, Zod schemas
├── services/                # Cached data services (categories, brands, products, auth)
├── types/                   # TypeScript interfaces
└── proxy.ts                 # Authentication & protected-route middleware
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/e-commerce-store.git
cd e-commerce-store
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key

API_BASE_URL=https://ecommerce.routemisr.com/api/v1
API_BASE_URL_V2=https://ecommerce.routemisr.com/api/v2
```

> [!TIP]
> You can generate a secure `NEXTAUTH_SECRET` with:
> `npx auth secret` or `openssl rand -hex 32`

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## ▲ Deploy on Vercel

> [!IMPORTANT]
> Make sure to add the following environment variables in **Vercel → Project Settings → Environment Variables** before deploying:

| Variable | Value |
|---|---|
| `NEXTAUTH_URL` | `https://your-app.vercel.app` |
| `NEXTAUTH_SECRET` | Same secret used in production |
| `API_BASE_URL` | `https://ecommerce.routemisr.com/api/v1` |
| `API_BASE_URL_V2` | `https://ecommerce.routemisr.com/api/v2` |

---

<div align="center">
  <sub>Built with ❤️ using Next.js 16 &amp; TypeScript</sub>
</div>
