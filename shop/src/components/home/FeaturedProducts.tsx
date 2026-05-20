'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Product } from '@/types';
import { ProductCard } from '@/components/shop/ProductCard';

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="bg-white py-20 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-[0.6rem] font-sans font-semibold uppercase tracking-[0.2em] text-brand-rose mb-2">
              Curated for You
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-brand-dark">
              Featured{' '}
              <em className="text-brand-rose italic">Pieces</em>
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wider font-medium text-brand-muted hover:text-brand-rose transition-colors duration-200 group"
          >
            View All Products
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="font-sans text-sm font-light text-brand-muted">
              No featured pieces yet — check back soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
