import Link from 'next/link';
import { HomepageSettings } from '@/types';

interface AboutStudioProps {
  settings: HomepageSettings;
}

function splitTitle(title: string) {
  const words = title.trim().split(/\s+/);
  const last = words.pop() ?? '';
  return { main: words.join(' '), last };
}

const stats = [
  { value: '195+', label: 'Pieces Created' },
  { value: '626+', label: 'Happy Customers' },
  { value: '5★', label: 'Average Rating' },
];

export default function AboutStudio({ settings }: AboutStudioProps) {
  const { main, last } = splitTitle(settings.aboutTitle);

  return (
    <section className="bg-brand-cream py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Images — left column */}
          <div className="relative">
            {/* Main image */}
            <div className="relative overflow-hidden rounded-sm shadow-card">
              <img
                src="https://placehold.co/600x480/f0d5d7/c9848a?text=Studio"
                alt="Art with Love studio"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '5/4' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 to-transparent pointer-events-none" />
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundColor: '#c9848a', mixBlendMode: 'multiply' }}
              />
            </div>

            {/* Accent image — bottom right */}
            <div
              className="absolute -bottom-6 -right-4 w-36 sm:w-48 overflow-hidden rounded-sm shadow-card-hover border-4 border-brand-cream"
            >
              <img
                src="https://placehold.co/280x220/fdf0f1/9a7878?text=Artist"
                alt="The artist at work"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '4/3' }}
              />
            </div>
          </div>

          {/* Text — right column */}
          <div className="lg:pl-4">
            <p className="text-[0.6rem] font-sans font-semibold uppercase tracking-[0.2em] text-brand-rose mb-4">
              Our Story
            </p>

            <h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-brand-dark mb-6 leading-[1.1]">
              {main}{' '}
              <em className="text-brand-rose italic">{last}</em>
            </h2>

            <p className="font-sans text-sm font-light leading-[1.8] text-brand-muted mb-8">
              {settings.aboutBody}
            </p>

            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-sm font-sans text-xs uppercase tracking-wider font-medium px-8 py-3.5 bg-brand-dark text-brand-cream hover:bg-brand-rose hover:-translate-y-0.5 transition-[background-color,transform] duration-200 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose active:scale-95 mb-10"
            >
              Meet the Artist
            </Link>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-8 border-t border-brand-blush/60">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col">
                  <span className="font-display text-3xl font-light text-brand-rose leading-none mb-1">
                    {value}
                  </span>
                  <span className="font-sans text-[0.65rem] font-medium uppercase tracking-wider text-brand-muted">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
