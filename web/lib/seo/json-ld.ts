import { absoluteUrl, getSiteConfig } from '@/lib/seo/site';
import { mapsSearchUrl, schoolPlaceQuery } from '@/lib/google/maps';

/** Minimal JSON-LD (Schema.org) — full-dev-template + Maps discovery. */

export function websiteJsonLd() {
  const site = getSiteConfig();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    description: site.description,
    url: site.url,
    inLanguage: site.locale.replace('_', '-'),
    publisher: { '@id': `${site.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${site.url}/directory?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function organizationJsonLd() {
  const site = getSiteConfig();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.publisherName,
    url: site.publisherUrl,
    logo: absoluteUrl('/icons/icon-512.png'),
    sameAs: [
      'https://github.com/codeAmani-Labs',
      site.publisherUrl,
    ],
  };
}

export function defaultJsonLdGraph() {
  return [websiteJsonLd(), organizationJsonLd()];
}

export function educationalOrganizationJsonLd(input: {
  name: string;
  slug: string;
  county: string;
  shortName?: string | null;
  address?: string | null;
  website?: string | null;
  lat?: number | null;
  lng?: number | null;
  tier?: string | null;
}) {
  const site = getSiteConfig();
  const placeQuery = schoolPlaceQuery({
    name: input.name,
    county: input.county,
    address: input.address,
  });
  const mapUrl = mapsSearchUrl(placeQuery);

  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'School'],
    name: input.name,
    alternateName: input.shortName || undefined,
    url: absoluteUrl(`/schools/${input.slug}`),
    hasMap: mapUrl,
    educationalLevel: 'Secondary',
    areaServed: { '@type': 'Country', name: 'Kenya' },
    parentOrganization: {
      '@type': 'Organization',
      name: site.publisherName,
      url: site.publisherUrl,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: input.county,
      addressRegion: input.county,
      addressCountry: 'KE',
      streetAddress: input.address || undefined,
    },
    ...(input.lat != null && input.lng != null
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: input.lat,
            longitude: input.lng,
          },
        }
      : {}),
    ...(input.website ? { sameAs: [input.website] } : {}),
    description: `${input.name} is a ${input.tier || 'secondary'} school in ${input.county} County, Kenya. Public directory entry by CodeAmani Labs.`,
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
