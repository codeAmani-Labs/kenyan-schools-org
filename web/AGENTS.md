# AGENTS.md — kenyan-schools-org

Grok Build project rules (Linux-first under `~/projects/grok-projects`).

## Guidelines SoT (mandatory)

**Public shell, SEO, cookies, analytics, icons, and fork conventions** follow:

| Layer | Path |
|-------|------|
| **Canon template** | `~/projects/full-dev-template` |
| **Fleet build matrix** | `~/projects/grok-projects/agents-dashboard/data/PROJECT_BUILD.md` |
| **Product shell skill** | `product-shell-dev-workflow` · agent `product-shell-agent` |
| **Fork checklist** | `full-dev-template/docs/FORK.md` |
| **Hazina** | `full-dev-template/docs/HAZINA.md` · skill `hazina-env` |

Do **not** invent parallel SEO/cookie/analytics stacks. Port or mirror:

```text
lib/seo/site.ts · json-ld.ts · og-image.tsx
lib/cookies/* · lib/analytics/client.ts · lib/features.ts
app/robots.ts · sitemap.ts · llms.txt · llms-full.txt
app/opengraph-image.tsx · twitter-image.tsx
components/PrivacyProviders · cookies/CookieBanner · seo/JsonLd
docs/SEO.md · COOKIES.md · ANALYTICS.md
```

When full-dev-template updates public-shell patterns, prefer aligning this app over one-off glue.

## Product

**Kenyan Schools Directory** — public education data for Kenya secondary schools.

| Item | Value |
|------|--------|
| Path | `/home/barnabas/projects/grok-projects/kenyan-schools-org/web` |
| Port | `3232` |
| Host | `0.0.0.0` |
| Node | `>= 20` |
| Runtime | Next.js App Router |
| Hazina project | `kenyan-schools-org` |
| Env file | `.env.local` |
| Live | https://kenyanschools.org |
| Package `codeamani.appId` | `kenyan-schools-org` |

## Commands

```bash
# From monorepo root
./scripts/linux-preflight.sh
./scripts/dev.sh kenyan-schools-org

# From this app
cd /home/barnabas/projects/grok-projects/kenyan-schools-org/web
npm install
npm run dev
npm run build
```

## Secrets (Hazina only)

1. Never commit `.env*` secrets or paste values into chat.
2. Hazina project: `kenyan-schools-org`
3. Flow: `hazina bind` → user `hazina add` for missing refs → `hazina inject kenyan-schools-org` → `.env.local`
4. Placeholders: `.env.example` (names only). Host: `hazina push --provider vercel` or Vercel env UI.
5. Canonical public URL: **`NEXT_PUBLIC_APP_URL`** (template SoT). Legacy alias: `NEXT_PUBLIC_SITE_URL`.

Core names: `DATABASE_URL`, `NEON_AUTH_BASE_URL`, `NEON_AUTH_COOKIE_SECRET`, `ADMIN_EMAILS` (comma-separated admin allowlist), `CLOUDFLARE_R2_*`, `RESEND_API_KEY`, fleet analytics `NEXT_PUBLIC_ANALYTICS_*`, feature flags `NEXT_PUBLIC_FEATURE_SEO|ANALYTICS|COOKIES`.

**Email (platform):** `contact@` · `contributors@` · `listings@kenyanschools.org` — see `lib/email/addresses.ts` · `docs/EMAIL.md`. Resend from verified domain; forwarding is at mailbox host (hq@codeamanilabs.com / info@codeamani.com).

**Auth:** Neon Managed Better Auth on project `rough-truth-55533871` (not Clerk). Routes: `/auth/sign-in`, `/auth/sign-up`, `/api/auth/*`. Admin: `/admin/*` + session + `ADMIN_EMAILS`.

## Public shell (this product)

| Piece | Location |
|-------|----------|
| Site config | `lib/seo/site.ts` |
| JSON-LD | `lib/seo/json-ld.ts` · `components/seo/JsonLd.tsx` |
| OG cards | `lib/seo/og-image.tsx` · `app/opengraph-image.tsx` |
| robots / sitemap / llms | `app/robots.ts` · `sitemap.ts` · `llms.txt` · `llms-full.txt` |
| Consent | `lib/cookies/*` · `CookieBanner` · `PrivacyProviders` |
| Analytics | `lib/analytics/client.ts` · fleet collect URL |
| Flags | `lib/features.ts` · `FEATURES.md` |
| Docs | `docs/SEO.md` · `COOKIES.md` · `ANALYTICS.md` |

## Data architecture

- **Static JSON** (`data/schools.json`) — SEO pages, directory explorer, **API fallback**
- **Neon Postgres** — suggestions, contributor applications, live school updates when seeded
- **R2** — optional evidence uploads on suggestions

Public read APIs must not hard-500 when DB/R2 is missing.

## Grok Build conventions

- Bind servers to **0.0.0.0** and the reserved port so Grok terminals and tunnels work.
- **Lazy env**: validate secrets on first use (not at import) so `tsc` / `build` work without a filled env file.
- Prefer fleet scripts under `~/projects/grok-projects/scripts/` over ad-hoc one-liners.
- Route all env work through **Hazina**.
- Do not invent platform API paths; use platform agents (vercel, netlify, cloudflare, neon, …).
- Design / UI: `ui-ux-pro-max` skill; common UI via 21st.dev when applicable.
- Deploy: `vercel-agent` · R2: `cloudflare-agent` · shell audit: `product-shell-agent`
- **Maps / GCP:** `google-cloud-agent` · skill `google-cloud-dev-workflow` · `docs/GOOGLE_AND_IMAGINE.md`
- **Gemini / AI Studio:** `google-studio-agent` · skill `google-studio-dev-workflow`
- **Imagine stills:** `xai-agent` · skill `xai-dev-workflow` · `/xai-imagine` (confirm spend for bulk)

## Registry

Fleet SoT: `data/apps-registry.json` · Ports: `scripts/ports.env`
