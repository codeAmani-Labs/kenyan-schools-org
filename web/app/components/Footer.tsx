import Link from 'next/link';
import { PLATFORM_EMAILS, mailto } from '@/lib/email/addresses';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-10 text-xs text-[#666]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          {/* Brand + emails */}
          <div className="md:col-span-5 space-y-3">
            <div className="text-[#c5b9a3]">
              © {year} Kenyan Schools Directory v1.0.0
            </div>
            <div className="flex flex-wrap items-center gap-x-3 text-[10px] tracking-wide">
              <a
                href="https://codeamanilabs.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c5a46e] hover:underline"
              >
                POWERED BY CODEAMANI LABS
              </a>
              <span className="text-white/20">|</span>
              <a
                href="https://motionstackstudios.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                BUILT BY MOTIONSTACK STUDIOS
              </a>
            </div>
            <div className="pt-2 space-y-1.5 font-mono text-[11px]">
              <div>
                <span className="text-[#555] not-italic font-sans text-[10px] uppercase tracking-wider mr-2">
                  Contact
                </span>
                <a
                  href={mailto('contact')}
                  className="text-[#c5a46e] hover:underline"
                >
                  {PLATFORM_EMAILS.contact}
                </a>
              </div>
              <div>
                <span className="text-[#555] not-italic font-sans text-[10px] uppercase tracking-wider mr-2">
                  Contributors
                </span>
                <a
                  href={mailto('contributors')}
                  className="text-[#c5a46e] hover:underline"
                >
                  {PLATFORM_EMAILS.contributors}
                </a>
              </div>
              <div>
                <span className="text-[#555] not-italic font-sans text-[10px] uppercase tracking-wider mr-2">
                  Listings
                </span>
                <a
                  href={mailto('listings')}
                  className="text-[#c5a46e] hover:underline"
                >
                  {PLATFORM_EMAILS.listings}
                </a>
              </div>
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-7 flex flex-col sm:flex-row sm:justify-end gap-6 sm:gap-10">
            <div className="space-y-2">
              <div className="text-[10px] uppercase tracking-[0.15em] text-[#555]">
                Directory
              </div>
              <div className="flex flex-col gap-1.5 text-xs">
                <Link href="/directory" className="hover:text-white">
                  Live directory
                </Link>
                <Link href="/schools" className="hover:text-white">
                  Schools index
                </Link>
                <Link href="/counties" className="hover:text-white">
                  By county
                </Link>
                <Link href="/contribute" className="hover:text-white">
                  Suggest an edit
                </Link>
                <Link href="/apply" className="hover:text-white">
                  Become a contributor
                </Link>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-[10px] uppercase tracking-[0.15em] text-[#555]">
                Project
              </div>
              <div className="flex flex-col gap-1.5 text-xs">
                <Link href="/about" className="hover:text-white">
                  Manifesto
                </Link>
                <Link
                  href="/support"
                  className="hover:text-white font-medium text-[#c5a46e]"
                >
                  Support
                </Link>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
                <Link href="/privacy" className="hover:text-white">
                  Privacy
                </Link>
                <Link href="/citations" className="hover:text-white">
                  Citations
                </Link>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-[10px] uppercase tracking-[0.15em] text-[#555]">
                Open source
              </div>
              <div className="flex flex-col gap-1.5 text-xs">
                <a
                  href="https://github.com/codeAmani-Labs/kenyan-schools-org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  GitHub
                </a>
                <a
                  href="/api/schools?limit=5"
                  className="hover:text-white"
                >
                  Open data API
                </a>
                <a
                  href="https://github.com/codeAmani-Labs/kenyan-schools-org/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Issues
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
