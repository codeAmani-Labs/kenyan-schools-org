import { auth } from '@/lib/auth/server';
import type { NextRequest } from 'next/server';

/**
 * Protect /admin/* HTML pages with Neon Auth session.
 * API routes under /api/admin use requireAdmin() instead (JSON errors).
 * Next.js 16: proxy.ts convention (formerly middleware.ts).
 *
 * The Neon Auth middleware is created on the first matched request, never at module load,
 * so the build does not need the Neon Auth env.
 */
type AuthMiddleware = ReturnType<typeof auth.middleware>;

let cachedMiddleware: AuthMiddleware | undefined;

function getMiddleware(): AuthMiddleware {
  if (!cachedMiddleware) {
    cachedMiddleware = auth.middleware({
      loginUrl: '/auth/sign-in',
    });
  }
  return cachedMiddleware;
}

export default function proxy(request: NextRequest) {
  return getMiddleware()(request);
}

export const config = {
  // Admin UI pages only (/api/admin/* is separate and uses requireAdmin JSON errors)
  matcher: ['/admin/:path*'],
};
