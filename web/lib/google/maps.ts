/**
 * Google Maps helpers — google-cloud-agent / Maps Platform patterns.
 * Env (Hazina): NEXT_PUBLIC_GOOGLE_MAPS_API_KEY (browser Embed/JS)
 *               GOOGLE_MAPS_API_KEY (server Geocoding; may share key with restrictions)
 * Docs: https://developers.google.com/maps/documentation
 */

export type GeoPoint = { lat: number; lng: number };

export function mapsBrowserKey(): string | undefined {
  return (
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim() ||
    process.env.NEXT_PUBLIC_MAPS_API_KEY?.trim() ||
    undefined
  );
}

export function mapsServerKey(): string | undefined {
  return (
    process.env.GOOGLE_MAPS_API_KEY?.trim() ||
    process.env.GOOGLE_CLOUD_API_KEY?.trim() ||
    mapsBrowserKey()
  );
}

export function isMapsConfigured(): boolean {
  return Boolean(mapsBrowserKey() || mapsServerKey());
}

/** Human place query for Embed / search when GPS is missing. */
export function schoolPlaceQuery(school: {
  name: string;
  county: string;
  address?: string | null;
}): string {
  const parts = [school.name];
  if (school.address) parts.push(school.address);
  parts.push(`${school.county} County`, 'Kenya');
  return parts.filter(Boolean).join(', ');
}

/** Google Maps Search URL (no API key required for deep link). */
export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function mapsDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

/**
 * Embed API place mode — requires browser-restricted Maps key with Embed API enabled.
 * https://developers.google.com/maps/documentation/embed/embedding-map
 */
export function mapsEmbedPlaceUrl(opts: {
  query: string;
  lat?: number | null;
  lng?: number | null;
  zoom?: number;
}): string | null {
  const key = mapsBrowserKey();
  if (!key) return null;

  if (opts.lat != null && opts.lng != null && Number.isFinite(opts.lat) && Number.isFinite(opts.lng)) {
    const q = `${opts.lat},${opts.lng}`;
    return `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}&zoom=${opts.zoom ?? 15}`;
  }

  return `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(key)}&q=${encodeURIComponent(opts.query)}&zoom=${opts.zoom ?? 14}`;
}

/**
 * Geocode place string → lat/lng (server only).
 * Enable Geocoding API on the GCP project.
 */
export async function geocodePlace(
  query: string,
): Promise<
  | { ok: true; lat: number; lng: number; formattedAddress?: string; placeId?: string }
  | { ok: false; error: string }
> {
  const key = mapsServerKey();
  if (!key) {
    return { ok: false, error: 'GOOGLE_MAPS_API_KEY (or NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) not configured' };
  }

  const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
  url.searchParams.set('address', query);
  url.searchParams.set('key', key);
  url.searchParams.set('region', 'ke');
  url.searchParams.set('components', 'country:KE');

  try {
    const res = await fetch(url.toString(), { next: { revalidate: 0 } });
    if (!res.ok) {
      return { ok: false, error: `geocode_http_${res.status}` };
    }
    const data = (await res.json()) as {
      status: string;
      error_message?: string;
      results?: Array<{
        formatted_address?: string;
        place_id?: string;
        geometry?: { location?: { lat: number; lng: number } };
      }>;
    };

    if (data.status !== 'OK' || !data.results?.[0]?.geometry?.location) {
      return {
        ok: false,
        error: data.error_message || data.status || 'geocode_empty',
      };
    }

    const top = data.results[0];
    return {
      ok: true,
      lat: top.geometry!.location!.lat,
      lng: top.geometry!.location!.lng,
      formattedAddress: top.formatted_address,
      placeId: top.place_id,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'geocode_failed',
    };
  }
}
