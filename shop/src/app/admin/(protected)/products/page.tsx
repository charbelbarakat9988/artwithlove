'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AdminHeader from '@/components/admin/AdminHeader';
import DataTable from '@/components/admin/DataTable';
import { Plus, Search } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  salePrice: number | null;
  stock: number;
  isFeatured: boolean;
  isActive: boolean;
  images: string[];
  category: { name: string };
}

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products?isActive=all');
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (row: Record<string, unknown>) => {
    try {
      await fetch(`/api/products/${row.id}`, { method: 'DELETE' });
      fetchProducts();
    } catch {
      // silent
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      key: 'image',
      label: 'Image',
      render: (_: unknown, row: Record<string, unknown>) => {
        const images = row.images as string[];
        return images && images[0] ? (
          <img
            src={images[0]}
            alt={row.name as string}
            className="w-10 h-10 object-cover rounded-lg"
          />
        ) : (
          <div className="w-10 h-10 rounded-lg bg-brand-pale flex items-center justify-center">
            <span className="text-brand-rose text-xs">No img</span>
          </div>
        );
      },
    },
    { key: 'name', label: 'Name' },
    {
      key: 'category',
      label: 'Category',
      render: (_: unknown, row: Record<string, unknown>) => {
        const cat = row.category as { name: string } | null;
        return <span className="text-brand-muted">{cat?.name || '—'}</span>;
      },
    },
    {
      key: 'price',
      label: 'Price',
      render: (val: unknown) => `$${(val as number).toFixed(2)}`,
    },
    {
      key: 'stock',
      label: 'Stock',
      render: (val: unknown) => (
        <span
          className={`font-medium ${
            (val as number) === 0 ? 'text-red-500' : 'text-brand-dark'
          }`}
        >
          {val as number}
        </span>
      ),
    },
    {
      key: 'isFeatured',
      label: 'Featured',
      render: (val: unknown) =>
        val ? (
          <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-brand-pale text-brand-rose font-medium">
            Yes
          </span>
        ) : (
          <span className="text-brand-muted text-xs">No</span>
        ),
    },
    {
      key: 'isActive',
      label: 'Active',
      render: (val: unknown) =>
        val ? (
          <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700 font-medium">
            Active
          </span>
        ) : (
          <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-500 font-medium">
            Inactive
          </span>
        ),
    },
  ];

  return (
    <div>
      <AdminHeader title="Products" subtitle="Manage your product catalog" />
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-gray-200 text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-rose focus:border-transparent"
            />
          </div>
          <Link
            href="/admin/products/new"
            className="flex items-center gap-2 px-4 py-2.5 bg-brand-rose text-white rounded-lg text-sm font-medium hover:bg-brand-dark transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-2"
          >
            <Plus size={16} />
            Add New Product
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-soft p-1">
          <DataTable
            columns={columns}
            data={filtered as unknown as Record<string, unknown>[]}
            loading={loading}
            onEdit={(row) => router.push(`/admin/products/${row.id}/edit`)}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}
