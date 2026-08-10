'use client';

import React, { useCallback, useEffect, useState } from 'react';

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
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        // Session truly missing — send to sign-in
        window.location.href = `/auth/sign-in?next=${encodeURIComponent('/admin/suggestions')}`;
        return;
      }
      if (!res.ok || data.error) {
        // 403 / 503: stay on page with message (do not treat as logout)
        setMessage(data.error || `Request failed (${res.status})`);
        setSuggestions([]);
      } else {
        setSuggestions(data.suggestions || []);
        setAdminEmail(data.admin || '');
        setMessage('');
      }
    } catch {
      setMessage('Failed to load suggestions');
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
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      window.location.href = `/auth/sign-in?next=${encodeURIComponent('/admin/suggestions')}`;
      return;
    }
    setMessage(data.message || data.error || 'Done');
    void load();
  }

  return (
    <div>
      <h1 className="text-4xl font-semibold mb-2 tracking-tight">Review suggestions</h1>
      <p className="text-sm text-[var(--muted)] mb-8">
        Approve or reject community school edits
        {adminEmail ? (
          <>
            {' '}
            · acting as <span className="text-[var(--accent)]">{adminEmail}</span>
          </>
        ) : null}
        .
      </p>

      {message && (
        <div className="mb-4 p-3 bg-[var(--surface)] border border-[var(--glass-border)] text-sm rounded-2xl">
          {message}
        </div>
      )}

      {loading && <p className="text-[var(--muted)]">Loading…</p>}

      <div className="space-y-4">
        {suggestions.length === 0 && !loading && (
          <p className="text-[var(--subtle)]">No suggestions found.</p>
        )}
        {suggestions.map((s) => (
          <div
            key={s.id}
            className="glass-card rounded-2xl border border-[var(--glass-border)] p-5 space-y-2"
          >
            <div className="flex flex-wrap justify-between gap-2">
              <div className="font-medium">
                {s.proposedSchoolName || s.field}
                <span className="text-[var(--subtle)] ml-2 text-sm">{s.status}</span>
              </div>
              <div className="text-xs text-[var(--subtle)]">
                {new Date(s.createdAt).toLocaleString()}
              </div>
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
            {s.contributorName && (
              <div className="text-xs text-[var(--subtle)]">By {s.contributorName}</div>
            )}
            {s.status === 'pending' && (
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => void act(s.id, 'approve')}
                  className="rounded-xl bg-[var(--accent)] text-[var(--on-accent)] px-4 py-2 text-sm font-medium"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => void act(s.id, 'reject')}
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
