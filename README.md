# Art with Love

A handcrafted art & gifts e-commerce platform built for a Lebanese artist. Every piece is hand-painted — no prints, no mass production.

---

## Website Preview

![Art with Love — Full Page](docs/preview.png)

> Live site: [charbelbarakat9988.github.io/artwithlove](https://charbelbarakat9988.github.io/artwithlove)

---

## What This Project Is

**Art with Love** is a full-stack e-commerce website for a handmade art studio based in Lebanon. It includes:

- A **landing page** (`index.html`) — static, no dependencies, deployable anywhere
- A **Next.js shop** (`/shop`) — full e-commerce with cart, wishlist, checkout, custom orders, and an admin dashboard

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend (landing) | HTML, Tailwind CSS (CDN), Google Fonts |
| Frontend (shop) | Next.js 14, React 18, TypeScript |
| Styling | Tailwind CSS, custom CSS variables |
| State management | Zustand |
| Forms | React Hook Form + Zod |
| Database | PostgreSQL via Prisma ORM |
| Auth | NextAuth.js (credentials) |
| Icons | Lucide React |

---

## Features

### Storefront
- Hero section with dynamic headline and CTA
- Collections grid (Coasters, Wooden Trays, Gift Boxes, Canvas Art, etc.)
- Featured products with sale badges
- Custom order request form
- Process steps walkthrough
- About the studio section
- Customer testimonials
- Newsletter signup
- Announcement bar with promo text

### Shop
- Product listing with filters by category, price, and availability
- Product detail page with image gallery
- Cart (persisted via Zustand)
- Wishlist (persisted via Zustand)
- Checkout with customer info and address
- Custom order form (commission a one-of-a-kind piece)

### Admin Dashboard (`/admin`)
- Secure login (NextAuth)
- Dashboard with stats: products, orders, custom orders, subscribers
- Product management — create, edit, delete, toggle featured/active/sale
- Category management
- Order management with status updates (Pending → Confirmed → Shipped → Delivered)
- Custom order pipeline (Pending → Reviewing → Quoted → In Progress → Completed)
- Homepage settings editor (hero text, about text, CTA labels)
- Newsletter subscriber list
- Image upload support (Cloudinary-ready)

---

## Database Schema (Prisma + PostgreSQL)

```
User            — admin accounts with role (ADMIN / SUPER_ADMIN)
Category        — product categories with slug and sort order
Product         — products with price, sale price, images[], stock, featured/active flags
Order           — customer orders with line items and status lifecycle
OrderItem       — individual line items tied to Order and Product
CustomOrder     — commission requests with budget, deadline, reference image
Testimonial     — customer reviews shown on the homepage
HomepageSettings — editable hero/about/CTA copy managed from the admin
NewsletterSubscriber — email list collected from the newsletter section
```

---

## Project Structure

```
artwithlove/
├── index.html          # Static landing page (served via serve.mjs)
├── serve.mjs           # Local static server (node serve.mjs → localhost:3000)
├── screenshot.mjs      # Puppeteer screenshot helper
├── docs/               # README assets
└── shop/               # Next.js full-stack app
    ├── prisma/
    │   ├── schema.prisma
    │   └── seed.ts
    └── src/
        ├── app/        # Next.js App Router pages
        │   ├── page.tsx          # Homepage
        │   ├── shop/             # Product listing + detail
        │   ├── collections/      # Collections pages
        │   ├── cart/
        │   ├── wishlist/
        │   ├── checkout/
        │   ├── custom-orders/
        │   ├── about/
        │   ├── contact/
        │   └── admin/            # Protected admin panel
        ├── components/
        │   ├── home/             # Landing page sections
        │   ├── shop/             # Product cards, filters
        │   ├── admin/            # Dashboard UI
        │   ├── layout/           # Navbar, Footer
        │   └── ui/               # Button, Input, Badge, Spinner
        ├── lib/                  # Prisma client, auth config, utils
        ├── store/                # Zustand stores (cart, wishlist)
        └── types/                # Shared TypeScript types
```

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/charbelbarakat9988/artwithlove.git
cd artwithlove
```

### 2. Run the static landing page

```bash
node serve.mjs
# → http://localhost:3000
```

### 3. Run the Next.js shop

```bash
cd shop
npm install
```

Create a `.env` file in `shop/`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/artwithlove"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
ADMIN_EMAIL="admin@artwithlove.com"
ADMIN_PASSWORD="YourPassword"
```

Push the database schema and seed it:

```bash
npm run db:push
npm run db:seed
```

Start the dev server:

```bash
npm run dev
# → http://localhost:3000
```

---

## Deployment

The static landing page (`index.html`) is deployed via **GitHub Pages** at:
`https://charbelbarakat9988.github.io/artwithlove`

The Next.js shop requires a Node.js host (Vercel, Railway, Render) and a PostgreSQL database.

---

## Author

Built by **Charbel Barakat** — handcrafted with love from Lebanon.
