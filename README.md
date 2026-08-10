```text
██╗  ██╗███████╗███╗   ██╗██╗   ██╗ █████╗ ███╗   ██╗    ███████╗ ██████╗██╗  ██╗ ██████╗  ██████╗ ██╗     ███████╗
██║ ██╔╝██╔════╝████╗  ██║╚██╗ ██╔╝██╔══██╗████╗  ██║    ██╔════╝██╔════╝██║  ██║██╔═══██╗██╔═══██╗██║     ██╔════╝
█████╔╝ █████╗  ██╔██╗ ██║ ╚████╔╝ ███████║██╔██╗ ██║    ███████╗██║     ███████║██║   ██║██║   ██║██║     ███████╗
██╔═██╗ ██╔══╝  ██║╚██╗██║  ╚██╔╝  ██╔══██║██║╚██╗██║    ╚════██║██║     ██╔══██║██║   ██║██║   ██║██║     ╚════██║
██║  ██╗███████╗██║ ╚████║   ██║   ██║  ██║██║ ╚████║    ███████║╚██████╗██║  ██║╚██████╔╝╚██████╔╝███████╗███████║
╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═══╝    ╚══════╝ ╚═════╝╚═╝  ╚═╝ ╚═════╝  ╚═════╝ ╚══════╝╚══════╝

██████╗ ██╗██████╗ ███████╗ ██████╗████████╗ ██████╗ ██████╗ ██╗   ██╗
██╔══██╗██║██╔══██╗██╔════╝██╔════╝╚══██╔══╝██╔═══██╗██╔══██╗╚██╗ ██╔╝
██║  ██║██║██████╔╝█████╗  ██║        ██║   ██║   ██║██████╔╝ ╚████╔╝
██║  ██║██║██╔══██╗██╔══╝  ██║        ██║   ██║   ██║██╔══██╗  ╚██╔╝
██████╔╝██║██║  ██║███████╗╚██████╗   ██║   ╚██████╔╝██║  ██║   ██║
╚═════╝ ╚═╝╚═╝  ╚═╝╚══════╝ ╚═════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝   ╚═╝
```

<div align="center">

