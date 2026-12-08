// Ported from ../404.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';

export const metadata: Metadata = {
  title: "Page not found — Adrix",
  description: "",
};

export default function NotFound() {
  return (
    <>


        <main id="main">
          <section className="notfound">
            <ShaderBackdrop className="page-hero__bg" />
            <div style={{ position: 'relative', zIndex: '2' } as CSSProperties}>
              <h1 className="notfound__code" aria-label="404"><span>4</span><span>0</span><span>4</span></h1>
              <p data-hero-fade="">This page took a wrong turn. Even our best campaigns have a few dead ends.</p>
              <div className="flex gap-1 wrap" style={{ justifyContent: 'center' } as CSSProperties} data-hero-fade="">
                <span data-magnetic=""><a className="btn btn--primary btn--lg" href="/"><span className="btn__label"><span data-text="Back home">Back home</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a></span>
                <a className="btn btn--lg" href="/contact/"><span className="btn__label"><span data-text="Contact us">Contact us</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
              </div>
            </div>
          </section>
        </main>


    </>
  );
}
