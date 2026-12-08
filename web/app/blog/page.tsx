// Ported from ../blog.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';

export const metadata: Metadata = {
  title: "Insights — Adrix",
  description: "Growth experiments, creative teardowns and practical marketing playbooks from the Adrix team.",
};

export default function BlogPage() {
  return (
    <>


        <main id="main">
          <section className="page-hero page-hero--short">
            <ShaderBackdrop className="page-hero__bg" />
            <div className="container">
              <span className="eyebrow" data-hero-fade="">Insights</span>
              <h1 className="display page-hero__title" data-hero-split="">Notes from <span className="serif">the lab.</span></h1>
              <div className="page-hero__meta">
                <p className="lead" data-hero-fade="">Playbooks, experiments and opinions from the people running campaigns every day. No fluff, no recycled listicles.</p>
                <span className="mono muted" data-hero-fade="">New posts every two weeks</span>
              </div>
            </div>
          </section>

          <section className="section section--tight">
            <div className="container">
              <a className="post-featured" href="/post/" data-cursor-label="Read">
                <div className="art art--violet" data-clip-reveal=""><div className="art__inner" data-parallax="8"></div><div className="art__shape"></div><div className="art__word">creative</div></div>
                <div>
                  <span className="eyebrow">Featured · Performance</span>
                  <h2 data-split="">The creative is the targeting: how we brief ads in 2026</h2>
                  <p className="lead" data-reveal="">Platforms now find your audience for you. Your job is to give the algorithm creative worth finding people with. Here's the framework we use to brief 40+ ads a month.</p>
                  <p className="mono muted mt-2" data-reveal="">6 min read · Performance</p>
                </div>
              </a>
            </div>
          </section>

          <section className="section section--tight" data-filter-scope="">
            <div className="container">
              <div className="work-toolbar">
                <div className="filters" data-filter-group="" role="group" aria-label="Filter articles">
                  <button className="chip is-active" data-filter="all">All</button>
                  <button className="chip" data-filter="performance">Performance</button>
                  <button className="chip" data-filter="brand">Brand</button>
                  <button className="chip" data-filter="seo">SEO</button>
                  <button className="chip" data-filter="social">Social</button>
                  <button className="chip" data-filter="web">Web</button>
                </div>
              </div>
              <div className="posts" data-reveal-group="">
                <a className="post-card" href="/post/" data-cats="seo" data-cursor-label="Read"><div className="art art--teal"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>SEO</span><span>8 min</span></div><h3>Winning AI search: a field guide for brands</h3></a>
                <a className="post-card" href="/post/" data-cats="brand" data-cursor-label="Read"><div className="art art--sand"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Brand</span><span>5 min</span></div><h3>Distinctive assets: why your logo isn't your brand</h3></a>
                <a className="post-card" href="/post/" data-cats="performance" data-cursor-label="Read"><div className="art art--ocean"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Performance</span><span>7 min</span></div><h3>MER over ROAS: the metric that saves DTC brands</h3></a>
                <a className="post-card" href="/post/" data-cats="social" data-cursor-label="Read"><div className="art art--lime"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Social</span><span>4 min</span></div><h3>The 3-second rule: hooks that stop the scroll</h3></a>
                <a className="post-card" href="/post/" data-cats="web" data-cursor-label="Read"><div className="art art--rose"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Web</span><span>6 min</span></div><h3>Motion that converts: animation as a CRO tool</h3></a>
                <a className="post-card" href="/post/" data-cats="brand performance" data-cursor-label="Read"><div className="art art--ember"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Brand</span><span>9 min</span></div><h3>Brand vs performance is a false choice. Here's the math.</h3></a>
                <a className="post-card" href="/post/" data-cats="social" data-cursor-label="Read"><div className="art art--mono"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Social</span><span>5 min</span></div><h3>How to brief creators so the content actually performs</h3></a>
                <a className="post-card" href="/post/" data-cats="seo web" data-cursor-label="Read"><div className="art art--violet"><div className="art__inner" style={{ filter: 'hue-rotate(-50deg)' } as CSSProperties}></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>SEO</span><span>6 min</span></div><h3>Core Web Vitals in plain English</h3></a>
                <a className="post-card" href="/post/" data-cats="performance" data-cursor-label="Read"><div className="art art--teal"><div className="art__inner" style={{ filter: 'hue-rotate(80deg)' } as CSSProperties}></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Performance</span><span>7 min</span></div><h3>Incrementality testing on a startup budget</h3></a>
              </div>
            </div>
          </section>

          <section className="section section--line">
            <div className="container split">
              <div><span className="eyebrow">Newsletter</span><h2 className="h2 mt-2" data-split="">Get the <span className="serif">dispatch.</span></h2></div>
              <div>
                <p className="lead" data-reveal="">One email a month with our best experiments, teardowns and templates. Join 8,000+ marketers.</p>
                <form className="newsletter mt-3" data-newsletter="" data-reveal="" style={{ maxWidth: '520px' } as CSSProperties}>
                  <label className="visually-hidden" htmlFor="nl-blog">Email address</label>
                  <input id="nl-blog" type="email" name="email" placeholder="you@brand.com" required />
                  <button type="submit" aria-label="Subscribe"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></button>
                </form>
              </div>
            </div>
          </section>
        </main>


    </>
  );
}
