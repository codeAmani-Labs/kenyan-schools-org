import { auth } from '@/lib/auth/server';

/**
 * Protect /admin/* HTML pages with Neon Auth session.
 * API routes under /api/admin use requireAdmin() instead (JSON errors).
 * Next.js 16: proxy.ts convention (formerly middleware.ts).
 */
export default auth.middleware({
  loginUrl: '/auth/sign-in',
});

export const config = {
  // Admin UI pages only (/api/admin/* is separate and uses requireAdmin JSON errors)
  matcher: ['/admin/:path*'],
};
