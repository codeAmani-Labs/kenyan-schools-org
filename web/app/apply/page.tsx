import React, { Suspense } from 'react';
import Link from 'next/link';
import ApplyFormClient from './ApplyFormClient';
import Footer from '../components/Footer';
import { getSessionUser } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Apply to Become a Contributor | CodeAmani Labs',
  description:
    'Apply to help maintain the Kenyan Schools Directory. Tracked contributors. Opt-in for public listing.',
};

export default async function ApplyPage() {
  const user = await getSessionUser();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <nav className="glass-nav sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-6 flex h-14 items-center justify-between text-sm">
          <Link href="/" className="font-semibold flex items-center gap-2">
            Kenyan Schools{' '}
            <span className="text-xs text-[var(--accent)]">by CodeAmani Labs</span>
          </Link>
          <div className="flex gap-4 items-center">
            <Link href="/contributors" className="hover:text-[var(--accent)]">
              Contributors
            </Link>
            <Link href="/contribute" className="hover:text-[var(--accent)]">
              Contribute
            </Link>
            {user ? (
              <>
                <span className="text-[var(--subtle)] text-xs hidden sm:inline">
                  {user.email}
                </span>
                <a href="/auth/sign-out" className="hover:text-[var(--accent)]">
                  Sign out
                </a>
              </>
            ) : (
              <Link
                href="/auth/sign-in?next=/apply"
                className="text-[var(--accent)] hover:underline"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-2xl px-6 pt-12 pb-20">
        <div className="mb-8">
          <div className="uppercase text-xs tracking-[3px] text-[var(--accent)] mb-1">
            JOIN THE TEAM
          </div>
          <h1 className="hero-title text-5xl font-semibold tracking-[-2px]">
            Apply to Become a Contributor
          </h1>
          <p className="mt-3 text-lg text-[var(--muted)]">
            Help build and maintain the most reliable public directory of Kenyan
            schools. All applications are reviewed by the CodeAmani Labs team.
          </p>
          {!user && (
            <p className="mt-3 text-sm text-[var(--accent)]">
              Optional:{' '}
              <Link href="/auth/sign-up?next=/apply" className="underline">
                create a Neon Auth account
              </Link>{' '}
              first so we can prefill your name and email.
            </p>
          )}
        </div>

        <div className="glass-card rounded-3xl p-8 border border-[var(--glass-border)]">
          <Suspense fallback={<div className="text-center py-8">Loading form…</div>}>
            <ApplyFormClient
              initialName={user?.name || ''}
              initialEmail={user?.email || ''}
            />
          </Suspense>
        </div>
      </div>

      <Footer />
    </div>
  );
}
