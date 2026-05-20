'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

interface AnnouncementBarProps {
  text: string;
}

export default function AnnouncementBar({ text }: AnnouncementBarProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className="relative flex items-center justify-center px-10 py-2.5"
      style={{ backgroundColor: '#3d2b2b' }}
    >
      <p className="text-[0.65rem] font-sans font-medium uppercase tracking-[0.18em] text-brand-cream/90 text-center">
        {text}{' '}
        <Link
          href="/shop"
          className="text-brand-rose underline underline-offset-2 ml-1 hover:text-brand-blush transition-colors duration-200"
        >
          Shop Now
        </Link>
      </p>

      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-cream/50 hover:text-brand-cream transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-rose rounded-sm p-1"
      >
        <X size={13} strokeWidth={2} />
      </button>
    </div>
  );
}
