'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/schools', label: 'Index' },
  { href: '/counties', label: 'By County' },
  { href: '/directory', label: 'Directory' },
  { href: '/contribute', label: 'Contribute' },
  { href: '/apply', label: 'Apply' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/support', label: 'Support', highlight: true },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="glass-nav sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[color-mix(in_srgb,var(--accent)_70%,black)] flex items-center justify-center">
            <span className="text-[var(--on-accent)] font-semibold text-xl tracking-[-1px]">
              KS
            </span>
          </div>
          <div>
            <div className="font-semibold text-xl tracking-[-0.5px] elegant-title text-[var(--accent)]">
              Kenyan Schools
            </div>
            <div className="text-[9px] text-[var(--accent)] -mt-1 font-mono tracking-[1px]">
              by CodeAmani Labs
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-2 text-sm text-[var(--fg)]">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                l.highlight
                  ? 'ml-2 px-4 py-2 rounded-full border border-[var(--glass-border)] hover:bg-[var(--surface)] text-[var(--accent)] font-medium transition-colors'
                  : 'px-4 py-2 rounded-full hover:bg-[var(--surface)] transition-colors'
              }
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/auth/sign-in"
            className="px-4 py-2 rounded-full hover:bg-[var(--surface)] transition-colors hidden md:block text-[var(--muted)]"
          >
            Sign in
          </Link>
          <Link
            href="/apply"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-medium text-[var(--on-accent)] hover:opacity-90 transition-all"
          >
            Apply to Contribute
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--fg)] hover:bg-[var(--surface)]"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--glass-border)] bg-[var(--bg)]/95 backdrop-blur-md text-[var(--fg)]">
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
            <Link
              href="/apply"
              onClick={() => setOpen(false)}
              className="mt-2 text-center rounded-full bg-[var(--accent)] px-5 py-3 font-medium text-[var(--on-accent)]"
            >
              Apply to Contribute
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
