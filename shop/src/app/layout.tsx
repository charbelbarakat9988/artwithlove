import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import ShopShell from '@/components/layout/ShopShell';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Art with Love — Handcrafted Art & Gifts',
  description:
    'Discover handcrafted art and gifts made with love in Lebanon. Shop hand-painted coasters, wooden trays, canvas art, gift boxes, and more — or request a fully custom piece made just for you.',
  keywords: [
    'handmade art',
    'Lebanese crafts',
    'hand-painted gifts',
    'custom art',
    'coasters',
    'wooden trays',
    'canvas painting',
    'Art with Love',
  ],
  openGraph: {
    title: 'Art with Love — Handcrafted Art & Gifts',
    description:
      'Hand-painted art and gifts made with love in Lebanon. Custom orders welcome.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <body className="font-sans bg-brand-cream text-brand-dark">
        <ShopShell>{children}</ShopShell>
      </body>
    </html>
  );
}
