import React, { Suspense } from 'react';
import Link from 'next/link';
import SchoolsIndexClient from './SchoolsIndexClient';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Complete Index of All Kenyan Schools | CodeAmani Labs',
  description: 'Full index of 1,127+ Kenyan secondary schools across all 47 counties. Search, filter, and browse by county or name — with unique CodeAmani Labs Index Numbers (KSO-XXXX). Official transparent public directory by CodeAmani Labs.',
  openGraph: {
    title: 'Complete Index of Kenyan Schools | All 47 Counties',
    description: 'Searchable, paginated index grouped by county with client-side search and shareable filters.',
  },
};

export default function SchoolsIndexPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-4">
        {/* Server-rendered static content for SEO: critical headings and listings in initial HTML */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight">Complete Index of All Kenyan Secondary Schools</h2>
          <p className="text-[var(--muted)] mt-2">1,127+ schools across 47 counties. Each entry includes unique KSO index, tier, sources, and community-verified details. Use filters below for interactive exploration (JavaScript powered for best UX).</p>
        </div>
      </div>

      <Suspense fallback={
        <div className="mx-auto max-w-7xl px-6 pt-10 pb-16">
          <div className="text-center py-12">
            <div className="text-[var(--accent)] text-xl">Loading schools index...</div>
          </div>
        </div>
      }>
        <SchoolsIndexClient />
      </Suspense>

      <Footer />
    </div>
  );
}
