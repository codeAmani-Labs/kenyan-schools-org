'use client';

import { useState } from 'react';

/**
 * Admin console for Maps geocode, Gemini blurbs, Imagine cards.
 * Requires Neon Auth + ADMIN_EMAILS.
 */
export default function AdminToolsPage() {
  const [slug, setSlug] = useState('mama-ngina-girls-high-school');
  const [log, setLog] = useState('');
  const [busy, setBusy] = useState(false);

  async function call(path: string, body: Record<string, unknown>) {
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
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLog(JSON.stringify({ status: res.status, ...data }, null, 2));
        return;
      }
      setLog(JSON.stringify(data, null, 2));
    } catch (e) {
      setLog(e instanceof Error ? e.message : 'Request failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Admin tools</h1>
      <p className="text-sm text-[var(--muted)] mb-8">
        Google Maps geocode · Gemini discovery blurb · xAI Imagine card. One school at a time
        (cost-safe).
      </p>

      <label className="block text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
        School slug
      </label>
      <input
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)] px-4 py-3 text-sm mb-6 text-[var(--fg)]"
        placeholder="school-slug"
      />

      <div className="flex flex-wrap gap-3 mb-6">
        <button
          type="button"
          disabled={busy}
          onClick={() => void call('/api/admin/geocode', { slug })}
          className="rounded-2xl border border-[var(--glass-border)] px-5 py-2.5 text-sm disabled:opacity-50"
        >
          Geocode
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => void call('/api/admin/gemini-blurb', { slug })}
          className="rounded-2xl border border-[var(--glass-border)] px-5 py-2.5 text-sm disabled:opacity-50"
        >
          Gemini blurb
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => void call('/api/admin/imagine', { slug })}
          className="rounded-2xl border border-[var(--accent)]/40 px-5 py-2.5 text-sm text-[var(--accent)] disabled:opacity-50"
        >
          Imagine card
        </button>
      </div>

      {busy && <p className="text-sm text-[var(--subtle)]">Working…</p>}
      {log && (
        <pre className="text-xs bg-[var(--surface)] border border-[var(--glass-border)] rounded-2xl p-4 overflow-x-auto whitespace-pre-wrap text-[var(--muted)]">
          {log}
        </pre>
      )}
    </div>
  );
}
