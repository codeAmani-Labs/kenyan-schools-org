# Repository layout

Kenyan Schools Directory uses a **dual private mirror + public community** model:

- **Private ops** is mirrored on **both** the personal account and the Labs org (one `git push private` updates both).
- **Public community** stays separate and public-safe only.

> **README standard (fleet):** every GitHub repo keeps a root `README.md` with **ANSI wordmark**, **dynamic images / illustrations**, and **Mermaid** graphs — refresh on every meaningful push. Private ops README lives here; community README on Solutions when publishing public-safe updates.

| Remote | GitHub | Visibility | Purpose |
|--------|--------|------------|---------|
| **`private`** (primary — **dual push**) | [codeAmani-Labs/kenyan-schools-org-private](https://github.com/codeAmani-Labs/kenyan-schools-org-private) **and** [codeAmani-Solutions/kenyan-schools-org-private](https://github.com/codeAmani-Solutions/kenyan-schools-org-private) | **Private** | Day-to-day development, deploys, full product shell, Neon Auth, admin, Hazina *names*, internal docs. **Fetch** from Labs; **push** updates Labs org + Solutions personal in one command. |
| **`labs-private`** | [codeAmani-Labs/kenyan-schools-org-private](https://github.com/codeAmani-Labs/kenyan-schools-org-private) | **Private** | Single-target org private (if you need one side only) |
| **`personal-private`** | [codeAmani-Solutions/kenyan-schools-org-private](https://github.com/codeAmani-Solutions/kenyan-schools-org-private) | **Private** | Single-target personal private mirror |
| **`personal`** | [codeAmani-Solutions/kenyan-schools-org](https://github.com/codeAmani-Solutions/kenyan-schools-org) | **Public** | **Community source of truth**: school data, public docs, forks, redesigns, PRs |
| **`origin`** (legacy) | [codeAmani-Labs/kenyan-schools-org](https://github.com/codeAmani-Labs/kenyan-schools-org) | Public | Older org public mirror — not the community entrypoint |

## What goes where

### Private ops (Labs + Solutions personal — same tree)

- Full Next.js app under `web/` (auth, admin, Resend, Maps, Imagine, analytics wiring)
- Deploy / Hazina / agent notes (no secret *values*)
- Platform ops, experimental features, production incident fixes

**Always push platform work with the dual-push remote:**

```bash
git push private master
# → codeAmani-Labs/kenyan-schools-org-private
# → codeAmani-Solutions/kenyan-schools-org-private
```

Local git config (this machine):

```text
private  (fetch) https://github.com/codeAmani-Labs/kenyan-schools-org-private.git
private  (push)  https://github.com/codeAmani-Labs/kenyan-schools-org-private.git
private  (push)  https://github.com/codeAmani-Solutions/kenyan-schools-org-private.git
```

### Public community (`codeAmani-Solutions/kenyan-schools-org`)

Intended for:

- School directory data (`kenya_high_schools_directory-*.csv`, seeds, citations docs)
- Open contribution guidelines and public README
- Forks, redesign experiments, PRs that improve the **public record**
- CLI/MCP tools for offline data access (when kept secret-free)

**Not for:** API keys, `.env.local`, admin secrets, private vendor dumps, unreviewed PII, or full private stack dumps.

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
