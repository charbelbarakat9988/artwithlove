'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle, Sparkles, Paintbrush, Eye, Package } from 'lucide-react';
import { cn } from '@/lib/utils';

const schema = z.object({
  name:        z.string().min(2, 'Name is required'),
  email:       z.string().email('Valid email required'),
  phone:       z.string().optional(),
  itemType:    z.string().min(1, 'Please select an item type'),
  description: z.string().min(20, 'Please describe your vision (min 20 characters)'),
  budget:      z.string().min(1, 'Please select a budget range'),
  deadline:    z.string().optional(),
  reference:   z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const ITEM_TYPES = ['Coasters', 'Wooden Trays', 'Gift Boxes', 'Canvas Art', 'Christmas', 'Other'];
const BUDGETS = ['Under $50', '$50 – $100', '$100 – $200', '$200 – $500', '$500+', 'Not sure yet'];

const STEPS = [
  { icon: Sparkles,   title: 'Share Your Vision',  desc: 'Tell us about your idea — theme, colors, occasion, or any reference images you love.' },
  { icon: Paintbrush, title: 'We Design',           desc: 'Our artist creates a custom concept tailored to your vision and presents it for review.' },
  { icon: Eye,        title: 'You Approve',         desc: 'Review the design, request any adjustments, and give the final green light.' },
  { icon: Package,    title: 'Delivered with Love', desc: 'Your one-of-a-kind piece is crafted by hand and shipped safely to your door.' },
];

export default function CustomOrdersPage() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/custom-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Something went wrong. Please try again.');
      reset();
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = cn(
    'w-full px-4 py-3 rounded-sm border border-brand-blush bg-white',
    'text-sm text-brand-dark placeholder:text-brand-muted/50',
    'focus:outline-none focus:ring-2 focus:ring-brand-rose/30 focus:border-brand-rose',
    'transition-[border-color,box-shadow] duration-150'
  );

  const labelClass = 'block text-xs font-medium uppercase tracking-widest text-brand-dark mb-1.5';

  return (
    <main className="min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left: dark info panel */}
        <div className="bg-brand-dark text-brand-cream px-8 sm:px-12 py-16 flex flex-col justify-center">
          <div className="max-w-md mx-auto lg:ml-auto lg:mr-0">
            <p className="text-brand-rose text-xs uppercase tracking-widest font-medium mb-4">
              Handcrafted Just for You
            </p>
            <h1 className="font-display text-4xl md:text-5xl leading-tight mb-6">
              Something Made<br />Just for You
            </h1>
            <p className="text-brand-blush/80 leading-relaxed mb-12 text-[0.95rem]">
              From birthday gifts to wedding favors, every custom piece is painted by hand with
              your vision in mind. Share your idea and let&apos;s bring it to life together.
            </p>

            {/* Benefits */}
            <div className="flex flex-col gap-3 mb-12">
              {['100% handpainted by our artist', 'Personal consultation included', 'Revisions until you love it', 'Shipped safely to your door'].map((b) => (
                <div key={b} className="flex items-center gap-3 text-sm text-brand-blush/90">
                  <CheckCircle size={14} className="text-brand-rose flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>

            {/* Process steps */}
            <h2 className="font-display text-2xl mb-6 text-brand-cream">Our Process</h2>
            <div className="flex flex-col gap-6">
              {STEPS.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-brand-rose/20 flex items-center justify-center">
                    <step.icon size={16} className="text-brand-rose" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brand-cream mb-0.5">
                      {i + 1}. {step.title}
                    </p>
                    <p className="text-xs text-brand-blush/70 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div className="bg-brand-pale px-8 sm:px-12 py-16 flex flex-col justify-center">
          <div className="max-w-md mx-auto lg:mr-auto lg:ml-0 w-full">
            <h2 className="font-display text-3xl text-brand-dark mb-2">Tell Us Your Vision</h2>
            <p className="text-brand-muted text-sm mb-8">
              Fill in the details below and we&apos;ll get back to you within 24–48 hours.
            </p>

            {success ? (
              <div className="bg-brand-sage/10 border border-brand-sage/30 rounded-sm p-6 text-center">
                <CheckCircle size={36} className="text-brand-sage mx-auto mb-3" />
                <p className="font-display text-2xl text-brand-dark mb-2">Request Received!</p>
                <p className="text-brand-muted text-sm leading-relaxed">
                  Thank you for your custom order request. We&apos;ll review your vision and reach out
                  within 24–48 hours to discuss the details.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-6 px-6 py-2.5 rounded-sm bg-brand-dark text-brand-cream text-xs font-medium uppercase tracking-widest hover:bg-brand-rose transition-colors duration-150"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Name *</label>
                    <input {...register('name')} placeholder="Your full name" className={inputClass} />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>Email *</label>
                    <input {...register('email')} type="email" placeholder="you@email.com" className={inputClass} />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className={labelClass}>Phone (optional)</label>
                  <input {...register('phone')} type="tel" placeholder="+961 xx xxx xxx" className={inputClass} />
                </div>

                {/* Item type */}
                <div>
                  <label className={labelClass}>Item Type *</label>
                  <div className="relative">
                    <select {...register('itemType')} className={inputClass}>
                      <option value="">Select item type…</option>
                      {ITEM_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  {errors.itemType && <p className="mt-1 text-xs text-red-500">{errors.itemType.message}</p>}
                </div>

                {/* Description */}
                <div>
                  <label className={labelClass}>Describe Your Vision *</label>
                  <textarea
                    {...register('description')}
                    rows={4}
                    placeholder="Tell us everything — the occasion, theme, colors, size, personalization details…"
                    className={cn(inputClass, 'resize-none')}
                  />
                  {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>}
                </div>

                {/* Budget + Deadline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Budget Range *</label>
                    <select {...register('budget')} className={inputClass}>
                      <option value="">Select budget…</option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                    {errors.budget && <p className="mt-1 text-xs text-red-500">{errors.budget.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>Deadline (optional)</label>
                    <input {...register('deadline')} type="date" className={inputClass} />
                  </div>
                </div>

                {/* Reference */}
                <div>
                  <label className={labelClass}>Reference / Inspiration (optional)</label>
                  <input
                    {...register('reference')}
                    placeholder="Link to Pinterest, Instagram, or describe the vibe…"
                    className={inputClass}
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-sm px-4 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={cn(
                    'mt-2 px-8 py-3.5 rounded-sm text-xs font-medium uppercase tracking-widest',
                    'transition-[background-color,transform] duration-150',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-2',
                    'active:scale-[0.99]',
                    loading
                      ? 'bg-brand-blush text-brand-muted cursor-not-allowed'
                      : 'bg-brand-dark text-brand-cream hover:bg-brand-rose'
                  )}
                >
                  {loading ? 'Sending…' : 'Submit Custom Order Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
