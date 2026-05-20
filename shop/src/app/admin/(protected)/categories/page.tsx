'use client';

import { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AdminHeader from '@/components/admin/AdminHeader';
import CategoryForm from '@/components/admin/CategoryForm';
import type { Category } from '@/types';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch('/api/categories');
    const data = await res.json();
    setCategories(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category? This cannot be undone.')) return;
    setDeleting(id);
    await fetch(`/api/categories/${id}`, { method: 'DELETE' });
    setDeleting(null);
    load();
  };

  const openEdit = (cat: Category) => { setEditing(cat); setShowForm(true); };
  const openNew = () => { setEditing(null); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditing(null); load(); };

  return (
    <div className="p-8">
      <AdminHeader title="Categories" subtitle="Manage product categories" />
      <div className="flex justify-end mb-6">
        <button onClick={openNew}
          className="flex items-center gap-2 bg-brand-dark text-brand-cream text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm hover:bg-brand-rose transition-colors">
          <Plus size={14} /> Add Category
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <h2 className="font-semibold text-brand-dark mb-5">{editing ? 'Edit Category' : 'New Category'}</h2>
            <CategoryForm category={editing ?? undefined} onSuccess={closeForm} />
            <button onClick={() => setShowForm(false)}
              className="mt-3 w-full text-sm text-brand-muted hover:text-brand-rose transition-colors">Cancel</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Name', 'Slug', 'Products', 'Sort Order', 'Actions'].map(h => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr><td colSpan={5} className="px-5 py-10 text-center text-brand-muted">Loading...</td></tr>
            ) : categories.length === 0 ? (
              <tr><td colSpan={5} className="px-5 py-10 text-center text-brand-muted">No categories yet.</td></tr>
            ) : categories.map(cat => (
              <tr key={cat.id} className="hover:bg-gray-50/50">
                <td className="px-5 py-4 font-medium text-brand-dark">{cat.name}</td>
                <td className="px-5 py-4 text-brand-muted font-mono text-xs">{cat.slug}</td>
                <td className="px-5 py-4 text-brand-muted">{(cat as any)._count?.products ?? '—'}</td>
                <td className="px-5 py-4 text-brand-muted">{cat.sortOrder}</td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(cat)}
                      className="p-1.5 rounded hover:bg-brand-pale text-brand-muted hover:text-brand-rose transition-colors">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => handleDelete(cat.id)} disabled={deleting === cat.id}
                      className="p-1.5 rounded hover:bg-red-50 text-brand-muted hover:text-red-500 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
