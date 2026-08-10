import { ImageResponse } from 'next/og';
import { getSiteConfig } from '@/lib/seo/site';

/** Standard social card size (FB, LinkedIn, WhatsApp, X large card, iMessage). */
export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = 'image/png';

export type OgCardInput = {
  title?: string;
  description?: string;
  eyebrow?: string;
  footer?: string;
};

/**
 * Shared ImageResponse card — full-dev-template pattern, Kenyan Schools brand.
 */
export function renderOgImage(input: OgCardInput = {}) {
  const site = getSiteConfig();
  const title = (input.title || site.name).slice(0, 120);
  const description = (input.description || site.description).slice(0, 200);
  const eyebrow = (input.eyebrow || 'CodeAmani Labs').slice(0, 40);
  const footer = (
    input.footer || site.url.replace(/^https?:\/\//, '')
  ).slice(0, 80);

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background:
            'linear-gradient(145deg, #050505 0%, #12100c 50%, #1a1610 100%)',
          color: '#f5f5f5',
          padding: '64px 72px',
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #c5a46e 0%, #9a7440 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
              fontWeight: 700,
              color: '#050505',
            }}
          >
            KS
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: '#c5a46e',
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            maxWidth: 1000,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 48 ? 52 : 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#f5f5f5',
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 28,
              lineHeight: 1.35,
              color: '#c5b9a3',
              maxWidth: 920,
            }}
          >
            {description}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(197,164,110,0.25)',
            paddingTop: 28,
          }}
        >
          <div style={{ display: 'flex', fontSize: 24, color: '#c5a46e' }}>
            {footer}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 20,
              color: '#666',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Public education data
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
