import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Story — Art with Love',
  description: 'Learn about Art with Love, a Lebanese handmade art studio creating one-of-a-kind painted pieces.',
};

const VALUES = [
  {
    title: 'Handcrafted with Intention',
    desc: 'Every stroke is deliberate. We never rush a piece — each work receives the time and attention it deserves.',
  },
  {
    title: 'Rooted in Lebanon',
    desc: 'Our art is shaped by the landscapes, culture, and warmth of Lebanon. It is woven into every piece we create.',
  },
  {
    title: 'Made to Last',
    desc: 'We use high-quality materials so your piece remains vibrant and meaningful for years to come.',
  },
  {
    title: 'Personal Connection',
    desc: 'We believe art should tell your story. Custom orders allow us to create something truly yours.',
  },
];

const STATS = [
  { number: '195+', label: 'Pieces Created' },
  { number: '626+', label: 'Happy Customers' },
  { number: '5★',   label: 'Average Rating' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-brand-pale">
      {/* Hero */}
      <section className="relative bg-brand-cream overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(201,132,138,0.18) 0%, transparent 55%),
              radial-gradient(ellipse at 80% 20%, rgba(240,213,215,0.22) 0%, transparent 45%)
            `,
          }}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center relative">
          <p className="text-brand-rose text-xs uppercase tracking-widest font-medium mb-5">
            Art with Love · Lebanon
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-brand-dark leading-[1.1] tracking-[-0.03em] mb-6">
            Our Story
          </h1>
          <p className="text-brand-muted text-lg leading-relaxed max-w-2xl mx-auto">
            Born from a deep love of painting and a desire to bring handcrafted beauty into everyday life.
            Every piece carries a piece of Lebanon&apos;s soul.
          </p>
        </div>
      </section>

      {/* Main content: two-column */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-card-hover">
              <img
                src="https://placehold.co/640x800/f0d5d7/c9848a?text=Art+with+Love"
                alt="Artist at work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 via-transparent to-transparent" />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-6 bg-white shadow-card-hover rounded-sm p-5 max-w-[220px]">
              <p className="font-display text-3xl text-brand-rose mb-0.5">626+</p>
              <p className="text-xs text-brand-muted uppercase tracking-widest">Happy customers worldwide</p>
            </div>
          </div>

          {/* Text */}
          <div className="flex flex-col gap-6">
            <p className="text-brand-rose text-xs uppercase tracking-widest font-medium">
              Where Passion Meets Craft
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-brand-dark leading-tight">
              Painted by Hand,<br />Delivered with Love
            </h2>
            <div className="flex flex-col gap-4 text-brand-muted leading-[1.8] text-[0.95rem]">
              <p>
                Art with Love was born from a simple belief: that handmade art should be part of everyday
                life, not locked behind gallery walls. Based in Lebanon, we create paintings, coasters, trays,
                and decorative pieces that celebrate the beauty of the handmade.
              </p>
              <p>
                Lebanon has always been a land of creativity and resilience. Our work is shaped by its
                mountains, Mediterranean light, and the warmth of its people. We carry these stories into
                every brushstroke, every piece we create.
              </p>
              <p>
                Whether you are looking for a gift that says &ldquo;I thought of you specifically,&rdquo; or a piece
                to make your home feel like home — we paint it with love, one layer at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-blush">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-3 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-5xl md:text-6xl text-brand-rose mb-2">{stat.number}</p>
                <p className="text-xs text-brand-dark uppercase tracking-widest font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl text-brand-dark mb-3">What We Stand For</h2>
          <p className="text-brand-muted max-w-xl mx-auto text-sm leading-relaxed">
            Four principles guide every piece that leaves our studio.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v, i) => (
            <div
              key={i}
              className="bg-white rounded-sm p-6 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-[transform,box-shadow] duration-300"
            >
              <div className="w-8 h-0.5 bg-brand-rose mb-4 rounded-full" />
              <h3 className="font-display text-xl text-brand-dark mb-2">{v.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Artist section */}
      <section className="bg-brand-cream border-y border-brand-blush">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-6 order-2 lg:order-1">
              <p className="text-brand-rose text-xs uppercase tracking-widest font-medium">
                Meet the Artist
              </p>
              <h2 className="font-display text-4xl text-brand-dark leading-tight">
                The Hand Behind Every Piece
              </h2>
              <div className="flex flex-col gap-4 text-brand-muted leading-[1.8] text-[0.95rem]">
                <p>
                  Hi — I&apos;m the artist behind Art with Love. I started painting as a way to process the world
                  around me, and somewhere along the way, it became a way to connect with others.
                </p>
                <p>
                  Living in Lebanon, I&apos;m surrounded by stories — of resilience, of color, of community.
                  Each piece I create is an attempt to capture some of that feeling and send it out into the world.
                </p>
                <p>
                  I paint everything by hand, often in small batches, so each piece carries the natural
                  variations and imperfections that make it genuinely one-of-a-kind.
                </p>
              </div>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="aspect-square rounded-sm overflow-hidden shadow-card-hover">
                <img
                  src="https://placehold.co/600x600/fdf5f0/9a7878?text=Artist"
                  alt="The artist"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="font-display text-4xl text-brand-dark mb-4">Ready to Find Your Piece?</h2>
        <p className="text-brand-muted mb-10 text-sm leading-relaxed max-w-lg mx-auto">
          Browse our full collection or request a custom piece painted just for you.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/shop"
            className="px-8 py-3.5 rounded-sm bg-brand-rose text-white text-xs font-medium uppercase tracking-widest hover:bg-brand-dark transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose focus-visible:ring-offset-2"
          >
            Start Shopping
          </Link>
          <Link
            href="/custom-orders"
            className="px-8 py-3.5 rounded-sm border border-brand-dark text-brand-dark text-xs font-medium uppercase tracking-widest hover:bg-brand-dark hover:text-brand-cream transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2"
          >
            Request Custom Order
          </Link>
        </div>
      </section>
    </main>
  );
}
