import Link from 'next/link';
import type { Metadata } from 'next';
import Footer from '../components/Footer';
import Nav from '../components/Nav';

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'Privacy policy for the Kenyan Schools Directory — what we collect, cookies, and how public school data is handled.',
  alternates: { canonical: 'https://kenyanschools.org/privacy' },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Nav />

      <article className="mx-auto max-w-3xl px-6 pt-14 pb-20 prose prose-invert prose-headings:text-[var(--fg)] prose-a:text-[var(--accent)]">
        <p className="text-xs tracking-[2px] text-[var(--accent)] uppercase not-prose mb-2">
          Legal
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-2 not-prose">
          Privacy
        </h1>
        <p className="text-[var(--muted)] not-prose mb-10">
          Last updated: 9 August 2026 · Operated by{' '}
          <a
            href="https://codeamanilabs.org/"
            className="text-[var(--accent)] underline"
          >
            CodeAmani Labs
          </a>
        </p>

        <section className="space-y-4 text-[var(--muted)] text-base leading-relaxed">
          <h2 className="text-xl font-semibold text-[var(--fg)]">Who we are</h2>
          <p>
            The Kenyan Schools Directory (
            <a href="https://kenyanschools.org">kenyanschools.org</a>) is a free
            public data resource for secondary schools in Kenya. Contact:{' '}
            <a href="mailto:contact@kenyanschools.org">contact@kenyanschools.org</a>.
          </p>

          <h2 className="text-xl font-semibold text-[var(--fg)] pt-4">
            School data we publish
          </h2>
          <p>
            Profiles list information about institutions (names, counties, tiers,
            public contact details when known, citations). We aim to publish only
            publicly available facts. Suggest corrections via{' '}
            <Link href="/contribute">Contribute</Link> or GitHub issues.
          </p>

          <h2 className="text-xl font-semibold text-[var(--fg)] pt-4">
            Information you send us
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[var(--fg)]">Suggestions &amp; evidence</strong>{' '}
              — field edits, optional name, message, and file uploads (stored for
              moderation).
            </li>
            <li>
              <strong className="text-[var(--fg)]">Contributor applications</strong>{' '}
              — name, email, GitHub username, and answers you provide so we can
              review your request.
            </li>
            <li>
              <strong className="text-[var(--fg)]">Support / email</strong> — if you
              write to us, we keep the correspondence needed to respond.
            </li>
          </ul>

          <h2 className="text-xl font-semibold text-[var(--fg)] pt-4">
            Cookies &amp; analytics
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[var(--fg)]">Necessary</strong> — consent
              preference (<code className="text-[var(--accent)]">ds_consent</code>) and
              any cookies required for the site to function.
            </li>
            <li>
              <strong className="text-[var(--fg)]">Optional analytics</strong> — only
              after you accept. First-party page-view events may be sent to our
              fleet analytics endpoint (no Google Ads / GA4 by default). You can
              choose “Necessary only” on the banner.
            </li>
            <li>
              <strong className="text-[var(--fg)]">Theme preference</strong> — may be
              stored locally in the browser for display preferences.
            </li>
          </ul>

          <h2 className="text-xl font-semibold text-[var(--fg)] pt-4">
            Hosting &amp; processors
          </h2>
          <p>
            The site is hosted on Vercel. Contribution data may use Neon
            (Postgres) and Cloudflare R2 (evidence files). Email may use Resend
            when configured. Processors act under their own privacy terms for
            infrastructure services.
          </p>

          <h2 className="text-xl font-semibold text-[var(--fg)] pt-4">
            Retention
          </h2>
          <p>
            Moderated suggestions and applications are kept as long as needed for
            the directory and contributor program. You may request deletion of
            personal details you submitted by emailing us with enough context to
            locate the record.
          </p>

          <h2 className="text-xl font-semibold text-[var(--fg)] pt-4">
            Children
          </h2>
          <p>
            This directory is for general public information about schools. We do
            not knowingly collect personal data from children for marketing.
          </p>

          <h2 className="text-xl font-semibold text-[var(--fg)] pt-4">
            Changes
          </h2>
          <p>
            We may update this page as the product evolves. Material changes will
            be reflected in the “Last updated” date above.
          </p>
        </section>

        <div className="mt-12 not-prose text-sm text-[var(--subtle)]">
          <Link href="/about" className="text-[var(--accent)] hover:underline">
            About the project
          </Link>
          {' · '}
          <Link href="/support" className="text-[var(--accent)] hover:underline">
            Support the archive
          </Link>
        </div>
      </article>

      <Footer />
    </div>
  );
}
