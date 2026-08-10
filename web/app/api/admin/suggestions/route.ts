import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { hasDatabase } from '@/lib/env';
import { requireAdmin } from '@/lib/auth/session';

export async function GET(_req: NextRequest) {
  const authz = await requireAdmin();
  if (!authz.ok) {
    return NextResponse.json({ error: authz.error }, { status: authz.status });
  }
  if (!hasDatabase()) {
    return NextResponse.json(
      { error: 'Database not configured' },
      { status: 503 },
    );
  }

  const suggestions = await prisma.suggestion.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: { attachments: true },
  });

  return NextResponse.json({ suggestions, admin: authz.user.email });
}

export async function POST(req: NextRequest) {
  const authz = await requireAdmin();
  if (!authz.ok) {
    return NextResponse.json({ error: authz.error }, { status: authz.status });
  }
  if (!hasDatabase()) {
    return NextResponse.json(
      { error: 'Database not configured' },
      { status: 503 },
    );
  }

  const body = await req.json();
  const { id, action } = body;

  const suggestion = await prisma.suggestion.findUnique({ where: { id } });
  if (!suggestion) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  if (action === 'approve') {
    if (suggestion.schoolId && suggestion.field !== 'NEW_SCHOOL') {
      const updateData: Record<string, string | number> = {};
      const field = suggestion.field;

      if (
        [
          'shortName',
          'address',
          'website',
          'phone',
          'email',
          'sportsNicknames',
          'notes',
          'established',
          'lat',
          'lng',
        ].includes(field)
      ) {
        if (field === 'lat' || field === 'lng') {
          updateData[field] = parseFloat(suggestion.proposedValue);
        } else {
          updateData[field] = suggestion.proposedValue;
        }
      }

      if (Object.keys(updateData).length > 0) {
        await prisma.school.update({
          where: { id: suggestion.schoolId },
          data: updateData,
        });
      }
    }

    await prisma.suggestion.update({
      where: { id },
      data: { status: 'approved', reviewedAt: new Date() },
    });

    return NextResponse.json({
      message: 'Approved and applied (where possible)',
    });
  }

  if (action === 'reject') {
    await prisma.suggestion.update({
      where: { id },
      data: { status: 'rejected', reviewedAt: new Date() },
    });
    return NextResponse.json({ message: 'Rejected' });
  }

  return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
}
