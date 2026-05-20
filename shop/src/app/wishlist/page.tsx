'use client';

import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { ProductCard } from '@/components/shop/ProductCard';
import { cn } from '@/lib/utils';

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const removeItem = useWishlistStore((s) => s.removeItem);
  const addCartItem = useCartStore((s) => s.addItem);

  const handleAddAll = () => {
    items.forEach((product) => {
      if (product.stock > 0 && !product.isCustom) {
        addCartItem(product, 1);
      }
    });
  };

  const handleClearWishlist = () => {
    items.forEach((p) => removeItem(p.id));
  };

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-brand-pale flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-brand-blush/60 flex items-center justify-center mb-6">
          <Heart size={32} className="text-brand-rose" />
        </div>
        <h1 className="font-display text-4xl text-brand-dark mb-3">Your Wishlist is Empty</h1>
        <p className="text-brand-muted text-sm leading-relaxed mb-8 max-w-xs">
          Save pieces you love by clicking the heart icon on any product. Your favourites will appear here.
        </p>
        <Link
          href="/shop"
          className="px-8 py-3.5 rounded-sm bg-brand-rose text-white text-xs font-medium uppercase tracking-widest hover:bg-brand-dark transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-2"
        >
          Browse Shop
        </Link>
      </main>
    );
  }

  const availableCount = items.filter((p) => p.stock > 0 && !p.isCustom).length;

  return (
    <main className="min-h-screen bg-brand-pale">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-4xl text-brand-dark">Wishlist</h1>
            <p className="text-xs text-brand-muted uppercase tracking-widest mt-1">
              {items.length} {items.length === 1 ? 'piece' : 'pieces'} saved
            </p>
          </div>
          <div className="flex items-center gap-3">
            {availableCount > 0 && (
              <button
                onClick={handleAddAll}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-sm',
                  'bg-brand-rose text-white text-xs font-medium uppercase tracking-widest',
                  'hover:bg-brand-dark transition-colors duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-1',
                  'active:scale-[0.98]'
                )}
              >
                <ShoppingBag size={13} />
                Add All to Cart
              </button>
            )}
            <button
              onClick={handleClearWishlist}
              className={cn(
                'px-5 py-2.5 rounded-sm border border-brand-blush text-brand-muted text-xs font-medium uppercase tracking-widest',
                'hover:border-red-300 hover:text-red-500',
                'transition-[border-color,color] duration-150',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-1',
                'active:scale-[0.98]'
              )}
            >
              Clear Wishlist
            </button>
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
