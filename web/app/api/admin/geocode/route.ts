import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/session';
import { geocodePlace, schoolPlaceQuery } from '@/lib/google/maps';
import { hasDatabase } from '@/lib/env';
import prisma from '@/lib/db';
import { isFeatureEnabled } from '@/lib/features';

/**
 * POST { slug } | { query } — geocode and optionally persist lat/lng for a school.
 * google-cloud-agent: Geocoding API on GOOGLE_MAPS_API_KEY.
 */
export async function POST(req: NextRequest) {
  if (!isFeatureEnabled('maps')) {
    return NextResponse.json({ error: 'Maps feature disabled' }, { status: 503 });
  }

  const authz = await requireAdmin();
  if (!authz.ok) {
    return NextResponse.json({ error: authz.error }, { status: authz.status });
  }

  const body = await req.json().catch(() => ({}));
  const slug = typeof body.slug === 'string' ? body.slug : '';
  let query = typeof body.query === 'string' ? body.query.trim() : '';
  const persist = body.persist !== false;

  if (!query && slug && hasDatabase()) {
    const school = await prisma.school.findUnique({ where: { slug } });
    if (!school) {
      return NextResponse.json({ error: 'School not found' }, { status: 404 });
    }
    query = schoolPlaceQuery(school);
  }

  if (!query) {
    return NextResponse.json(
      { error: 'Provide slug or query' },
      { status: 400 },
    );
  }

  const result = await geocodePlace(query);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  if (persist && slug && hasDatabase()) {
    await prisma.school.update({
      where: { slug },
      data: {
        lat: result.lat,
        lng: result.lng,
        gpsConfidence: 'geocoded',
        address: result.formattedAddress || undefined,
      },
    });
  }

  return NextResponse.json({
    ok: true,
    query,
    lat: result.lat,
    lng: result.lng,
    formattedAddress: result.formattedAddress,
    placeId: result.placeId,
    persisted: Boolean(persist && slug),
    admin: authz.user.email,
  });
}
