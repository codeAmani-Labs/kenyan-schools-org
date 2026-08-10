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
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-[#c5a46e] to-[#9a7440] flex items-center justify-center">
            <span className="text-[#050505] font-semibold text-xl tracking-[-1px]">
              KS
            </span>
          </div>
          <div>
            <div className="font-semibold text-xl tracking-[-0.5px] elegant-title">
              Kenyan Schools
            </div>
            <div className="text-[9px] text-[#c5a46e] -mt-1 font-mono tracking-[1px]">
              by CodeAmani Labs
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-2 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                l.highlight
                  ? 'ml-2 px-4 py-2 rounded-full border border-white/20 hover:bg-white/5 text-[#c5a46e] font-medium transition-colors'
                  : 'px-4 py-2 rounded-full hover:bg-white/5 transition-colors'
              }
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/auth/sign-in"
            className="px-4 py-2 rounded-full hover:bg-white/5 transition-colors hidden md:block text-[#c5b9a3]"
          >
            Sign in
          </Link>
          <Link
            href="/apply"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-[#c5a46e] px-5 py-2 text-sm font-medium text-[#050505] hover:bg-[#d4b48c] active:bg-[#b38b4f] transition-all"
          >
            Apply to Contribute
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 hover:bg-white/5"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#050505]/95 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-1 text-sm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={
                  l.highlight
                    ? 'px-3 py-3 rounded-xl text-[#c5a46e] font-medium'
                    : 'px-3 py-3 rounded-xl hover:bg-white/5'
                }
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/apply"
              onClick={() => setOpen(false)}
              className="mt-2 text-center rounded-full bg-[#c5a46e] px-5 py-3 font-medium text-[#050505]"
            >
              Apply to Contribute
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
