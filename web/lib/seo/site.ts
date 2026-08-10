/**
 * Site-wide SEO / discovery config (full-dev-template pattern).
 * Prefer NEXT_PUBLIC_APP_URL; fall back to NEXT_PUBLIC_SITE_URL for legacy binds.
 */

export type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  url: string;
  locale: string;
  twitterHandle?: string;
  /** When false, AI training bots are disallowed in robots.txt */
  aiTrainingAllowed: boolean;
  publisherName: string;
  publisherUrl: string;
};

function envBool(name: string, defaultValue: boolean): boolean {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return defaultValue;
  const v = String(raw).trim().toLowerCase();
  if (['0', 'false', 'off', 'no', 'disabled'].includes(v)) return false;
  if (['1', 'true', 'on', 'yes', 'enabled'].includes(v)) return true;
  return defaultValue;
}

export function getSiteUrl(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  const port = process.env.PORT || '3232';
  return `http://localhost:${port}`;
}

export function getSiteConfig(): SiteConfig {
  const name =
    process.env.NEXT_PUBLIC_PRODUCT_NAME?.trim() || 'Kenyan Schools Directory';
  return {
    name,
    shortName:
      process.env.NEXT_PUBLIC_PRODUCT_SLUG?.trim() || 'kenyan-schools-org',
    description:
      process.env.NEXT_PUBLIC_SITE_DESCRIPTION?.trim() ||
      "Public directory of Kenya's secondary schools across all 47 counties — verified sources, open data, community curated. Built by CodeAmani Labs.",
    url: getSiteUrl(),
    locale: process.env.NEXT_PUBLIC_SITE_LOCALE?.trim() || 'en_KE',
    twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE?.trim() || undefined,
    aiTrainingAllowed: envBool('SEO_AI_TRAINING_ALLOWED', true),
    publisherName: 'CodeAmani Labs',
    publisherUrl: 'https://codeamanilabs.org/',
  };
}

/** Absolute URL helper */
export function absoluteUrl(path = '/'): string {
  const base = getSiteUrl();
  if (!path || path === '/') return base;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
