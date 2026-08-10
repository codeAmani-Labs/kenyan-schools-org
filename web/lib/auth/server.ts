import { createNeonAuth } from '@neondatabase/auth/next/server';

/**
 * Neon Managed Better Auth — project rough-truth-55533871.
 * Lazy init so `next build` works when secrets are injected at runtime only.
 */

type NeonAuth = ReturnType<typeof createNeonAuth>;

let _auth: NeonAuth | undefined;

function getAuth(): NeonAuth {
  if (_auth) return _auth;
  const baseUrl = process.env.NEON_AUTH_BASE_URL?.trim();
  const cookieSecret = process.env.NEON_AUTH_COOKIE_SECRET?.trim();
  if (!baseUrl || !cookieSecret) {
    throw new Error(
      'Neon Auth not configured: set NEON_AUTH_BASE_URL and NEON_AUTH_COOKIE_SECRET (Hazina project kenyan-schools-org).',
    );
  }
  _auth = createNeonAuth({
    baseUrl,
    cookies: {
      secret: cookieSecret,
      // Lax so session survives normal same-site navigations / redirects after sign-in.
      // Strict (package default) can drop cookies in some multi-step redirect flows.
      sameSite: 'lax',
      // Cache session payload on the edge for 10 minutes (token TTL is separate).
      sessionDataTtl: 600,
    },
    logLevel: process.env.NODE_ENV === 'production' ? 'warn' : 'debug',
  });
  return _auth;
}

/** Proxy so `auth.handler()` / `auth.middleware()` work without eager load. */
export const auth = new Proxy({} as NeonAuth, {
  get(_t, prop, receiver) {
    const instance = getAuth();
    const value = Reflect.get(instance, prop, receiver);
    return typeof value === 'function' ? value.bind(instance) : value;
  },
});
