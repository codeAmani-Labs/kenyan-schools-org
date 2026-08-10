'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  flushAnalytics,
  flushAnalyticsBeacon,
  trackPageView,
  trackSessionPing,
} from '@/lib/analytics/client';
import { hasCategory, readConsentFromDocument } from '@/lib/cookies/consent';

const PING_MS = 20_000;

/**
 * Fires first-party page_view on route changes when analytics consent is granted.
 * Pattern: full-dev-template/components/AnalyticsProvider.tsx
 */
export function AnalyticsProvider({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const last = useRef<string>('');

  useEffect(() => {
    if (!enabled) return;

    const fire = () => {
      const consent = readConsentFromDocument();
      if (!hasCategory(consent, 'analytics')) return;
      const key =
        pathname + (searchParams?.toString() ? `?${searchParams}` : '');
      if (key === last.current) return;
      last.current = key;
      void trackPageView(key);
    };

    fire();
    const onConsent = () => {
      last.current = '';
      fire();
      void flushAnalytics();
    };
    window.addEventListener('ds-consent', onConsent);
    return () => window.removeEventListener('ds-consent', onConsent);
  }, [enabled, pathname, searchParams]);

  useEffect(() => {
    if (!enabled) return;

    const ping = () => {
      const consent = readConsentFromDocument();
      if (!hasCategory(consent, 'analytics')) return;
      if (document.visibilityState !== 'visible') return;
      trackSessionPing(
        pathname + (searchParams?.toString() ? `?${searchParams}` : ''),
      );
    };

    const id = window.setInterval(ping, PING_MS);
    const onHide = () => {
      if (document.visibilityState === 'hidden') {
        flushAnalyticsBeacon();
      }
    };
    const onPageHide = () => flushAnalyticsBeacon();
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [enabled, pathname, searchParams]);

  return null;
}
