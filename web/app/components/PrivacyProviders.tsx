'use client';

import { Suspense } from 'react';
import { CookieBanner } from '@/app/components/cookies/CookieBanner';
import { AnalyticsProvider } from '@/app/components/AnalyticsProvider';

type Props = {
  cookiesEnabled: boolean;
  analyticsEnabled: boolean;
};

/**
 * Consent + analytics shell — full-dev-template/components/PrivacyProviders.tsx
 */
export function PrivacyProviders({
  cookiesEnabled,
  analyticsEnabled,
}: Props) {
  return (
    <>
      {cookiesEnabled ? <CookieBanner /> : null}
      {analyticsEnabled ? (
        <Suspense fallback={null}>
          <AnalyticsProvider enabled />
        </Suspense>
      ) : null}
    </>
  );
}
