'use client';

/**
 * First-party analytics client — full-dev-template pattern (fleet collect).
 * Posts to NEXT_PUBLIC_ANALYTICS_COLLECT_URL when set; no-ops without consent.
 */

import { ANON_ID_COOKIE, SESSION_ID_COOKIE } from '@/lib/cookies/catalog';
import {
  hasCategory,
  readConsentFromDocument,
  readCookieClient,
  writeCookieClient,
  type ConsentState,
} from '@/lib/cookies/consent';

function utmFromSearch():
  | { source?: string; medium?: string; campaign?: string; term?: string; content?: string }
  | undefined {
  if (typeof window === 'undefined') return undefined;
  const sp = new URLSearchParams(window.location.search);
  const source = sp.get('utm_source') || undefined;
  const medium = sp.get('utm_medium') || undefined;
  const campaign = sp.get('utm_campaign') || undefined;
  const term = sp.get('utm_term') || undefined;
  const content = sp.get('utm_content') || undefined;
  if (!source && !medium && !campaign && !term && !content) return undefined;
  return { source, medium, campaign, term, content };
}

function ensureIds(consent: ConsentState | null): {
  anonymousId?: string;
  sessionId?: string;
} {
  if (!hasCategory(consent, 'analytics')) return {};
  let anonymousId = readCookieClient(ANON_ID_COOKIE) || undefined;
  let sessionId = readCookieClient(SESSION_ID_COOKIE) || undefined;
  if (!anonymousId) {
    anonymousId = crypto.randomUUID();
    writeCookieClient(ANON_ID_COOKIE, anonymousId, 60 * 60 * 24 * 365);
  }
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    writeCookieClient(SESSION_ID_COOKIE, sessionId, 60 * 30);
  }
  return { anonymousId, sessionId };
}

type QueuedEvent = {
  name: string;
  path?: string;
  props?: Record<string, unknown>;
  eventId: string;
  referrer?: string;
  utm?: ReturnType<typeof utmFromSearch>;
  hostname?: string;
  language?: string;
  title?: string;
  anonymousId?: string;
  sessionId?: string;
  projectId?: string;
};

function siteId(): string {
  return (
    process.env.NEXT_PUBLIC_ANALYTICS_SITE_ID ||
    process.env.NEXT_PUBLIC_ANALYTICS_PROJECT_ID ||
    'kenyan-schools-org'
  );
}

const queue: QueuedEvent[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;
let flushing = false;

function collectUrl(): string {
  const base = (process.env.NEXT_PUBLIC_ANALYTICS_COLLECT_URL || '').replace(
    /\/$/,
    '',
  );
  if (!base) return '';
  return base.endsWith('/collect') ? base : `${base}/api/analytics/collect`;
}

function isCrossOriginCollect(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const u = new URL(collectUrl(), window.location.origin);
    return u.origin !== window.location.origin;
  } catch {
    return false;
  }
}

function scheduleFlush(delay = 800) {
  if (flushTimer) return;
  flushTimer = setTimeout(() => {
    flushTimer = null;
    void flushQueue();
  }, delay);
}

async function flushQueue() {
  if (flushing || queue.length === 0) return;
  if (typeof window === 'undefined') return;
  const url = collectUrl();
  if (!url) {
    queue.length = 0;
    return;
  }

  const consent = readConsentFromDocument();
  if (!hasCategory(consent, 'analytics')) {
    queue.length = 0;
    return;
  }

  flushing = true;
  const batch = queue.splice(0, 50);
  const { anonymousId, sessionId } = ensureIds(consent);
  const projectId = siteId();
  const events = batch.map((e) => ({
    ...e,
    anonymousId: e.anonymousId || anonymousId,
    sessionId: e.sessionId || sessionId,
    projectId: e.projectId || projectId,
  }));

  const body = JSON.stringify({ events, consent: true, projectId });

  try {
    const cross = isCrossOriginCollect();
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-ds-analytics-consent': '1',
        'x-analytics-site': projectId,
      },
      body,
      credentials: cross ? 'omit' : 'same-origin',
      keepalive: true,
      mode: cross ? 'cors' : 'same-origin',
    });
    if (res.ok) {
      try {
        const data = (await res.json()) as {
          sessionId?: string;
          anonymousId?: string;
        };
        if (data.sessionId) {
          writeCookieClient(SESSION_ID_COOKIE, data.sessionId, 60 * 30);
        }
        if (data.anonymousId) {
          writeCookieClient(ANON_ID_COOKIE, data.anonymousId, 60 * 60 * 24 * 365);
        }
      } catch {
        /* ignore body parse */
      }
    } else {
      queue.unshift(...batch.slice(0, 20));
    }
  } catch {
    queue.unshift(...batch.slice(0, 20));
  } finally {
    flushing = false;
    if (queue.length) scheduleFlush(1500);
  }
}

export function flushAnalyticsBeacon() {
  if (typeof window === 'undefined' || queue.length === 0) return;
  const url = collectUrl();
  if (!url) return;
  const consent = readConsentFromDocument();
  if (!hasCategory(consent, 'analytics')) return;
  const { anonymousId, sessionId } = ensureIds(consent);
  const batch = queue.splice(0, 50);
  const projectId = siteId();
  const body = JSON.stringify({
    consent: true,
    projectId,
    events: batch.map((e) => ({
      ...e,
      anonymousId: e.anonymousId || anonymousId,
      sessionId: e.sessionId || sessionId,
      projectId: e.projectId || projectId,
    })),
  });
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, new Blob([body], { type: 'application/json' }));
  }
}

export function flushAnalytics() {
  return flushQueue();
}

function enqueue(
  partial: Omit<QueuedEvent, 'eventId'> & { eventId?: string },
) {
  const consent = readConsentFromDocument();
  if (!hasCategory(consent, 'analytics')) return;
  if (!collectUrl()) return;
  const { anonymousId, sessionId } = ensureIds(consent);
  queue.push({
    eventId: partial.eventId || crypto.randomUUID(),
    name: partial.name,
    path: partial.path,
    props: partial.props,
    referrer: partial.referrer ?? (document.referrer || undefined),
    utm: partial.utm ?? utmFromSearch(),
    hostname: partial.hostname ?? window.location.hostname,
    language: partial.language ?? navigator.language,
    title: partial.title ?? document.title,
    anonymousId,
    sessionId,
    projectId: siteId(),
  });
  scheduleFlush();
}

export function trackPageView(path?: string) {
  enqueue({
    name: 'page_view',
    path: path || window.location.pathname + window.location.search,
  });
}

export function trackSessionPing(path?: string) {
  enqueue({
    name: 'session_ping',
    path: path || window.location.pathname + window.location.search,
  });
}
