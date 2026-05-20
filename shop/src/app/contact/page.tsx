'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Instagram, Mail, MapPin, MessageCircle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const schema = z.object({
  name:    z.string().min(2, 'Name is required'),
  email:   z.string().email('Valid email required'),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(10, 'Please enter a message (min 10 characters)'),
});

type FormData = z.infer<typeof schema>;

const SUBJECTS = [
  'General Inquiry',
  'Order Status',
  'Custom Order Question',
  'Product Question',
  'Wholesale Inquiry',
  'Other',
];

const CONTACT_INFO = [
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@artwithlove.lb',
    href: 'https://instagram.com/artwithlove.lb',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@artwithlove.lb',
    href: 'mailto:hello@artwithlove.lb',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+961 xx xxx xxx',
    href: 'https://wa.me/961',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Lebanon',
    href: null,
  },
];

export default function ContactPage() {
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
      const res = await fetch('/api/contact', {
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
    <main className="min-h-screen bg-brand-pale">
      {/* Header */}
      <section className="bg-brand-cream border-b border-brand-blush">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <p className="text-brand-rose text-xs uppercase tracking-widest font-medium mb-3">Get in Touch</p>
          <h1 className="font-display text-4xl md:text-5xl text-brand-dark mb-3">Contact Us</h1>
          <p className="text-brand-muted text-sm leading-relaxed max-w-md mx-auto">
            Have a question, custom order idea, or just want to say hello? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: contact info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <h2 className="font-display text-2xl text-brand-dark">Reach Us On</h2>
            <div className="flex flex-col gap-4">
              {CONTACT_INFO.map((info) => (
                <div key={info.label} className="bg-white rounded-sm p-5 shadow-card flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-brand-blush/50 flex items-center justify-center flex-shrink-0">
                    <info.icon size={18} className="text-brand-rose" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-muted font-medium mb-0.5">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-brand-dark hover:text-brand-rose transition-colors duration-150 font-medium"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm text-brand-dark font-medium">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Response time note */}
            <div className="bg-brand-blush/40 border border-brand-blush rounded-sm p-4 mt-2">
              <p className="text-xs text-brand-dark leading-relaxed">
                <span className="font-medium">Response time:</span> We typically reply within 24–48 hours.
                For urgent matters, reach us via Instagram or WhatsApp.
              </p>
            </div>
          </div>

          {/* Right: contact form */}
          <div className="lg:col-span-3 bg-white rounded-sm shadow-card p-8">
            {success ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle size={40} className="text-brand-sage mb-4" />
                <p className="font-display text-2xl text-brand-dark mb-2">Message Sent!</p>
                <p className="text-brand-muted text-sm leading-relaxed max-w-xs">
                  Thank you for reaching out. We&apos;ll get back to you within 24–48 hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-6 px-6 py-2.5 rounded-sm bg-brand-dark text-brand-cream text-xs font-medium uppercase tracking-widest hover:bg-brand-rose transition-colors duration-150"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                <h2 className="font-display text-2xl text-brand-dark mb-1">Send a Message</h2>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Name *</label>
                    <input {...register('name')} placeholder="Your name" className={inputClass} />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>Email *</label>
                    <input {...register('email')} type="email" placeholder="you@email.com" className={inputClass} />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className={labelClass}>Subject *</label>
                  <select {...register('subject')} className={inputClass}>
                    <option value="">Select a subject…</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className={labelClass}>Message *</label>
                  <textarea
                    {...register('message')}
                    rows={5}
                    placeholder="How can we help you?"
                    className={cn(inputClass, 'resize-none')}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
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
                    'px-8 py-3.5 rounded-sm text-xs font-medium uppercase tracking-widest w-full',
                    'transition-[background-color,transform] duration-150',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-2',
                    'active:scale-[0.99]',
                    loading
                      ? 'bg-brand-blush text-brand-muted cursor-not-allowed'
                      : 'bg-brand-rose text-white hover:bg-brand-dark'
                  )}
                >
                  {loading ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
