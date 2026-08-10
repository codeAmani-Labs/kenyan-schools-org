'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  consentFromChoices,
  readConsentFromDocument,
  writeConsentCookie,
  type ConsentState,
} from '@/lib/cookies/consent';

type Props = {
  onConsentChange?: (state: ConsentState) => void;
};

function subscribeConsent(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handler = () => onStoreChange();
  window.addEventListener('ds-consent', handler);
  return () => window.removeEventListener('ds-consent', handler);
}

function getNeedsBanner(): boolean {
  return !readConsentFromDocument();
}

function getServerNeedsBanner(): boolean {
  return false;
}

/**
 * Consent banner — full-dev-template pattern, brand-styled (no shadcn dependency).
 */
export function CookieBanner({ onConsentChange }: Props) {
  const needsBanner = useSyncExternalStore(
    subscribeConsent,
    getNeedsBanner,
    getServerNeedsBanner,
  );
  const [dismissed, setDismissed] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [functional, setFunctional] = useState(true);
  const [analytics, setAnalytics] = useState(false);

  const open = needsBanner && !dismissed;

  const apply = useCallback(
    (state: ConsentState) => {
      writeConsentCookie(state);
      onConsentChange?.(state);
      setDismissed(true);
      setCustomize(false);
      window.dispatchEvent(new CustomEvent('ds-consent', { detail: state }));
    },
    [onConsentChange],
  );

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6 pointer-events-none"
    >
      <div className="mx-auto max-w-3xl pointer-events-auto rounded-2xl border border-[var(--glass-border)] bg-[#0c0c0c]/95 backdrop-blur-md shadow-2xl px-5 py-4 sm:px-6 sm:py-5">
        <div>
          <h2
            id="cookie-banner-title"
            className="text-base font-semibold tracking-tight text-[var(--fg)]"
          >
            Cookies &amp; privacy
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Necessary cookies keep the site working. Optional analytics help us
            improve the directory (no ads). See{' '}
            <Link href="/privacy" className="text-[var(--accent)] underline">
              Privacy
            </Link>
            .
          </p>
        </div>

        {customize && (
          <fieldset className="mt-4 space-y-3 rounded-xl border border-[var(--glass-border)] p-3 text-sm text-[var(--muted)]">
            <legend className="px-1 font-medium text-[var(--fg)]">
              Categories
            </legend>
            <label className="flex items-start gap-2">
              <input type="checkbox" checked disabled className="mt-1" />
              <span>
                <span className="font-medium text-[var(--fg)]">Necessary</span>
                <span className="block text-[var(--subtle)]">
                  Consent storage. Always on.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-1"
                checked={functional}
                onChange={(e) => setFunctional(e.target.checked)}
              />
              <span>
                <span className="font-medium text-[var(--fg)]">Functional</span>
                <span className="block text-[var(--subtle)]">
                  Theme and display preferences.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-1"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              <span>
                <span className="font-medium text-[var(--fg)]">Analytics</span>
                <span className="block text-[var(--subtle)]">
                  First-party page views to our fleet analytics endpoint.
                </span>
              </span>
            </label>
          </fieldset>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              apply(consentFromChoices({ functional: false, analytics: false }))
            }
            className="rounded-xl border border-[var(--glass-border)] px-4 py-2 text-sm hover:bg-[var(--surface)]"
          >
            Necessary only
          </button>
          {customize ? (
            <button
              type="button"
              onClick={() =>
                apply(consentFromChoices({ functional, analytics }))
              }
              className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:bg-[#d4b48c]"
            >
              Save choices
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setCustomize(true)}
                className="rounded-xl border border-[var(--glass-border)] px-4 py-2 text-sm hover:bg-[var(--surface)]"
              >
                Customize
              </button>
              <button
                type="button"
                onClick={() =>
                  apply(
                    consentFromChoices({ functional: true, analytics: true }),
                  )
                }
                className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:bg-[#d4b48c]"
              >
                Accept all
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
