# Cookies & consent

Guidelines SoT: **`~/projects/full-dev-template/docs/COOKIES.md`**.

## Categories

| Category | Default after reject | Examples |
|----------|----------------------|----------|
| necessary | always | `ds_consent` |
| functional | off until accept | theme preferences (when used) |
| analytics | off until accept | `ds_aid`, `ds_sid` |

## Implementation

| Piece | Path |
|-------|------|
| Catalog | `lib/cookies/catalog.ts` |
| Consent read/write | `lib/cookies/consent.ts` |
| Banner | `app/components/cookies/CookieBanner.tsx` |
| Shell wiring | `app/components/PrivacyProviders.tsx` |
| Flag | `NEXT_PUBLIC_FEATURE_COOKIES` |

Cookie names match the template (`ds_*`) so **fleet analytics** at `analytics.codeamanilabs.org` stays compatible.

## Privacy page

Human-readable policy: `/privacy`. Link from footer + banner.
