'use client';

import React, { useCallback, useEffect, useState } from 'react';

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
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        window.location.href = `/auth/sign-in?next=${encodeURIComponent('/admin/applications')}`;
        return;
      }
      if (!res.ok || data.error) {
        setMessage(data.error || `Request failed (${res.status})`);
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
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      window.location.href = `/auth/sign-in?next=${encodeURIComponent('/admin/applications')}`;
      return;
    }
    setMessage(data.message || data.error || 'Updated');
    void load();
  };

  return (
    <div>
      <h1 className="text-4xl font-semibold mb-2 tracking-tight">
        Contributor applications
      </h1>
      <p className="text-sm text-[var(--muted)] mb-6">
        Review contributor applications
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
              {app.status} · {new Date(app.submittedAt).toLocaleString()}
              {app.publicListing ? ' · public listing OK' : ''}
            </div>
            {app.status === 'pending' && (
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => void updateStatus(app.id, 'approved')}
                  className="rounded-xl bg-[var(--accent)] text-[var(--on-accent)] px-4 py-2 text-sm font-medium"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => void updateStatus(app.id, 'rejected')}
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
