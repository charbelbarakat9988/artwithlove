import { CheckCircle, Truck, Heart, Clock } from 'lucide-react';

const items = [
  {
    icon: CheckCircle,
    title: '100% Handmade',
    subtitle: 'Every piece painted by hand',
  },
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    subtitle: 'Ships all across Lebanon',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    subtitle: 'Personal care in every order',
  },
  {
    icon: Clock,
    title: 'Made to Order',
    subtitle: 'Custom & personalized pieces',
  },
];

export default function TrustBadges() {
  return (
    <section className="bg-brand-blush/30 py-12 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {items.map(({ icon: Icon, title, subtitle }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-brand-blush flex items-center justify-center flex-shrink-0">
                <Icon size={20} strokeWidth={1.5} className="text-brand-rose" />
              </div>
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-brand-dark mb-1">
                  {title}
                </p>
                <p className="font-sans text-sm font-light text-brand-muted leading-relaxed">
                  {subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
