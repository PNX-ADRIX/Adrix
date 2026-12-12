// Ported from ../about.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';

export const metadata: Metadata = {
  title: "About — Adrix",
  description: "Adrix is a team of strategists, creatives and media buyers building brands that grow. Meet the studio, our values and our story.",
};

export default function AboutPage() {
  return (
    <>


        <main id="main">
          <section className="page-hero">
            <ShaderBackdrop className="page-hero__bg" />
            <div className="container">
              <span className="eyebrow" data-hero-fade="">About Adrix</span>
              <h1 className="h1 page-hero__title" data-hero-split="">A studio of <span className="serif">makers</span> who are obsessed with growth.</h1>
              <div className="page-hero__meta">
                <p className="lead" data-hero-fade="">We started Adrix because brands kept choosing between agencies that make beautiful things and agencies that make numbers go up. We refused to choose.</p>
                <span className="mono muted" data-hero-fade="">Independent · Remote-first · Since 2025</span>
              </div>
            </div>
          </section>

          {/* Story */}
          <section className="section">
            <div className="container split">
              <div><span className="eyebrow">Our story</span></div>
              <div>
                <p className="big-para" data-split="">Adrix began as two people, a laptop and one stubborn belief: great creative and great performance are the same discipline.</p>
                <p className="big-para" data-reveal="">Today we're a team of strategists, designers, writers, editors, developers and media buyers working as one pod per client. No silos, no hand-offs, no "that's the other agency's job". Just a shared plan and a shared scoreboard.</p>
                <div className="mt-3" data-reveal=""><a className="btn" href="/work/"><span className="btn__label"><span data-text="See what we've built">See what we've built</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a></div>
              </div>
            </div>
          </section>

          {/* Big image strip */}
          <section className="container">
            <div className="art art--ember" style={{ aspectRatio: '21/9', borderRadius: 'var(--radius)' } as CSSProperties} data-clip-reveal=""><div className="art__inner" data-parallax="10"></div><div className="art__shape"></div><div className="art__word" style={{ fontSize: 'clamp(4rem,14vw,14rem)' } as CSSProperties}>we make.</div></div>
          </section>

          {/* Real numbers from Adrix (Dec 2026) */}
          <section className="section">
            <div className="container">
              <div className="stats" data-reveal-group="">
                <div className="stat"><div className="stat__num"><span data-count="8">8</span><sup>+</sup></div><p className="stat__label">Specialists based in Nagpur</p></div>
                <div className="stat"><div className="stat__num"><span data-count="15">15</span><sup>+</sup></div><p className="stat__label">Brands partnered with</p></div>
                <div className="stat"><div className="stat__num"><span data-count="86">86</span><sup>%</sup></div><p className="stat__label">Of clients renew after their first year</p></div>
                <div className="stat"><div className="stat__num"><span>2025</span></div><p className="stat__label">The year Adrix began</p></div>
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="section section--line">
            <div className="container">
              <div className="section-head">
                <div><span className="eyebrow">What we believe</span><h2 className="h2" data-split="">Four rules we<br /><span className="serif">don't</span> break.</h2></div>
              </div>
              <div className="grid-4" data-reveal-group="">
                <article className="card value-card spotlight" data-tilt=""><span className="value-card__num">01</span><div><h3>Clarity over cleverness</h3><p>If the customer doesn't get it in three seconds, it doesn't ship.</p></div></article>
                <article className="card value-card spotlight" data-tilt=""><span className="value-card__num">02</span><div><h3>Measure what matters</h3><p>Revenue and margin over likes and impressions. Always.</p></div></article>
                <article className="card value-card spotlight" data-tilt=""><span className="value-card__num">03</span><div><h3>Craft is a growth lever</h3><p>Better creative lowers costs. Taste is a competitive advantage.</p></div></article>
                <article className="card value-card spotlight" data-tilt=""><span className="value-card__num">04</span><div><h3>Radical candor</h3><p>We say what we think, including "don't spend money on that".</p></div></article>
              </div>
            </div>
          </section>

          {/* Team: photos go in public/assets/team/<name>.jpg (3:4, 900x1200) */}
          <section className="section section--line">
            <div className="container">
              <div className="section-head">
                <div><span className="eyebrow">The team</span><h2 className="h2" data-split="">The people<br />behind the <span className="serif">work.</span></h2></div>
                <a className="btn" href="/contact/"><span className="btn__label"><span data-text="Join the team">Join the team</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
              </div>
              <div className="team-grid" data-reveal-group="">
                <div className="member"><div className="member__photo art art--ember"><div className="art__inner"><img src="/assets/team/animesh-tajne.jpg" alt="Animesh Tajne, Founder and CEO of Adrix" loading="lazy" /></div></div><h3>Animesh Tajne</h3><p>Founder &amp; CEO</p></div>
                <div className="member"><div className="member__photo art art--violet"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">VR</div></div><h3>Vaishnav Raut</h3><p>Co-founder</p></div>
                <div className="member"><div className="member__photo art art--ocean"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">AB</div></div><h3>Ayush Bisen</h3><p>Chief Operating Officer</p></div>
                <div className="member"><div className="member__photo art art--lime"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">SK</div></div><h3>Sanket Kharche</h3><p>Business Development Manager</p></div>
                <div className="member"><div className="member__photo art art--teal"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">AU</div></div><h3>Anshul Uparikar</h3><p>Technology Lead</p></div>
                <div className="member"><div className="member__photo art art--rose"><div className="art__inner"></div><div className="art__shape"></div><div className="art__word">DW</div></div><h3>Dhanesh Wahane</h3><p>SEO Specialist</p></div>
              </div>
            </div>
          </section>

          {/* Timeline */}
          <section className="section section--line">
            <div className="container">
              <div className="section-head"><div><span className="eyebrow">Milestones</span><h2 className="h2" data-split="">How we <span className="serif">got</span> here.</h2></div></div>
              <div className="timeline" data-reveal-group="">
                <div className="timeline__row"><span className="timeline__year">2025</span><h3>Adrix is founded</h3><p>Founded on one promise: make creative accountable.</p></div>
                <div className="timeline__row"><span className="timeline__year">Now</span><h3>Building what's next</h3><p>AI-assisted creative testing, AI-search visibility and brands built to last.</p></div>
              </div>
            </div>
          </section>

          <section className="section section--line cta">
            <div className="container cta__inner">
              <div><span className="eyebrow">Work with us</span><h2 className="cta__title mt-2" data-split="">Let's build<br />something <span className="serif">loud.</span></h2></div>
              <span data-magnetic="0.5"><a className="round-cta" href="/contact/">Say<br />hello ↗</a></span>
            </div>
          </section>
        </main>


    </>
  );
}
