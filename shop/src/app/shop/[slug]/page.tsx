import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';
import { ProductActions } from '@/components/shop/ProductActions';
import { ProductCard } from '@/components/shop/ProductCard';
import Badge from '@/components/ui/Badge';
import { getStockStatus } from '@/lib/utils';
import type { Product } from '@/types';

interface ProductPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.name,
    description: product.description,
  };
}

async function getProduct(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });
}

async function getRelated(categoryId: string, excludeId: string): Promise<Product[]> {
  const products = await prisma.product.findMany({
    where: { categoryId, isActive: true, id: { not: excludeId } },
    include: { category: true },
    take: 4,
  });
  return products as unknown as Product[];
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug);

  if (!product || !product.isActive) {
    notFound();
  }

  const related = await getRelated(product.categoryId, product.id);
  const stockStatus = getStockStatus(product.stock);
  const typedProduct = product as unknown as Product;

  return (
    <main className="min-h-screen bg-brand-pale">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-brand-muted mb-8 uppercase tracking-widest flex-wrap">
          <Link href="/" className="hover:text-brand-rose transition-colors duration-150">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-brand-rose transition-colors duration-150">Shop</Link>
          {product.category && (
            <>
              <span>/</span>
              <Link
                href={`/collections/${product.category.slug}`}
                className="hover:text-brand-rose transition-colors duration-150"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-brand-dark truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Main 2-col layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Image gallery */}
          <div className="flex flex-col gap-3">
            {/* Main image */}
            <div className="relative aspect-square rounded-sm overflow-hidden bg-brand-blush/30">
              <img
                src={
                  product.images[0] ||
                  `https://placehold.co/700x700/fdf0f1/c9848a?text=${encodeURIComponent(product.name)}`
                }
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                {product.isFeatured && <Badge variant="bestseller" />}
                {product.isSale && <Badge variant="sale" />}
                {product.isCustom && <Badge variant="custom" />}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.images.map((img, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-20 h-20 rounded-sm overflow-hidden border-2 border-brand-blush hover:border-brand-rose transition-colors duration-150 cursor-pointer"
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product info */}
          <div className="flex flex-col gap-5">
            {/* Category badge */}
            {product.category && (
              <Link
                href={`/collections/${product.category.slug}`}
                className="text-xs text-brand-rose uppercase tracking-widest font-medium hover:text-brand-dark transition-colors duration-150 w-fit"
              >
                {product.category.name}
              </Link>
            )}

            {/* Name */}
            <h1 className="font-display text-4xl md:text-5xl text-brand-dark leading-tight">
              {product.name}
            </h1>

            {/* Stock badge */}
            <span className={`text-xs font-medium uppercase tracking-widest ${stockStatus.colorClass}`}>
              {stockStatus.label}
              {product.stock > 0 && product.stock < 5 && ` · Only ${product.stock} left`}
            </span>

            {/* Description */}
            <p className="text-brand-muted leading-relaxed text-[0.95rem]">
              {product.description}
            </p>

            {/* Details */}
            {product.details && (
              <div className="border-t border-brand-blush pt-4">
                <h3 className="text-xs font-medium uppercase tracking-widest text-brand-dark mb-2">
                  Details
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed whitespace-pre-line">
                  {product.details}
                </p>
              </div>
            )}

            {/* Interactive actions (client component) */}
            <div className="border-t border-brand-blush pt-5">
              <ProductActions product={typedProduct} />
            </div>

            {/* Shipping note */}
            <p className="text-xs text-brand-muted/70 border-t border-brand-blush pt-4">
              Free shipping on orders above $50 · Handcrafted in Lebanon · Ships within 3–5 business days
            </p>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-20">
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="font-display text-3xl text-brand-dark">You May Also Like</h2>
              <Link
                href="/shop"
                className="text-xs text-brand-rose uppercase tracking-widest hover:text-brand-dark transition-colors duration-150"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
