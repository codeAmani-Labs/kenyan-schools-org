import type { Metadata } from 'next';
import Link from 'next/link';
import ThemeHint from '../components/ThemeHint';
import ThemeSwitcher from '../components/ThemeSwitcher';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import schoolsData from '@/data/schools.json';
import type { School } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Manifesto · About',
  description:
    'The CodeAmani Labs manifesto for the Kenyan Schools Directory — transparency, access, modern tracking, and reliable public education data across all 47 counties.',
  alternates: { canonical: 'https://kenyanschools.org/about' },
};

const schools = schoolsData as School[];

const MISSION_PILLARS = [
  {
    id: 'transparency',
    title: 'Transparency',
    body: 'Every school entry carries sources, citations, and a trail of community contributions. Data is traceable and auditable — not a black box.',
  },
  {
    id: 'access',
    title: 'Access',
    body: 'Free, open data on the web and via API, CLI, and MCP tools. No paywalls. Anyone can search, export, or build on it.',
  },
  {
    id: 'tracking',
    title: 'Modern tracking',
    body: 'Dynamic updates, versioned records, county geography, and structured data that search engines and agents can use.',
  },
  {
    id: 'reliability',
    title: 'Reliable public data',
    body: 'Community-powered with strict sourcing. Suggestions are reviewed; accepted changes become part of the living archive.',
  },
] as const;

const HOW_IT_WORKS = [
  {
    title: 'Anyone can propose changes',
    body: (
      <>
        Use the forms on school profiles or the{' '}
        <Link href="/contribute" className="text-[var(--accent)] underline underline-offset-2 hover:text-[#d4b48c]">
          Contribute
        </Link>{' '}
        page. Improvements are welcome from parents, alumni, researchers, and staff.
      </>
    ),
  },
  {
    title: 'Every fact should be sourced',
    body: 'We ask for a URL, news report, official document, or other verifiable reference for additions and corrections.',
  },
  {
    title: 'Data stays open',
    body: 'Export filtered results as JSON or CSV. Use the public API. Build research, apps, and analysis without permission walls.',
  },
  {
    title: 'History stays public',
    body: 'Edits and discussion live in the open. GitHub and the review queue keep a clear path from proposal to published record.',
  },
] as const;

const GUIDELINES = [
  'Prefer primary sources — Ministry gazettes, official school sites, reputable Kenyan media, KNEC, and KSSSA reports.',
  'Always include a source URL or full citation.',
  'Be precise and verifiable; prefer correction over speculation.',
  'Respect privacy — only publicly available information about institutions.',
] as const;

const TOC = [
  { href: '#mission', label: 'Mission' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#why', label: 'Why it matters' },
  { href: '#coverage', label: 'Coverage' },
  { href: '#guidelines', label: 'Guidelines' },
  { href: '#sustainability', label: 'Support' },
] as const;

function ManifestoTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="manifesto-title scroll-mt-28 text-2xl sm:text-3xl font-bold italic tracking-tight text-[var(--fg)] mb-5"
    >
      <span className="text-[var(--accent)] not-italic font-semibold mr-2" aria-hidden>
        §
      </span>
      {children}
    </h2>
  );
}

