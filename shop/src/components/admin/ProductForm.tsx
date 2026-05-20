'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Upload, CheckCircle, AlertCircle, X } from 'lucide-react';

interface Category {
  id: string;
  name: string;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  details?: string | null;
  price: number;
  salePrice?: number | null;
  stock: number;
  images: string[];
  isCustom: boolean;
  isFeatured: boolean;
  isSale: boolean;
  isActive: boolean;
  categoryId: string;
}

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  slug: z.string().min(1, 'Slug is required'),
  categoryId: z.string().min(1, 'Category is required'),
  description: z.string().min(1, 'Description is required'),
  details: z.string().optional(),
  price: z.coerce.number().positive('Price must be positive'),
  salePrice: z.coerce.number().nonnegative().optional().or(z.literal('')),
  stock: z.coerce.number().int().nonnegative('Stock cannot be negative'),
  isCustom: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  isSale: z.boolean().default(false),
  isActive: z.boolean().default(true),
  imageUrl: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface ProductFormProps {
  product?: Product;
  categories: Category[];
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

export default function ProductForm({ product, categories, onSuccess }: ProductFormProps) {
  const [images, setImages] = useState<string[]>(product?.images || []);
  const [uploading, setUploading] = useState(false);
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
      name: product?.name || '',
      slug: product?.slug || '',
      categoryId: product?.categoryId || '',
      description: product?.description || '',
      details: product?.details || '',
      price: product?.price || 0,
      salePrice: product?.salePrice || undefined,
      stock: product?.stock || 0,
      isCustom: product?.isCustom || false,
      isFeatured: product?.isFeatured || false,
      isSale: product?.isSale || false,
      isActive: product?.isActive !== undefined ? product.isActive : true,
      imageUrl: '',
    },
  });

  const nameValue = watch('name');

  useEffect(() => {
    if (!product) {
      setValue('slug', slugify(nameValue || ''));
    }
  }, [nameValue, product, setValue]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.url) {
        setImages((prev) => [...prev, data.url]);
      }
    } catch {
      setStatus({ type: 'error', message: 'Upload failed' });
    } finally {
      setUploading(false);
    }
  };

  const addImageUrl = () => {
    const val = watch('imageUrl');
    if (val && val.trim()) {
      setImages((prev) => [...prev, val.trim()]);
      setValue('imageUrl', '');
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setStatus(null);
    try {
      const payload = {
        ...data,
        salePrice: data.salePrice || null,
        details: data.details || null,
        images,
      };
      delete (payload as Record<string, unknown>).imageUrl;

      const url = product ? `/api/products/${product.id}` : '/api/products';
      const method = product ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to save product');
      }

      setStatus({ type: 'success', message: product ? 'Product updated!' : 'Product created!' });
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {status && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
            status.type === 'success'
              ? 'bg-green-50 text-green-700'
              : 'bg-red-50 text-red-600'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          {status.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label className={labelClass}>Name *</label>
          <input type="text" {...register('name')} className={inputClass} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>

        {/* Slug */}
        <div>
          <label className={labelClass}>Slug *</label>
          <input type="text" {...register('slug')} className={inputClass} />
          {errors.slug && <p className={errorClass}>{errors.slug.message}</p>}
        </div>

        {/* Category */}
        <div>
          <label className={labelClass}>Category *</label>
          <select {...register('categoryId')} className={inputClass}>
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && <p className={errorClass}>{errors.categoryId.message}</p>}
        </div>

        {/* Price */}
        <div>
          <label className={labelClass}>Price ($) *</label>
          <input type="number" step="0.01" {...register('price')} className={inputClass} />
          {errors.price && <p className={errorClass}>{errors.price.message}</p>}
        </div>

        {/* Sale Price */}
        <div>
          <label className={labelClass}>Sale Price ($)</label>
          <input type="number" step="0.01" {...register('salePrice')} className={inputClass} placeholder="Optional" />
          {errors.salePrice && <p className={errorClass}>{errors.salePrice.message}</p>}
        </div>

        {/* Stock */}
        <div>
          <label className={labelClass}>Stock *</label>
          <input type="number" {...register('stock')} className={inputClass} />
          {errors.stock && <p className={errorClass}>{errors.stock.message}</p>}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className={labelClass}>Description *</label>
        <textarea {...register('description')} rows={4} className={inputClass} />
        {errors.description && <p className={errorClass}>{errors.description.message}</p>}
      </div>

      {/* Details */}
      <div>
        <label className={labelClass}>Details</label>
        <textarea {...register('details')} rows={3} className={inputClass} placeholder="Additional product details (optional)" />
      </div>

      {/* Images */}
      <div>
        <label className={labelClass}>Images</label>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            {...register('imageUrl')}
            className={`${inputClass} flex-1`}
            placeholder="Paste image URL"
          />
          <button
            type="button"
            onClick={addImageUrl}
            className="px-3 py-2.5 bg-brand-blush text-brand-rose rounded-lg text-sm font-medium hover:bg-brand-rose hover:text-white transition-colors duration-150"
          >
            Add
          </button>
          <label className="px-3 py-2.5 bg-brand-pale text-brand-rose rounded-lg text-sm font-medium hover:bg-brand-rose hover:text-white transition-colors duration-150 cursor-pointer flex items-center gap-1.5">
            {uploading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Upload size={14} />
            )}
            Upload
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>
        </div>
        {images.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {images.map((img, i) => (
              <div key={i} className="relative group">
                <img
                  src={img}
                  alt={`Product image ${i + 1}`}
                  className="w-16 h-16 object-cover rounded-lg border border-gray-100"
                />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                >
                  <X size={10} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Toggles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(
          [
            { key: 'isActive', label: 'Active' },
            { key: 'isFeatured', label: 'Featured' },
            { key: 'isSale', label: 'On Sale' },
            { key: 'isCustom', label: 'Custom' },
          ] as { key: keyof FormValues; label: string }[]
        ).map(({ key, label }) => (
          <label
            key={key}
            className="flex items-center gap-2.5 cursor-pointer p-3 rounded-lg border border-gray-100 hover:border-brand-blush transition-colors duration-150"
          >
            <input
              type="checkbox"
              {...register(key as 'isCustom' | 'isFeatured' | 'isSale' | 'isActive')}
              className="w-4 h-4 accent-brand-rose rounded"
            />
            <span className="text-sm text-brand-dark">{label}</span>
          </label>
        ))}
      </div>

      {/* Submit */}
      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex items-center gap-2 px-6 py-2.5 bg-brand-rose text-white rounded-lg text-sm font-medium hover:bg-brand-dark transition-colors duration-150 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-2"
        >
          {submitting && <Loader2 size={15} className="animate-spin" />}
          {product ? 'Update Product' : 'Create Product'}
        </button>
      </div>
    </form>
  );
}
