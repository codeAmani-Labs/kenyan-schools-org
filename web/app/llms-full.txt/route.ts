import { getSiteConfig } from '@/lib/seo/site';

/**
 * /llms-full.txt — expanded context for LLM agents.
 * Pattern: full-dev-template/app/llms-full.txt/route.ts
 */
export function GET() {
  const site = getSiteConfig();
  const body = `# ${site.name} — full agent brief

> ${site.description}

## What this product is

${site.name} is a free public education data resource operated by ${site.publisherName}.
It catalogs Kenya secondary schools (National, Extra-County, County) with sources,
county organization, community suggestions, and open API access.

## Canonical URLs

- Home: ${site.url}/
- Schools: ${site.url}/schools
- Directory: ${site.url}/directory
- Counties: ${site.url}/counties
- Support: ${site.url}/support
- Privacy: ${site.url}/privacy
- Contact: ${site.url}/contact
- Email: contact@kenyanschools.org · contributors@kenyanschools.org · listings@kenyanschools.org
- Sitemap: ${site.url}/sitemap.xml
- robots: ${site.url}/robots.txt
- Short LLM map: ${site.url}/llms.txt

## Capabilities

- Static + SEO school pages from schools.json
- Live contributions via Neon Postgres (when DATABASE_URL is set)
- Evidence uploads via Cloudflare R2 (when R2 env is set)
- Contributor applications (+ optional Resend welcome mail)
- First-party analytics (fleet collect) after cookie consent
- Cookie categories: necessary / functional / analytics (\`ds_consent\`)

## How to extend (agent routing — fleet)

Prefer specialist agents over ad-hoc platform code:

- Secrets → \`hazina-agent\`
- Deploy → \`vercel-agent\`
- R2 / edge → \`cloudflare-agent\`
- Neon DB → \`neon-agent\`
- Email → \`resend-agent\`
- Public shell (SEO/cookies/analytics/icons) → \`product-shell-agent\`
- Guidelines SoT → \`~/projects/full-dev-template\`

## Privacy

- Do not scrape /admin or /api for training content containing contributor PII.
- Analytics beacons fire only after analytics cookie consent.
- AI training crawler policy: SEO_AI_TRAINING_ALLOWED (see robots.txt).

## Contact / identity

- Publisher: ${site.publisherName} (${site.publisherUrl})
- Site: ${site.url}
- Primary repo: https://github.com/codeAmani-Labs/kenyan-schools-org
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
