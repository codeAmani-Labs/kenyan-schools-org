import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f5f5] flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c5a46e] to-[#9a7440] text-[#050505] font-semibold text-lg mb-6">
          KS
        </div>
        <p className="text-xs tracking-[2px] text-[#c5a46e] uppercase mb-3">
          404 · Not found
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
          This page is not in the directory
        </h1>
        <p className="text-[#c5b9a3] mb-8">
          The school or page you are looking for may have moved, or the link is
          outdated.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/"
            className="rounded-2xl bg-[#c5a46e] px-6 py-3 text-sm font-semibold text-[#050505] hover:bg-[#d4b48c]"
          >
            Home
          </Link>
          <Link
            href="/schools"
            className="rounded-2xl border border-white/20 px-6 py-3 text-sm hover:bg-white/5"
          >
            School index
          </Link>
          <Link
            href="/directory"
            className="rounded-2xl border border-white/20 px-6 py-3 text-sm hover:bg-white/5"
          >
            Directory
          </Link>
        </div>
      </div>
    </div>
  );
}
