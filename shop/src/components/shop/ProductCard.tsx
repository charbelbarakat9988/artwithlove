'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Sparkles } from 'lucide-react';
import type { Product } from '@/types';
import { cn, formatPrice, getStockStatus } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import Badge from '@/components/ui/Badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const wishlisted = useWishlistStore((s) => s.isWishlisted(product.id));
  const stockStatus = getStockStatus(product.stock);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  const effectivePrice = product.salePrice ?? product.price;
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock < 5;

  return (
    <div
      className={cn(
        'group relative bg-white rounded-sm overflow-hidden',
        'shadow-card hover:-translate-y-1.5',
        'transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
        isHovered ? 'shadow-card-hover' : ''
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <Link href={`/shop/${product.slug}`} className="block relative aspect-square overflow-hidden">
        <img
          src={
            product.images[0] ||
            `https://placehold.co/480x480/fdf0f1/c9848a?text=${encodeURIComponent(product.name)}`
          }
          alt={product.name}
          className={cn(
            'w-full h-full object-cover',
            'transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
            isHovered ? 'scale-105' : 'scale-100'
          )}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges top-left */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isFeatured && <Badge variant="bestseller" />}
          {product.isSale && <Badge variant="sale" />}
          {product.isCustom && <Badge variant="custom" />}
        </div>

        {/* Wishlist button top-right */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center',
            'bg-white/90 backdrop-blur-sm',
            'transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
            'opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0',
            'hover:scale-110 active:scale-95',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-1'
          )}
        >
          <Heart
            size={14}
            className={cn(
              'transition-colors duration-150',
              wishlisted ? 'fill-red-500 text-red-500' : 'text-brand-muted'
            )}
          />
        </button>
      </Link>

      {/* Card body */}
      <div className="p-4 flex flex-col gap-2">
        {/* Category */}
        {product.category && (
          <p className="text-[10px] uppercase tracking-widest text-brand-rose font-medium">
            {product.category.name}
          </p>
        )}

        {/* Name */}
        <Link href={`/shop/${product.slug}`}>
          <h3 className="font-display text-lg text-brand-dark leading-snug hover:text-brand-rose transition-colors duration-150">
            {product.name}
          </h3>
        </Link>

        {/* Short description */}
        {product.description && (
          <p className="text-xs text-brand-muted leading-relaxed line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Stock status */}
        <div className="flex items-center gap-1.5">
          <span className={cn('text-[10px] font-medium uppercase tracking-wider', stockStatus.colorClass)}>
            {stockStatus.label}
          </span>
          {isLowStock && (
            <span className="text-[10px] text-amber-500">· Only {product.stock} left</span>
          )}
        </div>

        {/* Price row */}
        <div className="flex items-center gap-2 mt-0.5">
          <span className="font-display text-lg font-semibold text-brand-dark">
            {formatPrice(effectivePrice)}
          </span>
          {product.salePrice != null && product.price > product.salePrice && (
            <span className="text-sm text-brand-muted line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* CTA button */}
        {product.isCustom ? (
          <Link
            href="/custom-orders"
            className={cn(
              'mt-1 flex items-center justify-center gap-2 px-4 py-2.5',
              'rounded-sm border border-brand-dark text-brand-dark',
              'text-xs font-medium uppercase tracking-widest',
              'transition-[background-color,color] duration-150',
              'hover:bg-brand-dark hover:text-brand-cream',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-1',
              'active:scale-[0.98]'
            )}
          >
            <Sparkles size={12} />
            Order Now
          </Link>
        ) : (
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={cn(
              'mt-1 flex items-center justify-center gap-2 px-4 py-2.5',
              'rounded-sm text-xs font-medium uppercase tracking-widest',
              'transition-[background-color,color,transform] duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-1',
              isOutOfStock
                ? 'bg-brand-blush/50 text-brand-muted cursor-not-allowed'
                : 'bg-brand-rose text-white hover:bg-brand-dark active:scale-[0.98]'
            )}
          >
            <ShoppingBag size={12} />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        )}
      </div>
    </div>
  );
}
