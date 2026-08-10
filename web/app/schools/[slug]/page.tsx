import Link from 'next/link';
import { notFound } from 'next/navigation';
import { School } from '@/lib/types';
import schoolsData from '@/data/schools.json';
import SuggestEditButton from './SuggestEditButton';
import { getTierClass, getGenderClass, formatTier } from '@/lib/utils';
import Footer from '../../components/Footer';
import SchoolMap from '../../components/SchoolMap';
import { JsonLd } from '../../components/seo/JsonLd';
import {
  breadcrumbJsonLd,
  educationalOrganizationJsonLd,
} from '@/lib/seo/json-ld';
import { absoluteUrl, getSiteConfig } from '@/lib/seo/site';

const schools = schoolsData as School[];

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const school = schools.find((s) => s.slug === slug);
  if (!school) return { title: 'School not found' };

  const county = school.county;
  const tierDesc = school.tier === 'National' ? 'National School' : `${school.tier} School`;
  const short = school.shortName ? ` (${school.shortName})` : '';

  // Optimized for partial name searches + "schools in Kenya"
  const title = `${school.name}${short} | ${county} County, Kenya Schools`;
  const description = `${school.name}${short} is a ${tierDesc} in ${county} County, Kenya. View verified details, sources, location, and community updates. Part of the CodeAmani Labs public schools directory.`;
  const site = getSiteConfig();

  return {
    title,
    description,
    keywords: [
      school.name, school.shortName || '', 
      `${county} schools`, `${county} County Kenya schools`,
      "Kenya secondary schools", "Kenyan high schools", school.tier,
      "KSSSA", "schools in Kenya", "Kenyan schools directory"
    ].filter(Boolean),
    openGraph: {
      title: `${school.name} - ${county}, Kenya`,
      description: `${school.name} in ${county} County. ${tierDesc}. Reliable public data from CodeAmani Labs.`,
      type: 'website',
      url: absoluteUrl(`/schools/${slug}`),
      siteName: site.name,
    },
    alternates: {
      canonical: absoluteUrl(`/schools/${slug}`),
    },
  };
}

