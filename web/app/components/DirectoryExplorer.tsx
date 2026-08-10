'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import { School } from '@/lib/types';
import {
  filterSchools,
  getTierClass,
  getGenderClass,
  formatTier,
  ALL_COUNTIES,
  ALL_TIERS,
  ALL_GENDERS,
} from '@/lib/utils';
import LiquidCard from './LiquidCard';

interface Props {
  schools: School[];
  compact?: boolean;
}

const GOLD = '#c5a46e';

function schoolDescription(school: School): string {
  const bits = [
    school.notes,
    school.shortName ? `Also known as ${school.shortName}` : null,
    school.sportsNicknames ? `Sports: ${school.sportsNicknames}` : null,
  ].filter(Boolean) as string[];
  if (bits.length) return bits[0];
  return 'Community-verified listing. Suggest history, contacts, or GPS with a source.';
}

function watermarkFromIndex(indexNo: string): string {
  const m = indexNo.match(/(\d+)$/);
  return m ? m[1] : indexNo.slice(-4);
}

export default function DirectoryExplorer({ schools, compact = false }: Props) {
  const [query, setQuery] = useState('');
  const [selectedCounties, setSelectedCounties] = useState<string[]>([]);
  const [selectedTiers, setSelectedTiers] = useState<string[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [sort, setSort] = useState<'name' | 'county' | 'tier'>('name');

  const filtered = useMemo(() => {
    let result = filterSchools(schools, query, selectedCounties, selectedTiers, selectedGenders);

    result = result.filter(
      (s) => !s.name.includes('[Coverage gap') && s.name !== '[Coverage gap - see note]',
    );

    result = [...result].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'county') return a.county.localeCompare(b.county) || a.name.localeCompare(b.name);
      if (sort === 'tier') {
        const tierOrder: Record<string, number> = {
          National: 1,
          'Extra-County': 2,
          County: 3,
        };
        const diff = (tierOrder[a.tier] || 99) - (tierOrder[b.tier] || 99);
        return diff || a.name.localeCompare(b.name);
      }
      return 0;
    });

    return result;
  }, [schools, query, selectedCounties, selectedTiers, selectedGenders, sort]);

  function toggleCounty(c: string) {
    setSelectedCounties((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c],
    );
  }
  function toggleTier(t: string) {
    setSelectedTiers((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );
  }
  function toggleGender(g: string) {
    setSelectedGenders((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g],
    );
  }

  function clearFilters() {
    setQuery('');
    setSelectedCounties([]);
    setSelectedTiers([]);
    setSelectedGenders([]);
  }

  const hasFilters =
    query || selectedCounties.length || selectedTiers.length || selectedGenders.length;

  const limit = compact ? 9 : 48;

  return (
    <div className="space-y-4">
      {/* Toolbar — not wrapping school cards */}
      <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--surface)] backdrop-blur-xl p-5 md:p-6 flex flex-col md:flex-row gap-4 md:items-center">
        <div className="flex-1 relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, county, nickname or notes..."
            className="w-full rounded-2xl bg-[var(--card-bg)] pl-12 py-[17px] text-lg text-[var(--fg)] placeholder:text-[var(--subtle)] focus:outline-none border border-[var(--glass-border)] focus:border-[var(--accent)]"
          />
          <div className="absolute left-5 top-[19px] text-[var(--accent)] text-lg">⌘</div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as 'name' | 'county' | 'tier')}
            className="rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--fg)] px-4 py-2.5 text-sm focus:outline-none"
          >
            <option value="name">Name</option>
            <option value="county">County</option>
            <option value="tier">Tier</option>
          </select>

          <button
            type="button"
            onClick={() => setView(view === 'grid' ? 'table' : 'grid')}
            className="rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--fg)] px-4 py-2.5 text-sm hover:border-[var(--accent)]"
          >
            {view === 'grid' ? 'Table' : 'Grid'}
          </button>

          <button
            type="button"
            onClick={() => {
              const blob = new Blob([JSON.stringify(filtered, null, 2)], {
                type: 'application/json',
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `kenyan-schools-${filtered.length}.json`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--fg)] px-4 py-2.5 text-sm hover:border-[var(--accent)]"
          >
            Export
          </button>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="px-3 py-2 text-xs text-[var(--accent)] hover:opacity-80"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--surface)] p-5 md:p-6 flex flex-wrap gap-x-2 gap-y-2">
        <div className="w-full text-[10px] font-mono tracking-[1px] text-[var(--subtle)] mb-1">FILTER</div>

        {ALL_TIERS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => toggleTier(t)}
            className={`filter-chip ${selectedTiers.includes(t) ? 'active' : ''}`}
          >
            {formatTier(t)}
          </button>
        ))}

        {ALL_GENDERS.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => toggleGender(g)}
            className={`filter-chip ${selectedGenders.includes(g) ? 'active' : ''}`}
          >
            {g}
          </button>
        ))}

        <div className="relative min-w-[190px]">
          <select
            value=""
            onChange={(e) => e.target.value && toggleCounty(e.target.value)}
            className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--fg)] px-4 py-2 text-sm appearance-none focus:outline-none"
          >
            <option value="">+ County</option>
            {ALL_COUNTIES.filter((c) => !selectedCounties.includes(c)).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <AnimatePresence>
          {selectedCounties.length > 0 && (
            <div className="flex flex-wrap gap-1 items-center">
              {selectedCounties.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggleCounty(c)}
                  className="text-xs bg-[var(--accent)] text-black pl-3 pr-2 py-px rounded-full flex items-center gap-1"
                >
                  {c} <span className="opacity-70">×</span>
                </button>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Count */}
      <div className="px-1 py-1 text-xs flex items-center text-[var(--muted)]">
        <span className="text-[var(--accent)] font-medium">{filtered.length.toLocaleString()}</span>
        &nbsp;schools found
        {hasFilters && ' (filtered)'}
      </div>

      {/* Results — same liquid-gallery spacing + LiquidCard style as former Surfaces */}
      {view === 'grid' ? (
        <div className="liquid-gallery">
          {filtered.slice(0, limit).map((school, index) => (
            <LiquidCard
              key={school.id}
              index={index}
              href={`/schools/${school.slug}`}
              eyebrow={formatTier(school.tier)}
              meta={school.county}
              watermark={watermarkFromIndex(school.indexNo)}
              title={school.name}
              description={schoolDescription(school)}
              cta="View profile"
              accent={GOLD}
              pill={school.gender || undefined}
              className="school-liquid-card"
            />
          ))}
        </div>
      ) : (
        <div className="overflow-auto rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)]">
          <table className="w-full min-w-[860px]">
            <thead>
              <tr className="border-b border-[var(--glass-border)] bg-[var(--surface)] text-xs text-left">
                <th className="py-3 px-6 font-normal text-[var(--subtle)]">School</th>
                <th className="py-3 px-5 font-normal text-[var(--subtle)]">County</th>
                <th className="py-3 px-5 font-normal text-[var(--subtle)]">Tier</th>
                <th className="py-3 px-5 font-normal text-[var(--subtle)]">Gender</th>
                <th className="py-3 px-5 font-normal text-[var(--subtle)]">Rank</th>
                <th></th>
              </tr>
            </thead>
            <tbody className="text-sm text-[var(--fg)]">
              {filtered.slice(0, compact ? 25 : 120).map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-[var(--glass-border)] hover:bg-[var(--surface)] group"
                >
                  <td className="py-3 px-6 font-medium">
                    <Link
                      href={`/schools/${s.slug}`}
                      className="text-[var(--accent)] group-hover:underline"
                    >
                      {s.name}
                    </Link>
                    <div className="font-mono text-[10px] text-[var(--accent)]">{s.indexNo}</div>
                  </td>
                  <td className="py-3 px-5 text-[var(--muted)]">{s.county}</td>
                  <td className="py-3 px-5">
                    <span className={`badge ${getTierClass(s.tier)}`}>{formatTier(s.tier)}</span>
                  </td>
                  <td className="py-3 px-5">
                    {s.gender && (
                      <span className={`badge ${getGenderClass(s.gender)}`}>{s.gender}</span>
                    )}
                  </td>
                  <td className="py-3 px-5 font-mono text-xs text-[var(--subtle)]">
                    {s.rank ?? '—'}
                  </td>
                  <td className="py-3 px-5 text-right">
                    <Link
                      href={`/schools/${s.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]"
                    >
                      View profile
                      <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--accent)]/55 text-sm">
                        →
                      </span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > limit && (
        <div className="py-4 text-center text-sm text-[var(--subtle)]">
          Showing first {limit} ·{' '}
          <Link href="/directory" className="text-[var(--accent)]">
            View full directory
          </Link>
        </div>
      )}
    </div>
  );
}
