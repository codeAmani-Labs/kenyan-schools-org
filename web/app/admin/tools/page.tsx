'use client';

import { useState } from 'react';
import Link from 'next/link';

/**
 * Admin console for Maps geocode, Gemini blurbs, Imagine cards.
 * Requires Neon Auth + ADMIN_EMAILS.
 */
export default function AdminToolsPage() {
  const [slug, setSlug] = useState('mama-ngina-girls-high-school');
  const [log, setLog] = useState('');
  const [busy, setBusy] = useState(false);

  async function call(
    path: string,
    body: Record<string, unknown>,
  ) {
    setBusy(true);
    setLog('');
    try {
      const res = await fetch(path, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.status === 401) {
        window.location.href = `/auth/sign-in?next=${encodeURIComponent('/admin/tools')}`;
        return;
      }
      const data = await res.json();
      setLog(JSON.stringify(data, null, 2));
    } catch (e) {
      setLog(e instanceof Error ? e.message : 'Request failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen p-8 max-w-3xl mx-auto bg-[var(--bg)] text-[var(--fg)]">
      <div className="flex flex-wrap gap-3 text-sm mb-6">
        <Link href="/admin/suggestions" className="text-[var(--accent)]">
          ← Suggestions
        </Link>
        <Link href="/admin/applications" className="text-[var(--subtle)] hover:text-white">
          Applications
        </Link>
        <a href="/auth/sign-out" className="text-[var(--subtle)] hover:text-white">
          Sign out
        </a>
      </div>

      <h1 className="text-3xl font-semibold tracking-tight mb-2">
        Admin tools
      </h1>
      <p className="text-sm text-[var(--subtle)] mb-8">
        Google Maps geocode · Gemini discovery blurb · xAI Imagine card. One
        school at a time (cost-safe). Agents: google-cloud · google-studio · xai.
      </p>

      <label className="block text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
        School slug
      </label>
      <input
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        className="w-full rounded-2xl border border-[var(--glass-border)] bg-black/40 px-4 py-3 text-sm mb-6"
        placeholder="school-slug"
      />

      <div className="flex flex-wrap gap-3 mb-8">
        <button
          type="button"
          disabled={busy}
          onClick={() => call('/api/admin/geocode', { slug, persist: true })}
          className="rounded-2xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--on-accent)] disabled:opacity-50"
        >
          Geocode → save GPS
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => call('/api/admin/gemini-blurb', { slug })}
          className="rounded-2xl border border-[var(--glass-border)] px-5 py-2.5 text-sm disabled:opacity-50"
        >
          Gemini blurb draft
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => call('/api/admin/imagine', { slug, quality: false })}
          className="rounded-2xl border border-[var(--glass-border)] px-5 py-2.5 text-sm disabled:opacity-50"
        >
          Imagine card (~$0.02)
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => call('/api/admin/imagine', { slug, quality: true })}
          className="rounded-2xl border border-[#c5a46e]/40 px-5 py-2.5 text-sm text-[var(--accent)] disabled:opacity-50"
        >
          Imagine quality (~$0.05)
        </button>
      </div>

      {busy && <p className="text-sm text-[var(--subtle)]">Working…</p>}
      {log && (
        <pre className="text-xs bg-black/50 border border-[var(--glass-border)] rounded-2xl p-4 overflow-x-auto whitespace-pre-wrap text-[var(--muted)]">
          {log}
        </pre>
      )}
    </div>
  );
}
