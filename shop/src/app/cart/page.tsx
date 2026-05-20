'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { cn, formatPrice } from '@/lib/utils';

const SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 5;

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const total = useCartStore((s) => s.total);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const shipping = total >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const grandTotal = total + shipping;

  const handleRemove = (productId: string) => {
    setRemovingId(productId);
    setTimeout(() => {
      removeItem(productId);
      setRemovingId(null);
    }, 200);
  };

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-brand-pale flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-brand-blush/60 flex items-center justify-center mb-6">
          <ShoppingBag size={32} className="text-brand-rose" />
        </div>
        <h1 className="font-display text-4xl text-brand-dark mb-3">Your Cart is Empty</h1>
        <p className="text-brand-muted text-sm leading-relaxed mb-8 max-w-xs">
          Looks like you haven&apos;t added anything yet. Browse our collection to find something you love.
        </p>
        <Link
          href="/shop"
          className="px-8 py-3.5 rounded-sm bg-brand-rose text-white text-xs font-medium uppercase tracking-widest hover:bg-brand-dark transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-2"
        >
          Start Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-brand-pale">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-baseline justify-between mb-8">
          <h1 className="font-display text-4xl text-brand-dark">Your Cart</h1>
          <span className="text-xs text-brand-muted uppercase tracking-widest">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map((item) => {
              const price = item.product.salePrice ?? item.product.price;
              const isRemoving = removingId === item.product.id;

              return (
                <div
                  key={item.product.id}
                  className={cn(
                    'bg-white rounded-sm shadow-card p-4 flex gap-4',
                    'transition-[opacity,transform] duration-200',
                    isRemoving ? 'opacity-0 -translate-x-2' : 'opacity-100 translate-x-0'
                  )}
                >
                  {/* Image */}
                  <Link href={`/shop/${item.product.slug}`} className="flex-shrink-0">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-sm overflow-hidden bg-brand-blush/30">
                      <img
                        src={
                          item.product.images[0] ||
                          `https://placehold.co/120x120/fdf0f1/c9848a?text=${encodeURIComponent(item.product.name)}`
                        }
                        alt={item.product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    {item.product.category && (
                      <p className="text-[10px] uppercase tracking-widest text-brand-rose mb-0.5">
                        {item.product.category.name}
                      </p>
                    )}
                    <Link href={`/shop/${item.product.slug}`}>
                      <p className="font-display text-lg text-brand-dark leading-snug hover:text-brand-rose transition-colors duration-150 truncate">
                        {item.product.name}
                      </p>
                    </Link>
                    <p className="font-display text-base text-brand-dark mt-1">
                      {formatPrice(price)}
                      {item.product.salePrice != null && item.product.price > item.product.salePrice && (
                        <span className="ml-2 text-sm text-brand-muted line-through">
                          {formatPrice(item.product.price)}
                        </span>
                      )}
                    </p>

                    {/* Quantity + remove */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-0 border border-brand-blush rounded-sm">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-brand-muted hover:text-brand-rose transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-inset"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-sm text-brand-dark font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-brand-muted hover:text-brand-rose transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-inset"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-brand-dark">
                          {formatPrice(price * item.quantity)}
                        </span>
                        <button
                          onClick={() => handleRemove(item.product.id)}
                          aria-label="Remove item"
                          className="text-brand-muted hover:text-red-500 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-1 rounded-sm p-1"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <Link
              href="/shop"
              className="text-xs text-brand-muted uppercase tracking-widest hover:text-brand-rose transition-colors duration-150 mt-2 w-fit"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-sm shadow-card p-6 sticky top-6">
              <h2 className="font-display text-2xl text-brand-dark mb-5">Order Summary</h2>

              <div className="flex flex-col gap-3 text-sm border-b border-brand-blush pb-5 mb-5">
                <div className="flex justify-between text-brand-muted">
                  <span>Subtotal</span>
                  <span className="text-brand-dark">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-brand-muted">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-brand-sage font-medium' : 'text-brand-dark'}>
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-[11px] text-brand-muted/70">
                    Add {formatPrice(SHIPPING_THRESHOLD - total)} more for free shipping
                  </p>
                )}
              </div>

              <div className="flex justify-between items-baseline mb-6">
                <span className="text-sm font-medium text-brand-dark uppercase tracking-widest">Total</span>
                <span className="font-display text-2xl text-brand-dark">{formatPrice(grandTotal)}</span>
              </div>

              <Link
                href="/checkout"
                className={cn(
                  'w-full flex items-center justify-center gap-2 px-6 py-3.5',
                  'rounded-sm bg-brand-dark text-brand-cream',
                  'text-xs font-medium uppercase tracking-widest',
                  'hover:bg-brand-rose',
                  'transition-[background-color] duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2'
                )}
              >
                Proceed to Checkout
                <ArrowRight size={14} />
              </Link>

              <p className="mt-4 text-[11px] text-center text-brand-muted/70">
                Secure checkout · Handcrafted in Lebanon
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
