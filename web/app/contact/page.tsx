import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import ContactForm from './ContactForm';
import {
  EMAIL_DIRECTORY,
  PLATFORM_EMAILS,
  mailto,
} from '@/lib/email/addresses';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact the Kenyan Schools Directory — contact@, contributors@, and listings@kenyanschools.org.',
  alternates: { canonical: 'https://kenyanschools.org/contact' },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Nav />

      <div className="mx-auto max-w-3xl px-6 pt-12 pb-20">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] font-medium mb-3">
          Get in touch
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold italic tracking-tight mb-4">
          Contact
        </h1>
        <p className="text-lg text-[var(--muted)] leading-relaxed max-w-2xl mb-10">
          Reach the Kenyan Schools Directory team. Mailboxes on{' '}
          <strong className="text-[var(--fg)] not-italic font-semibold">
            kenyanschools.org
          </strong>{' '}
          are monitored via CodeAmani Labs.
        </p>

        {/* Address cards */}
        <div className="grid gap-3 mb-12">
          {EMAIL_DIRECTORY.map((row) => (
            <a
              key={row.address}
              href={mailto(row.key)}
              className="block rounded-2xl border border-[var(--glass-border)] bg-white/[0.03] px-5 py-4 hover:border-[#c5a46e]/40 transition"
            >
              <div className="text-xs uppercase tracking-[0.15em] text-[var(--subtle)] mb-1">
                {row.label}
              </div>
              <div className="font-mono text-sm sm:text-base text-[var(--accent)]">
                {row.address}
              </div>
              <p className="mt-2 text-sm text-[var(--muted)]">{row.purpose}</p>
            </a>
          ))}
        </div>

        <div className="rounded-3xl border border-[var(--glass-border)] glass-card p-6 sm:p-8 mb-10">
          <h2 className="text-xl font-bold italic text-[var(--fg)] mb-1">
            Send a message
          </h2>
          <p className="text-sm text-[var(--subtle)] mb-6">
            Form messages are delivered with Resend to the matching platform
            address. You can also write us directly.
          </p>
          <ContactForm />
        </div>

        <div className="text-sm text-[var(--subtle)] space-y-2">
          <p>
            Prefer GitHub?{' '}
            <a
              href="https://github.com/codeAmani-Labs/kenyan-schools-org/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:underline"
            >
              Open an issue
            </a>
            .
          </p>
          <p>
            Want to volunteer?{' '}
            <Link href="/apply" className="text-[var(--accent)] hover:underline">
              Apply as a contributor
            </Link>{' '}
            or email{' '}
            <a
              href={mailto('contributors')}
              className="text-[var(--accent)] hover:underline"
            >
              {PLATFORM_EMAILS.contributors}
            </a>
            .
          </p>
          <p>
            <Link href="/privacy" className="hover:text-white underline">
              Privacy
            </Link>
            {' · '}
            <Link href="/about" className="hover:text-white underline">
              Manifesto
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
