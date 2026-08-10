import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[color-mix(in_srgb,var(--accent)_70%,black)] text-[var(--on-accent)] font-semibold text-lg mb-6">
          KS
        </div>
        <p className="text-xs tracking-[2px] text-[var(--accent)] uppercase mb-3">
          404 · Not found
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
          This page is not in the directory
        </h1>
        <p className="text-[var(--muted)] mb-8">
          The school or page you are looking for may have moved, or the link is
          outdated.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/"
            className="rounded-2xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
          >
            Home
          </Link>
          <Link
            href="/schools"
            className="rounded-2xl border border-[var(--glass-border)] px-6 py-3 text-sm hover:bg-[var(--surface)]"
          >
            School index
          </Link>
          <Link
            href="/directory"
            className="rounded-2xl border border-[var(--glass-border)] px-6 py-3 text-sm hover:bg-[var(--surface)]"
          >
            Directory
          </Link>
        </div>
      </div>
    </div>
  );
}
