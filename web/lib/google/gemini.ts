/**
 * Google AI Studio / Gemini helpers — google-studio-agent patterns.
 * Env: GEMINI_API_KEY | GOOGLE_API_KEY | GOOGLE_AI_STUDIO_API_KEY via Hazina.
 * Prefer Flash for cost. Docs: https://ai.google.dev/
 */

function geminiKey(): string | undefined {
  return (
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_API_KEY?.trim() ||
    process.env.GOOGLE_AI_STUDIO_API_KEY?.trim() ||
    process.env.GOOGLE_STUDIO_API_KEY?.trim() ||
    undefined
  );
}

export function isGeminiConfigured(): boolean {
  return Boolean(geminiKey());
}

export function geminiModel(): string {
  return (
    process.env.GEMINI_MODEL?.trim() ||
    process.env.GOOGLE_GEMINI_MODEL?.trim() ||
    'gemini-2.5-flash'
  );
}

/**
 * Lightweight generateContent (Flash default) for directory assist text.
 * Not used for bulk generation without explicit product triggers.
 */
export async function geminiGenerateText(opts: {
  prompt: string;
  system?: string;
  maxOutputTokens?: number;
}): Promise<{ ok: true; text: string; model: string } | { ok: false; error: string }> {
  const key = geminiKey();
  if (!key) return { ok: false, error: 'GEMINI_API_KEY not configured' };

  const model = geminiModel();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;

  const body = {
    systemInstruction: opts.system
      ? { parts: [{ text: opts.system }] }
      : undefined,
    contents: [{ role: 'user', parts: [{ text: opts.prompt }] }],
    generationConfig: {
      maxOutputTokens: opts.maxOutputTokens ?? 512,
      temperature: 0.4,
    },
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return { ok: false, error: `gemini_http_${res.status}: ${text.slice(0, 200)}` };
    }
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text =
      data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join('')
        .trim() || '';
    if (!text) return { ok: false, error: 'gemini_empty' };
    return { ok: true, text, model };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'gemini_failed',
    };
  }
}

/** Short public-safe blurb for a school (not factual claims about exams). */
export async function draftSchoolDiscoveryBlurb(school: {
  name: string;
  county: string;
  tier: string;
  gender?: string | null;
}): Promise<{ ok: true; text: string; model: string } | { ok: false; error: string }> {
  return geminiGenerateText({
    system:
      'You write short, neutral SEO-friendly blurbs for a public Kenyan schools directory. ' +
      'Do not invent exam scores, rankings, fees, or contact details. Max 60 words. Plain text only.',
    prompt: `School: ${school.name}. County: ${school.county}. Tier: ${school.tier}. Gender: ${school.gender || 'unspecified'}. Write one paragraph for Google discovery.`,
    maxOutputTokens: 180,
  });
}
