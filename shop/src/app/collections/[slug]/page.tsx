import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';
import { ProductCard } from '@/components/shop/ProductCard';
import type { Product } from '@/types';

interface CollectionPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const cat = await prisma.category.findUnique({ where: { slug: params.slug } });
  if (!cat) return { title: 'Collection Not Found' };
  return {
    title: `${cat.name} — Art with Love`,
    description: cat.description ?? `Explore our ${cat.name} collection.`,
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
    include: { _count: { select: { products: { where: { isActive: true } } } } },
  });

  if (!category) notFound();

  const products = await prisma.product.findMany({
    where: { categoryId: category.id, isActive: true },
    orderBy: { createdAt: 'desc' },
    include: { category: true },
  });

  const typedProducts = products as unknown as Product[];

  return (
    <main className="min-h-screen bg-brand-pale">
      {/* Header */}
      <section className="bg-brand-cream border-b border-brand-blush">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-brand-muted mb-6 uppercase tracking-widest flex-wrap">
            <Link href="/" className="hover:text-brand-rose transition-colors duration-150">Home</Link>
            <span>/</span>
            <Link href="/collections" className="hover:text-brand-rose transition-colors duration-150">Collections</Link>
            <span>/</span>
            <span className="text-brand-dark">{category.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl md:text-5xl text-brand-dark mb-3">
                {category.name}
              </h1>
              {category.description && (
                <p className="text-brand-muted text-base leading-relaxed max-w-xl">
                  {category.description}
                </p>
              )}
            </div>
            <p className="text-xs text-brand-muted uppercase tracking-widest shrink-0">
              {category._count.products} {category._count.products === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {typedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-display text-3xl text-brand-dark mb-3">No pieces yet</p>
            <p className="text-brand-muted text-sm mb-8">
              This collection is coming soon. Browse our other collections in the meantime.
            </p>
            <Link
              href="/collections"
              className="px-6 py-3 rounded-sm bg-brand-rose text-white text-xs font-medium uppercase tracking-widest hover:bg-brand-dark transition-colors duration-150"
            >
              All Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {typedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
