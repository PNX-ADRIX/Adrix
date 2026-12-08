// Ported from ../services.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';

export const metadata: Metadata = {
  title: "Services — Adrix",
  description: "Brand strategy, performance media, social & content, web design & CRO, SEO, and video & motion: one integrated growth team.",
};

export default function ServicesPage() {
  return (
    <>


        <main id="main">
          <section className="page-hero">
            <ShaderBackdrop className="page-hero__bg" />
            <div className="container">
              <span className="eyebrow" data-hero-fade="">Services</span>
              <h1 className="h1 page-hero__title" data-hero-split="">Everything you need to grow. <span className="serif">Nothing</span> you don't.</h1>
              <div className="page-hero__meta">
                <p className="lead" data-hero-fade="">Six disciplines, one senior team, one shared plan. Hire us for one service, or let us run the whole growth engine.</p>
                <div className="flex gap-1 wrap" data-hero-fade="">
                  <span data-magnetic=""><a className="btn btn--primary" href="/contact/"><span className="btn__label"><span data-text="Book a discovery call">Book a discovery call</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a></span>
                  <a className="btn" href="/pricing/"><span className="btn__label"><span data-text="See pricing">See pricing</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
                </div>
              </div>
            </div>
          </section>

          {/* Services accordion */}
          <section className="section section--tight">
            <div className="container">
              <div className="svc-list" data-accordion="single">
                <div className="svc-item" id="brand" data-acc-item="" data-open="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">01</span><span className="svc-item__title">Brand strategy &amp; identity</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>We define what makes you different, then make it impossible to miss. Research-led positioning, a story your team can repeat, and a visual identity built as a flexible system, not a single logo file.</p>
                    <ul><li>Brand audit &amp; customer research</li><li>Positioning &amp; messaging framework</li><li>Naming &amp; verbal identity</li><li>Logo, type, color &amp; motion system</li><li>Brand guidelines &amp; templates</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="performance" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">02</span><span className="svc-item__title">Performance media</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Full-funnel paid media managed against the numbers that matter: contribution margin, CAC payback and pipeline. Creative testing is built into every account.</p>
                    <ul><li>Meta, TikTok, Snap &amp; Pinterest ads</li><li>Google Search, Shopping, PMax &amp; YouTube</li><li>LinkedIn &amp; B2B demand gen</li><li>Creative testing frameworks</li><li>Attribution, MMM &amp; incrementality</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="social" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">03</span><span className="svc-item__title">Social &amp; content</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Always-on content that earns attention instead of renting it. Native, fast and on-trend, with a creator network to scale what works.</p>
                    <ul><li>Social strategy &amp; content calendars</li><li>Short-form video &amp; UGC production</li><li>Influencer &amp; creator programs</li><li>Community management</li><li>Social listening &amp; reporting</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="web" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">04</span><span className="svc-item__title">Web design &amp; CRO</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Sites and landing pages that look award-worthy and convert like a direct-response page. Built fast, accessible and easy for your team to update.</p>
                    <ul><li>UX research &amp; information architecture</li><li>UI &amp; motion design</li><li>Webflow, Shopify &amp; headless builds</li><li>Landing page systems</li><li>A/B testing &amp; CRO programs</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="seo" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">05</span><span className="svc-item__title">SEO &amp; content marketing</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Search that compounds. Technical foundations, topical authority and content built to be cited by Google and by AI assistants.</p>
                    <ul><li>Technical SEO audits &amp; fixes</li><li>Keyword &amp; topic strategy</li><li>Editorial content production</li><li>Digital PR &amp; link earning</li><li>AI search (GEO) visibility</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="video" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">06</span><span className="svc-item__title">Video &amp; motion</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>From scroll-stopping ad variants to cinematic brand films. Concept, production, edit and motion design, all in-house.</p>
                    <ul><li>Ad creative at scale</li><li>Brand &amp; launch films</li><li>Motion graphics &amp; 3D</li><li>Product &amp; explainer videos</li><li>Photography &amp; art direction</li></ul>
                  </div></div>
                </div>
              </div>
            </div>
          </section>

          {/* Tools marquee */}
          <div className="marquee marquee--logos" data-speed="0.5" aria-label="Platforms we work with">
            <div className="marquee__track"><div className="marquee__group">
              <span className="marquee__item">Meta</span><span className="marquee__item">Google Ads</span><span className="marquee__item">TikTok</span><span className="marquee__item">LinkedIn</span><span className="marquee__item">Shopify</span><span className="marquee__item">Webflow</span><span className="marquee__item">HubSpot</span><span className="marquee__item">Klaviyo</span><span className="marquee__item">GA4</span><span className="marquee__item">Figma</span>
            </div></div>
          </div>

          {/* Engagement models */}
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div><span className="eyebrow">Ways to work together</span><h2 className="h2" data-split="">Pick the model<br />that <span className="serif">fits.</span></h2></div>
                <p className="section-head__aside">Every engagement starts with a paid discovery sprint, so the plan is built on your data rather than our assumptions.</p>
              </div>
              <div className="grid-3" data-reveal-group="">
                <article className="card card--hover spotlight" data-tilt="">
                  <div className="icon-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M8 2v4M16 2v4" /></svg></div>
                  <h3>Project</h3><p>A defined scope with a fixed timeline: rebrands, website builds, launch campaigns, brand films.</p>
                  <p className="mono muted mt-2">6–16 weeks</p>
                </article>
                <article className="card card--hover spotlight" data-tilt="">
                  <div className="icon-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></svg></div>
                  <h3>Retainer</h3><p>Ongoing media, content, SEO and CRO with monthly targets, weekly reporting and a dedicated pod.</p>
                  <p className="mono muted mt-2">3-month minimum</p>
                </article>
                <article className="card card--hover spotlight" data-tilt="">
                  <div className="icon-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="9" cy="8" r="3.5" /><circle cx="17" cy="9" r="2.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M15 14.6c2.8-.4 5 1.2 6 4.4" /></svg></div>
                  <h3>Embedded team</h3><p>Our strategists, buyers and creatives working inside your team as your growth department.</p>
                  <p className="mono muted mt-2">Custom</p>
                </article>
              </div>
            </div>
          </section>

          {/* Industries */}
          <section className="section section--line">
            <div className="container">
              <div className="section-head">
                <div><span className="eyebrow">Industries</span><h2 className="h2" data-split="">Where we've<br /><span className="serif">done it</span> before.</h2></div>
              </div>
              <div className="grid-4" data-reveal-group="">
                <div className="card spotlight"><h3>DTC &amp; e-commerce</h3><p>Beauty, fashion, food &amp; beverage, wellness and home.</p></div>
                <div className="card spotlight"><h3>SaaS &amp; tech</h3><p>B2B platforms, fintech, AI products and developer tools.</p></div>
                <div className="card spotlight"><h3>Hospitality</h3><p>Hotels, restaurants, travel and experiences.</p></div>
                <div className="card spotlight"><h3>Health &amp; education</h3><p>Clinics, edtech, coaching and professional services.</p></div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="section section--line">
            <div className="container faq-wrap">
              <div><span className="eyebrow">FAQ</span><h2 className="h2 mt-2" data-split="">Good <span className="serif">questions.</span></h2></div>
              <div className="faq" data-accordion="single">
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">Do you only work with big budgets?<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>No. Our Launch plan is built for early-stage brands. What matters most is ambition and a product people love; we'll be upfront if we don't think we can move the needle.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">How fast will we see results?<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>Paid media usually shows signal in 2–4 weeks and stabilises by month three. SEO compounds over 4–9 months. Brand work shows up in every number after that.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">Who will we actually work with?<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>A dedicated pod of senior specialists: a strategist, a media lead and a creative lead, plus the specialists your plan needs. No bait-and-switch with juniors.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">Do you lock us into long contracts?<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>Retainers start with a three-month term so we have time to test properly, then move to rolling monthly. Projects are fixed scope and fixed fee.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">Who owns the ad accounts and creative?<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>You do. Always. We work inside your ad accounts, and all creative, files and data belong to you.</p></div></div>
              </div>
            </div>
          </section>

          <section className="section section--line cta">
            <div className="container cta__inner">
              <div><span className="eyebrow">Next step</span><h2 className="cta__title mt-2" data-split="">Let's map your<br /><span className="serif">next</span> 90 days.</h2></div>
              <span data-magnetic="0.5"><a className="round-cta" href="/contact/">Book a<br />call ↗</a></span>
            </div>
          </section>
        </main>


    </>
  );
}
