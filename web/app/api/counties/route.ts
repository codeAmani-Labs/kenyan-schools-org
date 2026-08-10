import { NextResponse } from 'next/server';
import { tryDb } from '@/lib/db';
import { getStaticCountyAggregates, getStaticSchools } from '@/lib/schools-data';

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
  });
}
