import Link from 'next/link';
import { Instagram, Facebook } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop All', href: '/shop' },
  { label: 'Collections', href: '/collections' },
  { label: 'Custom Orders', href: '/custom-orders' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const categories = [
  { label: 'Coasters', href: '/collections/coasters' },
  { label: 'Wooden Trays', href: '/collections/wooden-trays' },
  { label: 'Gift Boxes', href: '/collections/gift-boxes' },
  { label: 'Canvas Art', href: '/collections/canvas-art' },
  { label: 'Christmas', href: '/collections/christmas' },
  { label: 'Mini Art Cards', href: '/collections/mini-art-cards' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-cream">
      {/* Main grid */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="inline-block bg-brand-cream px-3 py-2 rounded-sm mb-5">
              <img src="/logo.jpg" alt="Art with Love" className="h-10 w-auto object-contain" />
            </div>
            <p className="font-sans text-sm font-light leading-relaxed text-brand-cream/65 mb-6">
              Handcrafted with love in Lebanon. Every piece is hand-painted by a single artist,
              made to bring warmth and beauty into your everyday life.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/artwithlove.lb"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-brand-cream/20 flex items-center justify-center text-brand-cream/60 hover:border-brand-rose hover:text-brand-rose transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-rose"
              >
                <Instagram size={15} strokeWidth={1.5} />
              </a>
              <a
                href="https://facebook.com/artwithlove.lb"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-brand-cream/20 flex items-center justify-center text-brand-cream/60 hover:border-brand-rose hover:text-brand-rose transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-rose"
              >
                <Facebook size={15} strokeWidth={1.5} />
              </a>
              {/* WhatsApp */}
              <a
                href="https://wa.me/96170000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-brand-cream/20 flex items-center justify-center text-brand-cream/60 hover:border-brand-rose hover:text-brand-rose transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-rose"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              {/* TikTok */}
              <a
                href="https://tiktok.com/@artwithlove.lb"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full border border-brand-cream/20 flex items-center justify-center text-brand-cream/60 hover:border-brand-rose hover:text-brand-rose transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-rose"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.78a4.85 4.85 0 01-1.01-.09z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[0.65rem] font-sans font-semibold uppercase tracking-[0.18em] text-brand-cream/40 mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm font-light text-brand-cream/65 hover:text-brand-rose transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-[0.65rem] font-sans font-semibold uppercase tracking-[0.18em] text-brand-cream/40 mb-5">
              Categories
            </h3>
            <ul className="flex flex-col gap-2.5">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    href={cat.href}
                    className="font-sans text-sm font-light text-brand-cream/65 hover:text-brand-rose transition-colors duration-200"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[0.65rem] font-sans font-semibold uppercase tracking-[0.18em] text-brand-cream/40 mb-5">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm font-light text-brand-cream/65">
              <li>
                <a
                  href="https://instagram.com/artwithlove.lb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-rose transition-colors duration-200"
                >
                  Instagram DM @artwithlove.lb
                </a>
              </li>
              <li>
                <a
                  href="mailto:artwithlove.lb@gmail.com"
                  className="hover:text-brand-rose transition-colors duration-200"
                >
                  artwithlove.lb@gmail.com
                </a>
              </li>
              <li className="text-brand-cream/55">Lebanon · Delivery Nationwide</li>
              <li className="mt-2">
                <div className="border border-brand-cream/10 rounded-sm px-3 py-2.5 bg-brand-cream/5">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-widest text-brand-rose mb-1">
                    Order Hours
                  </p>
                  <p className="text-xs text-brand-cream/55 leading-relaxed">
                    Mon – Sat · 9 am – 8 pm
                    <br />
                    Sun · By appointment
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-cream/10 mx-6 lg:mx-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2 py-5">
          <p className="font-sans text-[0.65rem] text-brand-cream/35 tracking-wide">
            © {new Date().getFullYear()} Art with Love. All rights reserved.
          </p>
          <p className="font-sans text-[0.65rem] text-brand-cream/35 tracking-wide">
            Made with ♥ in Lebanon
          </p>
        </div>
      </div>
    </footer>
  );
}
