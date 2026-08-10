import { auth } from '@/lib/auth/server';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Sign-out is POST-only so browsers / prefetch never wipe the session on GET.
 * Admin chrome uses `<form method="post" action="/auth/sign-out">`.
 */
async function signOutAndRedirect(req: NextRequest) {
  try {
    await auth.signOut();
  } catch (err) {
    console.error('[auth] signOut:', err);
  }
  const origin = req.nextUrl.origin;
  return NextResponse.redirect(new URL('/', origin), { status: 303 });
}

export async function POST(req: NextRequest) {
  return signOutAndRedirect(req);
}

/** GET → home without signing out (avoids accidental logout from links/prefetch). */
export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin;
  return NextResponse.redirect(new URL('/', origin), { status: 303 });
}
