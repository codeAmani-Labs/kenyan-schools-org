import {
  CONSENT_COOKIE,
  CONSENT_VERSION,
  type CookieCategory,
} from '@/lib/cookies/catalog';

export type ConsentCategories = {
  necessary: true;
  functional: boolean;
  analytics: boolean;
};

export type ConsentState = {
  v: number;
  categories: ConsentCategories;
  updatedAt: string;
};

export const DEFAULT_CONSENT: ConsentState = {
  v: CONSENT_VERSION,
  categories: {
    necessary: true,
    functional: false,
    analytics: false,
  },
  updatedAt: new Date(0).toISOString(),
};

export function parseConsent(raw: string | undefined | null): ConsentState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(decodeURIComponent(raw)) as ConsentState;
    if (!data || typeof data !== 'object' || data.v !== CONSENT_VERSION) return null;
    if (!data.categories?.necessary) return null;
    return {
      v: CONSENT_VERSION,
      categories: {
        necessary: true,
        functional: Boolean(data.categories.functional),
        analytics: Boolean(data.categories.analytics),
      },
      updatedAt: data.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function serializeConsent(state: ConsentState): string {
  return encodeURIComponent(JSON.stringify(state));
}

export function hasCategory(
  state: ConsentState | null,
  category: CookieCategory,
): boolean {
  if (category === 'necessary') return true;
  if (!state) return false;
  return Boolean(state.categories[category]);
}

export function consentFromChoices(opts: {
  functional: boolean;
  analytics: boolean;
}): ConsentState {
  return {
    v: CONSENT_VERSION,
    categories: {
      necessary: true,
      functional: opts.functional,
      analytics: opts.analytics,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function readConsentFromDocument(): ConsentState | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`),
  );
  return parseConsent(match?.[1]);
}

export function writeConsentCookie(state: ConsentState) {
  if (typeof document === 'undefined') return;
  const maxAge = 60 * 60 * 24 * 365;
  const secure =
    typeof location !== 'undefined' && location.protocol === 'https:'
      ? '; Secure'
      : '';
  document.cookie = `${CONSENT_COOKIE}=${serializeConsent(state)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}

export function readCookieClient(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function writeCookieClient(name: string, value: string, maxAge: number) {
  if (typeof document === 'undefined') return;
  const secure =
    typeof location !== 'undefined' && location.protocol === 'https:'
      ? '; Secure'
      : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}
