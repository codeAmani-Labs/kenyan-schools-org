'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';

interface Suggestion {
  id: string;
  schoolId: string | null;
  proposedSchoolName?: string;
  field: string;
  currentValue: string | null;
  proposedValue: string;
  source: string | null;
  contributorName: string | null;
  status: string;
  createdAt: string;
  attachments?: unknown[];
}

export default function AdminSuggestions() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [adminEmail, setAdminEmail] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/suggestions', { credentials: 'include' });
      const data = await res.json();
      if (res.status === 401) {
        window.location.href = `/auth/sign-in?next=${encodeURIComponent('/admin/suggestions')}`;
        return;
      }
      if (data.error) {
        setMessage(data.error);
        setSuggestions([]);
      } else {
        setSuggestions(data.suggestions || []);
        setAdminEmail(data.admin || '');
        setMessage('');
      }
    } catch {
      setMessage('Failed to load');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function act(id: string, action: 'approve' | 'reject') {
    const res = await fetch('/api/admin/suggestions', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, action }),
    });
    const data = await res.json();
    setMessage(data.message || data.error || 'Done');
    void load();
  }

  return (
    <div className="min-h-screen p-8 max-w-5xl mx-auto bg-[var(--bg)] text-[var(--fg)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm text-[var(--accent)]">
          ← Home
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {adminEmail && <span className="text-[var(--subtle)]">{adminEmail}</span>}
          <Link href="/admin/applications" className="text-[var(--accent)] underline">
            Applications
          </Link>
          <Link href="/admin/tools" className="text-[var(--accent)] underline">
            Maps · AI tools
          </Link>
          <a href="/auth/sign-out" className="text-[var(--subtle)] hover:text-white">
            Sign out
          </a>
        </div>
      </div>
      <h1 className="text-4xl font-semibold mt-4 mb-2 tracking-tight">
        Review Suggestions
      </h1>
      <p className="text-sm text-[var(--subtle)] mb-8">
        Protected by Neon Auth (admin allowlist). Data in Neon · evidence in R2.
      </p>

      {message && (
        <div className="mb-4 p-3 bg-white/5 border border-[var(--glass-border)] text-sm rounded-2xl">
          {message}
        </div>
      )}

      {loading && <p>Loading…</p>}

      <div className="space-y-4">
        {suggestions.length === 0 && !loading && (
          <p className="text-[var(--subtle)]">No suggestions found.</p>
        )}

        {suggestions.map((s) => (
          <div
            key={s.id}
            className="glass-card rounded-2xl border border-[var(--glass-border)] p-5 space-y-2"
          >
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span className="font-medium">{s.field}</span>
              <span className="text-[var(--subtle)]">{s.status}</span>
            </div>
            <div className="text-xs text-[var(--subtle)]">
              {s.contributorName || 'Anonymous'} ·{' '}
              {new Date(s.createdAt).toLocaleString()}
            </div>
            <div className="text-sm">
              <span className="text-[var(--subtle)]">From:</span> {s.currentValue || '—'}
            </div>
            <div className="text-sm">
              <span className="text-[var(--subtle)]">To:</span> {s.proposedValue}
            </div>
            {s.source && (
              <div className="text-xs text-[var(--accent)]">Source: {s.source}</div>
            )}
            {s.status === 'pending' && (
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => act(s.id, 'approve')}
                  className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)]"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => act(s.id, 'reject')}
                  className="rounded-xl border border-[var(--glass-border)] px-4 py-2 text-sm"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
