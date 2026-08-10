import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import { Heart, Server, Users, Building2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Support the Archive',
  description:
    'Help keep the Kenyan Schools Directory free and open — financial support, infrastructure credits, and volunteer time.',
  alternates: { canonical: 'https://kenyanschools.org/support' },
};

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Nav />

      <div className="mx-auto max-w-4xl px-6 pt-14 pb-20">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1 text-xs tracking-[1.5px] mb-4 text-[var(--accent)]">
            SUSTAIN THE NATIONAL ARCHIVE
          </div>
          <h1 className="hero-title text-6xl md:text-7xl font-semibold tracking-[-3px] leading-none mb-4">
            Support the
            <br />
            Kenyan Schools Directory
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-[var(--muted)]">
            This is a free public good. Your support keeps the data accurate, the
            platform reliable, and the archive open for every parent, student,
            and researcher in Kenya.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#donate"
              className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-8 py-3 font-semibold text-[var(--on-accent)] hover:bg-[#d4b48c] active:bg-[#b38b4f] transition"
            >
              Give Financially <Heart className="w-4 h-4" />
            </a>
            <a
              href="#cloud"
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--glass-border)] px-8 py-3 hover:bg-[var(--surface)] transition"
            >
              Sponsor Infrastructure <Server className="w-4 h-4" />
            </a>
            <Link
              href="/apply"
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--glass-border)] px-8 py-3 hover:bg-[var(--surface)] transition"
            >
              Volunteer Time <Users className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-9 mb-10 border border-[var(--glass-border)]">
          <div className="uppercase text-xs tracking-[3px] text-[var(--accent)] mb-2">
            WHY YOUR SUPPORT MATTERS
          </div>
          <div className="text-2xl tracking-tight">
            1,127+ schools • 47 counties • Updated by the community, hosted
            transparently.
          </div>
          <p className="mt-4 text-[var(--muted)]">
            The directory costs real money to run (Vercel, Neon Postgres,
            Cloudflare R2, domain, review time). Every contribution — financial
            or in-kind — directly funds accuracy, uptime, new features, and paid
            maintenance bounties.
          </p>
          <div className="mt-6 text-sm flex flex-wrap gap-x-8 gap-y-1 text-[var(--subtle)]">
            <div>✓ Free for everyone, forever</div>
            <div>✓ No paywalls on core data</div>
            <div>✓ Transparent use of funds</div>
          </div>
        </div>

        <div id="donate" className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="text-[var(--accent)]" />
            <div>
              <div className="uppercase text-xs tracking-[3px] text-[var(--accent)]">
                FOR WELL-WISHERS
              </div>
              <h2 className="text-4xl tracking-[-1.5px] font-semibold">
                Financial Contributions
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass-card rounded-3xl p-7 border border-[var(--glass-border)]">
              <div className="font-semibold mb-1">Email / bank transfer</div>
              <p className="text-sm text-[var(--muted)] mb-4">
                Card checkout (Stripe) and M-Pesa are on the roadmap. Until then,
                reach out and we will share current payment details for one-time
                or monthly gifts.
              </p>
              <a
                href="mailto:contact@kenyanschools.org?subject=Kenyan%20Schools%20Directory%20Donation"
                className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--on-accent)] hover:bg-[#d4b48c]"
              >
                Contact to donate <ArrowRight className="w-4 h-4" />
              </a>
              <div className="mt-3 text-[10px] text-[var(--subtle)]">
                Suggested levels (KES): 1,000 · 2,500 · 5,000 · 10,000+
              </div>
            </div>

            <div className="glass-card rounded-3xl p-7 border border-[var(--glass-border)] flex flex-col">
              <div className="font-semibold mb-1">Recurring Support</div>
              <p className="text-sm text-[var(--muted)] mb-4">
                Monthly contributions fund steady maintenance and paid contributor
                bounties.
              </p>

              <div className="space-y-3 mt-auto">
                <a
                  href="https://github.com/sponsors/codeAmani-Solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center rounded-2xl bg-white/5 border border-[var(--glass-border)] py-3 text-sm hover:bg-white/10 transition"
                >
                  GitHub Sponsors →
                </a>
                <a
                  href="mailto:contact@kenyanschools.org?subject=Monthly%20support%20for%20Kenyan%20Schools%20Directory"
                  className="block w-full text-center rounded-2xl border border-[var(--glass-border)] py-3 text-sm hover:bg-[var(--surface)] transition"
                >
                  Arrange monthly support by email
                </a>
                <div className="text-[10px] text-[var(--subtle)]">
                  Open Collective &amp; public spend reports coming as volume
                  grows.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="cloud" className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Server className="text-[var(--accent)]" />
            <div>
              <div className="uppercase text-xs tracking-[3px] text-[var(--accent)]">
                IN-KIND
              </div>
              <h2 className="text-4xl tracking-[-1.5px] font-semibold">
                Cloud Computing &amp; Infrastructure
              </h2>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-8 border border-[var(--glass-border)]">
            <p className="mb-5">
              We currently run on <strong>Vercel</strong>,{' '}
              <strong>Neon Postgres</strong>, and <strong>Cloudflare R2</strong>.
              Sponsorship credits keep the site fast and free.
            </p>

            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              {[
                {
                  name: 'Vercel',
                  desc: 'Hosting + Edge functions',
                  link: 'https://vercel.com/support',
                },
                {
                  name: 'Neon',
                  desc: 'Serverless Postgres',
                  link: 'https://neon.tech',
                },
                {
                  name: 'Google Cloud',
                  desc: 'Compute + AI credits',
                  link: 'https://cloud.google.com',
                },
              ].map((p) => (
                <a
                  key={p.name}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-2xl p-4 block hover:border-[#c5a46e] border border-[var(--glass-border)] transition"
                >
                  <div className="font-medium">{p.name}</div>
                  <div className="text-[var(--subtle)] text-xs mt-0.5">{p.desc}</div>
                  <div className="text-[var(--accent)] mt-2 text-xs flex items-center gap-1">
                    Apply for credits <ArrowRight className="w-3 h-3" />
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-5 text-xs text-[var(--subtle)]">
              For CSR packaging and credit handoff, email{' '}
              <a
                href="mailto:contact@kenyanschools.org?subject=Infrastructure%20sponsorship"
                className="text-[var(--accent)] underline"
              >
                contact@kenyanschools.org
              </a>
              .
            </div>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Users className="text-[var(--accent)]" />
            <div>
              <div className="uppercase text-xs tracking-[3px] text-[var(--accent)]">
                TIME &amp; EXPERTISE
              </div>
              <h2 className="text-4xl tracking-[-1.5px] font-semibold">
                Dev Volunteering &amp; Maintenance
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass-card rounded-3xl p-7">
              <div className="font-semibold mb-2">Contribute Code &amp; Skills</div>
              <ul className="text-sm space-y-1 text-[var(--muted)]">
                <li>• Frontend / data quality scripts</li>
                <li>• M-Pesa &amp; payment integration</li>
                <li>• Accessibility &amp; performance audits</li>
                <li>• AI-assisted school data validation</li>
              </ul>
              <Link
                href="/apply"
                className="mt-4 inline-flex items-center text-sm text-[var(--accent)] group"
              >
                Apply as a developer contributor{' '}
                <ArrowRight className="ml-1 group-hover:translate-x-0.5 transition" />
              </Link>
            </div>

            <div className="glass-card rounded-3xl p-7">
              <div className="font-semibold mb-2">Directory Maintenance</div>
              <p className="text-sm text-[var(--muted)]">
                Funds raised will be used for bounties on high-quality updates,
                county refreshes, and occasional paid curator time.
              </p>
              <div className="mt-4 text-xs uppercase tracking-widest text-[var(--accent)]">
                Coming: Public bounty board + transparent spend reports
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Building2 className="text-[var(--accent)]" />
            <div>
              <div className="uppercase text-xs tracking-[3px] text-[var(--accent)]">
                ORGANIZATIONS
              </div>
              <h2 className="text-4xl tracking-[-1.5px] font-semibold">
                Corporate &amp; CSR Partnerships
              </h2>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-8">
            <p>
              Sponsor a county, fund a data steward, or underwrite a major
              refresh. Your organization will be recognized on the site and in
              our impact reports.
            </p>
            <div className="mt-4">
              <a
                href="mailto:contact@kenyanschools.org?subject=Kenyan%20Schools%20Directory%20Sponsorship"
                className="text-[var(--accent)] underline"
              >
                Contact us about sponsorship opportunities
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-[var(--subtle)] max-w-md mx-auto">
          All donations and sponsorships are acknowledged publicly. Full revenue
          &amp; expense transparency will be published in the project repository.
          <br />
          <br />
          <Link href="/about" className="text-[var(--accent)]">
            Read our mission →
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
