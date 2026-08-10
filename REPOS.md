# Repository layout

Correct ownership model:

| Account | Kind | Role for this product |
|---------|------|------------------------|
| **codeAmani-Labs** | **Organization** | Public community repo + org private ops |
| **codeAmani-Solutions** | **Personal** | Personal private ops **mirror** only (and optional personal public copy — not the community SoT) |

- **Public community (unchanged SoT):** [codeAmani-Labs/kenyan-schools-org](https://github.com/codeAmani-Labs/kenyan-schools-org)  
- **Private ops:** dual-mirrored on Labs org **and** Solutions personal (`git push private` updates both)

> **README standard (fleet):** every GitHub repo keeps a root `README.md` with **ANSI wordmark**, **dynamic images / illustrations**, and **Mermaid** graphs — refresh on every meaningful push.

| Remote | GitHub | Visibility | Purpose |
|--------|--------|------------|---------|
| **`private`** (primary — **dual push**) | [codeAmani-Labs/kenyan-schools-org-private](https://github.com/codeAmani-Labs/kenyan-schools-org-private) **and** [codeAmani-Solutions/kenyan-schools-org-private](https://github.com/codeAmani-Solutions/kenyan-schools-org-private) | **Private** | Platform ops. **Fetch** from Labs; **push** Labs org + Solutions personal. |
| **`labs-private`** | [codeAmani-Labs/kenyan-schools-org-private](https://github.com/codeAmani-Labs/kenyan-schools-org-private) | **Private** | Org private only |
| **`personal-private`** | [codeAmani-Solutions/kenyan-schools-org-private](https://github.com/codeAmani-Solutions/kenyan-schools-org-private) | **Private** | Personal private only |
| **`origin`** / **`public`** | [codeAmani-Labs/kenyan-schools-org](https://github.com/codeAmani-Labs/kenyan-schools-org) | **Public** | **Community source of truth** — forks, data PRs, redesigns. **Leave as public community surface; do not replace with private stack.** |
| **`personal`** (optional) | [codeAmani-Solutions/kenyan-schools-org](https://github.com/codeAmani-Solutions/kenyan-schools-org) | **Public** | Personal public copy under Solutions — **not** the community entrypoint |

## What goes where

### Private ops (Labs org + Solutions personal — same tree)

- Full Next.js app under `web/`
- Deploy / Hazina / agent notes (no secret *values*)
- Platform ops, experimental features, production fixes

```bash
git push private master
# → codeAmani-Labs/kenyan-schools-org-private
# → codeAmani-Solutions/kenyan-schools-org-private
```

Local git config:

```text
private  (fetch) https://github.com/codeAmani-Labs/kenyan-schools-org-private.git
private  (push)  https://github.com/codeAmani-Labs/kenyan-schools-org-private.git
private  (push)  https://github.com/codeAmani-Solutions/kenyan-schools-org-private.git
```

### Public community (`codeAmani-Labs/kenyan-schools-org`)

**This is the public community repo** (organization CodeAmani Labs). Intended for:

- School directory data, seeds, citations
- Open contribution guidelines and public README
- Forks, redesign experiments, PRs that improve the **public record**
- CLI/MCP tools when kept secret-free

**Not for:** API keys, `.env.local`, admin secrets, private vendor dumps, unreviewed PII, or dumping the full private ops tree on every commit.

Publish to the public community SoT (no secret values; same product tree is fine):

```bash
# Platform first (both private mirrors)
git push private master

# Public community SoT (CodeAmani Labs org)
git push origin master   # or: git push public master
```

> Public SoT URL: **https://github.com/codeAmani-Labs/kenyan-schools-org**  
> Notice **`codeAmani-Labs`** in the path — org community, not the personal account.
### Personal public copy (`codeAmani-Solutions/kenyan-schools-org`)

Optional mirror under the personal account. Prefer linking contributors to the **Labs** public repo above. Do not treat Solutions public as the platform community SoT.

## For external contributors

1. Prefer **https://github.com/codeAmani-Labs/kenyan-schools-org**  
2. Fork → branch → PR with **sourced** school edits  
3. Or use the live site: [Contribute](https://kenyanschools.org/contribute) / [Apply](https://kenyanschools.org/apply)  
4. Contact: `contributors@kenyanschools.org` · `listings@kenyanschools.org`

## Live platform

- Site: https://kenyanschools.org  
- Vercel project: `codeamani-labs-projects/web` (deploy from private tree / linked `web/`)  
- Secrets: Hazina project `kenyan-schools-org` only  
