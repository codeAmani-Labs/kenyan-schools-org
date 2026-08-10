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
    <div className="min-h-screen p-8 max-w-5xl mx-auto bg-[#050505] text-[#f5f5f5]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm text-[#c5a46e]">
          ← Home
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {adminEmail && <span className="text-[#666]">{adminEmail}</span>}
          <Link href="/admin/applications" className="text-[#c5a46e] underline">
            Applications
          </Link>
          <Link href="/admin/tools" className="text-[#c5a46e] underline">
            Maps · AI tools
          </Link>
          <a href="/auth/sign-out" className="text-[#666] hover:text-white">
            Sign out
          </a>
        </div>
      </div>
      <h1 className="text-4xl font-semibold mt-4 mb-2 tracking-tight">
        Review Suggestions
      </h1>
      <p className="text-sm text-[#666] mb-8">
        Protected by Neon Auth (admin allowlist). Data in Neon · evidence in R2.
      </p>

      {message && (
        <div className="mb-4 p-3 bg-white/5 border border-white/10 text-sm rounded-2xl">
          {message}
        </div>
      )}

      {loading && <p>Loading…</p>}

      <div className="space-y-4">
        {suggestions.length === 0 && !loading && (
          <p className="text-[#666]">No suggestions found.</p>
        )}

        {suggestions.map((s) => (
          <div
            key={s.id}
            className="glass-card rounded-2xl border border-white/10 p-5 space-y-2"
          >
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span className="font-medium">{s.field}</span>
              <span className="text-[#666]">{s.status}</span>
            </div>
            <div className="text-xs text-[#a99c7f]">
              {s.contributorName || 'Anonymous'} ·{' '}
              {new Date(s.createdAt).toLocaleString()}
            </div>
            <div className="text-sm">
              <span className="text-[#666]">From:</span> {s.currentValue || '—'}
            </div>
            <div className="text-sm">
              <span className="text-[#666]">To:</span> {s.proposedValue}
            </div>
            {s.source && (
              <div className="text-xs text-[#c5a46e]">Source: {s.source}</div>
            )}
            {s.status === 'pending' && (
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => act(s.id, 'approve')}
                  className="rounded-xl bg-[#c5a46e] px-4 py-2 text-sm font-medium text-[#050505]"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => act(s.id, 'reject')}
                  className="rounded-xl border border-white/20 px-4 py-2 text-sm"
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
