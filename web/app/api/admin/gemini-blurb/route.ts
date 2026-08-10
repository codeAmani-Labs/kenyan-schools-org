import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/session';
import { isFeatureEnabled } from '@/lib/features';
import {
  draftSchoolDiscoveryBlurb,
  isGeminiConfigured,
} from '@/lib/google/gemini';
import { getStaticSchoolBySlug } from '@/lib/schools-data';
import { hasDatabase } from '@/lib/env';
import prisma from '@/lib/db';

/**
 * POST { slug } — Gemini Flash draft blurb for SEO/discovery (admin review only).
 * google-studio-agent: GEMINI_API_KEY. Does not auto-publish.
 */
export async function POST(req: NextRequest) {
  if (!isFeatureEnabled('gemini')) {
    return NextResponse.json(
      { error: 'Gemini feature disabled' },
      { status: 503 },
    );
  }
  if (!isGeminiConfigured()) {
    return NextResponse.json(
      { error: 'GEMINI_API_KEY not configured' },
      { status: 503 },
    );
  }

  const authz = await requireAdmin();
  if (!authz.ok) {
    return NextResponse.json({ error: authz.error }, { status: authz.status });
  }

  const body = await req.json().catch(() => ({}));
  const slug = typeof body.slug === 'string' ? body.slug : '';
  if (!slug) {
    return NextResponse.json({ error: 'slug required' }, { status: 400 });
  }

  const school =
    getStaticSchoolBySlug(slug) ||
    (hasDatabase()
      ? await prisma.school.findUnique({ where: { slug } })
      : null);

  if (!school) {
    return NextResponse.json({ error: 'School not found' }, { status: 404 });
  }

  const result = await draftSchoolDiscoveryBlurb({
    name: school.name,
    county: school.county,
    tier: String(school.tier),
    gender: school.gender,
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  return NextResponse.json({
    ok: true,
    slug,
    text: result.text,
    model: result.model,
    admin: authz.user.email,
    note: 'Draft only — verify facts before publishing as notes/description.',
  });
}
