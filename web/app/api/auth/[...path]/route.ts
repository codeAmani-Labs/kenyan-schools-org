import { auth } from '@/lib/auth/server';
import { hasNeonAuthCookie } from '@/lib/auth/session';

/** Neon Managed Better Auth proxy handler. */
const handler = auth.handler();

type GetArgs = Parameters<typeof handler.GET>;

/**
 * Nav asks /api/auth/get-session on every page load. A visitor or crawler with
 * no Neon Auth cookie at all can never have a session, so answer null here and do not forward
 * the request to Neon Auth, which would wake the database. If any cookie whose name starts with
 * __Secure-neon-auth. is present, including local.session_data, the request passes through.
 * Every other GET path under /api/auth passes through unchanged.
 */
export async function GET(request: GetArgs[0], context: GetArgs[1]) {
  const url = new URL(request.url);
  const cookieNames = (request.headers.get('cookie') || '')
    .split(';')
    .map((part) => part.split('=')[0].trim());
  if (url.pathname.endsWith('/get-session') && !hasNeonAuthCookie(cookieNames)) {
    return Response.json(null, { headers: { 'Cache-Control': 'private, no-store' } });
  }
  return handler.GET(request, context);
}

export const POST = handler.POST;
