import { getSiteConfig } from '@/lib/seo/site';

/**
 * /llms.txt — curated map for AI systems (https://llmstxt.org).
 * Pattern: full-dev-template/app/llms.txt/route.ts
 */
export function GET() {
  const site = getSiteConfig();
  const base = site.url;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Base URL: ${base}`,
    '',
    '## Product',
    '',
    `- [Home](${base}/): Overview and live directory explorer`,
    `- [Schools index](${base}/schools): Full school listing`,
    `- [Directory](${base}/directory): Search and filter`,
    `- [By county](${base}/counties): County hub pages`,
    `- [About](${base}/about): Mission and methodology`,
    `- [Citations](${base}/citations): Source and citation policy`,
    `- [Contribute](${base}/contribute): Suggest edits / new schools`,
    `- [Apply](${base}/apply): Contributor application`,
    `- [Support](${base}/support): Sustainability and sponsorship`,
    `- [Privacy](${base}/privacy): Privacy and cookies`,
    `- [Contact](${base}/contact): contact@ · contributors@ · listings@kenyanschools.org`,
    `- [llms-full.txt](${base}/llms-full.txt): Longer product summary for agents`,
    `- [Sitemap](${base}/sitemap.xml)`,
    `- [robots.txt](${base}/robots.txt)`,
    '',
    '## Public API',
    '',
    `- GET ${base}/api/schools — list/filter (JSON or CSV via \`format=csv\`)`,
    `- GET ${base}/api/schools/{slug} — single school`,
    `- GET ${base}/api/counties — county aggregates`,
    `- POST ${base}/api/suggest — community edit proposals (moderated)`,
    `- POST ${base}/api/apply — contributor applications`,
    '',
    'Admin and write surfaces under /admin and /api/admin are private.',
    '',
    '## Stack notes for agents',
    '',
    '- Next.js App Router, TypeScript, Tailwind',
    '- Hybrid data: static schools.json for SEO + Neon Postgres for contributions',
    '- Cloudflare R2 for optional evidence uploads',
    '- Public shell follows full-dev-template: lib/seo · lib/cookies · lib/analytics',
    '- Secrets via Hazina only; never invent credentials',
    '',
    '## Optional tools',
    '',
    '- CLI and MCP under the monorepo `tools/` package for offline data access',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
