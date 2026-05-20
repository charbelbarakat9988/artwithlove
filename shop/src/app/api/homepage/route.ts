import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from '@/lib/auth';

const defaults = {
  id: 'main',
  announcementText:
    'Free shipping on orders above $50 · Custom orders welcome · Handcrafted in Lebanon',
  heroTitle: 'Paintings that tell your story',
  heroSubtitle:
    'Every piece is painted by hand with intention, care, and love. Custom orders welcome, from coasters to canvases.',
  heroCtaPrimary: 'Shop Collection',
  heroCtaSecondary: 'Request Custom Order',
  aboutTitle: 'Where passion meets craft',
  aboutBody:
    'Art with Love was born from a deep love of painting and a desire to bring handcrafted beauty into everyday life. Based in Lebanon, we create one-of-a-kind pieces that celebrate culture, nature, and the personal stories of those who own them.',
  customOrderTitle: 'Something made just for you',
  customOrderBody:
    'From birthday gifts to wedding favors, every custom piece is painted by hand with your vision in mind. Share your idea and let\'s bring it to life together.',
};

export async function GET() {
  try {
    const settings = await prisma.homepageSettings.findUnique({
      where: { id: 'main' },
    });

    return NextResponse.json(settings || defaults);
  } catch (error) {
    console.error('GET /api/homepage error:', error);
    return NextResponse.json(defaults);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    const settings = await prisma.homepageSettings.upsert({
      where: { id: 'main' },
      update: body,
      create: { id: 'main', ...body },
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error('PATCH /api/homepage error:', error);
    return NextResponse.json({ error: 'Failed to update homepage settings' }, { status: 500 });
  }
}
