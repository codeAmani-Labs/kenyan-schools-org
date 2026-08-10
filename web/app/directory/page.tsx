import Link from 'next/link';
import { School } from '@/lib/types';
import schoolsData from '@/data/schools.json';
import DirectoryExplorer from '../components/DirectoryExplorer';
import ThemeSwitcher from '../components/ThemeSwitcher';
import ThemeHint from '../components/ThemeHint';
import Footer from '../components/Footer';

// Static data for directory view (excellent UX + build without DB)
// All mutations go through /api/suggest → Neon
const schools = schoolsData as School[];

export const metadata = {
  title: 'School Directory | All 47 Counties - Kenyan Schools',
  description: 'Browse and filter Kenya\'s complete secondary school directory by CodeAmani Labs. 1,127+ schools across all 47 counties by tier (National, Extra-County, County), gender, and location. Includes geolocations and verified sources.',
  openGraph: {
    title: 'Complete Kenyan Schools Directory — All 47 Counties',
    description: 'Authoritative directory of 1,127+ Kenyan secondary schools with county geolocations, tiers, and sources. By CodeAmani Labs.',
  },
};

export default function DirectoryPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <nav className="glass-nav">
        <div className="mx-auto max-w-7xl px-6 flex h-14 items-center gap-4 text-sm">
          <Link href="/" className="font-semibold">← Kenyan Schools <span className="text-xs text-[var(--accent)]">by CodeAmani Labs</span></Link>
          <div className="text-[var(--subtle)]">/</div>
          <Link href="/schools" className="text-[var(--accent)] hover:underline">Index</Link>
          <div className="text-[var(--subtle)]">/</div>
          <Link href="/counties" className="text-[var(--accent)] hover:underline">Counties</Link>
          <div className="text-[var(--subtle)]">/</div>
          <Link href="/contributors" className="text-[var(--accent)] hover:underline">Contributors</Link>
          <div className="text-[var(--subtle)]">/</div>
          <Link href="/apply" className="text-[var(--accent)] hover:underline">Apply</Link>
          <div className="text-[var(--subtle)]">/</div>
          <Link href="/contribute" className="text-[var(--accent)] hover:underline">Contribute</Link>
          <div className="text-[var(--subtle)]">/</div>
          <div className="text-[var(--accent)]">Full Directory</div>
          <div className="ml-auto"><ThemeSwitcher /></div>
        </div>
      </nav>

      <ThemeSwitcher floating />
      <div className="hidden lg:block fixed top-20 right-6 z-40">
        <ThemeHint suggestedTheme="cream" description="Best for reference browsing" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-12 pb-4">
        <div className="mb-7">
          <div className="text-xs tracking-[3px] text-[var(--accent)] mb-1">ALL 47 COUNTIES</div>
          <h1 className="text-6xl font-semibold tracking-[-2.5px]">School Directory</h1>
          <p className="text-lg text-[var(--muted)] max-w-md mt-3">Every listed school. Click any entry for the full authoritative profile and to suggest corrections. Or browse the <Link href="/schools" className="text-[var(--accent)] underline">complete alphabetical index</Link>. Built by CodeAmani Labs.</p>
        </div>

        <DirectoryExplorer schools={schools} compact={false} />
      </div>

      <Footer />
    </div>
  );
}
