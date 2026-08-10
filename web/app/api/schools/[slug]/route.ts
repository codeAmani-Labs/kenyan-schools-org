import { NextRequest, NextResponse } from 'next/server';
import { tryDb } from '@/lib/db';
import { getStaticSchoolBySlug } from '@/lib/schools-data';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  const fromDb = await tryDb((prisma) =>
    prisma.school.findUnique({ where: { slug } }),
  );

  const school = fromDb || getStaticSchoolBySlug(slug) || null;

  if (!school) {
    return NextResponse.json({ error: 'School not found' }, { status: 404 });
  }

  return NextResponse.json({
    school,
    generated: new Date().toISOString(),
    source: fromDb
      ? 'https://kenyanschools.org/api/schools'
      : 'https://kenyanschools.org/api/schools (static fallback)',
  });
}
