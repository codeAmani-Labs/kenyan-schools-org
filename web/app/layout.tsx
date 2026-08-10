import type { Metadata } from 'next';
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google';
import { Toaster } from 'sonner';
import { PrivacyProviders } from './components/PrivacyProviders';
import { JsonLd } from './components/seo/JsonLd';
import Nav from './components/Nav';
import { getFeatures } from '@/lib/features';
import { defaultJsonLdGraph } from '@/lib/seo/json-ld';
import { getSiteConfig } from '@/lib/seo/site';
import { THEME_BOOT_SCRIPT } from '@/lib/theme';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  style: ['normal', 'italic'],
});

const site = getSiteConfig();
const features = getFeatures();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | All 47 Counties | CodeAmani Labs`,
    template: `%s | Kenyan Schools - CodeAmani Labs`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'Kenyan schools',
    'Kenya secondary schools',
    'National schools Kenya',
    'Kenya high schools directory',
    'KSSSA schools',
    'Kenyan education',
    'County schools Kenya',
    'Schools in Kenya',
    'CodeAmani Labs',
    site.shortName,
  ],
  authors: [{ name: site.publisherName, url: site.publisherUrl }],
  creator: site.publisherName,
  openGraph: {
    type: 'website',
    locale: site.locale,
    url: site.url,
    siteName: `${site.name} | CodeAmani Labs`,
    title: `${site.name} | All 47 Counties`,
    description: site.description,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} - CodeAmani Labs`,
    description: site.description,
    images: ['/twitter-image'],
    ...(site.twitterHandle ? { creator: site.twitterHandle } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',

  // Google Search Console / site verification (optional env)
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={site.locale.replace('_', '-').slice(0, 5) || 'en-KE'}
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        {features.seo ? <JsonLd data={defaultJsonLdGraph()} /> : null}
        <link rel="llms-txt" href="/llms.txt" />
        {/* Theme before paint: saved → system light/dark → Savanna Earth default */}
        <script
          dangerouslySetInnerHTML={{
            __html: THEME_BOOT_SCRIPT,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Sticky site header + theme switcher on every page */}
        <Nav />
        <div className="flex-1 flex flex-col min-h-0">{children}</div>
        <PrivacyProviders
          cookiesEnabled={features.cookies}
          analyticsEnabled={features.analytics}
        />
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
