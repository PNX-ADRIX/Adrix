// Ported from ../index.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import HeroScene from '@/components/three/HeroScene';
import GlassA from '@/components/three/GlassA';
import FlyIntoA from '@/components/motion/FlyIntoA';

export const metadata: Metadata = {
  title: "Adrix — Creative & Performance Marketing Agency",
  description: "Adrix is a creative and performance marketing agency. Brand strategy, paid media, social, content, web and video for brands that refuse to blend in.",
};

export default function HomePage() {
  return (
    <>


        <main id="main">
          {/* ============ HERO ============ */}
          <section className="hero">
            <div className="hero__glow" aria-hidden="true"></div>
            <HeroScene />
            <div className="hero__top">
              <div className="container mono">
                <span data-hero-fade="">Creative × Performance agency</span>
                <span data-hero-fade="">Working worldwide</span>
                <span data-hero-fade="">Est. 2019</span>
              </div>
            </div>
            <div className="hero__content container">
              <div className="hero__row">
                <h1 className="hero__title" data-hero-split="">We make brands <span className="serif">impossible</span> to ignore — and measurable to grow.</h1>
                <div className="hero__aside">
                  <p data-hero-fade="">Strategy, story and media under one roof. We build brands people remember and growth engines finance teams love.</p>
                  <div className="flex gap-1 wrap" data-hero-fade="">
                    <span data-magnetic=""><a className="btn btn--primary btn--lg" href="/contact/"><span className="btn__label"><span data-text="Start a project">Start a project</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a></span>
                    <a className="btn btn--lg" href="/work/" data-cursor-label="Explore"><span className="btn__label"><span data-text="See our work">See our work</span></span></a>
                  </div>
                </div>
              </div>
              <div className="hero__scroll mono" data-hero-fade="">
                <span className="flex items-center gap-1"><span className="hero__scroll-line"></span> Scroll to explore</span>
                <span>Brand · Paid · Social · Web · Video</span>
              </div>
            </div>
          </section>

          {/* ============ 01 FLY INTO THE A ============ */}
          <FlyIntoA />

          {/* ============ CLIENT MARQUEE ============ */}
          {/* PLACEHOLDER client names — replace with your real clients */}
          <div className="marquee marquee--logos" data-speed="0.5" aria-label="Selected clients">
            <div className="marquee__track">
              <div className="marquee__group">
                <span className="marquee__item">Lumen &amp; Co</span><span className="marquee__item">Orbital</span><span className="marquee__item">Fieldhouse</span><span className="marquee__item">Halcyon</span><span className="marquee__item">Nimbus Labs</span><span className="marquee__item">Verve Athletics</span><span className="marquee__item">Solace Skin</span><span className="marquee__item">Parallel</span><span className="marquee__item">Monarch Foods</span>
              </div>
            </div>
          </div>

          {/* ============ MANIFESTO ============ */}
          <section className="section">
            <div className="container manifesto__grid">
              <div><span className="eyebrow">Who we are</span></div>
              <div>
                <p className="manifesto__text" data-scrub-words="">Adrix is a creative and performance agency for brands that refuse to blend in. We blend <span className="serif">sharp strategy,</span> unforgettable creative and ruthless media buying to turn attention into revenue.</p>
                <div className="flex gap-1 wrap mt-3" data-reveal="">
                  <a className="link-arrow" href="/about/">Meet the studio ↗</a>
                </div>
              </div>
            </div>
            {/* PLACEHOLDER stats — replace with your real numbers */}
            <div className="container mt-6">
              <div className="stats" data-reveal-group="">
                <div className="stat"><div className="stat__num"><span data-count="140">140</span><sup>+</sup></div><p className="stat__label">Brands launched, rebuilt or scaled</p></div>
                <div className="stat"><div className="stat__num"><span data-count="3.8" data-decimals="1">3.8</span><sup>x</sup></div><p className="stat__label">Average return on ad spend across retainers</p></div>
                <div className="stat"><div className="stat__num">$<span data-count="62">62</span><sup>M</sup></div><p className="stat__label">Client revenue driven by our campaigns</p></div>
                <div className="stat"><div className="stat__num"><span data-count="96">96</span><sup>%</sup></div><p className="stat__label">Of clients renew after their first year</p></div>
              </div>
            </div>
          </section>

          {/* ============ SERVICES (pinned horizontal) ============ */}
          <section className="hscroll" data-hscroll="">
            <div className="container hscroll__head">
              <div className="section-head">
                <div>
                  <span className="eyebrow">What we do</span>
                  <h2 className="h2" data-split="">Six disciplines.<br /><span className="serif">One</span> growth engine.</h2>
                </div>
                <p className="section-head__aside">Every service plugs into the same strategy, data and creative system, so nothing gets lost between agencies.</p>
              </div>
            </div>
            <div className="hscroll__track">
              <article className="svc-card spotlight"><div className="svc-card__orb"></div><div><span className="svc-card__num">01 / Brand</span><h3 className="svc-card__title">Brand strategy &amp; identity</h3><p className="svc-card__desc">Positioning, naming, verbal identity and visual systems that make you the obvious choice.</p></div><div className="svc-card__tags"><span className="tag">Positioning</span><span className="tag">Identity</span><span className="tag">Guidelines</span></div></article>
              <article className="svc-card spotlight"><div className="svc-card__orb"></div><div><span className="svc-card__num">02 / Performance</span><h3 className="svc-card__title">Performance media</h3><p className="svc-card__desc">Paid social, search and programmatic run by buyers obsessed with contribution margin, not vanity metrics.</p></div><div className="svc-card__tags"><span className="tag">Meta</span><span className="tag">Google</span><span className="tag">TikTok</span><span className="tag">LinkedIn</span></div></article>
              <article className="svc-card spotlight"><div className="svc-card__orb"></div><div><span className="svc-card__num">03 / Social</span><h3 className="svc-card__title">Social &amp; content</h3><p className="svc-card__desc">Always-on content, creators and community that build real cultural relevance.</p></div><div className="svc-card__tags"><span className="tag">Organic</span><span className="tag">UGC</span><span className="tag">Influencer</span></div></article>
              <article className="svc-card spotlight"><div className="svc-card__orb"></div><div><span className="svc-card__num">04 / Web</span><h3 className="svc-card__title">Web design &amp; CRO</h3><p className="svc-card__desc">Fast, motion-rich websites and landing pages engineered to convert, then tested to convert more.</p></div><div className="svc-card__tags"><span className="tag">UX/UI</span><span className="tag">Development</span><span className="tag">A/B testing</span></div></article>
              <article className="svc-card spotlight"><div className="svc-card__orb"></div><div><span className="svc-card__num">05 / Search</span><h3 className="svc-card__title">SEO &amp; content marketing</h3><p className="svc-card__desc">Technical SEO, topical authority and AI-search visibility that compounds month after month.</p></div><div className="svc-card__tags"><span className="tag">Technical</span><span className="tag">Content</span><span className="tag">AI search</span></div></article>
              <article className="svc-card spotlight"><div className="svc-card__orb"></div><div><span className="svc-card__num">06 / Film</span><h3 className="svc-card__title">Video &amp; motion</h3><p className="svc-card__desc">Ad creative, brand films and motion design built to stop thumbs and carry a story.</p></div><div className="svc-card__tags"><span className="tag">Ads</span><span className="tag">Brand film</span><span className="tag">3D &amp; motion</span></div></article>
              <a className="svc-card svc-card--cta" href="/services/" data-cursor-label="Explore"><div><span className="svc-card__num">→ All services</span><h3 className="svc-card__title">Explore every capability</h3><p className="svc-card__desc">Deliverables, timelines and how we work together.</p></div><span className="btn__icon" style={{ width: '4rem', height: '4rem', margin: '0', background: 'var(--bg)', color: 'var(--accent)' } as CSSProperties}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
            </div>
            <div className="hscroll__progress"><span></span></div>
          </section>

          {/* ============ BIG MARQUEE ============ */}
          <div className="marquee marquee--big" data-speed="0.9">
            <div className="marquee__track"><div className="marquee__group"><span className="marquee__item">Bold ideas</span><span className="marquee__item serif">Measured growth</span><span className="marquee__item">Zero fluff</span></div></div>
          </div>
          <div className="marquee marquee--big marquee--outline" data-speed="0.9" data-reverse="">
            <div className="marquee__track"><div className="marquee__group"><span className="marquee__item">Strategy</span><span className="marquee__item">Creative</span><span className="marquee__item">Media</span><span className="marquee__item">Data</span></div></div>
          </div>

          {/* ============ SELECTED WORK (stacked) ============ */}
          {/* PLACEHOLDER case studies — swap names, copy and results for real projects */}
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div>
                  <span className="eyebrow">Selected work</span>
                  <h2 className="h2" data-split="">Results that <span className="serif">speak</span><br />louder than decks.</h2>
                </div>
                <a className="btn" href="/work/"><span className="btn__label"><span data-text="View all projects">View all projects</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
              </div>
              <div className="stack">
                <article className="stack-card">
                  <a className="stack-card__inner" href="/work/" data-cursor-label="View case" style={{ position: 'relative' } as CSSProperties}>
                    <div className="stack-card__info">
                      <div><div className="stack-card__meta mono"><span>Solace Skin</span><span>2025</span></div><h3 className="stack-card__title">From DTC unknown to sold-out launch</h3><p className="muted">Rebrand, launch campaign and always-on paid social for a clean-skincare challenger.</p></div>
                      <div className="stack-card__results"><div><strong>4.6x</strong><span>Blended ROAS</span></div><div><strong>+312%</strong><span>Revenue in 6 months</span></div></div>
                    </div>
                    <div className="art art--rose"><div className="art__inner" data-parallax="6"></div><div className="art__shape"></div><div className="art__word">solace</div></div>
                    <div className="stack-card__shade"></div>
                  </a>
                </article>
                <article className="stack-card">
                  <a className="stack-card__inner" href="/work/" data-cursor-label="View case" style={{ position: 'relative' } as CSSProperties}>
                    <div className="stack-card__info">
                      <div><div className="stack-card__meta mono"><span>Orbital</span><span>2025</span></div><h3 className="stack-card__title">A SaaS brand built for the AI era</h3><p className="muted">Positioning, identity, website and a LinkedIn demand engine for a B2B data platform.</p></div>
                      <div className="stack-card__results"><div><strong>-48%</strong><span>Cost per demo</span></div><div><strong>2.9x</strong><span>Pipeline growth</span></div></div>
                    </div>
                    <div className="art art--ocean"><div className="art__inner" data-parallax="6"></div><div className="art__shape"></div><div className="art__word">orbital</div></div>
                    <div className="stack-card__shade"></div>
                  </a>
                </article>
                <article className="stack-card">
                  <a className="stack-card__inner" href="/work/" data-cursor-label="View case" style={{ position: 'relative' } as CSSProperties}>
                    <div className="stack-card__info">
                      <div><div className="stack-card__meta mono"><span>Verve Athletics</span><span>2024</span></div><h3 className="stack-card__title">Turning a running club into a movement</h3><p className="muted">Creator program, TikTok-first content and a launch film for a performance apparel brand.</p></div>
                      <div className="stack-card__results"><div><strong>38M</strong><span>Organic views</span></div><div><strong>+190k</strong><span>New followers</span></div></div>
                    </div>
                    <div className="art art--lime"><div className="art__inner" data-parallax="6"></div><div className="art__shape"></div><div className="art__word">verve</div></div>
                    <div className="stack-card__shade"></div>
                  </a>
                </article>
                <article className="stack-card">
                  <a className="stack-card__inner" href="/work/" data-cursor-label="View case" style={{ position: 'relative' } as CSSProperties}>
                    <div className="stack-card__info">
                      <div><div className="stack-card__meta mono"><span>Monarch Foods</span><span>2024</span></div><h3 className="stack-card__title">A heritage brand, re-plated for Gen Z</h3><p className="muted">Packaging refresh, e-commerce rebuild and an SEO content hub for a 40-year-old food company.</p></div>
                      <div className="stack-card__results"><div><strong>+64%</strong><span>Conversion rate</span></div><div><strong>#1</strong><span>For 120+ keywords</span></div></div>
                    </div>
                    <div className="art art--ember"><div className="art__inner" data-parallax="6"></div><div className="art__shape"></div><div className="art__word">monarch</div></div>
                    <div className="stack-card__shade"></div>
                  </a>
                </article>
              </div>
            </div>
          </section>

          {/* ============ PROCESS ============ */}
          <section className="section section--line">
            <div className="container process">
              <div className="process__sticky">
                <span className="eyebrow">How we work</span>
                <h2 className="h2 mt-2" data-split="">A process<br />built for <span className="serif">momentum.</span></h2>
                <p className="lead mt-2" data-reveal="">Four phases, weekly sprints and one shared dashboard. You always know what's shipping and what it's earning.</p>
              </div>
              <div className="process__list">
                <div className="process__rail"><span></span></div>
                <div className="process__step"><span className="mono muted">Phase 01 · Weeks 1–2</span><h3>Discover</h3><p>Audits, customer research, competitor teardown and analytics clean-up. We find where the growth is hiding.</p><ul><li className="tag">Research</li><li className="tag">Audit</li><li className="tag">Analytics</li></ul></div>
                <div className="process__step"><span className="mono muted">Phase 02 · Weeks 2–4</span><h3>Define</h3><p>Positioning, messaging, channel strategy and a 90-day roadmap with targets everyone signs off on.</p><ul><li className="tag">Positioning</li><li className="tag">Roadmap</li><li className="tag">KPIs</li></ul></div>
                <div className="process__step"><span className="mono muted">Phase 03 · Weeks 4–8</span><h3>Design &amp; build</h3><p>Identity, creative, website and campaign assets, produced in-house by designers, writers and editors who talk to the media team daily.</p><ul><li className="tag">Creative</li><li className="tag">Web</li><li className="tag">Production</li></ul></div>
                <div className="process__step"><span className="mono muted">Phase 04 · Ongoing</span><h3>Launch &amp; scale</h3><p>We launch, test relentlessly and reinvest in what works. Weekly reporting, monthly strategy reviews, no surprises.</p><ul><li className="tag">Media</li><li className="tag">Testing</li><li className="tag">Reporting</li></ul></div>
              </div>
            </div>
          </section>

          {/* ============ TESTIMONIALS RING ============ */}
          {/* PLACEHOLDER testimonials — replace with real, attributable client quotes */}
          <section className="section section--line" style={{ overflow: 'hidden' } as CSSProperties}>
            <div className="container">
              <div className="section-head">
                <div>
                  <span className="eyebrow">Client love</span>
                  <h2 className="h2" data-split="">Don't take <span className="serif">our</span> word for it.</h2>
                </div>
                <a className="btn" href="/testimonials/"><span className="btn__label"><span data-text="All testimonials">All testimonials</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
              </div>
            </div>
            <div className="ring" data-ring="" aria-label="Client testimonials carousel: drag or use arrow keys to rotate">
              <div className="ring__track">
                <figure className="quote-card"><div className="quote-card__stars">★★★★★</div><blockquote>"Adrix rebuilt our brand and our paid strategy in one quarter. We hit our annual target in month seven."</blockquote><figcaption className="person"><span className="avatar" style={{ background: '#ff8fa3' } as CSSProperties}>AM</span><span><strong>Aria Mendes</strong><span>Founder, Solace Skin</span></span></figcaption></figure>
                <figure className="quote-card"><div className="quote-card__stars">★★★★★</div><blockquote>"The first agency that talks to our CFO in her language. Every dollar is tracked, every test has a reason."</blockquote><figcaption className="person"><span className="avatar" style={{ background: '#6ee7ff' } as CSSProperties}>DK</span><span><strong>Daniel Kerr</strong><span>VP Growth, Orbital</span></span></figcaption></figure>
                <figure className="quote-card"><div className="quote-card__stars">★★★★★</div><blockquote>"Their creative team just gets culture. Our launch film did more for the brand than two years of ads."</blockquote><figcaption className="person"><span className="avatar" style={{ background: '#c6ff3d' } as CSSProperties}>PS</span><span><strong>Priya Shah</strong><span>CMO, Verve Athletics</span></span></figcaption></figure>
                <figure className="quote-card"><div className="quote-card__stars">★★★★★</div><blockquote>"Fast, senior and honest. They told us what not to spend on, which saved us more than their fee."</blockquote><figcaption className="person"><span className="avatar" style={{ background: '#ffb36b' } as CSSProperties}>TO</span><span><strong>Tom Okafor</strong><span>CEO, Fieldhouse</span></span></figcaption></figure>
                <figure className="quote-card"><div className="quote-card__stars">★★★★★</div><blockquote>"Our new website converts at almost double the old one, and it's the first time people compliment our site."</blockquote><figcaption className="person"><span className="avatar" style={{ background: '#c4b5fd' } as CSSProperties}>LB</span><span><strong>Lena Brandt</strong><span>Head of E-com, Monarch Foods</span></span></figcaption></figure>
                <figure className="quote-card"><div className="quote-card__stars">★★★★★</div><blockquote>"SEO felt like a black box until Adrix. Now organic is our cheapest, fastest-growing channel."</blockquote><figcaption className="person"><span className="avatar" style={{ background: '#5eead4' } as CSSProperties}>RN</span><span><strong>Ravi Nair</strong><span>Marketing Lead, Nimbus Labs</span></span></figcaption></figure>
                <figure className="quote-card"><div className="quote-card__stars">★★★★★</div><blockquote>"They feel like part of our team: same Slack, same goals, same urgency. Rare in an agency."</blockquote><figcaption className="person"><span className="avatar" style={{ background: '#fde68a' } as CSSProperties}>JC</span><span><strong>Julia Costa</strong><span>Founder, Halcyon</span></span></figcaption></figure>
                <figure className="quote-card"><div className="quote-card__stars">★★★★★</div><blockquote>"The identity system they built has scaled across 14 markets without a single brand police email."</blockquote><figcaption className="person"><span className="avatar" style={{ background: '#f9a8d4' } as CSSProperties}>MW</span><span><strong>Marcus Wright</strong><span>Brand Director, Parallel</span></span></figcaption></figure>
              </div>
              <div className="ring__hint mono"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 12h8M8 12l3-3M8 12l3 3M16 12l-3-3M16 12l-3 3" /></svg>Drag to spin</div>
            </div>
          </section>

          {/* ============ INSIGHTS TEASER ============ */}
          <section className="section section--line">
            <div className="container">
              <div className="section-head">
                <div><span className="eyebrow">Insights</span><h2 className="h2" data-split="">Notes from <span className="serif">the lab.</span></h2></div>
                <a className="btn" href="/blog/"><span className="btn__label"><span data-text="Read the journal">Read the journal</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
              </div>
              <div className="posts" data-reveal-group="">
                <a className="post-card" href="/post/" data-cursor-label="Read"><div className="art art--violet"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Performance</span><span>6 min</span></div><h3>The creative is the targeting: how we brief ads in 2026</h3></a>
                <a className="post-card" href="/post/" data-cursor-label="Read"><div className="art art--teal"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>SEO</span><span>8 min</span></div><h3>Winning AI search: a field guide for brands</h3></a>
                <a className="post-card" href="/post/" data-cursor-label="Read"><div className="art art--sand"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Brand</span><span>5 min</span></div><h3>Distinctive assets: why your logo isn't your brand</h3></a>
              </div>
            </div>
          </section>

          {/* ============ CTA ============ */}
          <section className="section section--line cta"><GlassA />
            <div className="container cta__inner">
              <div>
                <span className="eyebrow">Let's talk</span>
                <h2 className="cta__title mt-2" data-split="">Got a brand<br />worth <span className="serif">shouting</span> about?</h2>
              </div>
              <span data-magnetic="0.5"><a className="round-cta" href="/contact/">Start a<br />project ↗</a></span>
            </div>
          </section>
        </main>


    </>
  );
}
