import Link from 'next/link';
import { tryDb } from '@/lib/db';
import Footer from '../components/Footer';

// The approved contributor list changes only when an admin approves someone.
// Refresh it at most once an hour instead of querying the database on every view,
// so public traffic and crawlers do not wake the Neon compute.
export const revalidate = 3600;

export const metadata = {
  title: 'Approved Contributors',
  description:
    'People who help maintain the Kenyan Schools Directory. Transparent public data built by the community.',
};

export default async function ContributorsPage() {
  const contributors =
    (await tryDb((prisma) =>
      prisma.contributorApplication.findMany({
        where: {
          status: 'approved',
          publicListing: true,
        },
        orderBy: {
          reviewedAt: 'desc',
        },
        select: {
          fullName: true,
          githubUsername: true,
          submittedAt: true,
        },
      }),
    )) || [];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
<div className="mx-auto max-w-4xl px-6 pt-12 pb-20">
        <div className="mb-10 text-center">
          <div className="section-header uppercase text-xs tracking-[3px] text-[var(--accent)] mb-1">
            COMMUNITY
          </div>
          <h1 className="text-5xl font-semibold tracking-[-1.5px]">
            Approved Contributors
          </h1>
          <p className="mt-3 text-lg text-[var(--muted)] max-w-xl mx-auto">
            These individuals have been approved to help maintain the Kenyan
            Schools Directory. Thank you for your commitment to transparency and
            accurate public data.
          </p>
        </div>

        {contributors.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[var(--subtle)]">
              No approved contributors listed yet. Check back soon!
            </p>
            <Link
              href="/apply"
              className="mt-4 inline-block text-[var(--accent)] underline"
            >
              Apply to become one →
            </Link>
          </div>
        ) : (
          <div className="glass-card rounded-3xl overflow-hidden border border-[var(--glass-border)]">
            <div className="divide-y divide-white/10">
              {contributors.map((c, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-6 py-5"
                >
                  <div>
                    <div className="font-medium text-lg">{c.fullName}</div>
                    {c.githubUsername && (
                      <a
                        href={`https://github.com/${c.githubUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[var(--accent)] hover:underline"
                      >
                        @{c.githubUsername}
                      </a>
                    )}
                  </div>
                  <div className="text-xs text-[var(--subtle)]">
                    Approved contributor since{' '}
                    {new Date(c.submittedAt).getFullYear()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 text-center">
          <p className="text-sm text-[var(--subtle)]">
            Want to join?{' '}
            <Link href="/apply" className="text-[var(--accent)] underline">
              Apply to become a contributor
            </Link>
            . Opt-in during the application to appear here.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
