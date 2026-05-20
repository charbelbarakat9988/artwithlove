'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  sortOrder: number;
}

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  slug: z.string().min(1, 'Slug is required'),
  description: z.string().optional(),
  image: z.string().optional(),
  sortOrder: z.coerce.number().int().default(0),
});

type FormValues = z.infer<typeof schema>;

interface CategoryFormProps {
  category?: Category;
  onSuccess: () => void;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export default function CategoryForm({ category, onSuccess }: CategoryFormProps) {
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: category?.name || '',
      slug: category?.slug || '',
      description: category?.description || '',
      image: category?.image || '',
      sortOrder: category?.sortOrder || 0,
    },
  });

  const nameValue = watch('name');

  useEffect(() => {
    if (!category) {
      setValue('slug', slugify(nameValue || ''));
    }
  }, [nameValue, category, setValue]);

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setStatus(null);
    try {
      const url = category ? `/api/categories/${category.id}` : '/api/categories';
      const method = category ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          description: data.description || null,
          image: data.image || null,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to save category');
      }

      setStatus({ type: 'success', message: category ? 'Category updated!' : 'Category created!' });
      onSuccess();
    } catch (err) {
      setStatus({ type: 'error', message: (err as Error).message });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-brand-dark bg-white focus:outline-none focus:ring-2 focus:ring-brand-rose focus:border-transparent transition-shadow duration-150';
  const labelClass = 'block text-xs font-semibold text-brand-muted uppercase tracking-wide mb-1.5';
  const errorClass = 'mt-1 text-xs text-red-500';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {status && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
            status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
          }`}
        >
          {status.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          {status.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Name *</label>
          <input type="text" {...register('name')} className={inputClass} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>

        <div>
          <label className={labelClass}>Slug *</label>
          <input type="text" {...register('slug')} className={inputClass} />
          {errors.slug && <p className={errorClass}>{errors.slug.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>Description</label>
          <textarea {...register('description')} rows={2} className={inputClass} placeholder="Optional description" />
        </div>

        <div>
          <label className={labelClass}>Image URL</label>
          <input type="text" {...register('image')} className={inputClass} placeholder="https://..." />
        </div>

        <div>
          <label className={labelClass}>Sort Order</label>
          <input type="number" {...register('sortOrder')} className={inputClass} />
          {errors.sortOrder && <p className={errorClass}>{errors.sortOrder.message}</p>}
        </div>
      </div>

      <div className="flex justify-end pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="flex items-center gap-2 px-5 py-2.5 bg-brand-rose text-white rounded-lg text-sm font-medium hover:bg-brand-dark transition-colors duration-150 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-2"
        >
          {submitting && <Loader2 size={15} className="animate-spin" />}
          {category ? 'Update Category' : 'Create Category'}
        </button>
      </div>
    </form>
  );
}
