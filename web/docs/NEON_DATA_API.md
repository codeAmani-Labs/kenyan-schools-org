# Neon Data API + RLS

| Item | Value |
|------|--------|
| Project | `rough-truth-55533871` (`kenyan-schools-org`) |
| Auth | Neon Auth (`authProvider: neon_auth`) |
| Data API base | `NEON_DATA_API_URL` → `…/neondb/rest/v1` |
| SQL source | `prisma/sql/data_api_rls.sql` |

## Roles

| Role | When |
|------|------|
| `authenticated` | Valid Neon Auth JWT |
| `anonymous` | Guest / anonymous JWT (if client allows) |
| Table owner (`neondb_owner`) | Prisma app path — **bypasses RLS** (not FORCE) |

## Policy summary

| Table | `anonymous` | `authenticated` |
|-------|-------------|-----------------|
| `School` | SELECT all | SELECT all |
| `Suggestion` | INSERT only | INSERT only |
| `SuggestionAttachment` | — | INSERT only |
| `ContributorApplication` | INSERT only | INSERT only |
| `ApprovedChange` | SELECT all | SELECT all |

No Data API UPDATE/DELETE policies. School mutations stay on **Next.js + Prisma** (admin review).

## Example

```bash
# List schools (requires JWT for authenticated role; or anonymous token if enabled)
curl "$NEON_DATA_API_URL/School?select=slug,name,county&limit=5" \
  -H "Authorization: Bearer <neon-auth-jwt>" \
  -H "Accept: application/json"
```

Prisma table names are quoted PascalCase (`School`, not `school`).

## Re-apply

```bash
# Via Neon SQL Editor or neon MCP run_sql_transaction
# File: web/prisma/sql/data_api_rls.sql
```

## Vercel

`NEON_DATA_API_URL` is server-only (no `NEXT_PUBLIC_`). Pushed with Hazina when present.