export default function AboutPage() {
  const total = schools.length;
  const counties = new Set(schools.map((s) => s.county)).size;
  const national = schools.filter((s) => s.tier === 'National').length;
  const withGeo = schools.filter((s) => s.lat != null && s.lng != null).length;
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Nav />
      <ThemeSwitcher floating />
      <div className="hidden lg:block fixed top-24 right-6 z-40">
        <ThemeHint suggestedTheme="amethyst" description="Calm for long reading" />
      </div>

      {/* Hero */}
      <header className="border-b border-[var(--glass-border)] bg-gradient-to-b from-[#0c0a08] to-[#050505]">
        <div className="mx-auto max-w-3xl px-6 pt-12 pb-14">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] font-medium mb-4">
            Manifesto · Living public resource
          </p>
          <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl font-bold italic tracking-[-0.03em] leading-[1.05] text-[var(--fg)]">
            About the Kenyan Schools Directory
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-[var(--muted)] leading-relaxed max-w-2xl not-italic font-normal">
            A transparent archive of secondary schools across Kenya — built by{' '}
            <a
              href="https://codeamanilabs.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] font-semibold not-italic hover:underline"
            >
              CodeAmani Labs
            </a>{' '}
            so families, researchers, and builders can trust the public record.
          </p>

          {/* Live stats */}
          <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Schools', value: total.toLocaleString() },
              { label: 'Counties', value: String(counties) },
              { label: 'National', value: national.toLocaleString() },
              { label: 'With GPS', value: withGeo.toLocaleString() },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl border border-[var(--glass-border)] px-4 py-4 text-center"
              >
                <dt className="text-[10px] uppercase tracking-[0.15em] text-[var(--subtle)]">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-mono text-2xl font-semibold text-[var(--accent)] tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[11px] text-[var(--subtle)]">
            Figures update with the published directory data · {year}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-12">
        {/* On this page */}
        <nav
          aria-label="On this page"
          className="mb-12 rounded-2xl border border-[var(--glass-border)] bg-white/[0.03] px-5 py-4"
        >
          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] font-semibold mb-3">
            On this page
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {TOC.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="space-y-14 text-base sm:text-lg leading-relaxed text-[var(--muted)]">
          {/* Lead */}
          <section aria-labelledby="lead">
            <p id="lead" className="text-xl sm:text-2xl tracking-tight text-[var(--fg)] leading-snug">
              The directory is a <em className="text-[var(--accent)] not-italic font-semibold">living</em>{' '}
              public resource for secondary schools across all{' '}
              <strong className="text-[var(--fg)]">{counties}</strong> counties. We maintain it to
              advance transparency, access, and a modern way of tracking reliable education data —
              not to replace schools&apos; own websites, but to give the country one citable, open
              reference.
            </p>
          </section>

          {/* Mission */}
          <section aria-labelledby="mission">
            <ManifestoTitle id="mission">Our mission at CodeAmani Labs</ManifestoTitle>
            <p className="mb-6">
              We build open, verifiable digital public goods. For Kenyan education, that means four
              commitments:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {MISSION_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-[var(--glass-border)] bg-white/[0.04] p-5 sm:p-6"
                >
                  <h3 className="text-lg font-bold italic text-[var(--accent)] tracking-tight mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[var(--muted)] leading-relaxed not-italic font-normal">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* How it works */}
          <section aria-labelledby="how-it-works">
            <ManifestoTitle id="how-it-works">How it works</ManifestoTitle>
            <ol className="space-y-4 list-none counter-reset-steps">
              {HOW_IT_WORKS.map((step, i) => (
                <li
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-[var(--glass-border)] px-5 py-4 sm:px-6"
                >
                  <span
                    className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#c5a46e]/40 text-sm font-bold text-[var(--accent)] font-mono"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold italic text-[var(--fg)] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[var(--muted)] not-italic font-normal">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Why */}
          <section aria-labelledby="why">
            <ManifestoTitle id="why">Why this matters</ManifestoTitle>
            <div className="rounded-2xl border border-[#c5a46e]/20 bg-[var(--accent)]/[0.06] px-6 py-6 sm:px-8 sm:py-7">
              <p className="text-[#e8dfd0] leading-relaxed">
                Parents, students, researchers, journalists, policymakers, and educators need
                reliable, up-to-date information about Kenyan schools. Scattered lists, outdated
                spreadsheets, and incomplete records make that hard. We are establishing one
                canonical, transparent, living reference for the country&apos;s secondary school
                data — free for everyone to use and improve.
              </p>
            </div>
          </section>

          {/* Coverage */}
          <section aria-labelledby="coverage">
            <ManifestoTitle id="coverage">Current coverage</ManifestoTitle>
            <p>
              Today the archive holds{' '}
              <strong className="text-[var(--fg)] font-semibold not-italic">
                {total.toLocaleString()}
              </strong>{' '}
              schools across{' '}
              <strong className="text-[var(--fg)] font-semibold not-italic">{counties}</strong>{' '}
              counties — National, Extra-County, and County tiers — with gender, cluster, sports
              identities, notes, and citations where known. Profiles deepen over time through
              community contributions
              {withGeo > 0
                ? `; ${withGeo.toLocaleString()} entries already carry map coordinates.`
                : '; map coordinates are added as we geocode and verify locations.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <Link
                href="/schools"
                className="rounded-full border border-[var(--glass-border)] px-4 py-2 hover:border-[#c5a46e]/50 hover:text-[var(--accent)] transition"
              >
                Browse the index
              </Link>
              <Link
                href="/counties"
                className="rounded-full border border-[var(--glass-border)] px-4 py-2 hover:border-[#c5a46e]/50 hover:text-[var(--accent)] transition"
              >
                Explore by county
              </Link>
              <Link
                href="/directory"
                className="rounded-full border border-[var(--glass-border)] px-4 py-2 hover:border-[#c5a46e]/50 hover:text-[var(--accent)] transition"
              >
                Search &amp; filter
              </Link>
            </div>
          </section>

          {/* Guidelines */}
          <section aria-labelledby="guidelines">
            <ManifestoTitle id="guidelines">Contribution guidelines</ManifestoTitle>
            <ol className="space-y-3 list-decimal list-outside ml-5 marker:text-[var(--accent)] marker:font-bold">
              {GUIDELINES.map((item) => (
                <li key={item} className="pl-1 text-[var(--muted)]">
                  {item}
                </li>
              ))}
            </ol>
          </section>

          {/* Sustainability */}
          <section aria-labelledby="sustainability">
            <ManifestoTitle id="sustainability">Sustainability &amp; support</ManifestoTitle>
            <p className="mb-4">
              Hosting, storage, database, domain, and human review have real costs. We sustain the
              archive through well-wisher gifts, corporate and CSR partnerships, cloud credits, and
              structured volunteering — always with transparent intent.
            </p>
            <p>
              Every contribution, financial or in-kind, keeps the directory accurate and free.{' '}
              <Link
                href="/support"
                className="text-[var(--accent)] font-semibold underline underline-offset-2 hover:text-[#d4b48c]"
              >
                Visit the Support page
              </Link>{' '}
              to give, sponsor infrastructure, or partner with us.
            </p>
          </section>

          {/* Closing */}
          <section className="rounded-3xl border border-[var(--glass-border)] bg-gradient-to-br from-white/[0.05] to-transparent px-6 py-8 sm:px-8">
            <h2 className="text-xl sm:text-2xl font-bold italic text-[var(--fg)] tracking-tight mb-3">
              Join the record
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] mb-6 not-italic font-normal">
              Maintained by{' '}
              <strong className="text-[var(--fg)]">CodeAmani Labs</strong> —{' '}
              <a
                href="https://codeamanilabs.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] hover:underline"
              >
                codeamanilabs.org
              </a>
              . Browse the{' '}
              <Link href="/schools" className="text-[var(--accent)] hover:underline">
                schools index
              </Link>
              , meet{' '}
              <Link href="/contributors" className="text-[var(--accent)] hover:underline">
                approved contributors
              </Link>
              , or{' '}
              <Link href="/apply" className="text-[var(--accent)] hover:underline">
                apply to help
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contribute"
                className="inline-flex items-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--on-accent)] hover:bg-[#d4b48c] transition"
              >
                Start contributing
              </Link>
              <Link
                href="/support"
                className="inline-flex items-center rounded-full border border-[var(--glass-border)] px-6 py-3 text-sm font-medium hover:bg-[var(--surface)] transition"
              >
                Support the archive
              </Link>
              <a
                href="https://github.com/codeAmani-Labs/kenyan-schools-org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-[var(--glass-border)] px-6 py-3 text-sm font-medium hover:bg-[var(--surface)] transition"
              >
                View source
              </a>
            </div>
          </section>
        </article>
      </div>

      <Footer />
    </div>
  );
}
