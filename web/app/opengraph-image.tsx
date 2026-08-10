import { getSiteConfig } from '@/lib/seo/site';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/seo/og-image';

export const alt = getSiteConfig().name;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Default /opengraph-image — full-dev-template file convention. */
export default async function Image() {
  const site = getSiteConfig();
  return renderOgImage({
    title: site.name,
    description: site.description,
    eyebrow: site.publisherName,
  });
}
