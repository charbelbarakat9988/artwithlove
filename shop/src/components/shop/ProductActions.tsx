'use client';

import { useState } from 'react';
import { Heart, ShoppingBag, Minus, Plus, Share2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { Product } from '@/types';
import { cn, formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';

interface ProductActionsProps {
  product: Product;
}

export function ProductActions({ product }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const wishlisted = useWishlistStore((s) => s.isWishlisted(product.id));

  const isOutOfStock = product.stock <= 0;
  const maxQty = Math.min(product.stock, 10);

  const handleDecrement = () => setQuantity((q) => Math.max(1, q - 1));
  const handleIncrement = () => setQuantity((q) => Math.min(maxQty, q + 1));

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleShare = async () => {
    try {
      await navigator.share({ title: product.name, url: window.location.href });
    } catch {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="font-display text-3xl text-brand-dark">
          {formatPrice(product.salePrice ?? product.price)}
        </span>
        {product.salePrice != null && product.price > product.salePrice && (
          <span className="text-lg text-brand-muted line-through">
            {formatPrice(product.price)}
          </span>
        )}
      </div>

      {/* Quantity selector */}
      {!product.isCustom && !isOutOfStock && (
        <div className="flex items-center gap-0">
          <button
            onClick={handleDecrement}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className={cn(
              'w-10 h-10 flex items-center justify-center border border-brand-blush rounded-sm',
              'text-brand-dark hover:border-brand-rose hover:text-brand-rose',
              'transition-colors duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-1',
              'active:scale-95',
              quantity <= 1 ? 'opacity-40 cursor-not-allowed' : ''
            )}
          >
            <Minus size={14} />
          </button>
          <span className="w-12 text-center text-sm font-medium text-brand-dark border-y border-brand-blush h-10 flex items-center justify-center">
            {quantity}
          </span>
          <button
            onClick={handleIncrement}
            disabled={quantity >= maxQty}
            aria-label="Increase quantity"
            className={cn(
              'w-10 h-10 flex items-center justify-center border border-brand-blush rounded-sm',
              'text-brand-dark hover:border-brand-rose hover:text-brand-rose',
              'transition-colors duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-1',
              'active:scale-95',
              quantity >= maxQty ? 'opacity-40 cursor-not-allowed' : ''
            )}
          >
            <Plus size={14} />
          </button>
          <span className="ml-4 text-xs text-brand-muted">
            {product.stock < 5 ? `Only ${product.stock} left` : `${product.stock} in stock`}
          </span>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        {product.isCustom ? (
          <Link
            href="/custom-orders"
            className={cn(
              'flex-1 flex items-center justify-center gap-2 px-6 py-3.5',
              'rounded-sm bg-brand-dark text-brand-cream',
              'text-xs font-medium uppercase tracking-widest',
              'hover:bg-brand-rose',
              'transition-[background-color] duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2'
            )}
          >
            <Sparkles size={14} />
            Request Custom Order
          </Link>
        ) : (
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 px-6 py-3.5',
              'rounded-sm text-xs font-medium uppercase tracking-widest',
              'transition-[background-color,transform] duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-2',
              'active:scale-[0.99]',
              isOutOfStock
                ? 'bg-brand-blush/50 text-brand-muted cursor-not-allowed'
                : added
                ? 'bg-brand-sage text-white'
                : 'bg-brand-rose text-white hover:bg-brand-dark'
            )}
          >
            <ShoppingBag size={14} />
            {isOutOfStock ? 'Out of Stock' : added ? 'Added!' : 'Add to Cart'}
          </button>
        )}

        {/* Wishlist */}
        <button
          onClick={() => toggleItem(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'w-12 h-12 flex items-center justify-center rounded-sm border',
            'transition-[border-color,background-color,transform] duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-1',
            'hover:scale-105 active:scale-95',
            wishlisted
              ? 'border-red-300 bg-red-50 text-red-500'
              : 'border-brand-blush text-brand-muted hover:border-brand-rose hover:text-brand-rose'
          )}
        >
          <Heart size={16} className={wishlisted ? 'fill-red-500' : ''} />
        </button>

        {/* Share */}
        <button
          onClick={handleShare}
          aria-label="Share product"
          className={cn(
            'w-12 h-12 flex items-center justify-center rounded-sm border border-brand-blush',
            'text-brand-muted hover:border-brand-rose hover:text-brand-rose',
            'transition-[border-color,color,transform] duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-1',
            'hover:scale-105 active:scale-95'
          )}
        >
          <Share2 size={16} />
        </button>
      </div>
    </div>
  );
}
