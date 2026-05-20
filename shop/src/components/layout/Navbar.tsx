'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Collections', href: '/collections' },
  { label: 'Custom Orders', href: '/custom-orders' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const wishlistCount = useWishlistStore((s) => s.items.length);
  const cartCount = useCartStore((s) => s.items.reduce((acc, i) => acc + i.quantity, 0));
  const openCart = useCartStore((s) => s.toggleCart);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-brand-blush/20 transition-[background-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'bg-brand-cream/95 backdrop-blur-md'
            : 'bg-brand-cream/85 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <img
                src="/logo.jpg"
                alt="Art with Love"
                className="h-14 w-auto object-contain"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-[0.65rem] font-sans font-medium uppercase tracking-[0.14em] text-brand-dark/75 hover:text-brand-dark transition-colors duration-200 group py-1"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-brand-rose transition-[width] duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="p-2 text-brand-dark/60 hover:text-brand-rose transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-rose rounded-sm"
              >
                <Search size={18} strokeWidth={1.5} />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative p-2 text-brand-dark/60 hover:text-brand-rose transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-rose rounded-sm"
              >
                <Heart size={18} strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-brand-rose text-white text-[0.55rem] font-semibold flex items-center justify-center leading-none">
                    {wishlistCount > 9 ? '9+' : wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                aria-label="Open cart"
                className="relative p-2 text-brand-dark/60 hover:text-brand-rose transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-rose rounded-sm"
              >
                <ShoppingBag size={18} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-brand-rose text-white text-[0.55rem] font-semibold flex items-center justify-center leading-none">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className="md:hidden p-2 text-brand-dark/70 hover:text-brand-rose transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-rose rounded-sm"
              >
                {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="md:hidden border-t border-brand-blush/30 bg-brand-cream/98 backdrop-blur-md">
            <nav className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[0.7rem] font-sans font-medium uppercase tracking-[0.16em] text-brand-dark/75 hover:text-brand-rose py-2.5 border-b border-brand-blush/20 last:border-0 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] bg-brand-dark/50 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-brand-cream rounded-sm shadow-card-hover p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-brand-blush pb-4">
              <Search size={18} className="text-brand-muted flex-shrink-0" strokeWidth={1.5} />
              <input
                autoFocus
                type="text"
                placeholder="Search for handmade pieces…"
                className="flex-1 bg-transparent text-brand-dark font-sans text-sm font-light placeholder:text-brand-muted/60 focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-brand-muted hover:text-brand-dark transition-colors duration-200"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
            <p className="mt-4 text-[0.7rem] font-sans text-brand-muted uppercase tracking-widest">
              Popular: Coasters, Gift Boxes, Canvas Art
            </p>
          </div>
        </div>
      )}
    </>
  );
}
