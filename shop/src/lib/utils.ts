import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS class names using clsx + tailwind-merge
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a numeric price into a USD string, e.g. 28 → "$28.00"
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Convert a string to a URL-safe slug
 * e.g. "Cedar & Culture Coaster Set" → "cedar-culture-coaster-set"
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')   // remove special characters
    .replace(/[\s_]+/g, '-')    // replace spaces/underscores with hyphens
    .replace(/^-+|-+$/g, '');   // trim leading/trailing hyphens
}

/**
 * Generate a unique order number prefixed with "AWL-"
 */
export function generateOrderNumber(): string {
  return `AWL-${Date.now()}`;
}

/**
 * Truncate a string to a given length, appending ellipsis if needed
 */
export function truncate(str: string, len: number): string {
  if (str.length <= len) return str;
  return str.slice(0, len).trimEnd() + '…';
}

export type StockStatus = {
  label: 'In Stock' | 'Low Stock' | 'Out of Stock';
  colorClass: string;
};

/**
 * Return a stock status label and Tailwind color class based on stock quantity
 */
export function getStockStatus(stock: number): StockStatus {
  if (stock <= 0) {
    return { label: 'Out of Stock', colorClass: 'text-red-500' };
  }
  if (stock <= 5) {
    return { label: 'Low Stock', colorClass: 'text-amber-500' };
  }
  return { label: 'In Stock', colorClass: 'text-brand-sage' };
}
