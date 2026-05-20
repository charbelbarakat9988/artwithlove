'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminHeader from '@/components/admin/AdminHeader';
import ProductForm from '@/components/admin/ProductForm';
import type { Category, Product } from '@/types';

export default function EditProductPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`/api/products/${id}`).then(r => r.json()),
      fetch('/api/categories').then(r => r.json()),
    ]).then(([prod, cats]) => {
      setProduct(prod);
      if (Array.isArray(cats)) setCategories(cats);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="p-8 text-brand-muted">Loading...</div>;
  if (!product) return <div className="p-8 text-brand-muted">Product not found.</div>;

  return (
    <div className="p-8">
      <AdminHeader title={`Edit: ${product.name}`} subtitle="Update product details" />
      <div className="max-w-2xl">
        <ProductForm product={product} categories={categories} onSuccess={() => router.push('/admin/products')} />
      </div>
    </div>
  );
}
