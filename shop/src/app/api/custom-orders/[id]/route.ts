import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from '@/lib/auth';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession();
    if (!session || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { status, adminNotes } = body;

    const data: Record<string, unknown> = {};
    if (status !== undefined) data.status = status;
    if (adminNotes !== undefined) data.adminNotes = adminNotes;

    const customOrder = await prisma.customOrder.update({
      where: { id: params.id },
      data,
    });

    return NextResponse.json(customOrder);
  } catch (error) {
    console.error('PATCH /api/custom-orders/[id] error:', error);
    return NextResponse.json({ error: 'Failed to update custom order' }, { status: 500 });
  }
}
