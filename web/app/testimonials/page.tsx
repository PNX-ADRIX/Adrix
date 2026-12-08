// Ported from ../testimonials.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';

export const metadata: Metadata = {
  title: "Client Testimonials — Adrix",
  description: "What founders, CMOs and growth leaders say about working with Adrix.",
};

export default function TestimonialsPage() {
  return (
    <>


        {/* PLACEHOLDER: every testimonial on this page is sample copy. Replace with real, attributable quotes from your clients before publishing. */}
        <main id="main">
          <section className="page-hero page-hero--short">
            <ShaderBackdrop className="page-hero__bg" />
            <div className="container">
              <span className="eyebrow" data-hero-fade="">Clients &amp; testimonials</span>
              <h1 className="display page-hero__title" data-hero-split="">Loved by <span className="serif">brands</span> that grow.</h1>
              <div className="page-hero__meta">
                <div className="rating-hero" data-hero-fade="">
                  <div><div className="rating-hero__score"><span data-count="4.9" data-decimals="1">4.9</span></div></div>
                  <div><div className="quote-card__stars" style={{ fontSize: '1.3rem' } as CSSProperties}>★★★★★</div><p className="muted mt-1">Average client rating · 120+ reviews</p></div>
                </div>
                <a className="btn btn--primary" href="/contact/" data-hero-fade=""><span className="btn__label"><span data-text="Become a client">Become a client</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
              </div>
            </div>
          </section>

          {/* Featured quote */}
          <section className="section">
            <div className="container split">
              <div className="video-quote art art--violet" data-clip-reveal="" data-cursor-label="Play">
                <div className="art__inner" data-parallax="8"></div><div className="art__shape"></div>
                <button className="play" aria-label="Play client video (add your video link)"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg></button>
              </div>
              <div>
                <span className="eyebrow">Featured story</span>
                <blockquote className="big-quote mt-2" data-split="">They didn't just run our ads. They changed how our whole company thinks about <span className="serif">growth.</span></blockquote>
                <div className="person mt-3" data-reveal=""><span className="avatar" style={{ background: 'var(--grad)' } as CSSProperties}>AM</span><span><strong>Aria Mendes</strong><span>Founder, Solace Skin</span></span></div>
              </div>
            </div>
          </section>

          {/* 3D ring */}
          <section className="section section--line" style={{ overflow: 'hidden' } as CSSProperties}>
            <div className="container"><div className="section-head"><div><span className="eyebrow">Spin the wheel</span><h2 className="h2" data-split="">Every quote, <span className="serif">real</span> results.</h2></div><p className="section-head__aside">Drag the carousel, or focus it and use your arrow keys.</p></div></div>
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

          {/* Wall of love */}
          <section className="section section--line">
            <div className="container">
              <div className="section-head"><div><span className="eyebrow">Wall of love</span><h2 className="h2" data-split="">In their <span className="serif">own</span> words.</h2></div></div>
              <div className="masonry" data-reveal-group="">
                <article className="card spotlight"><div className="quote-card__stars">★★★★★</div><blockquote>"We'd been burned by two agencies before. Adrix was the first to show us a plan with real numbers attached, then beat them."</blockquote><div className="person"><span className="avatar" style={{ background: '#93c5fd' } as CSSProperties}>SB</span><span><strong>Sam Becker</strong><span>COO, Arcadia Hotels</span></span></div></article>
                <article className="card card--accent"><div className="quote-card__stars">★★★★★</div><blockquote>"Direct bookings up 58% in a year. The website and the paid strategy work together like one machine."</blockquote><div className="person"><span className="avatar" style={{ background: '#fff', color: '#8b5cf6' } as CSSProperties}>EV</span><span><strong>Elena Vos</strong><span>Marketing Director, Arcadia Hotels</span></span></div></article>
                <article className="card spotlight"><div className="quote-card__stars">★★★★★</div><blockquote>"Weekly reports I actually read. Clear wins, clear losses, clear next steps."</blockquote><div className="person"><span className="avatar" style={{ background: '#fda4af' } as CSSProperties}>KO</span><span><strong>Kemi Ojo</strong><span>Founder, Kiln Coffee</span></span></div></article>
                <article className="card spotlight"><div className="quote-card__stars">★★★★★</div><blockquote>"The brand workshop alone was worth it. For the first time our whole leadership team describes the company the same way."</blockquote><div className="person"><span className="avatar" style={{ background: '#a7f3d0' } as CSSProperties}>HL</span><span><strong>Hugo Lindqvist</strong><span>CEO, Northpeak</span></span></div></article>
                <article className="card spotlight"><div className="quote-card__stars">★★★★★</div><blockquote>"Creative velocity is insane. 40 new ad concepts a month, and they kill the losers fast."</blockquote><div className="person"><span className="avatar" style={{ background: '#fcd34d' } as CSSProperties}>AR</span><span><strong>Ana Ruiz</strong><span>Growth Lead, Fieldhouse</span></span></div></article>
                <article className="card spotlight"><div className="quote-card__stars">★★★★★</div><blockquote>"Smart people, zero ego, and they care about our business as much as we do."</blockquote><div className="person"><span className="avatar" style={{ background: '#c4b5fd' } as CSSProperties}>BT</span><span><strong>Ben Turner</strong><span>Co-founder, Lumen &amp; Co</span></span></div></article>
                <article className="card card--accent"><div className="quote-card__stars">★★★★★</div><blockquote>"Our cost per demo halved in three months while lead quality went up. That never happens."</blockquote><div className="person"><span className="avatar" style={{ background: '#fff', color: '#8b5cf6' } as CSSProperties}>DK</span><span><strong>Daniel Kerr</strong><span>VP Growth, Orbital</span></span></div></article>
                <article className="card spotlight"><div className="quote-card__stars">★★★★★</div><blockquote>"They turned a 40-year-old brand into something our kids think is cool. I didn't think that was possible."</blockquote><div className="person"><span className="avatar" style={{ background: '#fdba74' } as CSSProperties}>GM</span><span><strong>Grace Moretti</strong><span>CEO, Monarch Foods</span></span></div></article>
                <article className="card spotlight"><div className="quote-card__stars">★★★★★</div><blockquote>"Onboarding took a week. Results took a month. We've renewed three years running."</blockquote><div className="person"><span className="avatar" style={{ background: '#5eead4' } as CSSProperties}>RN</span><span><strong>Ravi Nair</strong><span>Marketing Lead, Nimbus Labs</span></span></div></article>
              </div>
            </div>
          </section>

          <div className="marquee marquee--logos" data-speed="0.5" aria-label="Clients">
            <div className="marquee__track"><div className="marquee__group">
              <span className="marquee__item">Solace Skin</span><span className="marquee__item">Orbital</span><span className="marquee__item">Verve Athletics</span><span className="marquee__item">Monarch Foods</span><span className="marquee__item">Halcyon</span><span className="marquee__item">Nimbus Labs</span><span className="marquee__item">Fieldhouse</span><span className="marquee__item">Parallel</span><span className="marquee__item">Arcadia Hotels</span><span className="marquee__item">Kiln Coffee</span>
            </div></div>
          </div>

          <section className="section cta">
            <div className="container cta__inner">
              <div><span className="eyebrow">Be next</span><h2 className="cta__title mt-2" data-split="">Your review<br />goes <span className="serif">here.</span></h2></div>
              <span data-magnetic="0.5"><a className="round-cta" href="/contact/">Start a<br />project ↗</a></span>
            </div>
          </section>
        </main>


    </>
  );
}
