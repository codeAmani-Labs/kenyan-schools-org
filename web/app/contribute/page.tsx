'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Footer from '../components/Footer';

const fieldClass =
  'mt-1 w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--card-bg)] text-[var(--fg)] px-4 py-2.5 placeholder:text-[var(--subtle)] focus:outline-none focus:border-[var(--accent)]';

export default function ContributePage() {
  const [mode, setMode] = useState<'edit' | 'new'>('edit');
  const [schoolName, setSchoolName] = useState('');
  const [county, setCounty] = useState('');
  const [field, setField] = useState('notes');
  const [current, setCurrent] = useState('');
  const [proposed, setProposed] = useState('');
  const [source, setSource] = useState('');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState<{
    schoolName: string;
    field: string;
    proposed: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('schoolName', schoolName || '(New school proposal)');
      formData.append('field', mode === 'new' ? 'NEW_SCHOOL' : field);
      formData.append('currentValue', current || '');
      formData.append('proposedValue', proposed);
      formData.append('source', source);
      formData.append('message', notes);
      if (county) formData.append('proposedCounty', county);
      if (file) formData.append('evidence', file);

      const res = await fetch('/api/suggest', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Submission failed');
      }

      await res.json();
      setSubmitted({
        schoolName: schoolName || '(New school)',
        field: mode === 'new' ? 'NEW_SCHOOL' : field,
        proposed,
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <div className="mx-auto max-w-3xl px-6 py-14">
        <div className="mb-10">
          <div className="section-header uppercase text-xs tracking-[3px] text-[var(--accent)]">
            Contribute
          </div>
          <h1 className="text-5xl sm:text-6xl font-semibold tracking-[-2px] mt-3 leading-none">
            Add or improve
            <br />
            an entry
          </h1>
          <p className="mt-4 max-w-md text-xl text-[var(--muted)]">
            Every contribution needs a source. Changes are reviewed before they go live.
          </p>
          <p className="mt-2 text-sm">
            <Link href="/apply" className="text-[var(--accent)] underline">
              Prefer to apply as a tracked contributor?
            </Link>
          </p>
        </div>

        <div className="mb-5 flex rounded-2xl border border-[var(--glass-border)] bg-[var(--surface)] p-1 w-fit text-sm">
          <button
            type="button"
            onClick={() => setMode('edit')}
            className={`px-5 py-1.5 rounded-[14px] transition ${
              mode === 'edit'
                ? 'bg-[var(--accent)] text-[var(--on-accent)] font-medium'
                : 'hover:bg-[var(--card-bg)] text-[var(--muted)]'
            }`}
          >
            Existing school
          </button>
          <button
            type="button"
            onClick={() => setMode('new')}
            className={`px-5 py-1.5 rounded-[14px] transition ${
              mode === 'new'
                ? 'bg-[var(--accent)] text-[var(--on-accent)] font-medium'
                : 'hover:bg-[var(--card-bg)] text-[var(--muted)]'
            }`}
          >
            New school
          </button>
        </div>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="space-y-5 glass-card rounded-3xl p-8 border border-[var(--glass-border)]"
          >
            <div>
              <label className="font-medium text-sm">School name *</label>
              <input
                required
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                className={fieldClass}
                placeholder={
                  mode === 'new'
                    ? 'e.g. New Sunrise High School, Isiolo'
                    : 'Exact name as listed'
                }
              />
            </div>

            {mode === 'new' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-medium text-sm">County *</label>
                  <input
                    required
                    value={county}
                    onChange={(e) => setCounty(e.target.value)}
                    className={fieldClass}
                    placeholder="e.g. Isiolo"
                  />
                </div>
                <div>
                  <label className="font-medium text-sm">Tier</label>
                  <select
                    value={field}
                    onChange={(e) => setField(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="County">County</option>
                    <option value="Extra-County">Extra-County</option>
                    <option value="National">National</option>
                  </select>
                </div>
              </div>
            )}

            {mode === 'edit' && (
              <>
                <div>
                  <label className="font-medium text-sm">Field being updated</label>
                  <select
                    value={field}
                    onChange={(e) => setField(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="notes">Notes / Additional info</option>
                    <option value="sportsNicknames">Sports nicknames</option>
                    <option value="website">Website</option>
                    <option value="address">Address / location</option>
                    <option value="phone">Phone</option>
                    <option value="lat">Latitude (GPS)</option>
                    <option value="lng">Longitude (GPS)</option>
                  </select>
                </div>
                <div>
                  <label className="font-medium text-sm">Current value</label>
                  <input
                    value={current}
                    onChange={(e) => setCurrent(e.target.value)}
                    className={fieldClass}
                    placeholder="What it shows today (optional)"
                  />
                </div>
              </>
            )}

            <div>
              <label className="font-medium text-sm">Proposed value / correction *</label>
              <textarea
                required
                value={proposed}
                onChange={(e) => setProposed(e.target.value)}
                rows={4}
                className={fieldClass}
                placeholder="Accurate new value..."
              />
            </div>

            <div>
              <label className="font-medium text-sm">Source / citation *</label>
              <input
                required
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className={fieldClass}
                placeholder="https://... or official source"
              />
            </div>

            <div>
              <label className="font-medium text-sm">Extra context</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className={fieldClass}
                placeholder="Any other details"
              />
            </div>

            <div>
              <label className="font-medium text-sm">Attach evidence (optional)</label>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="mt-1 block w-full text-sm text-[var(--muted)]"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 rounded-2xl py-3 font-semibold bg-[var(--accent)] text-[var(--on-accent)] disabled:opacity-60"
            >
              {isSubmitting ? 'Submitting…' : 'Submit for review'}
            </button>

            <p className="text-center text-xs text-[var(--subtle)]">
              Saved as pending until an admin reviews it.
            </p>
          </form>
        ) : (
          <div className="glass-card rounded-3xl p-8 border border-[var(--glass-border)]">
            <div className="text-[var(--accent)] font-semibold text-3xl">Contribution recorded</div>
            <p className="mt-2 text-[var(--muted)]">
              Thank you. <strong className="text-[var(--fg)]">{submitted.schoolName}</strong> — your
              change awaits review.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(null);
                  setSchoolName('');
                  setProposed('');
                  setSource('');
                  setFile(null);
                }}
                className="text-sm text-[var(--accent)] underline"
              >
                Submit another
              </button>
              <Link href="/directory" className="text-sm text-[var(--muted)] hover:text-[var(--fg)]">
                Back to directory
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
