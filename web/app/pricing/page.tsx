// Ported from ../pricing.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';

export const metadata: Metadata = {
  title: "Pricing — Adrix",
  description: "Adrix pricing in rupees: social media from ₹15,000 a month, social plus performance marketing from ₹40,000, websites from ₹30,000, and custom Scale plans.",
};

export default function PricingPage() {
  return (
    <>


        {/* Adrix plans in INR (Dec 2026) */}
        <main id="main">
          <section className="page-hero page-hero--short">
            <ShaderBackdrop className="page-hero__bg" />
            <div className="container">
              <span className="eyebrow" data-hero-fade="">Pricing</span>
              <h1 className="display page-hero__title" data-hero-split="">Clear plans. <span className="serif">Real</span> returns.</h1>
              <div className="page-hero__meta">
                <p className="lead" data-hero-fade="">Monthly plans in rupees that cover strategy, content and execution. Ad spend and third-party costs are billed at cost, with no markup.</p>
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
                  <div className="plan__name"><h3>Starter</h3><span className="badge">Social media</span></div>
                  <p>For brands that need consistent, good-looking social media that grows an audience.</p>
                  <div className="plan__price">₹<span data-price="" data-monthly="15000" data-yearly="12750">15,000</span><small data-period="" data-monthly="/month" data-yearly="/mo, billed yearly">/month</small></div>
                  <ul><li>2 platforms (Instagram + one more)</li><li>12 posts &amp; 4 reels per month</li><li>Content calendar &amp; captions</li><li>Profile &amp; hashtag optimisation</li><li>Monthly growth report</li><li>WhatsApp support, 48h response</li></ul>
                  <a className="btn" href="/contact/"><span className="btn__label"><span data-text="Choose Starter">Choose Starter</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
                </article>
                <article className="card plan plan--featured" data-tilt="">
                  <div className="plan__name"><h3>Growth</h3><span className="badge">Most popular</span></div>
                  <p>Social media plus paid ads, for brands ready to turn attention into leads and sales.</p>
                  <div className="plan__price">₹<span data-price="" data-monthly="40000" data-yearly="34000">40,000</span><small data-period="" data-monthly="/month" data-yearly="/mo, billed yearly">/month</small></div>
                  <ul><li>Everything in Starter</li><li>20 posts &amp; 8 reels per month</li><li>Meta &amp; Google Ads managed</li><li>10 ad creatives per month</li><li>Lead tracking &amp; landing page fixes</li><li>Fortnightly reports, 24h response</li></ul>
                  <a className="btn btn--primary" href="/contact/"><span className="btn__label"><span data-text="Choose Growth">Choose Growth</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
                </article>
                <article className="card plan spotlight" data-tilt="">
                  <div className="plan__name"><h3>Scale</h3><span className="badge">Enterprise</span></div>
                  <p>A full marketing team for brands that want social, ads, SEO and web handled in one place.</p>
                  <div className="plan__price" style={{ fontSize: 'clamp(2.6rem,4.2vw,4rem)' } as CSSProperties}>Custom</div>
                  <ul><li>Everything in Growth</li><li>All social platforms &amp; YouTube</li><li>Unlimited ad channels</li><li>SEO &amp; Google Business Profile</li><li>Video shoots &amp; editing</li><li>Dedicated account manager</li></ul>
                  <a className="btn" href="/contact/"><span className="btn__label"><span data-text="Talk to us">Talk to us</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
                </article>
              </div>
              <p className="form__note mt-2" style={{ textAlign: 'center' } as CSSProperties}>Ad spend is paid directly to the platforms and is not included. Prices in INR, excluding GST.</p>
            </div>
          </section>

          <section className="section section--line">
            <div className="container">
              <div className="section-head"><div><span className="eyebrow">Compare plans</span><h2 className="h2" data-split="">What's <span className="serif">included.</span></h2></div></div>
              <div className="compare-wrap" data-reveal="">
                <table className="compare">
                  <thead><tr><th>Feature</th><th>Starter</th><th>Growth</th><th>Scale</th></tr></thead>
                  <tbody>
                    <tr><td>Dedicated account manager</td><td className="no">—</td><td className="no">—</td><td className="yes">✓</td></tr>
                    <tr><td>Social platforms</td><td>2</td><td>3</td><td>All</td></tr>
                    <tr><td>Posts &amp; reels per month</td><td>12 + 4</td><td>20 + 8</td><td>Custom</td></tr>
                    <tr><td>Paid ads (Meta &amp; Google)</td><td className="no">—</td><td className="yes">✓</td><td className="yes">✓</td></tr>
                    <tr><td>Ad creatives per month</td><td className="no">—</td><td>10</td><td>Custom</td></tr>
                    <tr><td>Video shoots &amp; editing</td><td className="no">—</td><td>Add-on</td><td className="yes">✓</td></tr>
                    <tr><td>SEO &amp; Google Business Profile</td><td className="no">—</td><td>Add-on</td><td className="yes">✓</td></tr>
                    <tr><td>Reporting</td><td>Monthly</td><td>Fortnightly</td><td>Weekly</td></tr>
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
                <article className="card card--hover spotlight"><h3>Website design &amp; build</h3><p>Design and development of a fast, mobile-first website. Domain, hosting, deployment and third-party tools billed at cost.</p><p className="mono mt-2">From ₹30,000</p></article>
                <article className="card card--hover spotlight"><h3>Performance marketing</h3><p>Meta and Google Ads on their own: strategy, setup, creatives and weekly optimisation. Ad spend separate.</p><p className="mono mt-2">From ₹20,000 / month</p></article>
                <article className="card card--hover spotlight"><h3>SEO &amp; local search</h3><p>On-page SEO, Google Business Profile and content that helps you rank in your city.</p><p className="mono mt-2">From ₹15,000 / month</p></article>
                <article className="card card--hover spotlight"><h3>Brand identity</h3><p>Logo, colours, type and a simple brand guide your team can use.</p><p className="mono mt-2">From ₹25,000</p></article>
                <article className="card card--hover spotlight"><h3>Landing page</h3><p>A single high-converting page for a campaign or launch, built to collect leads.</p><p className="mono mt-2">From ₹15,000</p></article>
                <article className="card card--hover spotlight"><h3>YouTube channel growth</h3><p>Strategy, scripting and editing for faceless or creator-led channels.</p><p className="mono mt-2">From ₹20,000 / month</p></article>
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
