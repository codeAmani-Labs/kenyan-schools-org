'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';
import { authClient } from '@/lib/auth/client';

/** Primary nav links — About lives in footer; Apply is the gold CTA only (not duplicated). */
const links = [
  { href: '/directory', label: 'Directory' },
  { href: '/schools', label: 'Index' },
  { href: '/counties', label: 'Counties' },
  { href: '/contribute', label: 'Contribute' },
  { href: '/contact', label: 'Contact' },
  { href: '/support', label: 'Support', highlight: true },
];

function AuthControls({
  mobile,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  if (isPending) {
    return (
      <span
        className={
          mobile
            ? 'px-3 py-3 text-[var(--subtle)]'
            : 'px-3 py-2 text-[var(--subtle)] text-xs'
        }
        aria-hidden
      >
        …
      </span>
    );
  }

  if (user) {
    const label = user.name?.trim() || user.email;
    return (
      <>
        <Link
          href="/admin/suggestions"
          onClick={onNavigate}
          className={
            mobile
              ? 'px-3 py-3 rounded-xl text-[var(--accent)] hover:bg-[var(--surface)]'
              : 'px-3 py-2 rounded-full hover:bg-[var(--surface)] transition-colors text-[var(--muted)] max-w-[12rem] truncate'
          }
          title={user.email}
        >
          {mobile ? user.email : label}
        </Link>
        <form action="/auth/sign-out" method="post" className={mobile ? 'px-3 py-2' : ''}>
          <button
            type="submit"
            className={
              mobile
                ? 'w-full text-left px-0 py-1 text-[var(--subtle)] hover:text-[var(--fg)]'
                : 'px-3 py-2 rounded-full hover:bg-[var(--surface)] transition-colors text-[var(--subtle)]'
            }
          >
            Sign out
          </button>
        </form>
      </>
    );
  }

  return (
    <Link
      href="/auth/sign-in"
      onClick={onNavigate}
      className={
        mobile
          ? 'px-3 py-3 rounded-xl text-[var(--muted)] hover:bg-[var(--surface)]'
          : 'px-3 py-2 rounded-full hover:bg-[var(--surface)] transition-colors text-[var(--muted)]'
      }
    >
      Sign in
    </Link>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="glass-nav sticky top-0 z-[110] w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center gap-3 group min-w-0"
          onClick={() => setOpen(false)}
        >
          <div className="h-9 w-9 shrink-0 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[color-mix(in_srgb,var(--accent)_70%,black)] flex items-center justify-center">
            <span className="text-[var(--on-accent)] font-semibold text-xl tracking-[-1px]">
              KS
            </span>
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-lg sm:text-xl tracking-[-0.5px] elegant-title text-[var(--accent)] truncate">
              Kenyan Schools
            </div>
            <div className="text-[9px] text-[var(--accent)] -mt-1 font-mono tracking-[1px] hidden sm:block">
              by CodeAmani Labs
            </div>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1 text-sm text-[var(--fg)] flex-1 justify-end">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                l.highlight
                  ? 'ml-1 px-3 py-2 rounded-full border border-[var(--glass-border)] hover:bg-[var(--surface)] text-[var(--accent)] font-medium transition-colors'
                  : 'px-3 py-2 rounded-full hover:bg-[var(--surface)] transition-colors'
              }
            >
              {l.label}
            </Link>
          ))}
          <AuthControls />
          <Link
            href="/apply"
            className="ml-1 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)] hover:opacity-90 transition-all"
          >
            Apply
          </Link>
          <div className="ml-2 pl-2 border-l border-[var(--glass-border)]">
            <ThemeSwitcher />
          </div>
        </div>

        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <ThemeSwitcher />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--fg)] hover:bg-[var(--surface)]"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[var(--glass-border)] bg-[var(--bg)]/95 backdrop-blur-md text-[var(--fg)]">
          <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-1 text-sm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={
                  l.highlight
                    ? 'px-3 py-3 rounded-xl text-[var(--accent)] font-medium'
                    : 'px-3 py-3 rounded-xl hover:bg-[var(--surface)]'
                }
              >
                {l.label}
              </Link>
            ))}
            <AuthControls mobile onNavigate={() => setOpen(false)} />
            <Link
              href="/apply"
              onClick={() => setOpen(false)}
              className="mt-2 text-center rounded-full bg-[var(--accent)] px-5 py-3 font-medium text-[var(--on-accent)]"
            >
              Apply
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
