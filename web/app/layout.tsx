import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import SiteShell from '@/components/SiteShell';
import './globals.css';

export const metadata: Metadata = {
  title: 'Adrix — Creative & Performance Marketing Agency',
  description: 'Adrix is a creative and performance marketing agency.',
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
};

export const viewport: Viewport = { themeColor: '#0a0812' };

// Runs before first paint: hides the page until the shell is ready and decides between the
// first-visit preloader and the column wipe (falls back to the plain page if JS never boots).
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r){if(!sessionStorage.getItem('adrix-visited'))d.classList.add('first-visit');else d.classList.add('is-covering')}}catch(e){}setTimeout(function(){if(!window.__adrix)d.classList.remove('js')},4000)})();`;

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
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
