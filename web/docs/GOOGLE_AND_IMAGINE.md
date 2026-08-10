# Google Cloud · Google Studio · xAI Imagine

Agent routing (fleet):

| Need | Agent | Skill |
|------|-------|--------|
| Maps Platform, Geocoding, GCP APIs | **google-cloud-agent** | `google-cloud-dev-workflow` |
| Gemini / AI Studio keys & models | **google-studio-agent** | `google-studio-dev-workflow` |
| Imagine stills / bulk | **xai-agent** | `xai-dev-workflow` · `/xai-imagine` |
| Secrets | **hazina-agent** | `hazina-env` |

Guidelines SoT for product shell: `~/projects/full-dev-template`.

## What ships in this app

### Maps (discovery + UX)

| Piece | Path |
|-------|------|
| Embed + deep links | `lib/google/maps.ts` · `components/SchoolMap.tsx` |
| School page map | `/schools/[slug]` |
| Admin geocode (persist lat/lng) | `POST /api/admin/geocode` |
| JSON-LD `hasMap` + geo | `lib/seo/json-ld.ts` |

**Enable in Google Cloud Console** (Maps Platform):

1. Create/select GCP project · enable **Maps Embed API** + **Geocoding API**
2. Create API key → restrict by HTTP referrer (`kenyanschools.org/*`, `localhost:3232/*`) for browser key
3. Optional second key restricted to Geocoding only (server / Vercel IPs)

Hazina names:

```text
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY   # Embed (browser)
GOOGLE_MAPS_API_KEY              # Geocoding (server; may be same key carefully restricted)
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION  # Search Console meta token
```

### Google Search discovery

Already + enhancements:

- `robots.ts` · `sitemap.ts` · `/llms.txt`
- WebSite `SearchAction` + School/EducationalOrganization JSON-LD with `hasMap`
- Optional `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in layout

**Manual (console):** [Google Search Console](https://search.google.com/search-console) → property `https://kenyanschools.org` → verify → submit sitemap `https://kenyanschools.org/sitemap.xml`.

Maps discovery is **not** the same as Google Business Profile listings for each school (those are owned by schools). We surface correct place queries + schema so Google can associate directory pages with locations.

### Gemini (Studio)

| Piece | Path |
|-------|------|
| Client | `lib/google/gemini.ts` (Flash default) |
| Admin draft blurb | `POST /api/admin/gemini-blurb` |

Env: `GEMINI_API_KEY` (or `GOOGLE_API_KEY` / `GOOGLE_AI_STUDIO_API_KEY`).  
Default model: `gemini-2.5-flash` (override `GEMINI_MODEL`).

Drafts only — never auto-publish invented exam scores.

### xAI Imagine

| Piece | Path |
|-------|------|
| Client | `lib/xai/imagine.ts` |
| Admin school card | `POST /api/admin/imagine` |
| UI | `/admin/tools` |

Env: `XAI_API_KEY`. Models: `grok-imagine-image` (~$0.02) · `grok-imagine-image-quality` (~$0.05).  
**No bulk generation of 1,127 schools without explicit confirm** — one slug per request.

## Feature flags

```text
NEXT_PUBLIC_FEATURE_MAPS=1
NEXT_PUBLIC_FEATURE_GEMINI=1
NEXT_PUBLIC_FEATURE_IMAGINE=1
```

## Hazina bind recipe (names only)

```bash
# Prefer fleet refs already present, e.g. tukutane/kipaji Maps keys if shared
hazina bind kenyan-schools-org \
  --add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tukutane-platform/GOOGLE_MAPS_API_KEY \
  --add GOOGLE_MAPS_API_KEY=tukutane-platform/GOOGLE_MAPS_API_KEY \
  --add GEMINI_API_KEY=keep-safe/GEMINI_API_KEY \
  --add XAI_API_KEY=google-cloud/XAI_API_KEY

hazina inject kenyan-schools-org
# then hazina push kenyan-schools-org --provider vercel  (confirm prod)
```

Adjust refs to the vault paths you own. Never paste key values into chat.

## Admin usage

1. Sign in with Neon Auth allowlisted email  
2. `/admin/tools`  
3. Enter school slug → Geocode / Gemini / Imagine  

## Cost discipline

- Maps: Embed + occasional geocode (cheap per request)  
- Gemini: Flash only; admin-triggered  
- Imagine: one image at a time; quality model only when needed  
- Confirm before bulk geocode scripts or Batch Imagine for all schools  
