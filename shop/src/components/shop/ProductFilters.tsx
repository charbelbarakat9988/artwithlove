'use client';

import { Search, ChevronDown } from 'lucide-react';
import type { Category } from '@/types';
import { cn } from '@/lib/utils';

interface ProductFiltersProps {
  categories: Category[];
  selectedCategory: string | null;
  onCategoryChange: (slug: string | null) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'featured', label: 'Featured' },
];

export function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
}: ProductFiltersProps) {
  return (
    <div className="flex flex-col gap-4 md:gap-3">
      {/* Search + Sort row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search input */}
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search pieces…"
            className={cn(
              'w-full pl-9 pr-4 py-2.5 rounded-sm border border-brand-blush bg-white',
              'text-sm text-brand-dark placeholder:text-brand-muted/60',
              'focus:outline-none focus:ring-2 focus:ring-brand-rose/30 focus:border-brand-rose',
              'transition-[border-color,box-shadow] duration-150'
            )}
          />
        </div>

        {/* Sort dropdown */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className={cn(
              'appearance-none pl-4 pr-9 py-2.5 rounded-sm border border-brand-blush bg-white',
              'text-sm text-brand-dark',
              'focus:outline-none focus:ring-2 focus:ring-brand-rose/30 focus:border-brand-rose',
              'transition-[border-color,box-shadow] duration-150 cursor-pointer',
              'min-w-[180px]'
            )}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none"
          />
        </div>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange(null)}
          className={cn(
            'px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest',
            'transition-[background-color,color,border-color] duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-1',
            'active:scale-[0.97]',
            selectedCategory === null
              ? 'bg-brand-dark text-brand-cream border border-brand-dark'
              : 'border border-brand-blush text-brand-muted hover:border-brand-rose hover:text-brand-rose'
          )}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.slug)}
            className={cn(
              'px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest',
              'transition-[background-color,color,border-color] duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-1',
              'active:scale-[0.97]',
              selectedCategory === cat.slug
                ? 'bg-brand-dark text-brand-cream border border-brand-dark'
                : 'border border-brand-blush text-brand-muted hover:border-brand-rose hover:text-brand-rose'
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
