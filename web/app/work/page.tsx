// Ported from ../work.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';
import ResultsChart from '@/components/motion/ResultsChart';
import WorkTunnel from '@/components/three/WorkTunnel';

export const metadata: Metadata = {
  title: "Work — Adrix",
  description: "Selected case studies from Adrix: brand identities, performance campaigns, websites, social and film for ambitious brands.",
};

export default function WorkPage() {
  return (
    <>


        <main id="main">
          <section className="page-hero page-hero--short">
            <ShaderBackdrop className="page-hero__bg" />
            <div className="container">
              <span className="eyebrow" data-hero-fade="">Work</span>
              <h1 className="display page-hero__title" data-hero-split="">Proof, <span className="serif">not</span> promises.</h1>
              <div className="page-hero__meta">
                <p className="lead" data-hero-fade="">A selection of brands we've built, launched and scaled. Every project is measured against the number that matters most to the business.</p>
                <span className="mono muted" data-hero-fade="">12 projects · 2023–2026</span>
              </div>
            </div>
          </section>

          {/* PLACEHOLDER: all projects below are sample content. Replace with real case studies. */}
          {/* Featured case */}
          <section className="section section--tight">
            <div className="container case">
              <a href="/contact/" className="art art--rose" data-clip-reveal="" data-cursor-label="Featured"><div className="art__inner" data-parallax="8"></div><div className="art__shape"></div><div className="art__word">solace</div></a>
              <div>
                <span className="eyebrow">Featured case study</span>
                <h2 className="h2 mt-2" data-split="">Solace Skin: a sold-out <span className="serif">launch.</span></h2>
                <p className="lead mt-2" data-reveal="">A clean-skincare challenger with a great product and no awareness. We rebuilt the brand, shot 120 ad variants in a month and scaled paid social with weekly creative sprints.</p>
                <div className="results" data-reveal-group="">
                  <div><strong>4.6x</strong><span>Blended ROAS</span></div>
                  <div><strong>+312%</strong><span>Revenue, 6 months</span></div>
                  <div><strong>-41%</strong><span>CAC</span></div>
                </div>
              </div>
            </div>
          </section>

          {/* 06 Results that draw themselves: the featured case study, week by week */}
          <ResultsChart />

          <section className="section section--tight" data-filter-scope="">
            <div className="container">
              <div className="work-toolbar">
                <div className="filters" data-filter-group="" role="group" aria-label="Filter projects">
                  <button className="chip is-active" data-filter="all">All</button>
                  <button className="chip" data-filter="brand">Brand</button>
                  <button className="chip" data-filter="performance">Performance</button>
                  <button className="chip" data-filter="social">Social</button>
                  <button className="chip" data-filter="web">Web</button>
                  <button className="chip" data-filter="seo">SEO</button>
                  <button className="chip" data-filter="video">Video</button>
                </div>
                <div className="view-toggle" data-view-toggle="" role="group" aria-label="Change view">
                  <button className="is-active" data-view="grid">Grid</button>
                  <button data-view="index">Index</button>
                </div>
              </div>

              <div className="work-grid" data-reveal-group="">
                <a className="work-card" href="/contact/" data-cats="brand performance" data-cursor-label="View"><div className="work-card__media art art--rose"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">solace</div></div><div className="work-card__info"><div><h3>Solace Skin</h3><p>Rebrand &amp; paid social</p></div><div className="work-card__cats"><span className="tag">Brand</span><span className="tag">Performance</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="brand web" data-cursor-label="View"><div className="work-card__media art art--ocean"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">orbital</div></div><div className="work-card__info"><div><h3>Orbital</h3><p>B2B brand &amp; website</p></div><div className="work-card__cats"><span className="tag">Brand</span><span className="tag">Web</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="social video" data-cursor-label="View"><div className="work-card__media art art--lime"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">verve</div></div><div className="work-card__info"><div><h3>Verve Athletics</h3><p>Creator program &amp; launch film</p></div><div className="work-card__cats"><span className="tag">Social</span><span className="tag">Video</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="web seo" data-cursor-label="View"><div className="work-card__media art art--ember"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">monarch</div></div><div className="work-card__info"><div><h3>Monarch Foods</h3><p>E-commerce rebuild &amp; SEO</p></div><div className="work-card__cats"><span className="tag">Web</span><span className="tag">SEO</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="brand" data-cursor-label="View"><div className="work-card__media art art--violet"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">halcyon</div></div><div className="work-card__info"><div><h3>Halcyon</h3><p>Identity system</p></div><div className="work-card__cats"><span className="tag">Brand</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="seo performance" data-cursor-label="View"><div className="work-card__media art art--teal"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">nimbus</div></div><div className="work-card__info"><div><h3>Nimbus Labs</h3><p>Organic &amp; paid search</p></div><div className="work-card__cats"><span className="tag">SEO</span><span className="tag">Performance</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="performance social" data-cursor-label="View"><div className="work-card__media art art--sand"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">fieldhouse</div></div><div className="work-card__info"><div><h3>Fieldhouse</h3><p>Paid social &amp; UGC</p></div><div className="work-card__cats"><span className="tag">Performance</span><span className="tag">Social</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="brand video" data-cursor-label="View"><div className="work-card__media art art--mono"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">parallel</div></div><div className="work-card__info"><div><h3>Parallel</h3><p>Global brand film</p></div><div className="work-card__cats"><span className="tag">Brand</span><span className="tag">Video</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="web" data-cursor-label="View"><div className="work-card__media art art--violet"><div className="art__inner" style={{ filter: 'hue-rotate(60deg)' } as CSSProperties}></div><div className="art__shape"></div><div className="art__word">lumen</div></div><div className="work-card__info"><div><h3>Lumen &amp; Co</h3><p>Portfolio website</p></div><div className="work-card__cats"><span className="tag">Web</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="social brand" data-cursor-label="View"><div className="work-card__media art art--ember"><div className="art__inner" style={{ filter: 'hue-rotate(-20deg) saturate(.8)' } as CSSProperties}></div><div className="art__shape"></div><div className="art__word">kiln</div></div><div className="work-card__info"><div><h3>Kiln Coffee</h3><p>Brand &amp; social launch</p></div><div className="work-card__cats"><span className="tag">Social</span><span className="tag">Brand</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="web performance" data-cursor-label="View"><div className="work-card__media art art--ocean"><div className="art__inner" style={{ filter: 'hue-rotate(-40deg)' } as CSSProperties}></div><div className="art__shape"></div><div className="art__word">arcadia</div></div><div className="work-card__info"><div><h3>Arcadia Hotels</h3><p>Direct-booking engine</p></div><div className="work-card__cats"><span className="tag">Web</span><span className="tag">Performance</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="video" data-cursor-label="View"><div className="work-card__media art art--teal"><div className="art__inner" style={{ filter: 'hue-rotate(40deg)' } as CSSProperties}></div><div className="art__shape"></div><div className="art__word">northpeak</div></div><div className="work-card__info"><div><h3>Northpeak</h3><p>Outdoor campaign film</p></div><div className="work-card__cats"><span className="tag">Video</span></div></div></a>
              </div>

              <div className="work-index">
                <a className="work-row" href="/contact/" data-preview="rose" data-cats="brand performance"><span className="mono muted">01</span><h3>Solace Skin</h3><span className="muted">Rebrand &amp; paid social</span><span className="muted">Brand · Performance</span><span className="mono">2025</span></a>
                <a className="work-row" href="/contact/" data-preview="ocean" data-cats="brand web"><span className="mono muted">02</span><h3>Orbital</h3><span className="muted">B2B brand &amp; website</span><span className="muted">Brand · Web</span><span className="mono">2025</span></a>
                <a className="work-row" href="/contact/" data-preview="lime" data-cats="social video"><span className="mono muted">03</span><h3>Verve Athletics</h3><span className="muted">Creator program &amp; film</span><span className="muted">Social · Video</span><span className="mono">2024</span></a>
                <a className="work-row" href="/contact/" data-preview="ember" data-cats="web seo"><span className="mono muted">04</span><h3>Monarch Foods</h3><span className="muted">E-commerce &amp; SEO</span><span className="muted">Web · SEO</span><span className="mono">2024</span></a>
                <a className="work-row" href="/contact/" data-preview="violet" data-cats="brand"><span className="mono muted">05</span><h3>Halcyon</h3><span className="muted">Identity system</span><span className="muted">Brand</span><span className="mono">2024</span></a>
                <a className="work-row" href="/contact/" data-preview="teal" data-cats="seo performance"><span className="mono muted">06</span><h3>Nimbus Labs</h3><span className="muted">Organic &amp; paid search</span><span className="muted">SEO · Performance</span><span className="mono">2025</span></a>
                <a className="work-row" href="/contact/" data-preview="sand" data-cats="performance social"><span className="mono muted">07</span><h3>Fieldhouse</h3><span className="muted">Paid social &amp; UGC</span><span className="muted">Performance · Social</span><span className="mono">2023</span></a>
                <a className="work-row" href="/contact/" data-preview="mono" data-cats="brand video"><span className="mono muted">08</span><h3>Parallel</h3><span className="muted">Global brand film</span><span className="muted">Brand · Video</span><span className="mono">2025</span></a>
                <a className="work-row" href="/contact/" data-preview="violet" data-cats="web"><span className="mono muted">09</span><h3>Lumen &amp; Co</h3><span className="muted">Portfolio website</span><span className="muted">Web</span><span className="mono">2023</span></a>
                <a className="work-row" href="/contact/" data-preview="ember" data-cats="social brand"><span className="mono muted">10</span><h3>Kiln Coffee</h3><span className="muted">Brand &amp; social launch</span><span className="muted">Social · Brand</span><span className="mono">2026</span></a>
                <a className="work-row" href="/contact/" data-preview="ocean" data-cats="web performance"><span className="mono muted">11</span><h3>Arcadia Hotels</h3><span className="muted">Direct-booking engine</span><span className="muted">Web · Performance</span><span className="mono">2026</span></a>
                <a className="work-row" href="/contact/" data-preview="teal" data-cats="video"><span className="mono muted">12</span><h3>Northpeak</h3><span className="muted">Outdoor campaign film</span><span className="muted">Video</span><span className="mono">2026</span></a>
              </div>
            </div>
            <div className="hover-preview" aria-hidden="true">
              <div className="art art--rose" data-art="rose"><div className="art__inner"></div><div className="art__shape"></div></div>
              <div className="art art--ocean" data-art="ocean"><div className="art__inner"></div><div className="art__shape"></div></div>
              <div className="art art--lime" data-art="lime"><div className="art__inner"></div><div className="art__shape"></div></div>
              <div className="art art--ember" data-art="ember"><div className="art__inner"></div><div className="art__shape"></div></div>
              <div className="art art--violet" data-art="violet"><div className="art__inner"></div><div className="art__shape"></div></div>
              <div className="art art--teal" data-art="teal"><div className="art__inner"></div><div className="art__shape"></div></div>
              <div className="art art--sand" data-art="sand"><div className="art__inner"></div><div className="art__shape"></div></div>
              <div className="art art--mono" data-art="mono"><div className="art__inner"></div><div className="art__shape"></div></div>
            </div>
          </section>

          {/* 07 Fly through the work, in 3D */}
          <WorkTunnel />

          <section className="section section--line cta">
            <div className="container cta__inner">
              <div><span className="eyebrow">Your turn</span><h2 className="cta__title mt-2" data-split="">Next case study:<br /><span className="serif">yours.</span></h2></div>
              <span data-magnetic="0.5"><a className="round-cta" href="/contact/">Start a<br />project ↗</a></span>
            </div>
          </section>
        </main>


    </>
  );
}
