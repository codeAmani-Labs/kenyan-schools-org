/**
 * Static school directory source (schools.json).
 * Used for SEO pages, directory explorer, and API fallback when Neon is unavailable.
 */
import schoolsData from '@/data/schools.json';
import type { School } from '@/lib/types';

const schools = schoolsData as School[];

export function getStaticSchools(): School[] {
  return schools;
}

export function getStaticSchoolBySlug(slug: string): School | undefined {
  return schools.find((s) => s.slug === slug);
}

export function filterStaticSchools(opts: {
  q?: string;
  county?: string;
  tier?: string;
  gender?: string;
  cluster?: string;
  sort?: string;
  order?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}): { schools: School[]; total: number } {
  const q = (opts.q || '').toLowerCase().trim();
  const county = (opts.county || '').toLowerCase();
  const tier = (opts.tier || '').toLowerCase();
  const gender = (opts.gender || '').toLowerCase();
  const cluster = (opts.cluster || '').toLowerCase();
  const sort = opts.sort || 'name';
  const order = opts.order === 'desc' ? -1 : 1;
  const limit = Math.min(opts.limit ?? 50, 200);
  const offset = opts.offset ?? 0;

  let list = schools.filter((s) => {
    if (county && s.county.toLowerCase() !== county) return false;
    if (tier && String(s.tier).toLowerCase() !== tier) return false;
    if (gender && String(s.gender || '').toLowerCase() !== gender) return false;
    if (cluster && String(s.cluster || '').toLowerCase() !== cluster) return false;
    if (q) {
      const hay = [s.name, s.county, s.shortName, s.notes, s.indexNo]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list = [...list].sort((a, b) => {
    let av: string | number = '';
    let bv: string | number = '';
    if (sort === 'county') {
      av = a.county;
      bv = b.county;
    } else if (sort === 'tier') {
      av = String(a.tier);
      bv = String(b.tier);
    } else if (sort === 'rank') {
      av = a.rank ?? 9999;
      bv = b.rank ?? 9999;
    } else {
      av = a.name;
      bv = b.name;
    }
    if (av < bv) return -1 * order;
    if (av > bv) return 1 * order;
    return 0;
  });

  const total = list.length;
  return { schools: list.slice(offset, offset + limit), total };
}

export function getStaticCountyAggregates(): {
  county: string;
  schoolCount: number;
}[] {
  const map = new Map<string, number>();
  for (const s of schools) {
    map.set(s.county, (map.get(s.county) || 0) + 1);
  }
  return [...map.entries()]
    .map(([county, schoolCount]) => ({ county, schoolCount }))
    .sort((a, b) => a.county.localeCompare(b.county));
}
