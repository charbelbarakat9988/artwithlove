import { MessageCircle, Paintbrush, Gift, CheckCircle } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Share Your Vision',
    description:
      'Tell us what you have in mind — a theme, a color palette, a special occasion. The more detail, the better.',
  },
  {
    number: '02',
    icon: Paintbrush,
    title: 'We Design & Paint',
    description:
      'Our artist brings your idea to life by hand, using quality acrylics and finishing sealants for lasting beauty.',
  },
  {
    number: '03',
    icon: Gift,
    title: 'Packaged with Care',
    description:
      'Every order is wrapped with love and packaged to arrive safely — perfect for gifting straight from the box.',
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Delivered to You',
    description:
      'Nationwide delivery across Lebanon. Your one-of-a-kind piece arrives at your door, ready to treasure.',
  },
];

export default function ProcessSteps() {
  return (
    <section className="bg-brand-pale py-20 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[0.6rem] font-sans font-semibold uppercase tracking-[0.2em] text-brand-rose mb-3">
            How It Works
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-brand-dark">
            Your custom order,{' '}
            <em className="text-brand-rose italic">step by step</em>
          </h2>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <div key={number} className="flex flex-col items-center text-center">
              {/* Icon circle */}
              <div className="w-14 h-14 rounded-full bg-brand-blush flex items-center justify-center mb-4">
                <Icon size={22} strokeWidth={1.5} className="text-brand-rose" />
              </div>

              {/* Large step number */}
              <span className="font-display text-7xl font-light text-brand-blush leading-none mb-3 select-none">
                {number}
              </span>

              {/* Title */}
              <h3 className="font-display text-xl font-light text-brand-dark mb-3 leading-tight">
                {title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm font-light text-brand-muted leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
