import { Suspense } from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';
import { ProductCard } from '@/components/shop/ProductCard';
import { ShopFiltersWrapper } from '@/components/shop/ShopFiltersWrapper';
import { SpinnerPage } from '@/components/ui/Spinner';
import type { Product, Category } from '@/types';

interface ShopPageProps {
  searchParams: {
    category?: string;
    sort?: string;
    q?: string;
  };
}

async function getProducts(
  categorySlug?: string,
  sort?: string,
  query?: string
): Promise<Product[]> {
  const orderBy = (() => {
    switch (sort) {
      case 'price-asc':  return { price: 'asc' as const };
      case 'price-desc': return { price: 'desc' as const };
      case 'featured':   return { isFeatured: 'desc' as const };
      default:           return { createdAt: 'desc' as const };
    }
  })();

  const where: Record<string, unknown> = { isActive: true };

  if (categorySlug) {
    where.category = { slug: categorySlug };
  }

  if (query && query.trim()) {
    where.OR = [
      { name:        { contains: query, mode: 'insensitive' } },
      { description: { contains: query, mode: 'insensitive' } },
    ];
  }

  const products = await prisma.product.findMany({
    where,
    orderBy,
    include: { category: true },
  });

  return products as unknown as Product[];
}

async function getCategories(): Promise<Category[]> {
  const cats = await prisma.category.findMany({
    orderBy: { sortOrder: 'asc' },
  });
  return cats as unknown as Category[];
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const categorySlug = searchParams.category ?? null;
  const sort = searchParams.sort ?? 'newest';
  const query = searchParams.q ?? '';

  const [products, categories] = await Promise.all([
    getProducts(categorySlug ?? undefined, sort, query),
    getCategories(),
  ]);

  return (
    <main className="min-h-screen bg-brand-pale">
      {/* Page header */}
      <section className="bg-brand-cream border-b border-brand-blush">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-brand-muted mb-6 uppercase tracking-widest">
            <Link href="/" className="hover:text-brand-rose transition-colors duration-150">Home</Link>
            <span>/</span>
            <span className="text-brand-dark">Shop</span>
          </nav>
          <h1 className="font-display text-4xl md:text-5xl text-brand-dark mb-3">Our Shop</h1>
          <p className="text-brand-muted text-base leading-relaxed max-w-xl">
            Every piece is painted by hand with intention, care, and love. Browse our full collection of
            handcrafted Lebanese art.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <Suspense fallback={null}>
          <ShopFiltersWrapper
            categories={categories}
            selectedCategory={categorySlug}
            sortBy={sort}
            searchQuery={query}
          />
        </Suspense>

        {/* Product count */}
        <p className="mt-6 text-xs text-brand-muted uppercase tracking-widest">
          Showing {products.length} {products.length === 1 ? 'piece' : 'pieces'}
        </p>

        {/* Product grid */}
        <Suspense fallback={<SpinnerPage />}>
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <p className="font-display text-3xl text-brand-dark mb-3">No pieces found</p>
              <p className="text-brand-muted text-sm mb-8">
                Try adjusting your search or browse all categories.
              </p>
              <Link
                href="/shop"
                className="px-6 py-3 rounded-sm bg-brand-rose text-white text-xs font-medium uppercase tracking-widest hover:bg-brand-dark transition-colors duration-150"
              >
                View All
              </Link>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </Suspense>
      </div>
    </main>
  );
}
