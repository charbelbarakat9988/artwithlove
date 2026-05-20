'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';

const schema = z.object({
  customerName:  z.string().min(2, 'Full name is required'),
  customerEmail: z.string().email('Valid email required'),
  customerPhone: z.string().min(6, 'Phone number required'),
  addressLine1:  z.string().min(5, 'Address is required'),
  addressLine2:  z.string().optional(),
  city:          z.string().min(2, 'City is required'),
  notes:         z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clearCart } = useCartStore();
  const [success, setSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const shipping = total > 50 ? 0 : 5;
  const grandTotal = total + shipping;

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  if (items.length === 0 && !success) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <p className="font-display text-3xl text-brand-dark mb-3">Your cart is empty</p>
        <p className="text-sm text-brand-muted mb-6">Add some pieces before checking out.</p>
        <button onClick={() => router.push('/shop')}
          className="bg-brand-dark text-brand-cream text-xs uppercase tracking-widest px-8 py-3 rounded-sm hover:bg-brand-rose transition-colors">
          Browse Shop
        </button>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <CheckCircle2 size={56} className="text-brand-sage mb-4" />
        <h2 className="font-display text-4xl font-light text-brand-dark mb-3">Order Placed!</h2>
        <p className="text-sm text-brand-muted mb-2">Your order number: <span className="font-semibold text-brand-rose">{success}</span></p>
        <p className="text-sm text-brand-muted mb-8">We'll contact you shortly to confirm your order.</p>
        <button onClick={() => router.push('/shop')}
          className="bg-brand-dark text-brand-cream text-xs uppercase tracking-widest px-8 py-3 rounded-sm hover:bg-brand-rose transition-colors">
          Continue Shopping
        </button>
      </div>
    );
  }

  const onSubmit = async (data: FormValues) => {
    setServerError(null);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          items: items.map(i => ({
            productId: i.product.id,
            name: i.product.name,
            price: i.product.salePrice ?? i.product.price,
            quantity: i.quantity,
            image: i.product.images[0] || '',
          })),
        }),
      });
      if (!res.ok) throw new Error('Failed to place order');
      const order = await res.json();
      clearCart();
      setSuccess(order.orderNumber);
    } catch {
      setServerError('Something went wrong. Please try again.');
    }
  };

  const field = (label: string, name: keyof FormValues, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-xs font-semibold text-brand-muted uppercase tracking-wide mb-1.5">{label}</label>
      <input type={type} {...register(name)} placeholder={placeholder}
        className="w-full px-4 py-3 border border-brand-blush rounded-sm text-sm text-brand-dark bg-white focus:outline-none focus:border-brand-rose transition-colors" />
      {errors[name] && <p className="mt-1 text-xs text-red-500">{errors[name]?.message as string}</p>}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl font-light text-brand-dark mb-10">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-3 space-y-5">
          <h2 className="font-semibold text-brand-dark text-sm uppercase tracking-widest mb-4">Shipping Information</h2>
          {field('Full Name *', 'customerName', 'text', 'Your full name')}
          <div className="grid grid-cols-2 gap-4">
            {field('Email *', 'customerEmail', 'email', 'you@example.com')}
            {field('Phone *', 'customerPhone', 'tel', '+961 xx xxx xxx')}
          </div>
          {field('Address *', 'addressLine1', 'text', 'Street address')}
          {field('Apartment / Floor', 'addressLine2', 'text', 'Optional')}
          {field('City *', 'city', 'text', 'Beirut')}
          <div>
            <label className="block text-xs font-semibold text-brand-muted uppercase tracking-wide mb-1.5">Order Notes</label>
            <textarea {...register('notes')} rows={3} placeholder="Any special instructions..."
              className="w-full px-4 py-3 border border-brand-blush rounded-sm text-sm text-brand-dark bg-white focus:outline-none focus:border-brand-rose transition-colors resize-none" />
          </div>

          {serverError && <p className="text-sm text-red-500">{serverError}</p>}

          <button type="submit" disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-brand-dark text-brand-cream text-xs uppercase tracking-widest py-4 rounded-sm hover:bg-brand-rose transition-colors disabled:opacity-50 focus-visible:outline-brand-rose">
            {isSubmitting && <Loader2 size={16} className="animate-spin" />}
            Place Order · {formatPrice(grandTotal)}
          </button>
        </form>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-sm border border-brand-blush p-6 sticky top-24">
            <h2 className="font-semibold text-brand-dark text-sm uppercase tracking-widest mb-5">Order Summary</h2>
            <div className="space-y-4 mb-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3">
                  <img src={product.images[0] || `https://placehold.co/80x80/fdf0f1/c9848a?text=Art`} alt={product.name}
                    className="w-16 h-16 object-cover rounded-sm flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-brand-dark leading-tight line-clamp-2">{product.name}</p>
                    <p className="text-xs text-brand-muted mt-1">Qty: {quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-brand-dark flex-shrink-0">
                    {formatPrice((product.salePrice ?? product.price) * quantity)}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-brand-blush pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-brand-muted">
                <span>Subtotal</span><span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-brand-muted">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-brand-sage">Free</span> : formatPrice(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-brand-muted">Free shipping on orders above $50</p>
              )}
              <div className="flex justify-between font-semibold text-brand-dark pt-2 border-t border-brand-blush">
                <span>Total</span><span className="text-brand-rose">{formatPrice(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
