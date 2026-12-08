import { NextRequest, NextResponse } from 'next/server';
import { tryDb } from '@/lib/db';
import { getStaticSchoolBySlug } from '@/lib/schools-data';

/**
 * Public read only school record. Let the CDN answer repeat requests for an hour and serve a
 * stale copy for a day while it refreshes, so crawlers do not wake the Neon compute.
 */
const PUBLIC_CACHE = 'public, s-maxage=3600, stale-while-revalidate=86400';
const NOT_FOUND_CACHE = 'public, s-maxage=300, stale-while-revalidate=300';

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
    return NextResponse.json(
      { error: 'School not found' },
      { status: 404, headers: { 'Cache-Control': NOT_FOUND_CACHE } },
    );
  }

  return NextResponse.json({
    school,
    generated: new Date().toISOString(),
    source: fromDb
      ? 'https://kenyanschools.org/api/schools'
      : 'https://kenyanschools.org/api/schools (static fallback)',
  }, { headers: { 'Cache-Control': PUBLIC_CACHE } });
}
