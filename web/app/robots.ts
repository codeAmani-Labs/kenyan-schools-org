import type { MetadataRoute } from 'next';
import { getSiteConfig } from '@/lib/seo/site';

/**
 * robots.txt — full-dev-template pattern.
 * AI training bots controlled by SEO_AI_TRAINING_ALLOWED (default allow).
 */
export default function robots(): MetadataRoute.Robots {
  const site = getSiteConfig();
  const disallowPrivate = [
    '/admin',
    '/admin/',
    '/api/',
    '/_next/',
    '/auth/',
  ];

  const rules: MetadataRoute.Robots['rules'] = [
    {
      userAgent: '*',
      allow: '/',
      disallow: disallowPrivate,
    },
  ];

  const aiBots = [
    'GPTBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Anthropic-AI',
    'Google-Extended',
    'PerplexityBot',
    'Bytespider',
    'CCBot',
  ];

  if (!site.aiTrainingAllowed) {
    for (const bot of aiBots) {
      rules.push({
        userAgent: bot,
        disallow: '/',
      });
    }
  } else {
    for (const bot of aiBots) {
      rules.push({
        userAgent: bot,
        allow: '/',
        disallow: disallowPrivate,
      });
    }
  }

  return {
    rules,
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