**Public community source of truth** for [kenyanschools.org](https://kenyanschools.org) — fork, redesign, and improve Kenya’s school directory data.

> **This repo (Labs org public):** [codeAmani-Labs/kenyan-schools-org](https://github.com/codeAmani-Labs/kenyan-schools-org)  
> **Platform private ops** (dual mirror): [Labs private](https://github.com/codeAmani-Labs/kenyan-schools-org-private) · [Solutions personal private](https://github.com/codeAmani-Solutions/kenyan-schools-org-private)  
> Full policy: [REPOS.md](./REPOS.md)

[![Live](https://img.shields.io/badge/live-kenyanschools.org-1f6feb?style=for-the-badge)](https://kenyanschools.org)
[![Community](https://img.shields.io/badge/community-public%20Labs%20org-2ea44f?style=for-the-badge)](https://github.com/codeAmani-Labs/kenyan-schools-org)
[![Schools](https://img.shields.io/badge/directory-1%2C127%2B%20schools-blue?style=for-the-badge)](https://kenyanschools.org/schools)
[![Counties](https://img.shields.io/badge/counties-47%2F47-blue?style=for-the-badge)](https://kenyanschools.org/directory)
[![License](https://img.shields.io/badge/license-CodeAmani%20(MIT--based)-yellow?style=for-the-badge)](./LICENSE)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![Neon](https://img.shields.io/badge/Neon-Postgres%20%2B%20Auth-00E599?logo=postgresql&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)
![Resend](https://img.shields.io/badge/Email-Resend-000000?logo=resend&logoColor=white)
![Hazina](https://img.shields.io/badge/Secrets-Hazina-6e40c9)

**Dynamic previews** (update with the live site):

| Live social card | Status |
|------------------|--------|
| [![Open Graph](https://kenyanschools.org/opengraph-image)](https://kenyanschools.org) | App Router OG image from production |
| [![Site](https://img.shields.io/website?url=https%3A%2F%2Fkenyanschools.org&up_message=up&down_message=down&style=flat-square)](https://kenyanschools.org) | Uptime probe via shields.io |

</div>

---

<p align="center">
  <img src="docs/readme-assets/hero-campus.jpg" alt="Kenyan Schools Directory — editorial campus illustration" width="100%" />
</p>

<p align="center"><em>Illustration · Kenyan highland campus + liquid-glass directory cards (Imagine)</em></p>

---

## 📖 Table of contents

- [Public community SoT](#-public-community-sot)
- [Contributing](#-contributing)
- [Dual-repo topology](#-dual-repo-topology)
- [Platform stack](#-platform-stack)
- [System architecture](#-system-architecture)
- [Data model](#-data-model)
- [Auth · email · maps](#-auth--email--maps)
- [Contribution / review flow](#-contribution--review-flow)
- [Deploy pipeline](#-deploy-pipeline)
- [Secrets (names only)](#-secrets-hazina--names-only)
- [Local development](#-local-development)
- [Repository layout](#-repository-layout)
- [Operator checklist](#-operator-checklist)
- [Related docs](#-related-docs)

---

## 🌍 Public community SoT

| | |
|---|---|
| **This GitHub repo** | [`codeAmani-Labs/kenyan-schools-org`](https://github.com/codeAmani-Labs/kenyan-schools-org) — **public** · organization **CodeAmani Labs** |
| **Live site** | https://kenyanschools.org |
| **Who it’s for** | Contributors, forkers, redesigners, researchers, AI agents |
| **What to add** | Sourced school data fixes, docs, UI redesign experiments, secret-free tools |
| **What not to commit** | API keys, `.env.local`, admin secrets, unreviewed PII |

**Private platform ops** (day-to-day deploy / auth / incident work) lives in dual private mirrors — not required for community contributions:

| Private mirror | URL |
|----------------|-----|
| Labs org | [codeAmani-Labs/kenyan-schools-org-private](https://github.com/codeAmani-Labs/kenyan-schools-org-private) |
| Solutions personal | [codeAmani-Solutions/kenyan-schools-org-private](https://github.com/codeAmani-Solutions/kenyan-schools-org-private) |

---

## 🤝 Contributing

1. **Fork** this repo (`codeAmani-Labs/kenyan-schools-org`) or open a PR with **sourced** school edits.
2. Or use the live site: [Contribute](https://kenyanschools.org/contribute) · [Apply](https://kenyanschools.org/apply) · school page → **Suggest an improvement**.
3. Every data change needs a **verifiable source** (URL preferred).
4. Contact: `contributors@kenyanschools.org` · `listings@kenyanschools.org`

Redesign your own version freely under the [LICENSE](./LICENSE) — attribution to CodeAmani Labs appreciated.

---

## 🔀 Dual-repo topology

<p align="center">
  <img src="docs/readme-assets/dual-repo-bridge.jpg" alt="Private vault bridged to public community surface" width="100%" />
</p>

```mermaid
flowchart LR
    subgraph Local["💻 This machine"]
        PUSH["git push private master"]
    end

    subgraph Private["🔒 Private ops · dual mirror"]
        LABS["codeAmani-Labs<br/>kenyan-schools-org-private"]
        SOLP["codeAmani-Solutions<br/>kenyan-schools-org-private"]
        HAZ["Hazina vault<br/>names + inject only"]
        VER["Vercel prod<br/>kenyanschools.org"]
    end

    subgraph Public["🌍 Public community · Labs org"]
        COM["codeAmani-Labs/kenyan-schools-org<br/>data · docs · forks · redesigns"]
        PRS["Community PRs<br/>sourced school edits"]
    end

    subgraph Live["✅ Live platform"]
        SITE["kenyanschools.org<br/>directory · contribute · apply"]
    end

    PUSH -->|push URL 1| LABS
    PUSH -->|push URL 2| SOLP
    LABS -.->|same history| SOLP
    LABS -->|deploy| VER
    HAZ -->|env names → Vercel| VER
    VER --> SITE
    LABS -->|curated public-safe publish| COM
    PRS -->|review / merge policy| COM

    classDef priv fill:#1a0b2e,stroke:#c084fc,color:#f3e8ff;
    classDef pub fill:#052e16,stroke:#4ade80,color:#dcfce7;
    classDef live fill:#0c4a6e,stroke:#38bdf8,color:#e0f2fe;
    class LABS,SOLP,HAZ,VER priv;
    class COM,PRS pub;
    class SITE live;
```

| Remote | URL | Use |
|--------|-----|-----|
| **`private`** (primary, **dual push**) | Labs **+** Solutions private | Platform commits — **both** private mirrors |
| **`labs-private`** | `codeAmani-Labs/kenyan-schools-org-private` | Org private only |
| **`personal-private`** | `codeAmani-Solutions/kenyan-schools-org-private` | Personal private only |
| **`origin`** / **`public`** | `codeAmani-Labs/kenyan-schools-org` | **Public community SoT** (org — leave public surface intact) |
| **`personal`** (optional) | `codeAmani-Solutions/kenyan-schools-org` | Personal public copy — **not** community SoT |

Full policy: **[REPOS.md](./REPOS.md)**.
---

## 🧩 Platform stack

<p align="center">
  <img src="docs/readme-assets/platform-stack.jpg" alt="Isometric platform stack illustration" width="100%" />
</p>

```mermaid
flowchart TB
    subgraph Edge["▲ Edge"]
        V["Vercel · Next.js 16 App Router"]
        OG["OG / Twitter images · SEO · PWA shell"]
    end

    subgraph App["App surface"]
        DIR["Directory · search · filters"]
        SCH["School pages · JSON-LD"]
        CON["Contribute · Suggest · Apply"]
        ADM["Admin review · Neon Auth"]
    end

    subgraph Data["Data plane"]
        NEON[("Neon Postgres<br/>Prisma 7")]
        AUTH["Neon Managed Better Auth<br/>neon_auth schema"]
        DAPI["Neon Data API + RLS"]
        R2[("Cloudflare R2<br/>evidence uploads")]
        SEED["schools.json / CSV seed"]
    end

    subgraph Comms["Comms & AI"]
        RES["Resend · @kenyanschools.org"]
        MAP["Google Maps / Places"]
        GEM["Gemini drafts optional"]
        IMG["xAI Imagine cards optional"]
    end

    V --> DIR & SCH & CON & ADM & OG
    DIR & SCH --> NEON
    CON --> NEON & R2
    ADM --> AUTH & NEON
    NEON --> DAPI
    SEED -.->|seed| NEON
    RES --> CON & ADM
    MAP --> SCH
    GEM & IMG -.-> SCH

    classDef db fill:#0b3d2e,stroke:#00E599,color:#e6fff5;
    class NEON,R2,SEED,AUTH,DAPI db;
```

| Layer | Choice | Notes |
|-------|--------|-------|
| Web | Next.js 16 · React 19 | App under `web/` |
| DB | Neon Postgres · Prisma 7 | Project `rough-truth-55533871` |
| Auth | Neon Managed Better Auth | Admin / contributors — **not Clerk** |
| Email | Resend | `contact@` · `contributors@` · `listings@` |
| Storage | Cloudflare R2 | Suggestion evidence |
| Host | Vercel | Fluid compute · env via Hazina push |
| Secrets | Hazina | Project bind `kenyan-schools-org` |

---

## 🧱 System architecture

```mermaid
flowchart TD
    subgraph Clients["🌐 Audience"]
        U["Parents · Students · Researchers"]
        AG["AI Agents / Developers"]
        OPSU["Platform operators"]
    end

    subgraph Vercel["▲ Vercel — Next.js 16"]
        PAGES["Static school pages<br/>SEO + JSON-LD"]
        DIR["Directory explorer"]
        API["API routes<br/>schools · counties · suggest · apply"]
        ADMIN["Admin UI + Neon Auth"]
        LIQ["Liquid-glass home"]
    end

    subgraph Storage["🗄️ Data & storage"]
        NEON[("Neon Postgres")]
        R2[("Cloudflare R2")]
        JSON["schools.json seed"]
    end

    U --> PAGES & DIR & LIQ
    AG --> API
    OPSU --> ADMIN
    DIR --> API
    PAGES -. build-time .-> JSON
    API --> NEON & R2
    ADMIN --> NEON

    classDef store fill:#0b3d2e,stroke:#00E599,color:#e6fff5;
    classDef edge fill:#0a1929,stroke:#1f6feb,color:#dbeafe;
    class NEON,R2,JSON store;
    class PAGES,DIR,API,ADMIN,LIQ edge;
```

Hybrid model: fast static/seed paths for browse + **live Neon writes** for suggestions, apply, and admin apply/reject.

---

## 🧬 Data model

Schema: `web/prisma/schema.prisma` · adapter: Prisma Neon.

```mermaid
erDiagram
    School ||--o{ Suggestion : "receives edits"
    Suggestion ||--o{ SuggestionAttachment : "evidence R2"
    School ||..o{ ApprovedChange : "audited by"
    Suggestion ||..o| ApprovedChange : "applied as"

    School {
        string indexNo "KSO-xxxx unique"
        string slug "unique"
        string name
        string county
        string tier
        string gender
        float lat
        float lng
        json sources
    }
    Suggestion {
        string field
        string proposedValue
        string source
        string status "pending approved rejected"
        string contributorEmail
    }
    SuggestionAttachment {
        string r2Key
        string filename
        int size
    }
    ApprovedChange {
        string field
        string oldValue
        string newValue
        string appliedBy
    }
    ContributorApplication {
        string fullName
        string email
        string githubUsername
        boolean publicListing
        string status
    }
```

`ContributorApplication` powers `/apply` and the opt-in public `/contributors` list (independent of edit FKs).

---

## 🔐 Auth · email · maps

```mermaid
sequenceDiagram
    actor Op as Operator / Contributor
    participant Site as kenyanschools.org
    participant Auth as Neon Better Auth
    participant API as Next.js API
    participant Mail as Resend
    participant DB as Neon Postgres

    Op->>Site: Sign-in / protected admin
    Site->>Auth: Session (neon_auth)
    Auth-->>Site: Session cookie
    Op->>API: Admin review / apply
    API->>Auth: Require session + role
    API->>DB: Read/write suggestions
    API->>Mail: Transactional (names only in code)
    Mail-->>Op: contact@ · contributors@ · listings@
```

| Concern | Doc |
|---------|-----|
| Email map & Resend | [`web/docs/EMAIL.md`](./web/docs/EMAIL.md) |
| Maps / Gemini / Imagine | [`web/docs/GOOGLE_AND_IMAGINE.md`](./web/docs/GOOGLE_AND_IMAGINE.md) |
| Neon Data API + RLS | [`web/docs/NEON_DATA_API.md`](./web/docs/NEON_DATA_API.md) |
| Deploy | [`web/DEPLOY.md`](./web/DEPLOY.md) |

Platform mailbox map (forwarding is DNS/mailbox-side; Resend **sends**):

| Address | Role |
|---------|------|
| `contact@kenyanschools.org` | General |
| `contributors@kenyanschools.org` | Contributor program |
| `listings@kenyanschools.org` | School listing ops |

---

## 🔄 Contribution / review flow

```mermaid
sequenceDiagram
    actor C as Contributor
    participant Site as School page
    participant API as /api/suggest
    participant R2 as Cloudflare R2
    participant DB as Neon
    actor A as Admin

    C->>Site: Suggest improvement
    C->>API: Edit + source (+ file)
    API->>R2: evidence → r2Key
    API->>DB: Suggestion pending
    A->>DB: Review /admin
    alt Approved
        A->>DB: Apply + ApprovedChange
        DB-->>Site: Live update
    else Rejected
        A->>DB: Reject + notes
    end
```

Public contributors should prefer the **Solutions** repo or the live UI — not direct access to this private tree.

---

## 🚀 Deploy pipeline

```mermaid
flowchart LR
    DEV["Local web/<br/>npm run dev"] --> GIT["git push private master"]
    GIT --> CLI["vercel --prod<br/>from web/ or monorepo link"]
    CLI --> BUILD["prisma generate + next build"]
    BUILD --> PROD["kenyanschools.org"]
    HAZ["hazina inject / push<br/>env NAMES only"] --> CLI

    classDef ok fill:#052e16,stroke:#4ade80,color:#dcfce7;
    class PROD,HAZ ok;
```

```bash
# From repo root (linked Vercel project: web)
cd web
vercel --prod
```

Production alias: **https://kenyanschools.org**.

---

## 🔑 Secrets (Hazina — names only)

| Name (examples) | Purpose |
|-----------------|---------|
| `DATABASE_URL` | Neon connection |
| `ADMIN_SECRET` / `ADMIN_EMAILS` | Admin gates |
| `RESEND_API_KEY` | Transactional email |
| `CLOUDFLARE_R2_*` | Evidence bucket |
| `NEON_DATA_API_URL` | Data API (if enabled) |
| Maps / Gemini / `XAI_API_KEY` | Optional AI / geo features |

```bash
# Names only in chat and git
hazina inject kenyan-schools-org --check
hazina push kenyan-schools-org --provider vercel   # when wired
```

> **Never** commit `.env*`, print vault values, or paste keys into README / issues.

Typed loader: `web/lib/env.ts`. Template: `web/.env.example` (if present).

---

## 💻 Local development

```bash
cd web
npm install
# hazina inject kenyan-schools-org   # preferred over hand-written .env
npm run dev
```

| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server |
| `npm run build` | `prisma generate` + production build |
| `npm run db:push` | Push Prisma schema |
| `npm run db:seed` | Seed Neon |
| `npm run db:studio` | Prisma Studio |

Seed: `web/data/schools.csv` → `schools.json` → Neon (`npm run db:seed`).

```bash
node data/convert-csv.js   # regenerate JSON after CSV edits
```

---

## 📁 Repository layout

```mermaid
flowchart TD
    ROOT["kenyan-schools-org-private/"]
    ROOT --> WEB["web/ — Next.js 16 deploy root"]
    ROOT --> TOOLS["tools/ — CLI + MCP"]
    ROOT --> DOCS["docs/readme-assets/ — README art"]
    ROOT --> REPOS["REPOS.md — dual-repo policy"]
    ROOT --> SEED["kenya_high_schools_directory-v1.0.0.*"]

    WEB --> APP["app/"]
    WEB --> LIB["lib/"]
    WEB --> PRISMA["prisma/"]
    WEB --> DATA["data/"]
    WEB --> WDOCS["docs/ EMAIL SEO NEON …"]
```

```text
kenyan-schools-org-private/
├── README.md                 # this file (private ops)
├── REPOS.md                  # dual-repo policy
├── docs/readme-assets/       # illustrations for README
├── web/                      # Next.js 16 app (Vercel root)
│   ├── app/
│   ├── lib/
│   ├── prisma/
│   ├── data/
│   └── docs/
├── tools/                    # CLI + MCP (secret-free)
└── kenya_high_schools_directory-v1.0.0.*
```

---

## ✅ Operator checklist

- [ ] Branch clean; no secret **values** (Hazina / gitignored `.env*`)
- [ ] `README.md` accurate (wordmark · diagrams · badges)
- [ ] Platform: `git push private master` → both private mirrors
- [ ] **Public SoT:** `git push origin master` (or `public`) → `codeAmani-Labs/kenyan-schools-org`
- [ ] Prod redeploy when runtime/UI changes: `vercel --prod`
- [ ] No secret values in commit message, README, or agent history
---

## 📚 Related docs

| Doc | Topic |
|-----|--------|
| [REPOS.md](./REPOS.md) | Private vs public policy |
| [web/DEPLOY.md](./web/DEPLOY.md) | Deploy & domains |
| [web/FEATURES.md](./web/FEATURES.md) | Product features |
| [web/docs/EMAIL.md](./web/docs/EMAIL.md) | Resend & mailboxes |
| [web/docs/SEO.md](./web/docs/SEO.md) | SEO / sitemap / JSON-LD |
| [REVENUE_AND_SUSTAINABILITY.md](./REVENUE_AND_SUSTAINABILITY.md) | Funding model |

---

## 📜 License

See **[LICENSE](LICENSE)** — CodeAmani License (MIT-based). Public data is intended as an open resource with source attribution.

---

<div align="center">

**CODEAMANI LABS** · public good for [kenyanschools.org](https://kenyanschools.org)

[Live site](https://kenyanschools.org) · [This public repo](https://github.com/codeAmani-Labs/kenyan-schools-org) · [codeamanilabs.org](https://codeamanilabs.org/)

*Fork · contribute sourced data · redesign · share. ANSI wordmark · Imagine art · Mermaid schemas.*

</div>
