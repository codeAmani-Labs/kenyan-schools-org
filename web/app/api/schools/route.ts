import { NextRequest, NextResponse } from 'next/server';
import { tryDb } from '@/lib/db';
import { filterStaticSchools } from '@/lib/schools-data';

/**
 * Public read only listing. Let the CDN answer repeat requests for an hour and serve a
 * stale copy for a day while it refreshes, so crawlers do not wake the Neon compute.
 */
const PUBLIC_CACHE = 'public, s-maxage=3600, stale-while-revalidate=86400';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const q = searchParams.get('q')?.toLowerCase().trim() || '';
  const county = searchParams.get('county') || '';
  const tier = searchParams.get('tier') || '';
  const gender = searchParams.get('gender') || '';
  const cluster = searchParams.get('cluster') || '';

  const limit = Math.min(parseInt(searchParams.get('limit') || '50', 10) || 50, 200);
  const offset = parseInt(searchParams.get('offset') || '0', 10) || 0;
  const sort = searchParams.get('sort') || 'name';
  const order = searchParams.get('order') === 'desc' ? 'desc' : 'asc';
  const format = (searchParams.get('format') || 'json').toLowerCase();

  let schools: unknown[] = [];
  let total = 0;
  let source: 'database' | 'static' = 'static';

  const dbResult = await tryDb(async (prisma) => {
    const where: Record<string, unknown> = {};

    if (q) {
      where.OR = [
        { name: { contains: q, mode: 'insensitive' } },
        { county: { contains: q, mode: 'insensitive' } },
        { shortName: { contains: q, mode: 'insensitive' } },
        { notes: { contains: q, mode: 'insensitive' } },
      ];
    }

    if (county) where.county = { equals: county, mode: 'insensitive' };
    if (tier) where.tier = { equals: tier, mode: 'insensitive' };
    if (gender) where.gender = { equals: gender, mode: 'insensitive' };
    if (cluster) where.cluster = { equals: cluster, mode: 'insensitive' };

    const orderBy: Record<string, string> = {};
    if (['name', 'county', 'tier', 'rank'].includes(sort)) {
      orderBy[sort] = order;
    } else {
      orderBy.name = 'asc';
    }

    const [rows, count] = await Promise.all([
      prisma.school.findMany({ where, orderBy, take: limit, skip: offset }),
      prisma.school.count({ where }),
    ]);
    return { rows, count };
  });

  const noFilters = !q && !county && !tier && !gender && !cluster;
  // Use DB when connected. If the DB has never been seeded (unfiltered total 0),
  // fall back to static JSON so the public API still serves the directory.
  if (dbResult && !(noFilters && dbResult.count === 0)) {
    schools = dbResult.rows;
    total = dbResult.count;
    source = 'database';
  } else {
    const filtered = filterStaticSchools({
      q,
      county,
      tier,
      gender,
      cluster,
      sort,
      order,
      limit,
      offset,
    });
    schools = filtered.schools;
    total = filtered.total;
    source = 'static';
  }

  const data = {
    total,
    count: schools.length,
    limit,
    offset,
    hasMore: offset + schools.length < total,
    generated: new Date().toISOString(),
    source,
    filters: { q, county, tier, gender, cluster },
    schools,
  };

  if (format === 'csv') {
    const headers = [
      'id',
      'name',
      'slug',
      'county',
      'tier',
      'rank',
      'gender',
      'cluster',
      'shortName',
      'address',
      'website',
    ];
    const csvRows = [
      headers.join(','),
      ...schools.map((s) => {
        const row = s as Record<string, unknown>;
        return headers
          .map((h) => {
            const val = row[h] ?? '';
            const str = String(val).replace(/"/g, '""');
            return str.includes(',') || str.includes('"') || str.includes('\n')
              ? `"${str}"`
              : str;
          })
          .join(',');
      }),
    ];

    return new NextResponse(csvRows.join('\n'), {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="kenyan-schools-${Date.now()}.csv"`,
        'Cache-Control': PUBLIC_CACHE,
      },
    });
  }

  return NextResponse.json(data, { headers: { 'Cache-Control': PUBLIC_CACHE } });
}
