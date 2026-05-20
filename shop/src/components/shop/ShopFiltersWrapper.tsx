'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import type { Category } from '@/types';
import { ProductFilters } from '@/components/shop/ProductFilters';

interface ShopFiltersWrapperProps {
  categories: Category[];
  selectedCategory: string | null;
  sortBy: string;
  searchQuery: string;
}

export function ShopFiltersWrapper({
  categories,
  selectedCategory,
  sortBy,
  searchQuery,
}: ShopFiltersWrapperProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateParam = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === '') {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      }
      router.push(`/shop?${params.toString()}`);
    },
    [router, searchParams]
  );

  return (
    <ProductFilters
      categories={categories}
      selectedCategory={selectedCategory}
      onCategoryChange={(slug) => updateParam({ category: slug })}
      sortBy={sortBy}
      onSortChange={(sort) => updateParam({ sort })}
      searchQuery={searchQuery}
      onSearchChange={(q) => updateParam({ q })}
    />
  );
}
