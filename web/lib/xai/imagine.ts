/**
 * xAI Imagine image generation — xai-agent patterns.
 * Env: XAI_API_KEY via Hazina. Docs: https://docs.x.ai/developers/model-capabilities/images/generation
 * Cost: prefer grok-imagine-image for drafts; quality model only when requested.
 */

export type ImagineImageResult =
  | { ok: true; url?: string; b64?: string; model: string }
  | { ok: false; error: string };

function apiKey(): string | undefined {
  return (
    process.env.XAI_API_KEY?.trim() ||
    process.env.GROK_API_KEY?.trim() ||
    undefined
  );
}

export function isImagineConfigured(): boolean {
  return Boolean(apiKey());
}

export async function generateImagineImage(opts: {
  prompt: string;
  model?: string;
  aspectRatio?: string;
  n?: number;
  responseFormat?: 'url' | 'b64_json';
}): Promise<ImagineImageResult> {
  const key = apiKey();
  if (!key) return { ok: false, error: 'XAI_API_KEY missing' };

  const model =
    opts.model ||
    process.env.XAI_IMAGE_MODEL ||
    process.env.XAI_IMAGINE_MODEL ||
    'grok-imagine-image';
  const base = (process.env.XAI_BASE_URL || 'https://api.x.ai/v1').replace(
    /\/$/,
    '',
  );

  const body: Record<string, unknown> = {
    model,
    prompt: opts.prompt,
    n: opts.n ?? 1,
    aspect_ratio: opts.aspectRatio || '16:9',
  };
  if (opts.responseFormat === 'b64_json') {
    body.response_format = 'b64_json';
  }

  try {
    const res = await fetch(`${base}/images/generations`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return {
        ok: false,
        error: `imagine_http_${res.status}: ${text.slice(0, 200)}`,
      };
    }

    const data = (await res.json()) as {
      data?: Array<{ url?: string; b64_json?: string }>;
    };
    const first = data.data?.[0];
    if (!first) return { ok: false, error: 'empty_image_response' };

    return {
      ok: true,
      url: first.url,
      b64: first.b64_json,
      model,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'imagine_failed',
    };
  }
}

/** Brand-safe prompt for school discovery cards (not photo-realistic people). */
export function schoolCardPrompt(school: {
  name: string;
  county: string;
  tier: string;
}): string {
  return (
    `Elegant editorial illustration for a Kenyan secondary school directory card. ` +
    `Subject: abstract architectural silhouette of a school campus with acacia trees and Kenyan landscape of ${school.county} County. ` +
    `No real people, no logos, no readable text, no exam results. ` +
    `Style: premium dark obsidian background with muted gold accents, modern geometric shapes, soft film grain. ` +
    `Mood: authoritative public education archive. School context: ${school.name}, ${school.tier} tier. ` +
    `Wide 16:9 composition for social share.`
  );
}
