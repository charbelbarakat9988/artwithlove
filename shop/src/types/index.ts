// ─── ORDER & CUSTOM ORDER STATUSES ───────────────────────────
export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

export type CustomOrderStatus =
  | 'PENDING'
  | 'REVIEWING'
  | 'QUOTED'
  | 'ACCEPTED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'DECLINED';

// ─── CATALOG ─────────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  sortOrder: number;
  _count?: {
    products: number;
  };
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  details?: string;
  price: number;
  salePrice?: number;
  images: string[];
  stock: number;
  isCustom: boolean;
  isFeatured: boolean;
  isActive: boolean;
  isSale: boolean;
  categoryId: string;
  category?: Category;
  createdAt: Date | string;
  updatedAt: Date | string;
}

// ─── CART ────────────────────────────────────────────────────
export interface CartItem {
  product: Product;
  quantity: number;
}

// ─── ORDERS ──────────────────────────────────────────────────
export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product?: Product;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  country: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  notes?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

// ─── CUSTOM ORDERS ────────────────────────────────────────────
export interface CustomOrder {
  id: string;
  name: string;
  email: string;
  phone?: string;
  item: string;
  description: string;
  budget?: string;
  deadline?: string;
  reference?: string;
  status: CustomOrderStatus;
  adminNotes?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

// ─── CONTENT ─────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  author: string;
  city: string;
  text: string;
  rating: number;
  isActive: boolean;
  sortOrder: number;
}

export interface HomepageSettings {
  id: string;
  announcementText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  aboutTitle: string;
  aboutBody: string;
  customOrderTitle: string;
  customOrderBody: string;
}
