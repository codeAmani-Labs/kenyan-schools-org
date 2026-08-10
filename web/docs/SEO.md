# SEO & LLM discovery

Guidelines SoT: **`~/projects/full-dev-template/docs/SEO.md`**.

## What ships (this app)

| Endpoint | Source | Purpose |
|----------|--------|---------|
| HTML metadata / OG / Twitter | `app/layout.tsx` + `lib/seo/site.ts` | Classic SEO |
| JSON-LD | `components/seo/JsonLd.tsx` + `lib/seo/json-ld.ts` | Schema.org |
| `/robots.txt` | `app/robots.ts` | Crawler allow/deny + sitemap + AI bot policy |
| `/sitemap.xml` | `app/sitemap.ts` | Public URL index (schools + counties) |
| `/llms.txt` | `app/llms.txt/route.ts` | AI content map ([llmstxt.org](https://llmstxt.org)) |
| `/llms-full.txt` | `app/llms-full.txt/route.ts` | Longer agent brief |
| `/opengraph-image` | `app/opengraph-image.tsx` + `lib/seo/og-image.tsx` | 1200×630 share card |
| `/twitter-image` | `app/twitter-image.tsx` | X large card |

## Env (names only)

| Name | Role |
|------|------|
| `NEXT_PUBLIC_APP_URL` | Canonical base (required for production unfurls) |
| `NEXT_PUBLIC_SITE_URL` | Legacy alias — prefer APP_URL |
| `NEXT_PUBLIC_SITE_DESCRIPTION` | Override meta description |
| `NEXT_PUBLIC_PRODUCT_NAME` | Override display name |
| `SEO_AI_TRAINING_ALLOWED` | `1` allow AI bots; `0` disallow GPTBot/ClaudeBot/… |
| `NEXT_PUBLIC_FEATURE_SEO` | Toggle JSON-LD injection |

## Product-specific notes

- School pages: `EducationalOrganization` JSON-LD via `educationalOrganizationJsonLd`.
- Static school routes are pre-rendered from `data/schools.json`.
- Do **not** reintroduce static `/og.png` unless generated as a real asset; use file-convention OG routes.

## Fork / maintain

1. Keep `NEXT_PUBLIC_APP_URL=https://kenyanschools.org` in production (Hazina → Vercel).
2. Expand `sitemap.ts` when adding public marketing pages.
3. Keep `llms.txt` accurate as surfaces change.
