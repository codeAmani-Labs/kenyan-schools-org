# Platform email & Resend

## Public addresses

| Address | Use on site | Forwards to (mailbox host) |
|---------|-------------|----------------------------|
| `contact@kenyanschools.org` | General, support, privacy, contact form default | `hq@codeamanilabs.com` |
| `contributors@kenyanschools.org` | Applications, contributor mail, welcome emails | `hq@codeamanilabs.com` |
| `listings@kenyanschools.org` | Listings / data / bulk corrections | `info@codeamani.com` |

**Source of truth in code:** `lib/email/addresses.ts`

Forwarding is configured at the domain email host (Porkbun / Google Workspace / etc.). Resend only **sends** mail; it does not implement inbound forwarding.

## Resend wiring

| Concern | Detail |
|---------|--------|
| Secret | `RESEND_API_KEY` via Hazina (`resend/RESEND_API_KEY` or app bind) |
| Helper | `lib/email/resend.ts` |
| From identity | `resendFrom(mailbox)` → e.g. `Kenyan Schools Directory <contributors@kenyanschools.org>` |
| Override | `RESEND_FROM_EMAIL`, `RESEND_FROM_NAME` |

### Domain setup (Resend + Porkbun) — verified 2026-08-09

| Item | Value |
|------|--------|
| Resend domain | `kenyanschools.org` |
| Domain ID | `2371a745-4ab2-41b3-b390-027b845892c5` |
| Status | **verified** |
| Region | `us-east-1` |
| DNS host | Porkbun |

DNS (keep in place):

| Type | Name | Content (summary) |
|------|------|-------------------|
| TXT | `resend._domainkey` | Resend DKIM |
| TXT | `send` | `v=spf1 include:amazonses.com ~all` |
| MX | `send` | `10 feedback-smtp.us-east-1.amazonses.com` |

Apex MX (`fwd1/fwd2.porkbun.com`) + apex SPF (`include:_spf.porkbun.com`) stay for **inbound** mailbox forwards. Resend uses the **`send.`** subdomain so it does not conflict.

**DMARC** (monitoring only, 2026-08-09):

| Type | Name | Value |
|------|------|--------|
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:contact@kenyanschools.org; fo=1` |

`p=none` reports only — no quarantine/reject yet. Tighten later when aggregate reports look clean.

Send from `contact@`, `contributors@`, or `listings@kenyanschools.org`.

**Vercel production:** `RESEND_API_KEY` was already present; `hazina push` (2026-08-09) re-synced it plus Neon Auth / Maps / Gemini / xAI keys (21 names).

### App send map

| Event | From mailbox | To |
|-------|--------------|-----|
| Contact form (general/support) | contact | `contact@kenyanschools.org` |
| Contact form (contribute) | contributors | `contributors@kenyanschools.org` |
| Contact form (listings) | listings | `listings@kenyanschools.org` |
| New `/apply` application | contributors | `contributors@kenyanschools.org` (reply-to applicant) |
| Application approved | contributors | applicant email (reply-to contributors@) |

## Site surfaces

- Footer — all three addresses  
- `/contact` — directory + form  
- `/support`, `/privacy` — `contact@`  
- `/apply` — notify contributors@  
- Admin approve — welcome from contributors@  

## Hazina

```bash
hazina bind kenyan-schools-org \
  --add RESEND_API_KEY=resend/RESEND_API_KEY
hazina inject kenyan-schools-org
# production: hazina push kenyan-schools-org --provider vercel
```

Agent: **resend-agent** · skill `resend-dev-workflow`.
