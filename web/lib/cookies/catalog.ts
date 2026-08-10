/**
 * Cookie catalog — full-dev-template pattern (docs/COOKIES.md).
 * Same names as template so fleet analytics (ds_*) stay compatible.
 */

export type CookieCategory = 'necessary' | 'functional' | 'analytics';

export type CookieDef = {
  name: string;
  category: CookieCategory;
  description: string;
  maxAge: number;
  path?: string;
  sameSite?: 'lax' | 'strict' | 'none';
};

export const CONSENT_COOKIE = 'ds_consent';
export const CONSENT_VERSION = 1;
export const ANON_ID_COOKIE = 'ds_aid';
export const SESSION_ID_COOKIE = 'ds_sid';

export const COOKIE_CATALOG: CookieDef[] = [
  {
    name: CONSENT_COOKIE,
    category: 'necessary',
    description: 'Stores your cookie preference choices (versioned).',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  },
  {
    name: ANON_ID_COOKIE,
    category: 'analytics',
    description: 'Anonymous visitor id for first-party analytics (after consent).',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  },
  {
    name: SESSION_ID_COOKIE,
    category: 'analytics',
    description: 'Short-lived session id for engagement metrics (after consent).',
    maxAge: 60 * 30,
    sameSite: 'lax',
  },
];
