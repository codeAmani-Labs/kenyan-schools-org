'use client';

import { useActionState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { signUpWithEmail } from './actions';

function SignUpForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get('next') || '/apply';
  const [state, formAction, isPending] = useActionState(signUpWithEmail, null);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[color-mix(in_srgb,var(--accent)_70%,black)] text-[var(--on-accent)] font-semibold mb-4">
            KS
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Create account</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            For contributors and directory stewards
          </p>
        </div>

        <form
          action={formAction}
          className="glass-card rounded-3xl border border-[var(--glass-border)] p-7 space-y-4"
        >
          <input type="hidden" name="next" value={next} />
          <div>
            <label htmlFor="name" className="block text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--fg)] px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--fg)] px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--fg)] px-4 py-3 text-sm"
            />
            <p className="mt-1 text-[10px] text-[var(--subtle)]">At least 8 characters</p>
          </div>

          {state?.error && (
            <div className="rounded-2xl border border-red-900/50 bg-red-950/40 px-4 py-2 text-sm text-red-200">
              {state.error}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-2xl bg-[var(--accent)] py-3 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 disabled:opacity-60"
          >
            {isPending ? 'Creating…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--subtle)]">
          Already have an account?{' '}
          <Link href={`/auth/sign-in?next=${encodeURIComponent(next)}`} className="text-[var(--accent)] underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function SignUpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg)]" />}>
      <SignUpForm />
    </Suspense>
  );
}
