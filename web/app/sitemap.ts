import type { MetadataRoute } from 'next';
import schoolsData from '@/data/schools.json';
import type { School } from '@/lib/types';
import { absoluteUrl, getSiteConfig } from '@/lib/seo/site';

const schools = schoolsData as School[];

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteConfig();
  const baseUrl = site.url;

  const staticPaths = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/schools', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/directory', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/counties', priority: 0.65, changeFrequency: 'weekly' as const },
    { path: '/contribute', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/apply', priority: 0.65, changeFrequency: 'monthly' as const },
    { path: '/support', priority: 0.6, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.6, changeFrequency: 'yearly' as const },
    { path: '/citations', priority: 0.5, changeFrequency: 'monthly' as const },
    {
      path: '/contributors',
      priority: 0.45,
      changeFrequency: 'monthly' as const,
    },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/contact', priority: 0.55, changeFrequency: 'yearly' as const },
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((r) => ({
    url: r.path === '/' ? baseUrl : absoluteUrl(r.path),
    lastModified: new Date(),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const schoolRoutes: MetadataRoute.Sitemap = schools.map((school) => {
    const isNational = school.tier === 'National';
    return {
      url: absoluteUrl(`/schools/${school.slug}`),
      lastModified: new Date(school.lastUpdated || '2026-06-21'),
      changeFrequency: 'monthly' as const,
      priority: isNational ? 0.85 : 0.75,
    };
  });

  const uniqueCounties = [...new Set(schools.map((s) => s.county))];
  const countyRoutes: MetadataRoute.Sitemap = uniqueCounties.map((county) => ({
    url: absoluteUrl(`/counties/${encodeURIComponent(county)}`),
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...schoolRoutes, ...countyRoutes];
}