export default async function SchoolPage({ params }: PageProps) {
  const { slug } = await params;
  const school = schools.find((s) => s.slug === slug);

  if (!school) notFound();

  const tierBadge = getTierClass(school.tier);
  const genderBadge = getGenderClass(school.gender);

  const citations = (school.sources && Array.isArray(school.sources) && school.sources.length > 0)
    ? school.sources
    : [{ label: "Ministry of Education • KSSSA • Community Sources", url: "" }];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <JsonLd
        data={educationalOrganizationJsonLd({
          name: school.name,
          slug: school.slug,
          county: school.county,
          shortName: school.shortName,
          address: school.address,
          website: school.website,
          lat: school.lat,
          lng: school.lng,
          tier: String(school.tier),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Schools', path: '/schools' },
          {
            name: school.county,
            path: `/counties/${encodeURIComponent(school.county)}`,
          },
          { name: school.name, path: `/schools/${school.slug}` },
        ])}
      />
      <nav className="glass-nav sticky top-0 z-50">
        <div className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-medium tracking-tight flex items-center gap-2">Kenyan Schools <span className="text-xs text-[var(--accent)]">by CodeAmani Labs</span></Link>
            <Link href="/directory" className="text-[var(--muted)] hover:text-white">Directory</Link>
            <Link href="/support" className="text-[var(--accent)] font-medium hover:text-white">Support</Link>
          </div>
          <div className="flex items-center gap-3">
            <a href="#suggest" className="text-[var(--accent)] hover:text-white text-sm">Suggest edit</a>
            <Link href="/apply" className="glass rounded-full px-4 py-1 text-xs border border-[var(--glass-border)]">Apply</Link>
            <Link href="/contribute" className="glass rounded-full px-4 py-1 text-xs border border-[var(--glass-border)]">Contribute</Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-6 pt-12 pb-24">
        {/* Header */}
        <div>
          <div className="flex items-center gap-3 text-xs tracking-widest text-[var(--muted)] mb-3">
            <span className="font-mono bg-white/10 px-2 py-0.5 rounded text-[var(--accent)]">{school.indexNo}</span>
            <span>{school.county.toUpperCase()} COUNTY</span> 
            {school.rank && <span>— RANK #{school.rank}</span>}
          </div>
          
          <h1 className="school-name text-6xl sm:text-[68px] font-semibold tracking-[-3.6px] leading-none mb-2">{school.name}</h1>
          
          <div className="flex gap-2 mt-5">
            <span className={`badge text-sm py-1 px-4 ${tierBadge}`}>{formatTier(school.tier)}</span>
            {school.gender && <span className={`badge text-sm py-1 px-4 ${genderBadge}`}>{school.gender}</span>}
            {school.cluster && <span className="badge text-sm py-1 px-4 border-[var(--glass-border)] text-[var(--muted)]">{school.cluster}</span>}
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-x-12 gap-y-10 mt-14">
          {/* Main Content */}
          <div className="md:col-span-7 space-y-12">
            {/* Core */}
            <section>
              <div className="section-header section-label uppercase text-xs tracking-[2px] text-[var(--accent)] mb-1">CORE INFORMATION</div>
              <div className="glass-card rounded-3xl divide-y divide-white/10 border border-[var(--glass-border)] mt-3">
                {[
                  ["County", school.county],
                  ["Tier", `${formatTier(school.tier)}${school.cluster ? ` (${school.cluster})` : ''}`],
                  ["Gender", school.gender || "—"],
                  ["Rank", school.rank ? `#${school.rank}` : "—"],
                  ["Location", school.address || "— (contribute precise address)"],
                ].map(([label, value]) => (
                  <div key={label} className="detail-row px-7 py-4">
                    <div className="detail-label">{label}</div>
                    <div className="detail-value">{value}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Contact */}
            <section>
              <div className="section-header section-label uppercase text-xs tracking-[2px] text-[var(--accent)] mb-1">CONTACT &amp; DIGITAL</div>
              <div className="glass-card rounded-3xl p-7 space-y-3 text-sm">
                {school.website && <div>Website: <a href={`https://${school.website}`} target="_blank" className="text-[var(--accent)] hover:underline">{school.website}</a></div>}
                {school.phone && <div>Phone: {school.phone}</div>}
                {school.email && <div>Email: {school.email}</div>}
                {(!school.website && !school.phone && !school.email) && <div className="text-[var(--muted)]">No contact information yet. Help us add it.</div>}
              </div>
            </section>

            <SchoolMap
              name={school.name}
              county={school.county}
              address={school.address}
              lat={school.lat}
              lng={school.lng}
            />

            {/* Notes */}
            <section>
              <div className="section-header section-label uppercase text-xs tracking-[2px] text-[var(--accent)] mb-1">IDENTITY &amp; NOTES</div>
              <div className="glass-card rounded-3xl p-7">
                <div className="mb-5">
                  <span className="uppercase text-xs tracking-widest text-[var(--subtle)]">Sports Nicknames</span>
                  <div className="font-semibold text-xl mt-1">{school.sportsNicknames || "—"}</div>
                </div>
                <p className="text-[#ccc] leading-relaxed">
                  {school.notes || "Verified entry. Contribute history, KCSE performance, notable alumni, or KSSSA achievements."}
                </p>
              </div>
            </section>

            {/* Citations */}
            <section id="citations">
              <div className="uppercase text-xs tracking-[2px] text-[var(--accent)] mb-4">SOURCES &amp; CITATIONS</div>
              <div className="glass-card rounded-3xl p-7 text-sm space-y-3">
                {citations.map((c, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="font-mono text-xs text-[var(--accent)] mt-0.5">S{idx+1}</span>
                    {c.url ? <a href={c.url} target="_blank" className="hover:underline">{c.label}</a> : <span>{c.label}</span>}
                  </div>
                ))}
                <div className="text-[var(--subtle)] text-xs pt-2 border-t border-[var(--glass-border)]">All contributions must include verifiable sources.</div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-5 space-y-5">
            <div className="info-card">
              <div className="uppercase tracking-[1.5px] text-xs text-[var(--accent)]">CODEAMANI LABS INDEX</div>
              <div className="font-mono text-2xl mt-1 text-[var(--accent)]">{school.indexNo}</div>
              <div className="text-[10px] text-[var(--subtle)] mt-0.5">Unique internal identifier (distinguishes duplicate names)</div>
              <div className="uppercase tracking-[1.5px] text-xs text-[var(--accent)] mt-4">LOCATION</div>
              {school.lat && school.lng ? (
                <>
                  <div className="font-mono mt-2">{school.lat}, {school.lng}</div>
                  <a href={`https://maps.google.com/?q=${school.lat},${school.lng}`} target="_blank" className="text-[var(--accent)] text-xs inline-block mt-1">Open in Maps →</a>
                </>
              ) : (
                <div className="text-sm text-[var(--muted)] mt-2">No GPS recorded yet. Contribute accurate coordinates.</div>
              )}
            </div>

            <div className="glass-card rounded-3xl p-7">
              <div className="uppercase tracking-widest text-xs text-[var(--subtle)]">LAST VERIFIED</div>
              <div className="mt-1 text-sm">{school.lastUpdated}</div>
              <div className="mt-6">
                <SuggestEditButton school={school} />
              </div>
            </div>

            <div className="text-xs text-[var(--subtle)] px-1">
              This is a living public resource. All changes require sources.
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
