import Link from 'next/link';
import { getSessionUser, getAdminEmails, isAdminEmail } from '@/lib/auth/session';

/**
 * Shared admin chrome — server session is the source of truth so tab switches
 * do not flash “logged out” while client APIs load.
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  const allowlist = getAdminEmails();
  const isAdmin = user ? isAdminEmail(user.email) : false;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="border-b border-[var(--glass-border)] bg-[var(--surface)]/80 backdrop-blur-md sticky top-16 z-[90]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap items-center gap-3 text-sm">
            <Link href="/" className="text-[var(--accent)] hover:underline">
              ← Home
            </Link>
            <span className="text-[var(--subtle)]">|</span>
            <Link href="/admin/suggestions" className="hover:text-[var(--accent)]">
              Suggestions
            </Link>
            <Link href="/admin/applications" className="hover:text-[var(--accent)]">
              Applications
            </Link>
            <Link href="/admin/tools" className="hover:text-[var(--accent)]">
              Tools
            </Link>
          </nav>

          <div className="flex items-center gap-3 text-sm">
            {user ? (
              <>
                <span className="text-[var(--muted)]">
                  {user.email}
                  {isAdmin ? (
                    <span className="ml-2 text-[10px] uppercase tracking-wider text-[var(--accent)]">
                      admin
                    </span>
                  ) : allowlist.length === 0 ? (
                    <span className="ml-2 text-[10px] uppercase tracking-wider text-amber-500">
                      allowlist missing
                    </span>
                  ) : (
                    <span className="ml-2 text-[10px] uppercase tracking-wider text-[var(--subtle)]">
                      not on allowlist
                    </span>
                  )}
                </span>
                <form action="/auth/sign-out" method="post">
                  <button
                    type="submit"
                    className="text-[var(--subtle)] hover:text-[var(--fg)] underline-offset-2 hover:underline"
                  >
                    Sign out
                  </button>
                </form>
              </>
            ) : (
              <Link
                href="/auth/sign-in?next=/admin/suggestions"
                className="text-[var(--accent)] underline"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>

      {user && !isAdmin && allowlist.length > 0 && (
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-4">
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-[var(--fg)]">
            Signed in as <strong>{user.email}</strong>, but this address is not on the admin
            allowlist. Ask an operator to add it to <code className="text-[var(--accent)]">ADMIN_EMAILS</code>.
          </div>
        </div>
      )}

      {user && allowlist.length === 0 && (
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-4">
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-[var(--fg)]">
            <code className="text-[var(--accent)]">ADMIN_EMAILS</code> is not configured on this
            deployment. Set it via Hazina and redeploy.
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">{children}</div>
    </div>
  );
}
