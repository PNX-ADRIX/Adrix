import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import SiteShell from '@/components/SiteShell';
import { GTM_ID } from '@/lib/brand';
import './globals.css';

export const metadata: Metadata = {
  title: 'Adrix — Creative & Performance Marketing Agency',
  description: 'Adrix is a creative and performance marketing agency.',
  // Absolute base for share links. Vercel provides its production address at build time;
  // replace with the real domain once bought.
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    siteName: 'Adrix',
    locale: 'en_IN',
    images: [{ url: '/share.jpg', width: 1200, height: 630, alt: 'Adrix, creative and performance marketing agency' }],
  },
  twitter: { card: 'summary_large_image', images: ['/share.jpg'] },
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
};

export const viewport: Viewport = { themeColor: '#0a0812' };

// Runs before first paint: marks JS as available (hero text waits for its entrance) and falls
// back to the plain page if the app never boots.
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__adrix)d.classList.remove('js')},4000)})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        {GTM_ID && <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" /></noscript>}
        <SiteShell>{children}</SiteShell>
        {GTM_ID && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}</Script>}
      </body>
    </html>
  );
}
