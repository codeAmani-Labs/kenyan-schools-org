import { NextResponse } from 'next/server';
import { tryDb } from '@/lib/db';
import { getStaticCountyAggregates, getStaticSchools } from '@/lib/schools-data';

/**
 * Public read only county list. Let the CDN answer repeat requests for an hour and serve a
 * stale copy for a day while it refreshes, so crawlers do not wake the Neon compute.
 */
const PUBLIC_CACHE = 'public, s-maxage=3600, stale-while-revalidate=86400';

export async function GET() {
  const dbCounties = await tryDb(async (prisma) => {
    const counties = await prisma.school.groupBy({
      by: ['county'],
      _count: { id: true },
      orderBy: { county: 'asc' },
    });
    return counties.map((c) => ({
      county: c.county,
      schoolCount: c._count.id,
    }));
  });

  const formatted =
    dbCounties && dbCounties.length > 0
      ? dbCounties
      : getStaticCountyAggregates();

  const totalSchools =
    dbCounties && dbCounties.length > 0
      ? formatted.reduce((sum, c) => sum + c.schoolCount, 0)
      : getStaticSchools().length;

  return NextResponse.json({
    totalCounties: formatted.length,
    totalSchools,
    counties: formatted,
    generated: new Date().toISOString(),
    source: dbCounties && dbCounties.length > 0 ? 'database' : 'static',
  }, { headers: { 'Cache-Control': PUBLIC_CACHE } });
}
