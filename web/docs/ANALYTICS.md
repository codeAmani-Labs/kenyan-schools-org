# Analytics

Guidelines SoT: **`~/projects/full-dev-template/docs/ANALYTICS.md`**.

## Model

- **First-party only** by default (no GA4).
- Events fire only when consent category **analytics** is true (`ds_consent`).
- Collect target: fleet dashboard **https://analytics.codeamanilabs.org**

## Env (names only)

```bash
NEXT_PUBLIC_ANALYTICS_COLLECT_URL=https://analytics.codeamanilabs.org
NEXT_PUBLIC_ANALYTICS_DASHBOARD_URL=https://analytics.codeamanilabs.org
NEXT_PUBLIC_ANALYTICS_SITE_ID=kenyan-schools-org
NEXT_PUBLIC_FEATURE_ANALYTICS=1
```

## Implementation

| Piece | Path |
|-------|------|
| Client queue / beacon | `lib/analytics/client.ts` |
| Route change + ping | `app/components/AnalyticsProvider.tsx` |
| Flag + consent gate | `lib/features.ts` + cookie consent |

This product does **not** ship an in-app `/dashboard/analytics` (template kitchen-sink). Use the fleet dashboard URL above.
