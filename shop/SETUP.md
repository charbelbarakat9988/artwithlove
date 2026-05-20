# Art with Love — Setup Guide

## Prerequisites
- Node.js 18+
- PostgreSQL (local or hosted, e.g. Supabase, Neon, Railway)
- npm

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env.local
```
Edit `.env.local`:
- `DATABASE_URL` — your PostgreSQL connection string
- `NEXTAUTH_SECRET` — run `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` to generate
- `NEXTAUTH_URL` — `http://localhost:3000` for local dev
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — your desired admin credentials

### 3. Set up database
```bash
# Push schema to database
npm run db:push

# Seed with initial data (categories, products, admin user)
npm run db:seed
```

### 4. Run development server
```bash
npm run dev
```
Visit http://localhost:3000

Admin panel: http://localhost:3000/admin/login
Default credentials: see .env.local (ADMIN_EMAIL / ADMIN_PASSWORD)

---

## Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home page
│   ├── shop/               # Shop + product detail
│   ├── collections/        # Collections grid + detail
│   ├── custom-orders/      # Custom order request form
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── cart/               # Shopping cart
│   ├── wishlist/           # Wishlist
│   ├── checkout/           # Checkout
│   ├── admin/              # Admin dashboard (protected)
│   └── api/                # REST API routes
├── components/
│   ├── layout/             # Navbar, Footer, AnnouncementBar
│   ├── home/               # Home page sections
│   ├── shop/               # ProductCard, Filters, etc.
│   ├── admin/              # Admin UI components
│   └── ui/                 # Button, Badge, Input, Spinner
├── lib/
│   ├── prisma.ts           # Prisma client singleton
│   ├── auth.ts             # NextAuth config
│   └── utils.ts            # cn(), formatPrice(), etc.
├── store/
│   ├── cartStore.ts        # Zustand cart (persisted)
│   └── wishlistStore.ts    # Zustand wishlist (persisted)
└── types/
    └── index.ts            # Shared TypeScript types
```

## Admin Features
- **Products**: Add/edit/delete with image upload, pricing, stock
- **Categories**: Manage product categories
- **Orders**: View and update order status
- **Custom Orders**: Manage custom painting requests
- **Settings**: Edit homepage content (hero, about, CTA text)
- **Testimonials**: Add/edit/delete customer reviews

## Image Uploads
Images are uploaded to `/public/uploads/` locally.
For production, set up Cloudinary environment variables.

## Database Management
```bash
npm run db:studio      # Prisma Studio GUI
npm run db:reset       # Reset + re-seed (destructive!)
npm run db:migrate     # Run migrations
```
