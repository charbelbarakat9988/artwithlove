import { Testimonial } from '@/types';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

const defaults: Testimonial[] = [
  {
    id: '1',
    author: 'Lara K.',
    city: 'Beirut',
    text: 'Absolutely stunning coasters — every single one is a tiny masterpiece. My guests cannot stop complimenting them. Worth every penny!',
    rating: 5,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: '2',
    author: 'Nadia M.',
    city: 'Jounieh',
    text: 'I ordered a custom gift box for my mother\'s birthday and it brought her to tears. The quality and detail is extraordinary. Will order again!',
    rating: 5,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: '3',
    author: 'Rami A.',
    city: 'Tripoli',
    text: 'Fast delivery, beautiful packaging, and the canvas art exceeded my expectations. Art with Love truly lives up to its name.',
    rating: 5,
    isActive: true,
    sortOrder: 3,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < count ? 'text-brand-rose' : 'text-brand-cream/20'}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const items = testimonials.length > 0 ? testimonials : defaults;

  return (
    <section className="bg-brand-dark py-20 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[0.6rem] font-sans font-semibold uppercase tracking-[0.2em] text-brand-rose mb-3">
            Reviews
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-brand-cream">
            What our customers{' '}
            <em className="text-brand-rose italic">say</em>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t) => (
            <div
              key={t.id}
              className="border border-brand-cream/10 rounded-sm p-7 bg-brand-cream/[0.04] flex flex-col"
            >
              <Stars count={t.rating} />

              <blockquote className="font-display text-base font-light italic text-brand-cream/85 leading-relaxed mb-6 flex-1">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              <div>
                <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-widest text-brand-rose">
                  {t.author}
                </p>
                <p className="font-sans text-xs font-light text-brand-cream/35 mt-0.5">
                  {t.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
