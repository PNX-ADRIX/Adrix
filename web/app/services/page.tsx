// Ported from ../services.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';

export const metadata: Metadata = {
  title: "Services — Adrix",
  description: "Social media management, YouTube growth, performance marketing, lead generation, websites, SEO, influencer marketing, branding and video, from one team in Nagpur.",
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
                <div className="svc-item" id="social" data-acc-item="" data-open="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">01</span><span className="svc-item__title">Social media management</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Consistent, on-brand content that grows a real audience. We plan the calendar, design the posts, edit the reels and look after your page every day.</p>
                    <ul><li>Content strategy &amp; monthly calendar</li><li>Post design &amp; reel editing</li><li>Captions, hashtags &amp; profile optimisation</li><li>Community &amp; DM management</li><li>Monthly growth reports</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="youtube" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">02</span><span className="svc-item__title">YouTube channel growth</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Faceless and creator-led channels built to grow and get monetised. Our own work includes two farming channels with 100k+ subscribers combined.</p>
                    <ul><li>Channel strategy &amp; niche research</li><li>Scripting &amp; voiceover</li><li>Video editing &amp; thumbnails</li><li>YouTube SEO: titles, tags &amp; descriptions</li><li>Shorts repurposing</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="performance" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">03</span><span className="svc-item__title">Performance marketing</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Paid ads on Meta and Google managed against the numbers that matter to you: leads, sales and cost per result.</p>
                    <ul><li>Meta (Facebook &amp; Instagram) ads</li><li>Google Search, Display &amp; YouTube ads</li><li>Ad creatives &amp; testing</li><li>Pixel, conversion &amp; lead tracking</li><li>Weekly optimisation &amp; reporting</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="leads" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">04</span><span className="svc-item__title">Lead generation</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Campaigns built to fill your sales pipeline, from real estate projects to solar installs, with leads delivered straight to your team.</p>
                    <ul><li>Lead-form &amp; WhatsApp campaigns</li><li>Landing pages that convert</li><li>Lead qualification &amp; follow-up flows</li><li>CRM &amp; sheet integration</li><li>Cost-per-lead tracking</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="web" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">05</span><span className="svc-item__title">Website design &amp; development</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Fast, mobile-first websites, from hotel sites to course and test platforms. Built in WordPress or Next.js and easy for your team to update.</p>
                    <ul><li>UI design in Figma</li><li>WordPress &amp; Next.js builds</li><li>Course, booking &amp; test platforms</li><li>Landing pages</li><li>Domain, hosting &amp; deployment setup</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="seo" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">06</span><span className="svc-item__title">SEO &amp; local search</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Rank on Google in your city and your niche. Technical fixes, Google Business Profile and content that brings in customers.</p>
                    <ul><li>Technical SEO audits &amp; fixes</li><li>Keyword research (Semrush &amp; Google tools)</li><li>Google Business Profile optimisation</li><li>On-page SEO &amp; content</li><li>Search Console &amp; Analytics reporting</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="influencer" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">07</span><span className="svc-item__title">Influencer marketing</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>The right creators for your brand and budget, from local micro-influencers to bigger names, with every collaboration tracked.</p>
                    <ul><li>Creator search &amp; shortlisting</li><li>Outreach &amp; negotiation</li><li>Campaign briefs &amp; approvals</li><li>UGC content for ads</li><li>Reach &amp; results reporting</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="brand" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">08</span><span className="svc-item__title">Branding &amp; design</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>A look your customers remember, from a new logo to everyday post templates your team can reuse.</p>
                    <ul><li>Logo &amp; visual identity</li><li>Colours, fonts &amp; brand guide</li><li>Social media templates</li><li>Brochures, flyers &amp; print</li><li>Packaging &amp; signage design</li></ul>
                  </div></div>
                </div>
                <div className="svc-item" id="video" data-acc-item="">
                  <button className="svc-item__head" data-acc-trigger=""><span className="svc-item__num">09</span><span className="svc-item__title">Video production &amp; editing</span><span className="plus" aria-hidden="true"></span></button>
                  <div className="svc-item__body" data-acc-body=""><div className="svc-item__content"><span></span>
                    <p>Reels, ads and brand videos edited in Premiere Pro and CapCut, made to stop the scroll.</p>
                    <ul><li>Reels &amp; short-form video</li><li>Ad videos &amp; product demos</li><li>Motion graphics</li><li>Shoot planning &amp; direction</li><li>Subtitles &amp; voiceover</li></ul>
                  </div></div>
                </div>
              </div>
            </div>
          </section>

          {/* Tools marquee */}
          <div className="marquee marquee--logos" data-speed="0.5" aria-label="Tools we use">
            <div className="marquee__track"><div className="marquee__group">
              <span className="marquee__item">Canva</span><span className="marquee__item">Figma</span><span className="marquee__item">Photoshop</span><span className="marquee__item">Premiere Pro</span><span className="marquee__item">CapCut</span><span className="marquee__item">Meta Ads Manager</span><span className="marquee__item">Google Ads</span><span className="marquee__item">Meta Business Suite</span><span className="marquee__item">WordPress</span><span className="marquee__item">Next.js</span><span className="marquee__item">Semrush</span><span className="marquee__item">Google Search Console</span><span className="marquee__item">Google Analytics</span><span className="marquee__item">Google Business Profile</span><span className="marquee__item">Buffer</span>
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
                <div className="card spotlight"><h3>Agriculture &amp; AI content</h3><p>Farming channels, agri brands and AI-led content.</p></div>
                <div className="card spotlight"><h3>Real estate &amp; solar</h3><p>Property developers, sales teams and solar businesses.</p></div>
                <div className="card spotlight"><h3>Hospitality &amp; travel</h3><p>Hotels, tours and travel agencies.</p></div>
                <div className="card spotlight"><h3>Education</h3><p>Course and test platforms, coaching and edtech.</p></div>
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
