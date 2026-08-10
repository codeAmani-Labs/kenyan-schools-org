'use client';

import { useState } from 'react';
import { PLATFORM_EMAILS } from '@/lib/email/addresses';

const TOPICS = [
  { value: 'general', label: 'General inquiry', inbox: PLATFORM_EMAILS.contact },
  { value: 'support', label: 'Support & sponsorship', inbox: PLATFORM_EMAILS.contact },
  { value: 'contribute', label: 'Contributing', inbox: PLATFORM_EMAILS.contributors },
  { value: 'listings', label: 'Listings & data', inbox: PLATFORM_EMAILS.listings },
] as const;

export default function ContactForm() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]['value']>('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [error, setError] = useState('');

  const selected = TOPICS.find((t) => t.value === topic)!;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, topic }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Send failed');
      }
      setStatus('ok');
      setMessage('');
    } catch (err) {
      setStatus('err');
      setError(err instanceof Error ? err.message : 'Send failed');
    }
  }

  if (status === 'ok') {
    return (
      <div className="rounded-3xl border border-[#224422] bg-[#112211]/80 px-6 py-8 text-center">
        <p className="text-lg font-semibold text-[#8fcf9a]">Message sent</p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          We received your note for{' '}
          <span className="text-[var(--accent)]">{selected.inbox}</span>. We will reply when we can.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm text-[var(--accent)] underline"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="topic" className="block text-xs uppercase tracking-wider text-[var(--accent)] mb-1.5">
          Topic
        </label>
        <select
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value as typeof topic)}
          className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--surface)] px-4 py-3 text-sm"
        >
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-[11px] text-[var(--subtle)]">
          Routes to <span className="text-[var(--accent)]">{selected.inbox}</span>
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-xs uppercase tracking-wider text-[var(--accent)] mb-1.5">
            Name
          </label>
          <input
            id="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--surface)] px-4 py-3 text-sm"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-xs uppercase tracking-wider text-[var(--accent)] mb-1.5">
            Your email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--surface)] px-4 py-3 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs uppercase tracking-wider text-[var(--accent)] mb-1.5">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--surface)] px-4 py-3 text-sm"
          placeholder="How can we help?"
        />
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full sm:w-auto rounded-2xl bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
