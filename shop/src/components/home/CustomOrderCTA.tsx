import Link from 'next/link';
import { HomepageSettings } from '@/types';

interface CustomOrderCTAProps {
  settings: HomepageSettings;
}

function splitTitle(title: string) {
  const words = title.trim().split(/\s+/);
  const last2 = words.splice(-2).join(' ');
  return { main: words.join(' '), last: last2 };
}

export default function CustomOrderCTA({ settings }: CustomOrderCTAProps) {
  const { main, last } = splitTitle(settings.customOrderTitle);

  return (
    <section className="relative bg-brand-dark overflow-hidden py-24 px-6">
      {/* Rose radial gradient overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(201,132,138,0.18) 0%, transparent 55%),
            radial-gradient(ellipse at 80% 30%, rgba(201,132,138,0.12) 0%, transparent 45%)
          `,
        }}
      />

      {/* Grain */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="text-[0.6rem] font-sans font-semibold uppercase tracking-[0.22em] text-brand-rose mb-5">
          Bespoke &amp; Personal
        </p>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-brand-cream leading-[1.1] mb-6">
          {main}{' '}
          <em className="text-brand-rose italic">{last}</em>
        </h2>

        <p className="font-sans text-sm sm:text-base font-light leading-relaxed text-brand-cream/55 max-w-xl mx-auto mb-10">
          {settings.customOrderBody}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/custom-orders"
            className="inline-flex items-center justify-center rounded-sm font-sans text-xs uppercase tracking-wider font-medium px-8 py-4 bg-brand-rose text-white hover:opacity-90 transition-opacity duration-200 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose active:scale-95"
          >
            Start Your Custom Order
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center justify-center rounded-sm font-sans text-xs uppercase tracking-wider font-medium px-8 py-4 bg-transparent text-brand-cream/70 hover:text-white border border-brand-cream/20 hover:border-brand-cream/40 transition-colors duration-200 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose active:scale-95"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
