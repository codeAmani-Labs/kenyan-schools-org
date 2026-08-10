import { auth } from '@/lib/auth/server';

/**
 * Protect /admin/* with Neon Auth session.
 * Next.js 16 still supports middleware.ts; auth.middleware redirects to loginUrl.
 */
export default auth.middleware({
  loginUrl: '/auth/sign-in',
});

export const config = {
  matcher: ['/admin/:path*'],
};

// Protects /admin/tools as well (geocode · gemini · imagine)
