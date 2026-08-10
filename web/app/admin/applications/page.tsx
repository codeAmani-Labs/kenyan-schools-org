'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';

interface Application {
  id: string;
  fullName: string;
  githubUsername: string | null;
  email: string;
  motivation: string;
  areasOfInterest: string[];
  experience: string | null;
  publicListing: boolean;
  status: string;
  submittedAt: string;
}

export default function AdminApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [adminEmail, setAdminEmail] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/applications', {
        credentials: 'include',
      });
      const data = await res.json();
      if (res.status === 401) {
        window.location.href = `/auth/sign-in?next=${encodeURIComponent('/admin/applications')}`;
        return;
      }
      if (data.error) {
        setMessage(data.error);
        setApplications([]);
      } else {
        setApplications(data.applications || []);
        setAdminEmail(data.admin || '');
        setMessage('');
      }
    } catch {
      setMessage('Failed to load applications');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const updateStatus = async (id: string, status: 'approved' | 'rejected') => {
    const res = await fetch('/api/admin/applications', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    const data = await res.json();
    setMessage(data.message || data.error || 'Updated');
    void load();
  };

  return (
    <div className="min-h-screen p-8 max-w-6xl mx-auto bg-[var(--bg)] text-[var(--fg)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm text-[var(--accent)]">
          ← Home
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {adminEmail && <span className="text-[var(--subtle)]">{adminEmail}</span>}
          <Link href="/admin/suggestions" className="text-[var(--accent)] underline">
            Suggestions
          </Link>
          <a href="/auth/sign-out" className="text-[var(--subtle)] hover:text-white">
            Sign out
          </a>
        </div>
      </div>
      <h1 className="text-4xl font-semibold mt-4 mb-2 tracking-tight">
        Contributor Applications
      </h1>
      <p className="text-sm text-[var(--subtle)] mb-6">
        Protected by Neon Auth (admin allowlist).
      </p>

      {message && (
        <div className="mb-4 p-3 bg-white/5 border border-[var(--glass-border)] text-sm rounded-2xl">
          {message}
        </div>
      )}

      {loading && <p>Loading…</p>}

      <div className="space-y-4">
        {applications.length === 0 && !loading && (
          <p className="text-[var(--subtle)]">No pending applications.</p>
        )}

        {applications.map((app) => (
          <div
            key={app.id}
            className="glass-card rounded-2xl border border-[var(--glass-border)] p-5 space-y-2"
          >
            <div className="font-medium text-lg">{app.fullName}</div>
            <div className="text-sm text-[var(--accent)]">{app.email}</div>
            {app.githubUsername && (
              <div className="text-xs text-[var(--subtle)]">@{app.githubUsername}</div>
            )}
            <p className="text-sm text-[var(--muted)]">{app.motivation}</p>
            <div className="text-xs text-[var(--subtle)]">
              Areas: {app.areasOfInterest?.join(', ') || '—'}
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => updateStatus(app.id, 'approved')}
                className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)]"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => updateStatus(app.id, 'rejected')}
                className="rounded-xl border border-[var(--glass-border)] px-4 py-2 text-sm"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
