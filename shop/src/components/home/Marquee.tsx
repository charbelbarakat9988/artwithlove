'use client';

const items = [
  'Hand Painted',
  'Made with Love',
  'Custom Orders',
  'Handcrafted in Lebanon',
  'Free Shipping Above $50',
  'One of a Kind',
  'Artisan Made',
  'Perfect Gifts',
];

function Dot() {
  return (
    <span
      className="mx-5 inline-block w-1.5 h-1.5 rounded-full bg-brand-rose flex-shrink-0"
      aria-hidden="true"
    />
  );
}

// Duplicate items for seamless loop
const allItems = [...items, ...items];

export default function Marquee() {
  return (
    <div className="bg-brand-dark overflow-hidden py-4 select-none">
      <div className="group flex w-max">
        <div className="flex items-center animate-marquee group-hover:[animation-play-state:paused]">
          {allItems.map((item, i) => (
            <span key={i} className="flex items-center flex-shrink-0">
              <span className="font-display text-sm font-light tracking-[0.08em] text-brand-cream/80 whitespace-nowrap">
                {item}
              </span>
              <Dot />
            </span>
          ))}
        </div>
        {/* Second copy for seamless loop */}
        <div
          className="flex items-center animate-marquee group-hover:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {allItems.map((item, i) => (
            <span key={i} className="flex items-center flex-shrink-0">
              <span className="font-display text-sm font-light tracking-[0.08em] text-brand-cream/80 whitespace-nowrap">
                {item}
              </span>
              <Dot />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
