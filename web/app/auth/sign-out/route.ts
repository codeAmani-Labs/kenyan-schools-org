import { auth } from '@/lib/auth/server';
import { NextRequest, NextResponse } from 'next/server';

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

export async function GET(req: NextRequest) {
  return signOutAndRedirect(req);
}
