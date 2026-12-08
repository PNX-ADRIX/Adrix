// Ported from ../pricing.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';

export const metadata: Metadata = {
  title: "Pricing — Adrix",
  description: "Transparent marketing retainers from Adrix: Launch, Growth and Scale plans, plus add-ons and one-off projects.",
};

export default function PricingPage() {
  return (
    <>


        {/* PLACEHOLDER prices — set your real plans, currency and inclusions */}
        <main id="main">
          <section className="page-hero page-hero--short">
            <ShaderBackdrop className="page-hero__bg" />
            <div className="container">
              <span className="eyebrow" data-hero-fade="">Pricing</span>
              <h1 className="display page-hero__title" data-hero-split="">Clear plans. <span className="serif">Real</span> returns.</h1>
              <div className="page-hero__meta">
                <p className="lead" data-hero-fade="">Monthly retainers that cover strategy, creative and execution. No hidden fees, no media markups, cancel after your first three months.</p>
                <div className="billing" data-billing="" data-hero-fade="" role="group" aria-label="Billing period">
                  <span className="billing__pill" aria-hidden="true"></span>
                  <button className="is-active" data-mode="monthly">Monthly</button>
                  <button data-mode="yearly">Yearly <span className="billing__save">-15%</span></button>
                </div>
              </div>
            </div>
          </section>

          <section className="section section--tight">
            <div className="container">
              <div className="plans" data-reveal-group="">
                <article className="card plan spotlight" data-tilt="">
                  <div className="plan__name"><h3>Launch</h3><span className="badge">Startups</span></div>
                  <p>For new brands that need a sharp identity and their first profitable channel.</p>
                  <div className="plan__price">$<span data-price="" data-monthly="2500" data-yearly="2125">2,500</span><small data-period="" data-monthly="/month" data-yearly="/mo, billed yearly">/month</small></div>
                  <ul><li>Brand &amp; messaging sprint</li><li>1 paid channel managed</li><li>8 ad creatives per month</li><li>Monthly performance report</li><li>Slack support, 48h response</li></ul>
                  <a className="btn" href="/contact/"><span className="btn__label"><span data-text="Choose Launch">Choose Launch</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
                </article>
                <article className="card plan plan--featured" data-tilt="">
                  <div className="plan__name"><h3>Growth</h3><span className="badge">Most popular</span></div>
                  <p>For brands with traction that are ready to scale across channels.</p>
                  <div className="plan__price">$<span data-price="" data-monthly="5900" data-yearly="5015">5,900</span><small data-period="" data-monthly="/month" data-yearly="/mo, billed yearly">/month</small></div>
                  <ul><li>Everything in Launch</li><li>3 paid channels managed</li><li>25 ad creatives &amp; 2 videos per month</li><li>Social content &amp; community</li><li>Landing page CRO tests</li><li>Weekly reports &amp; dashboard</li></ul>
                  <a className="btn btn--primary" href="/contact/"><span className="btn__label"><span data-text="Choose Growth">Choose Growth</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
                </article>
                <article className="card plan spotlight" data-tilt="">
                  <div className="plan__name"><h3>Scale</h3><span className="badge">Enterprise</span></div>
                  <p>A full embedded growth team for ambitious brands and multi-market launches.</p>
                  <div className="plan__price" style={{ fontSize: 'clamp(2.6rem,4.2vw,4rem)' } as CSSProperties}>Custom</div>
                  <ul><li>Everything in Growth</li><li>Unlimited channels &amp; markets</li><li>Dedicated creative studio pod</li><li>SEO &amp; AI-search program</li><li>Attribution &amp; MMM modelling</li><li>Quarterly strategy offsites</li></ul>
                  <a className="btn" href="/contact/"><span className="btn__label"><span data-text="Talk to us">Talk to us</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
                </article>
              </div>
              <p className="form__note mt-2" style={{ textAlign: 'center' } as CSSProperties}>Ad spend is paid directly to platforms and is not included. Prices in USD, excluding taxes.</p>
            </div>
          </section>

          <section className="section section--line">
            <div className="container">
              <div className="section-head"><div><span className="eyebrow">Compare plans</span><h2 className="h2" data-split="">What's <span className="serif">included.</span></h2></div></div>
              <div className="compare-wrap" data-reveal="">
                <table className="compare">
                  <thead><tr><th>Feature</th><th>Launch</th><th>Growth</th><th>Scale</th></tr></thead>
                  <tbody>
                    <tr><td>Dedicated strategist</td><td className="yes">✓</td><td className="yes">✓</td><td className="yes">✓</td></tr>
                    <tr><td>Paid channels managed</td><td>1</td><td>3</td><td>Unlimited</td></tr>
                    <tr><td>Ad creatives per month</td><td>8</td><td>25</td><td>Custom</td></tr>
                    <tr><td>Video production</td><td className="no">—</td><td>2 / month</td><td>Custom</td></tr>
                    <tr><td>Organic social &amp; community</td><td className="no">—</td><td className="yes">✓</td><td className="yes">✓</td></tr>
                    <tr><td>CRO &amp; landing page testing</td><td className="no">—</td><td className="yes">✓</td><td className="yes">✓</td></tr>
                    <tr><td>SEO &amp; content program</td><td className="no">—</td><td>Add-on</td><td className="yes">✓</td></tr>
                    <tr><td>Reporting</td><td>Monthly</td><td>Weekly + live dashboard</td><td>Weekly + exec reviews</td></tr>
                    <tr><td>Response time</td><td>48h</td><td>24h</td><td>Same day</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="section section--line">
            <div className="container">
              <div className="section-head"><div><span className="eyebrow">One-off projects</span><h2 className="h2" data-split="">Need something <span className="serif">specific?</span></h2></div></div>
              <div className="grid-3" data-reveal-group="">
                <article className="card card--hover spotlight"><h3>Brand identity</h3><p>Positioning, logo, visual system and guidelines.</p><p className="mono mt-2">From $12,000</p></article>
                <article className="card card--hover spotlight"><h3>Website design &amp; build</h3><p>Strategy, design, motion and development of a high-converting site.</p><p className="mono mt-2">From $15,000</p></article>
                <article className="card card--hover spotlight"><h3>Launch campaign</h3><p>Concept, production and media plan for a product or brand launch.</p><p className="mono mt-2">From $9,500</p></article>
              </div>
            </div>
          </section>

          <section className="section section--line">
            <div className="container faq-wrap">
              <div><span className="eyebrow">Pricing FAQ</span><h2 className="h2 mt-2" data-split="">The <span className="serif">fine</span> print.</h2></div>
              <div className="faq" data-accordion="single">
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">Is ad spend included?<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>No. You pay ad platforms directly from your own accounts, so you keep full ownership and transparency. We never mark up media.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">What's the minimum commitment?<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>Three months for retainers. After that, plans roll monthly with 30 days' notice.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">Can we switch plans?<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>Yes. Upgrade any time; downgrades take effect at the start of the next billing cycle.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">Do you offer performance-based pricing?<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>For established brands on the Scale plan we can add a performance bonus tied to agreed revenue or pipeline targets.</p></div></div>
              </div>
            </div>
          </section>

          <section className="section section--line cta">
            <div className="container cta__inner">
              <div><span className="eyebrow">Not sure which plan?</span><h2 className="cta__title mt-2" data-split="">Let's find<br />your <span className="serif">fit.</span></h2></div>
              <span data-magnetic="0.5"><a className="round-cta" href="/contact/">Free<br />call ↗</a></span>
            </div>
          </section>
        </main>


    </>
  );
}
