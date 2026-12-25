import { cookies } from 'next/headers';
import { auth } from '@/lib/auth/server';

/**
 * Prefix shared by every Neon Auth cookie: session_token, local.session_data, and the
 * session challenge cookies. Neon Auth 0.7.0 beta sets them all with the __Secure- prefix.
 */
export const NEON_AUTH_COOKIE_PREFIX = '__Secure-neon-auth.';

/** True when the request carries any Neon Auth cookie, so the upstream session check must run. */
export function hasNeonAuthCookie(names: Iterable<string>): boolean {
  for (const name of names) {
    if (name.startsWith(NEON_AUTH_COOKIE_PREFIX)) return true;
  }
  return false;
}

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  image?: string | null;
};

/** Current session user, or null. */
export async function getSessionUser(): Promise<AuthUser | null> {
  try {
    // Anonymous visitors and crawlers carry no Neon Auth cookie at all. Answer null here instead
    // of asking Neon Auth, which would wake the database for a request that cannot be signed in.
    // If any Neon Auth cookie is present, including session_data, pass through upstream.
    const jar = await cookies();
    if (!hasNeonAuthCookie(jar.getAll().map((c) => c.name))) return null;
    const { data: session } = await auth.getSession();
    const user = session?.user;
    if (!user?.email) return null;
    return {
      id: String(user.id),
      email: String(user.email).toLowerCase(),
      name: String(user.name || user.email),
      image: (user as { image?: string | null }).image ?? null,
    };
  } catch (err) {
    console.error('[auth] getSession failed:', err);
    return null;
  }
}

/** Comma-separated admin allowlist (case-insensitive). */
export function getAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || '';
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const list = getAdminEmails();
  if (list.length === 0) return false;
  return list.includes(email.toLowerCase());
}

/** Require signed-in user; throw-style results for API handlers. */
export async function requireUser(): Promise<
  { ok: true; user: AuthUser } | { ok: false; status: 401; error: string }
> {
  const user = await getSessionUser();
  if (!user) {
    return { ok: false, status: 401, error: 'Sign in required' };
  }
  return { ok: true, user };
}

/** Require admin (session + ADMIN_EMAILS allowlist). */
export async function requireAdmin(): Promise<
  | { ok: true; user: AuthUser }
  | { ok: false; status: 401 | 403 | 503; error: string }
> {
  const emails = getAdminEmails();
  if (emails.length === 0) {
    return {
      ok: false,
      status: 503,
      error:
        'ADMIN_EMAILS is not configured. Set admin emails via Hazina (comma-separated).',
    };
  }
  const user = await getSessionUser();
  if (!user) {
    return { ok: false, status: 401, error: 'Sign in required' };
  }
  if (!isAdminEmail(user.email)) {
    return {
      ok: false,
      status: 403,
      error: 'This account is not an admin for the directory',
    };
  }
  return { ok: true, user };
}
