'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminHeader from '@/components/admin/AdminHeader';
import ProductForm from '@/components/admin/ProductForm';
import type { Category } from '@/types';

export default function NewProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(d => { if (Array.isArray(d)) setCategories(d); });
  }, []);

  return (
    <div className="p-8">
      <AdminHeader title="Add New Product" subtitle="Create a new product listing" />
      <div className="max-w-2xl">
        <ProductForm categories={categories} onSuccess={() => router.push('/admin/products')} />
      </div>
    </div>
  );
}
