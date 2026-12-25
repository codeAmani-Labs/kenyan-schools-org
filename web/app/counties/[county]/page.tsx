import Link from 'next/link';
import { notFound } from 'next/navigation';
import schoolsData from '@/data/schools.json';
import { School } from '@/lib/types';
import Footer from '../../components/Footer';
import LiquidCard from '../../components/LiquidCard';
import { formatTier } from '@/lib/utils';

const schools = schoolsData as School[];

// County pages read only from the bundled schools.json, never from the database.
// Prerender every county at build time and refresh once a day so visitors and crawlers
// are served from the CDN cache and never wake the Neon compute.
export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return [...new Set(schools.map((s) => s.county))]
    .filter((county) => county && !county.includes('/'))
    .map((county) => ({ county }));
}

interface PageProps {
  params: Promise<{ county: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { county } = await params;
  const decoded = decodeURIComponent(county);
  const countySchools = schools.filter(s => s.county.toLowerCase() === decoded.toLowerCase());
  
  if (countySchools.length === 0) return { title: 'County not found' };

  return {
    title: `${decoded} County Schools | Kenyan Secondary Schools`,
    description: `${countySchools.length} secondary schools in ${decoded} County, Kenya. National, Extra County and County schools with verified sources and KSO index. Part of the official public directory by CodeAmani Labs.`,
    alternates: {
      canonical: `https://kenyanschools.org/counties/${encodeURIComponent(decoded)}`,
    },
  };
}

export default async function CountyPage({ params }: PageProps) {
  const { county } = await params;
  const decodedCounty = decodeURIComponent(county);
  
  const countySchools = schools
    .filter(s => s.county.toLowerCase() === decodedCounty.toLowerCase())
    .sort((a, b) => a.name.localeCompare(b.name));

  if (countySchools.length === 0) notFound();

  const national = countySchools.filter(s => s.tier === 'National').length;
  const extra = countySchools.filter(s => s.tier === 'Extra County').length;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-24">
        <div className="mb-6">
          <Link href="/counties" className="text-sm text-[var(--accent)]">← All Counties</Link>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-1.5px] mt-2">{decodedCounty} County Schools</h1>
          <p className="mt-2 text-[var(--muted)]">
            {countySchools.length} schools • {national} National • {extra} Extra County
          </p>
          <p className="mt-1 text-xs text-[var(--subtle)]">All entries include sources and unique KSO identifiers. Transparent public data by CodeAmani Labs.</p>
        </div>

        {/* Same liquid cards as directory (spacing + gold CTA orb) */}
        <div className="liquid-gallery">
          {countySchools.map((school, i) => (
            <LiquidCard
              key={school.slug}
              index={i}
              href={`/schools/${school.slug}`}
              eyebrow={formatTier(school.tier)}
              meta={school.indexNo}
              title={school.name}
              description={
                school.notes ||
                (school.sources?.[0]?.label
                  ? `Sources: ${school.sources[0].label}`
                  : 'Community-verified listing. Open the profile to view full details and suggest edits.')
              }
              cta="View profile"
              pill={school.gender || undefined}
              className="school-liquid-card"
            />
          ))}
        </div>

        <div className="mt-8 text-sm text-[var(--subtle)]">
          For advanced filtering and search, use the <Link href="/directory" className="underline text-[var(--accent)]">full Directory Explorer</Link>.
        </div>
      </div>

      <Footer />
    </div>
  );
}
