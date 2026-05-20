import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const plainPassword = process.env.ADMIN_PASSWORD || 'Admin@2024!';
  const hashedPassword = await bcrypt.hash(plainPassword, 12);

  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@artwithlove.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@artwithlove.com',
      password: hashedPassword,
      name: 'Admin',
      role: 'ADMIN',
    },
  });

  console.log(`✓ Admin user: ${admin.email}`);

  const categoryData = [
    { name: 'Coasters', slug: 'coasters', sortOrder: 1, description: 'Hand-painted coasters featuring Lebanese culture and floral designs.' },
    { name: 'Wooden Trays', slug: 'wooden-trays', sortOrder: 2, description: 'Beautifully painted wooden trays for tea, breakfast, or décor.' },
    { name: 'Gift Boxes', slug: 'gift-boxes', sortOrder: 3, description: 'Custom-painted gift boxes perfect for any occasion.' },
    { name: 'Canvas Art', slug: 'canvas-art', sortOrder: 4, description: 'Original hand-painted canvases for your walls and heart.' },
    { name: 'Christmas', slug: 'christmas', sortOrder: 5, description: 'Festive hand-painted Christmas ornaments and decorations.' },
    { name: 'Mini Art Cards', slug: 'mini-art-cards', sortOrder: 6, description: 'Tiny hand-painted cards, perfect as gifts or keepsakes.' },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoryData) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    categories[cat.slug] = created.id;
    console.log(`✓ Category: ${created.name}`);
  }

  const productData = [
    {
      name: 'Cedar & Culture Coaster Set',
      slug: 'cedar-culture-coaster-set',
      description: `A set of four hand-painted coasters celebrating iconic Lebanese landmarks — the Cedar of Lebanon, the Pigeon Rocks of Raouché, Byblos Castle, and the Jeita Grotto.`,
      details: 'Set of 4 coasters · Cork base · 9 cm diameter',
      price: 28,
      images: ['https://placehold.co/600x600'],
      stock: 20,
      isCustom: false,
      isFeatured: true,
      isActive: true,
      isSale: false,
      categorySlug: 'coasters',
    },
    {
      name: 'Beirut Skyline Coaster Set',
      slug: 'beirut-skyline-coaster-set',
      description: `A set of four coasters depicting Beirut's iconic skyline at different times of day.`,
      details: 'Set of 4 coasters',
      price: 32,
      images: ['https://placehold.co/600x600'],
      stock: 18,
      isCustom: false,
      isFeatured: true,
      isActive: true,
      isSale: false,
      categorySlug: 'coasters',
    }
  ];

  for (const { categorySlug, ...product } of productData) {
    const categoryId = categories[categorySlug];
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        ...product,
        categoryId,
      },
    });
    console.log(`✓ Product: ${product.name}`);
  }

  const testimonials = [
    {
      author: 'Layla Khoury',
      city: 'Beirut',
      text: `I ordered a custom name canvas for my daughter's birthday and it brought her to tears.`,
      rating: 5,
      isActive: true,
      sortOrder: 1,
    }
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial }).catch(() => {});
    console.log(`✓ Testimonial: ${testimonial.author}`);
  }

  await prisma.homepageSettings.upsert({
    where: { id: 'main' },
    update: {},
    create: {
      id: 'main',
      announcementText: 'Free shipping on orders above $50',
      heroTitle: 'Paintings that tell your story',
      heroSubtitle: 'Every piece is painted by hand with love.',
      heroCtaPrimary: 'Shop Collection',
      heroCtaSecondary: 'Request Custom Order',
      aboutTitle: 'Where passion meets craft',
      aboutBody: 'Handcrafted with love in Lebanon.',
      customOrderTitle: 'Something made just for you',
      customOrderBody: `Share your idea and let's bring it to life together.`,
    },
  });

  console.log('✅ Seed complete!');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });