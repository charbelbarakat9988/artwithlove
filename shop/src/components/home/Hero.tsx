'use client';

import Link from 'next/link';
import { HomepageSettings } from '@/types';

interface HeroProps {
  settings: HomepageSettings;
}

// Split title to italicize the last word
function splitTitle(title: string) {
  const words = title.trim().split(/\s+/);
  const last = words.pop() ?? '';
  return { main: words.join(' '), last };
}

export default function Hero({ settings }: HeroProps) {
  const { main, last } = splitTitle(settings.heroTitle);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-brand-pale">
      {/* Multi-layered radial gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse at 15% 35%, rgba(233,176,182,0.55) 0%, transparent 50%),
            radial-gradient(ellipse at 85% 20%, rgba(240,213,215,0.45) 0%, transparent 48%),
            radial-gradient(ellipse at 50% 80%, rgba(201,132,138,0.28) 0%, transparent 42%),
            radial-gradient(ellipse at 70% 60%, rgba(253,240,241,0.8) 0%, transparent 55%)
          `,
        }}
      />

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Decorative blurred blobs */}
      <div
        className="absolute top-[8%] right-[10%] w-72 h-72 rounded-full pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle, rgba(201,132,138,0.18) 0%, transparent 70%)',
          filter: 'blur(48px)',
        }}
      />
      <div
        className="absolute bottom-[12%] left-[6%] w-96 h-96 rounded-full pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle, rgba(240,213,215,0.35) 0%, transparent 70%)',
          filter: 'blur(64px)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto"
        style={{ animation: 'fadeUp 0.7s ease both' }}
      >
        {/* Logo with multiply blend */}
        <div className="mb-8">
          <img
            src="/logo.jpg"
            alt="Art with Love"
            className="w-64 h-auto object-contain"
            style={{ mixBlendMode: 'multiply' }}
          />
        </div>

        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-6">
          <span className="h-px w-10 bg-brand-rose/50" />
          <p className="text-[0.6rem] font-sans font-semibold uppercase tracking-[0.22em] text-brand-rose">
            Handcrafted · Lebanon
          </p>
          <span className="h-px w-10 bg-brand-rose/50" />
        </div>

        {/* Main title */}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight text-brand-dark leading-[1.08] mb-5">
          {main}{' '}
          <em className="text-brand-rose not-italic italic">{last}</em>
        </h1>

        {/* Subtitle */}
        <p className="font-sans text-sm sm:text-base font-light leading-relaxed text-brand-muted max-w-lg mb-10">
          {settings.heroSubtitle}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-sm font-sans text-xs uppercase tracking-wider font-medium px-8 py-4 bg-brand-dark text-brand-cream hover:bg-brand-rose hover:-translate-y-0.5 transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose active:scale-95"
          >
            {settings.heroCtaPrimary}
          </Link>
          <Link
            href="/custom-orders"
            className="inline-flex items-center justify-center rounded-sm font-sans text-xs uppercase tracking-wider font-medium px-8 py-4 border border-brand-dark/30 text-brand-dark hover:border-brand-rose hover:text-brand-rose transition-colors duration-200 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose active:scale-95"
          >
            {settings.heroCtaSecondary}
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animation: 'bobble 2.2s ease-in-out infinite' }}
        aria-hidden="true"
      >
        <span className="text-[0.55rem] font-sans uppercase tracking-[0.2em] text-brand-muted/60">
          Scroll
        </span>
        <svg
          width="16"
          height="20"
          viewBox="0 0 16 20"
          fill="none"
          className="text-brand-rose/50"
        >
          <rect x="1" y="1" width="14" height="14" rx="7" stroke="currentColor" strokeWidth="1.2" />
          <rect x="7" y="4" width="2" height="4" rx="1" fill="currentColor" />
          <path d="M4 17l4 3 4-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
