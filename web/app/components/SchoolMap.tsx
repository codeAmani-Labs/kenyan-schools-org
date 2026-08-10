import {
  mapsDirectionsUrl,
  mapsEmbedPlaceUrl,
  mapsSearchUrl,
  schoolPlaceQuery,
} from '@/lib/google/maps';
import { isFeatureEnabled } from '@/lib/features';

type Props = {
  name: string;
  county: string;
  address?: string | null;
  lat?: number | null;
  lng?: number | null;
};

/**
 * Google Maps surface for school pages.
 * Prefers Embed API when NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is set; always offers open/search links.
 */
export default function SchoolMap(props: Props) {
  if (!isFeatureEnabled('maps')) return null;

  const query = schoolPlaceQuery(props);
  const embed = mapsEmbedPlaceUrl({
    query,
    lat: props.lat,
    lng: props.lng,
  });
  const search = mapsSearchUrl(query);
  const directions = mapsDirectionsUrl(query);
  const hasGps =
    props.lat != null &&
    props.lng != null &&
    Number.isFinite(props.lat) &&
    Number.isFinite(props.lng);

  return (
    <section className="space-y-3">
      <div className="section-header section-label uppercase text-xs tracking-[2px] text-[#c5a46e] mb-1">
        MAP &amp; DISCOVERY
      </div>
      <div className="glass-card rounded-3xl border border-white/10 overflow-hidden">
        {embed ? (
          <div className="relative w-full aspect-[16/10] bg-black/40">
            <iframe
              title={`Map of ${props.name}`}
              src={embed}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="px-7 py-10 text-sm text-[#c5b9a3]">
            Map embed needs{' '}
            <code className="text-[#c5a46e]">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code>{' '}
            (Maps Embed API). You can still open Google Maps below.
          </div>
        )}
        <div className="px-7 py-4 flex flex-wrap gap-x-5 gap-y-2 text-sm border-t border-white/10">
          <a
            href={search}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c5a46e] hover:underline"
          >
            Open in Google Maps →
          </a>
          <a
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c5b9a3] hover:text-[#c5a46e]"
          >
            Directions
          </a>
          {hasGps && (
            <span className="font-mono text-xs text-[#666]">
              {props.lat}, {props.lng}
            </span>
          )}
          {!hasGps && (
            <span className="text-xs text-[#666]">
              Approximate place search · contribute GPS for a pin
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
