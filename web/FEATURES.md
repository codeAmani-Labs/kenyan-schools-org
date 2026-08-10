# Feature flags

Modular toggles — **full-dev-template** pattern (`lib/features.ts`).

Set via Hazina / `.env.local` (public flags use `NEXT_PUBLIC_*`). Values: `1`/`true`/`on` or `0`/`false`/`off`.

| Flag | Default | What it controls |
|------|---------|------------------|
| `NEXT_PUBLIC_FEATURE_SEO` | on | JSON-LD + enriched metadata helpers |
| `NEXT_PUBLIC_FEATURE_ANALYTICS` | on | First-party page_view / session_ping to fleet collect |
| `NEXT_PUBLIC_FEATURE_COOKIES` | on | Consent banner + utility cookie catalog |
| `NEXT_PUBLIC_FEATURE_CONTRIBUTIONS` | on | Product surface for suggest/apply (UI still linked; APIs need DB) |
| `NEXT_PUBLIC_FEATURE_MAPS` | on | Google Maps embed + deep links + admin geocode |
| `NEXT_PUBLIC_FEATURE_GEMINI` | on | Admin Gemini discovery blurb drafts |
| `NEXT_PUBLIC_FEATURE_IMAGINE` | on | Admin xAI Imagine school cards |

Related: `docs/SEO.md` · `docs/ANALYTICS.md` · `docs/COOKIES.md` · `docs/GOOGLE_AND_IMAGINE.md` · `~/projects/full-dev-template/FEATURES.md`
