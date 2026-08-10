/**
 * Feature flags — full-dev-template pattern (FEATURES.md).
 * Product-relevant defaults for Kenyan Schools.
 */

function envOn(name: string, defaultOn = true): boolean {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return defaultOn;
  const v = String(raw).trim().toLowerCase();
  if (['0', 'false', 'off', 'no', 'disabled'].includes(v)) return false;
  if (['1', 'true', 'on', 'yes', 'enabled'].includes(v)) return true;
  return defaultOn;
}

export type FeatureFlags = {
  seo: boolean;
  analytics: boolean;
  cookies: boolean;
  contributions: boolean;
  /** Google Maps Embed / deep links */
  maps: boolean;
  /** Gemini assist (admin / opt-in API) */
  gemini: boolean;
  /** xAI Imagine school cards (admin API; spend-aware) */
  imagine: boolean;
};

export function getFeatures(): FeatureFlags {
  return {
    seo: envOn('NEXT_PUBLIC_FEATURE_SEO', true),
    analytics: envOn('NEXT_PUBLIC_FEATURE_ANALYTICS', true),
    cookies: envOn('NEXT_PUBLIC_FEATURE_COOKIES', true),
    contributions: envOn('NEXT_PUBLIC_FEATURE_CONTRIBUTIONS', true),
    maps: envOn('NEXT_PUBLIC_FEATURE_MAPS', true),
    gemini: envOn('NEXT_PUBLIC_FEATURE_GEMINI', true),
    imagine: envOn('NEXT_PUBLIC_FEATURE_IMAGINE', true),
  };
}

export function isFeatureEnabled(key: keyof FeatureFlags): boolean {
  return getFeatures()[key];
}
