import prisma from '@/lib/prisma';
import { HomepageSettings } from '@/types';

export const dynamic = 'force-dynamic';

import Hero from '@/components/home/Hero';
import Marquee from '@/components/home/Marquee';
import TrustBadges from '@/components/home/TrustBadges';
import CollectionsGrid from '@/components/home/CollectionsGrid';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import CustomOrderCTA from '@/components/home/CustomOrderCTA';
import ProcessSteps from '@/components/home/ProcessSteps';
import AboutStudio from '@/components/home/AboutStudio';
import Testimonials from '@/components/home/Testimonials';
import Newsletter from '@/components/home/Newsletter';

const fallbackSettings: HomepageSettings = {
  id: 'fallback',
  announcementText: 'Free shipping on orders above $50 · Handcrafted in Lebanon',
  heroTitle: 'Art Painted with Love',
  heroSubtitle:
    'Every piece is hand-painted by a single artist in Lebanon, created with intention and delivered with care.',
  heroCtaPrimary: 'Shop the Collection',
  heroCtaSecondary: 'Custom Orders',
  aboutTitle: 'Handcrafted in the Heart of Lebanon',
  aboutBody:
    'Art with Love was born from a deep passion for color, texture, and the joy of giving. Each piece is painted by hand in our Lebanese studio — no prints, no mass production. Just an artist, her brushes, and a whole lot of love poured into every stroke.',
  customOrderTitle: 'Something made just for you',
  customOrderBody:
    'Have a vision in mind? We bring it to life. Share your idea and we\'ll hand-paint a one-of-a-kind piece tailored to your style, occasion, or space.',
};

export default async function HomePage() {
  // Fetch settings from DB — fall back to defaults if not found
  let settings: HomepageSettings = fallbackSettings;
  try {
    const dbSettings = await prisma.homepageSettings.findFirst();
    if (dbSettings) {
      settings = dbSettings as unknown as HomepageSettings;
    }
  } catch {
    // DB not available yet — use fallback
  }

  // Fetch featured products
  let featuredProducts: Awaited<ReturnType<typeof prisma.product.findMany>> = [];
  try {
    featuredProducts = await prisma.product.findMany({
      where: { isFeatured: true, isActive: true },
      orderBy: { createdAt: 'desc' },
      take: 8,
      include: { category: true },
    });
  } catch {
    // ignore
  }

  // Fetch categories
  let categories: Awaited<ReturnType<typeof prisma.category.findMany>> = [];
  try {
    categories = await prisma.category.findMany({
      orderBy: { sortOrder: 'asc' },
      take: 6,
      include: {
        _count: { select: { products: true } },
      },
    });
  } catch {
    // ignore
  }

  // Fetch active testimonials
  let testimonials: Awaited<ReturnType<typeof prisma.testimonial.findMany>> = [];
  try {
    testimonials = await prisma.testimonial.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });
  } catch {
    // ignore
  }

  return (
    <>
      <Hero settings={settings} />
      <Marquee />
      <TrustBadges />
      <CollectionsGrid categories={categories as any} />
      <FeaturedProducts products={featuredProducts as any} />
      <CustomOrderCTA settings={settings} />
      <ProcessSteps />
      <AboutStudio settings={settings} />
      <Testimonials testimonials={testimonials as any} />
      <Newsletter />
    </>
  );
}
