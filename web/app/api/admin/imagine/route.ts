import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/session';
import { isFeatureEnabled } from '@/lib/features';
import {
  generateImagineImage,
  isImagineConfigured,
  schoolCardPrompt,
} from '@/lib/xai/imagine';
import { getStaticSchoolBySlug } from '@/lib/schools-data';
import { hasDatabase } from '@/lib/env';
import prisma from '@/lib/db';

/**
 * POST { slug?, prompt?, quality? } — generate one Imagine still for a school card.
 * Cost: ~$0.02 (fast) or ~$0.05 (quality). Admin only. No bulk loops.
 * xai-agent: XAI_API_KEY via Hazina.
 */
export async function POST(req: NextRequest) {
  if (!isFeatureEnabled('imagine')) {
    return NextResponse.json(
      { error: 'Imagine feature disabled' },
      { status: 503 },
    );
  }
  if (!isImagineConfigured()) {
    return NextResponse.json(
      { error: 'XAI_API_KEY not configured' },
      { status: 503 },
    );
  }

  const authz = await requireAdmin();
  if (!authz.ok) {
    return NextResponse.json({ error: authz.error }, { status: authz.status });
  }

  const body = await req.json().catch(() => ({}));
  const slug = typeof body.slug === 'string' ? body.slug : '';
  const quality = Boolean(body.quality);
  let prompt =
    typeof body.prompt === 'string' && body.prompt.trim()
      ? body.prompt.trim()
      : '';

  if (!prompt && slug) {
    let school =
      getStaticSchoolBySlug(slug) ||
      (hasDatabase()
        ? await prisma.school.findUnique({ where: { slug } })
        : null);
    if (!school) {
      return NextResponse.json({ error: 'School not found' }, { status: 404 });
    }
    prompt = schoolCardPrompt({
      name: school.name,
      county: school.county,
      tier: String(school.tier),
    });
  }

  if (!prompt) {
    return NextResponse.json(
      { error: 'Provide slug or prompt' },
      { status: 400 },
    );
  }

  const result = await generateImagineImage({
    prompt,
    model: quality ? 'grok-imagine-image-quality' : 'grok-imagine-image',
    aspectRatio: '16:9',
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  return NextResponse.json({
    ok: true,
    url: result.url,
    model: result.model,
    slug: slug || null,
    admin: authz.user.email,
    note: 'Ephemeral image URL — download or re-host promptly.',
  });
}
