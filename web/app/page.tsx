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
const GOLD_SOFT = '#d4b48c';
const GOLD_DEEP = '#9a7440';

export default function Home() {
  const national = schools.filter((s) => s.tier === 'National').length;
  const counties = new Set(schools.map((s) => s.county)).size;
  const extra = schools.filter((s) => s.tier === 'Extra-County').length;
  const total = schools.length;

  const gallery = [
    {
      href: '/directory',
      eyebrow: 'No. 01',
      meta: 'Search',
      watermark: '01',
      title: 'Live directory explorer',
      description:
        'Filter by county, tier, and gender. Export JSON or CSV. Instant client-side archive search.',
      cta: 'Open explorer ▸',
      accent: GOLD,
      pill: 'Primary',
    },
    {
      href: '/schools',
      eyebrow: 'No. 02',
      meta: 'Index',
      watermark: '02',
      title: 'Full schools index',
      description:
        'Every secondary school in the record — National, Extra-County, and County — as a citable index.',
      cta: 'Browse index ▸',
      accent: GOLD_SOFT,
    },
    {
      href: '/counties',
      eyebrow: 'No. 03',
      meta: 'Geography',
      watermark: '03',
      title: 'By county',
      description:
        'All 47 counties. Open a county hub for schools, maps, and local structure.',
      cta: 'Explore counties ▸',
      accent: GOLD_DEEP,
    },
    {
      href: '/about',
      eyebrow: 'No. 04',
      meta: 'Manifesto',
      watermark: '04',
      title: 'Why the archive exists',
      description:
        'Transparency, access, modern tracking, and reliable public data — the CodeAmani Labs standard.',
      cta: 'Read manifesto ▸',
      accent: GOLD,
    },
    {
      href: '/contribute',
      eyebrow: 'No. 05',
      meta: 'Community',
      watermark: '05',
      title: 'Suggest an edit',
      description:
        'Propose a correction or new fact with a source. Every contribution is reviewed.',
      cta: 'Contribute ▸',
      accent: GOLD_SOFT,
    },
    {
      href: '/apply',
      eyebrow: 'No. 06',
      meta: 'Volunteers',
      watermark: '06',
      title: 'Become a contributor',
      description:
        'Join the steward list. Help verify, research, and keep the directory living.',
      cta: 'Apply ▸',
      accent: GOLD_DEEP,
      pill: 'Join',
    },
    {
      href: '/support',
      eyebrow: 'No. 07',
      meta: 'Sustain',
      watermark: '07',
      title: 'Support the archive',
      description:
        'Hosting, data work, and review time. Keep the directory free and open.',
      cta: 'Support ▸',
      accent: GOLD,
    },
    {
      href: '/contact',
      eyebrow: 'No. 08',
      meta: 'Mail',
      watermark: '08',
      title: 'Contact the team',
      description:
        'contact@ · contributors@ · listings@kenyanschools.org — or use the form.',
      cta: 'Write us ▸',
      accent: GOLD_SOFT,
    },
    {
      href: '/api/schools?limit=5',
      eyebrow: 'No. 09',
      meta: 'API',
      watermark: '09',
      title: 'Open data API',
      description:
        'JSON and CSV for agents and builders. Public reads with static fallback when needed.',
      cta: 'Hit the API ▸',
      accent: GOLD_DEEP,
      pill: 'JSON',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f5f5f5] overflow-x-hidden">
      <div className="liquid-ambient" aria-hidden />
      <div className="relative z-[1]">
        <Nav />
        <ThemeSwitcher floating />
        <div className="absolute top-20 right-6 hidden lg:block z-40">
          <ThemeHint
            suggestedTheme="obsidian-gold"
            description="Liquid glass + gold"
          />
        </div>

        {/* Hero — philosophy portal grammar, KS brand */}
        <section className="relative overflow-hidden border-b border-white/[0.06] px-6 pt-16 pb-14 sm:pt-20 sm:pb-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 12% 45%, rgba(197,164,110,0.12) 0%, transparent 48%), radial-gradient(circle at 88% 18%, rgba(197,164,110,0.08) 0%, transparent 42%), radial-gradient(circle at 55% 85%, rgba(154,116,64,0.06) 0%, transparent 38%)',
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-[1] mx-auto max-w-4xl"
          >
            <div
              className="mb-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#c5a46e]"
              style={{ textShadow: '0 0 24px rgba(197,164,110,0.35)' }}
            >
              // kenyanschools.org · codeamani labs
            </div>

            <h1 className="hero-title mb-6 text-[clamp(48px,11vw,88px)] font-semibold italic leading-[0.95] tracking-[-0.03em] text-[#f8f4eb]">
              Every Kenyan
              <br />
              school.
              <br />
              <span className="text-[#c5a46e]">Authoritative.</span>
            </h1>

            <p className="max-w-xl text-lg sm:text-xl leading-relaxed text-[#c5b9a3] tracking-tight">
              The living directory of Kenya&apos;s secondary schools — sources,
              counties, and community contributions. Glass cards · hover to lift.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="#gallery"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-7 text-sm font-medium backdrop-blur-xl hover:bg-white/[0.06] transition"
              >
                Enter the gallery
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
              </Link>
              <Link
                href="/directory"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#c5a46e] px-7 text-sm font-semibold text-[#050505] hover:bg-[#d4b48c] transition"
              >
                Open directory
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-[#666]">
              <span>
                <span className="text-[#c5a46e]">{total.toLocaleString()}</span> schools
              </span>
              <span>
                <span className="text-[#c5a46e]">{counties}</span> counties
              </span>
              <span>
                <span className="text-[#c5a46e]">{national}</span> national
              </span>
            </div>
          </motion.div>
        </section>

        {/* Featured liquid card — The Current Piece grammar */}
        <section className="relative z-[1] mx-auto max-w-6xl px-6 pt-14 pb-6">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a6078] mb-1">
                The Current Surface
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold italic tracking-tight text-[#eef0f5]">
                Featured entry
              </h2>
            </div>
            <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.16em] text-[#c5a46e]/80">
              Liquid glass · hover to lift
            </span>
          </div>
          <div className="max-w-2xl">
            <LiquidCard
              featured
              index={0}
              href="/directory"
              eyebrow="Archive"
              meta="Live"
              watermark={String(total)}
              title="Kenyan Schools Directory"
              description={`${total.toLocaleString()} schools across ${counties} counties — National, Extra-County, and County. Search, export, cite, and contribute with sources.`}
              cta="Open ▸"
              accent={GOLD}
              pill="Featured"
            />
          </div>
        </section>

        {/* Stats as liquid mini-cards */}
        <section className="relative z-[1] mx-auto max-w-6xl px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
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
                  <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight text-[#c5a46e]">
                    {s.n}
                  </div>
                  <div className="mt-1 font-semibold italic text-[#eef0f5]">{s.label}</div>
                  <div className="text-[11px] text-[#666] mt-0.5">{s.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Series gallery */}
        <section id="gallery" className="relative z-[1] mx-auto max-w-6xl px-6 pt-6 pb-16">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a6078] mb-1">
                The Series Gallery
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold italic tracking-tight text-[#eef0f5]">
                Surfaces of the archive
              </h2>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#c5a46e]/80">
              Glass cards · hover to lift
            </p>
          </div>

          <div className="liquid-gallery">
            {gallery.map((card, i) => (
              <LiquidCard
                key={card.href}
                index={i + 1}
                href={card.href}
                eyebrow={card.eyebrow}
                meta={card.meta}
                watermark={card.watermark}
                title={card.title}
                description={card.description}
                cta={card.cta}
                accent={card.accent}
                pill={card.pill}
              />
            ))}
          </div>
        </section>

        {/* Directory explorer in liquid frame */}
        <section id="explore" className="relative z-[1] mx-auto max-w-7xl px-6 pb-20">
          <div className="liquid-card !min-h-0 !p-6 sm:!p-8 !rounded-[28px]">
            <div
              className="liquid-card__sheen"
              aria-hidden
              style={{
                background: `radial-gradient(700px circle at 10% 0%, ${GOLD}12, transparent 50%)`,
              }}
            />
            <div className="relative z-[1]">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-y-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c5a46e] mb-1">
                    The archive
                  </div>
                  <h2 className="hero-title text-4xl sm:text-5xl font-semibold tracking-tight">
                    School directory
                  </h2>
                  <p className="text-xs text-[#666] mt-1">Search · filter · export · by CodeAmani Labs</p>
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                  <Link
                    href="/directory"
                    className="inline-flex items-center gap-1 text-[#c5a46e] group"
                  >
                    Full explorer{' '}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
                  </Link>
                  <Link
                    href="/schools"
                    className="inline-flex items-center gap-1 text-[#c5a46e] group"
                  >
                    Full index{' '}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
                  </Link>
                </div>
              </div>
              <DirectoryExplorer schools={schools} compact={false} />
            </div>
          </div>
        </section>

        {/* Manifesto strip as liquid panel */}
        <section className="relative z-[1] border-y border-white/[0.06] py-16">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c5a46e] mb-4">
              Our standard
            </div>
            <p className="text-2xl sm:text-3xl leading-snug tracking-tight italic text-[#e8e6f0]">
              Like a national archive. Every entry must be traceable to a source.
              Anyone can contribute. Everything is transparent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link
                href="/about"
                className="rounded-full border border-white/15 bg-white/[0.03] px-6 py-2.5 text-sm backdrop-blur-xl hover:bg-white/[0.06]"
              >
                Read the manifesto
              </Link>
              <Link
                href="/apply"
                className="rounded-full bg-[#c5a46e] px-6 py-2.5 text-sm font-semibold text-[#050505] hover:bg-[#d4b48c]"
              >
                Apply to contribute
              </Link>
              <Link
                href="/contribute"
                className="rounded-full border border-white/10 px-6 py-2.5 text-sm hover:bg-white/5"
              >
                Quick suggest
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
