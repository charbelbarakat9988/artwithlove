import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getServerSession();
    if (!session || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const customOrders = await prisma.customOrder.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(customOrders);
  } catch (error) {
    console.error('GET /api/custom-orders error:', error);
    return NextResponse.json({ error: 'Failed to fetch custom orders' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, item, description, budget, deadline, reference } = body;

    if (!name || !email || !item || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const customOrder = await prisma.customOrder.create({
      data: {
        name,
        email,
        phone: phone || null,
        item,
        description,
        budget: budget || null,
        deadline: deadline || null,
        reference: reference || null,
      },
    });

    return NextResponse.json(customOrder, { status: 201 });
  } catch (error) {
    console.error('POST /api/custom-orders error:', error);
    return NextResponse.json({ error: 'Failed to create custom order' }, { status: 500 });
  }
}
