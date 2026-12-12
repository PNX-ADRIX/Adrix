// Ported from ../work.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ResultsChart from '@/components/motion/ResultsChart';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';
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
                <span className="mono muted" data-hero-fade="">7 projects · 2025–2026</span>
              </div>
            </div>
          </section>

          {/* Real client work (Dec 2026). Images go in public/assets/work/ */}
          {/* Featured case */}
          <section className="section section--tight">
            <div className="container case">
              <a href="/contact/" className="art art--lime" data-clip-reveal="" data-cursor-label="Featured"><div className="art__inner" data-parallax="8"></div><div className="art__shape"></div><div className="art__word">krishi</div></a>
              <div>
                <span className="eyebrow">Featured case study</span>
                <h2 className="h2 mt-2" data-split="">Krishi Saathi &amp; Shetkari Gyaan: two channels, <span className="serif">monetised.</span></h2>
                <p className="lead mt-2" data-reveal="">Two faceless YouTube channels on farming and AI. We built the content strategy and produced the videos: Krishi Saathi now has 43k subscribers and Shetkari Gyaan 58.9k, and both are monetised.</p>
                <div className="results" data-reveal-group="">
                  <div><strong>58.9k</strong><span>Shetkari Gyaan subscribers</span></div>
                  <div><strong>100k+</strong><span>Subscribers combined</span></div>
                  <div><strong>2</strong><span>Channels monetised</span></div>
                </div>
              </div>
            </div>
          </section>

          {/* 06 Results that draw themselves: real YouTube Studio figures for the featured case */}
          <ResultsChart />

          <section className="section section--tight" data-filter-scope="">
            <div className="container">
              <div className="work-toolbar">
                <div className="filters" data-filter-group="" role="group" aria-label="Filter projects">
                  <button className="chip is-active" data-filter="all">All</button>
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
                <a className="work-card" href="/contact/" data-cats="social video" data-cursor-label="View"><div className="work-card__media art art--lime"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">krishi</div></div><div className="work-card__info"><div><h3>Krishi Saathi</h3><p>YouTube growth &amp; content</p></div><div className="work-card__cats"><span className="tag">Social</span><span className="tag">Video</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="social video" data-cursor-label="View"><div className="work-card__media art art--teal"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">shetkari</div></div><div className="work-card__info"><div><h3>Shetkari Gyaan</h3><p>YouTube growth &amp; content</p></div><div className="work-card__cats"><span className="tag">Social</span><span className="tag">Video</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="social" data-cursor-label="View"><div className="work-card__media art art--violet"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">pnx</div></div><div className="work-card__info"><div><h3>PNX</h3><p>Instagram growth</p></div><div className="work-card__cats"><span className="tag">Social</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="web" data-cursor-label="View"><div className="work-card__media art art--ocean"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">nursing</div></div><div className="work-card__info"><div><h3>Nursing Level Up</h3><p>Course &amp; test website</p></div><div className="work-card__cats"><span className="tag">Web</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="web seo" data-cursor-label="View"><div className="work-card__media art art--ember"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">rahul</div></div><div className="work-card__info"><div><h3>Rahul Deluxe</h3><p>Hotel website &amp; SEO</p></div><div className="work-card__cats"><span className="tag">Web</span><span className="tag">SEO</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="social" data-cursor-label="View"><div className="work-card__media art art--sand"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">teravolt</div></div><div className="work-card__info"><div><h3>Teravolt Solar</h3><p>Instagram growth</p></div><div className="work-card__cats"><span className="tag">Social</span></div></div></a>
                <a className="work-card" href="/contact/" data-cats="performance" data-cursor-label="View"><div className="work-card__media art art--rose"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">mahalaxmi</div></div><div className="work-card__info"><div><h3>Mahalaxmi Infra</h3><p>Real estate marketing</p></div><div className="work-card__cats"><span className="tag">Performance</span></div></div></a>
              </div>

              <div className="work-index">
                <a className="work-row" href="/contact/" data-preview="lime" data-cats="social video"><span className="mono muted">01</span><h3>Krishi Saathi</h3><span className="muted">YouTube growth &amp; content</span><span className="muted">Social · Video</span><span className="mono">43k subs</span></a>
                <a className="work-row" href="/contact/" data-preview="teal" data-cats="social video"><span className="mono muted">02</span><h3>Shetkari Gyaan</h3><span className="muted">YouTube growth &amp; content</span><span className="muted">Social · Video</span><span className="mono">58.9k subs</span></a>
                <a className="work-row" href="/contact/" data-preview="violet" data-cats="social"><span className="mono muted">03</span><h3>PNX</h3><span className="muted">Instagram growth</span><span className="muted">Social</span><span className="mono">700K+ views</span></a>
                <a className="work-row" href="/contact/" data-preview="ocean" data-cats="web"><span className="mono muted">04</span><h3>Nursing Level Up</h3><span className="muted">Course &amp; test website</span><span className="muted">Web</span><span className="mono">800+ daily users</span></a>
                <a className="work-row" href="/contact/" data-preview="ember" data-cats="web seo"><span className="mono muted">05</span><h3>Rahul Deluxe</h3><span className="muted">Hotel website &amp; SEO</span><span className="muted">Web · SEO</span><span className="mono">Website + SEO</span></a>
                <a className="work-row" href="/contact/" data-preview="sand" data-cats="social"><span className="mono muted">06</span><h3>Teravolt Solar</h3><span className="muted">Instagram growth</span><span className="muted">Social</span><span className="mono">Ongoing</span></a>
                <a className="work-row" href="/contact/" data-preview="rose" data-cats="performance"><span className="mono muted">07</span><h3>Mahalaxmi Infra</h3><span className="muted">Real estate marketing</span><span className="muted">Performance</span><span className="mono">Ongoing</span></a>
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
