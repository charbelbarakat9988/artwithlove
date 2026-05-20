import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/types';

interface CollectionsGridProps {
  categories: Category[];
}

const fallbackColors = [
  'f0d5d7/c9848a',
  'fdf0f1/9a7878',
  'f0d5d7/8a9e88',
  'fdf5f0/c9848a',
  'f0d5d7/3d2b2b',
  'fdf0f1/c9848a',
];

export default function CollectionsGrid({ categories }: CollectionsGridProps) {
  return (
    <section className="bg-brand-pale py-20 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-[0.6rem] font-sans font-semibold uppercase tracking-[0.2em] text-brand-rose mb-2">
              Browse by Category
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-brand-dark">
              Shop Our{' '}
              <em className="text-brand-rose italic">Collections</em>
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wider font-medium text-brand-muted hover:text-brand-rose transition-colors duration-200 group"
          >
            View All
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => {
            const fallback = fallbackColors[i % fallbackColors.length];
            const imageUrl = cat.image ?? `https://placehold.co/600x450/${fallback}?text=${encodeURIComponent(cat.name)}`;

            return (
              <Link
                key={cat.id}
                href={`/collections/${cat.slug}`}
                className="group relative overflow-hidden rounded-sm block"
                style={{ aspectRatio: '4/3' }}
              >
                {/* Image */}
                <img
                  src={imageUrl}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.09]"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-brand-dark/15 to-transparent transition-opacity duration-300 group-hover:from-brand-dark/85" />

                {/* Color treatment */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(to top, rgba(201,132,138,0.2), transparent)',
                  }}
                />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-light text-white mb-1 leading-tight">
                      {cat.name}
                    </h3>
                    {cat._count && (
                      <p className="font-sans text-xs text-white/60 tracking-wide">
                        {cat._count.products} {cat._count.products === 1 ? 'piece' : 'pieces'}
                      </p>
                    )}
                  </div>
                  <div className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/70 group-hover:bg-brand-rose group-hover:border-brand-rose group-hover:text-white transition-[background-color,border-color,color] duration-200 flex-shrink-0">
                    <ArrowRight size={15} strokeWidth={1.5} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
