# Repository layout

Kenyan Schools Directory uses a **two-repo** model so internal platform work stays private while the community still has a clean public surface to fork and improve data.

> **README standard (fleet):** every GitHub repo keeps a root `README.md` with **ANSI wordmark**, **dynamic images / illustrations**, and **Mermaid** graphs — refresh on every meaningful push. Private ops README lives here; community README on Solutions when publishing public-safe updates.

| Remote | GitHub | Visibility | Purpose |
|--------|--------|------------|---------|
| **`private`** (primary for platform ops) | [codeAmani-Labs/kenyan-schools-org-private](https://github.com/codeAmani-Labs/kenyan-schools-org-private) | **Private** | Day-to-day development, deploys, agent history, full product shell, Neon Auth, admin tools, secrets *names* / Hazina wiring, internal docs |
| **`personal`** | [codeAmani-Solutions/kenyan-schools-org](https://github.com/codeAmani-Solutions/kenyan-schools-org) | **Public** | **Community source of truth** for contributors and developers: school data, public docs, fork-friendly redesigns, PRs that add/fix schools |
| **`origin`** (legacy) | [codeAmani-Labs/kenyan-schools-org](https://github.com/codeAmani-Labs/kenyan-schools-org) | Public | Older org public mirror — do not treat as the community entrypoint going forward |

## What goes where

### Private (`kenyan-schools-org-private`)

- Full Next.js app under `web/` (auth, admin, Resend, Maps, Imagine, analytics wiring)
- Deploy / Hazina / agent notes (no secret *values*)
- Platform ops, experimental features, production incident fixes

**Push target for this machine’s active work:**

```bash
git push private master
```

### Public community (`codeAmani-Solutions/kenyan-schools-org`)

Intended for:

- School directory data (`kenya_high_schools_directory-*.csv`, seeds, citations docs)
- Open contribution guidelines and public README
- Forks, redesign experiments, PRs that improve the **public record**
- CLI/MCP tools for offline data access (when kept secret-free)

**Not for:** API keys, `.env.local`, admin secrets, private vendor dumps, or unreviewed PII.

Publish curated public updates deliberately (not every private commit):

```bash
# After review — only public-safe files / curated history
git push personal master   # or open a PR into Solutions from a public-safe branch
```

## For external contributors

1. Prefer **https://github.com/codeAmani-Solutions/kenyan-schools-org**  
2. Fork → branch → PR with **sourced** school edits  
3. Or use the live site: [Contribute](https://kenyanschools.org/contribute) / [Apply](https://kenyanschools.org/apply)  
4. Contact: `contributors@kenyanschools.org` · `listings@kenyanschools.org`

## Live platform

- Site: https://kenyanschools.org  
- Vercel project: `codeamani-labs-projects/web` (deploy from private tree / linked `web/`)  
- Secrets: Hazina project `kenyan-schools-org` only  
