import Link from 'next/link';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Collections — Art with Love',
  description: 'Browse all handcrafted collections from Art with Love Lebanon.',
};

export default async function CollectionsPage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: 'asc' },
    include: { _count: { select: { products: { where: { isActive: true } } } } },
  });

  return (
    <main className="min-h-screen bg-brand-pale">
      {/* Header */}
      <section className="bg-brand-cream border-b border-brand-blush">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <nav className="flex items-center gap-2 text-xs text-brand-muted mb-6 uppercase tracking-widest">
            <Link href="/" className="hover:text-brand-rose transition-colors duration-150">Home</Link>
            <span>/</span>
            <span className="text-brand-dark">Collections</span>
          </nav>
          <h1 className="font-display text-4xl md:text-5xl text-brand-dark mb-3">Our Collections</h1>
          <p className="text-brand-muted text-base leading-relaxed max-w-xl">
            Explore our curated collections of handpainted Lebanese art pieces — each one a labor of love.
          </p>
        </div>
      </section>

      {/* Collections grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {categories.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-3xl text-brand-dark mb-3">No collections yet</p>
            <p className="text-brand-muted">Check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/collections/${cat.slug}`}
                className="group relative rounded-sm overflow-hidden bg-white shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-blush/30">
                  <img
                    src={
                      cat.image ||
                      `https://placehold.co/600x450/f0d5d7/c9848a?text=${encodeURIComponent(cat.name)}`
                    }
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-brand-dark/10 to-transparent" />

                  {/* Item count pill */}
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-brand-dark text-[10px] font-medium uppercase tracking-widest px-2.5 py-1 rounded-full">
                    {cat._count.products} {cat._count.products === 1 ? 'piece' : 'pieces'}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h2 className="font-display text-2xl text-brand-dark mb-1.5 group-hover:text-brand-rose transition-colors duration-150">
                    {cat.name}
                  </h2>
                  {cat.description && (
                    <p className="text-sm text-brand-muted leading-relaxed line-clamp-2 mb-3">
                      {cat.description}
                    </p>
                  )}
                  <span className="text-xs text-brand-rose uppercase tracking-widest font-medium group-hover:text-brand-dark transition-colors duration-150">
                    Explore Collection →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
