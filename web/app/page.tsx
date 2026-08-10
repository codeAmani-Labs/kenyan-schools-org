'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { School } from '@/lib/types';
import schoolsData from '@/data/schools.json';
import DirectoryExplorer from './components/DirectoryExplorer';
import ThemeSwitcher from './components/ThemeSwitcher';
import ThemeHint from './components/ThemeHint';
import Footer from './components/Footer';
import Nav from './components/Nav';
import LiquidCard from './components/LiquidCard';
import { ArrowRight } from 'lucide-react';

const schools = schoolsData as School[];

const GOLD = '#c5a46e';

export default function Home() {
  const national = schools.filter((s) => s.tier === 'National').length;
  const counties = new Set(schools.map((s) => s.county)).size;
  const extra = schools.filter((s) => s.tier === 'Extra-County').length;
  const total = schools.length;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--fg)]">
      <div className="liquid-ambient" aria-hidden />
      <div className="relative z-[1]">
        <Nav />
        <ThemeSwitcher floating />
        <div className="absolute top-20 right-6 hidden lg:block z-40">
          <ThemeHint
            suggestedTheme="cream"
            description="Cream document — high readability"
          />
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[var(--glass-border)] px-6 pt-16 pb-14 sm:pt-20 sm:pb-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 12% 45%, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 48%), radial-gradient(circle at 88% 18%, color-mix(in srgb, var(--accent) 10%, transparent) 0%, transparent 42%)',
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-[1] mx-auto max-w-4xl"
          >
            <div className="mb-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[var(--accent)]">
              // kenyanschools.org · codeamani labs
            </div>

            <h1 className="hero-title mb-6 text-[clamp(48px,11vw,88px)] font-semibold italic leading-[0.95] tracking-[-0.03em] text-[var(--fg)]">
              Every Kenyan
              <br />
              school.
              <br />
              <span className="text-[var(--accent)]">Authoritative.</span>
            </h1>

            <p className="max-w-xl text-lg sm:text-xl leading-relaxed text-[var(--muted)] tracking-tight">
              The living directory of Kenya&apos;s secondary schools — sources,
              counties, and community contributions.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="#explore"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-7 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 transition"
              >
                Open directory
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/schools"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--surface)] px-7 text-sm font-medium text-[var(--fg)] backdrop-blur-xl hover:border-[var(--accent)] transition"
              >
                Full schools index
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--subtle)]">
              <span>
                <span className="text-[var(--accent)]">{total.toLocaleString()}</span> schools
              </span>
              <span>
                <span className="text-[var(--accent)]">{counties}</span> counties
              </span>
              <span>
                <span className="text-[var(--accent)]">{national}</span> national
              </span>
            </div>
          </motion.div>
        </section>

        {/* Featured entry */}
        <section className="relative z-[1] mx-auto max-w-6xl px-6 pt-14 pb-6">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--subtle)] mb-1">
                Featured
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold italic tracking-tight text-[var(--fg)]">
                Start exploring
              </h2>
            </div>
          </div>
          <div className="max-w-2xl">
            <LiquidCard
              featured
              index={0}
              href="/directory"
              eyebrow="Directory"
              meta="Live"
              watermark={String(total)}
              title="Kenyan Schools Directory"
              description={`${total.toLocaleString()} schools across ${counties} counties — National, Extra-County, and County. Search, export, cite, and contribute with sources.`}
              cta="Open directory"
              accent={GOLD}
              pill="Primary"
            />
          </div>
        </section>

        {/* Stats */}
        <section className="relative z-[1] mx-auto max-w-6xl px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {[
              { n: total.toLocaleString(), label: 'Schools', sub: 'In the record' },
              { n: String(counties), label: 'Counties', sub: 'Full coverage' },
              { n: national.toLocaleString(), label: 'National', sub: 'Top tier' },
              { n: extra.toLocaleString(), label: 'Extra-County', sub: 'Regional strength' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="liquid-card !min-h-0 !p-5 sm:!p-6"
              >
                <div
                  className="liquid-card__sheen"
                  aria-hidden
                  style={{
                    background: `radial-gradient(400px circle at 20% 0%, ${GOLD}18, transparent 55%)`,
                  }}
                />
                <div className="relative z-[1]">
                  <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--accent)]">
                    {s.n}
                  </div>
                  <div className="mt-1 font-semibold italic text-[var(--card-fg)]">{s.label}</div>
                  <div className="text-[11px] text-[var(--subtle)] mt-0.5">{s.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* School directory — cards use LiquidCard style (no outer glass shell) */}
        <section id="explore" className="relative z-[1] mx-auto max-w-7xl px-6 pb-20 pt-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-y-2">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] mb-1">
                Browse
              </div>
              <h2 className="hero-title text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--fg)]">
                School directory
              </h2>
              <p className="text-xs text-[var(--subtle)] mt-1">
                Search · filter · export · by CodeAmani Labs
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link
                href="/directory"
                className="inline-flex items-center gap-1 text-[var(--accent)] group"
              >
                Full explorer{' '}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
              </Link>
              <Link
                href="/schools"
                className="inline-flex items-center gap-1 text-[var(--accent)] group"
              >
                Full index{' '}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
              </Link>
            </div>
          </div>
          <DirectoryExplorer schools={schools} compact={false} />
        </section>

        {/* Manifesto strip */}
        <section className="relative z-[1] border-y border-[var(--glass-border)] py-16">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)] mb-4">
              Our standard
            </div>
            <p className="text-2xl sm:text-3xl leading-snug tracking-tight italic text-[var(--fg)]">
              Every school entry must be traceable to a source. Anyone can
              contribute. Everything is transparent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link
                href="/about"
                className="rounded-full border border-[var(--glass-border)] bg-[var(--surface)] px-6 py-2.5 text-sm text-[var(--fg)] backdrop-blur-xl hover:border-[var(--accent)]"
              >
                Read the manifesto
              </Link>
              <Link
                href="/apply"
                className="rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
              >
                Apply to contribute
              </Link>
              <Link
                href="/contribute"
                className="rounded-full border border-[var(--glass-border)] px-6 py-2.5 text-sm text-[var(--fg)] hover:bg-[var(--surface)]"
              >
                Suggest an edit
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
