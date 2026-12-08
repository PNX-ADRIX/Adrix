// Ported from ../post.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "The creative is the targeting — Adrix Insights",
  description: "Platforms now find your audience for you. Here's the framework Adrix uses to brief 40+ ads a month.",
};

export default function PostPage() {
  return (
    <>

        <div className="reading-progress" aria-hidden="true"></div>

        <main id="main">
          <article>
            <header className="article-hero container">
              <a className="link-arrow mono" href="/blog/" data-hero-fade="">← All insights</a>
              <h1 data-hero-split="">The creative is the <span className="serif">targeting:</span> how we brief ads in 2026</h1>
              <div className="flex between wrap gap-1 items-center" data-hero-fade="">
                <div className="person"><span className="avatar" style={{ background: 'var(--grad)' } as CSSProperties}>JM</span><span><strong>Adrix Performance Team</strong><span>Head of Performance</span></span></div>
                <span className="mono muted">6 min read · Performance</span>
              </div>
            </header>
            <div className="container"><div className="art art--violet article-cover" data-clip-reveal=""><div className="art__inner" data-parallax="8"></div><div className="art__shape"></div><div className="art__word">creative</div></div></div>

            <div className="section">
              <div className="container prose">
                <p>For years, paid social was a targeting game. Find the right interests, stack the right lookalikes, exclude the right audiences. In 2026, the platforms do most of that for you. Broad targeting plus strong creative now beats clever targeting plus average creative almost every time.</p>
                <p>That shifts the job of a performance team. The creative brief has become the most important document in the account.</p>
                <h2>1. Brief for a person, not a demographic</h2>
                <p>Every brief starts with a single, specific human and the moment they'd need your product. "Women 25–40 interested in skincare" is a targeting setting. "A new mum who has ten minutes to herself at 9pm" is a brief.</p>
                <blockquote>The algorithm reads your creative to decide who to show it to. Make the audience obvious from the first frame.</blockquote>
                <h2>2. One idea, many executions</h2>
                <p>We test concepts, not colors. Each month we brief five to eight distinct angles, then produce four to six executions of each:</p>
                <ul>
                  <li>A founder or expert talking straight to camera</li>
                  <li>A creator-style demo shot on a phone</li>
                  <li>A static that states the benefit in seven words or fewer</li>
                  <li>A motion-graphic explainer for silent autoplay</li>
                </ul>
                <h2>3. Kill fast, scale slow</h2>
                <p>Losers get cut after a fixed spend threshold, with no emotional attachment. Winners get new hooks, new formats and new placements before budget is increased, so performance holds as spend scales.</p>
                <h2>4. Feed learnings back into the brand</h2>
                <p>The best-performing angles tell you what customers actually care about. We feed them back into landing pages, email and even brand positioning. That's where performance and brand stop being separate disciplines.</p>
                <p>Want us to audit your creative pipeline? <a className="link-arrow" href="/contact/" style={{ color: 'var(--accent)' } as CSSProperties}>Book a free 30-minute review ↗</a></p>
              </div>
            </div>
          </article>

          <section className="section section--line">
            <div className="container">
              <div className="section-head"><div><span className="eyebrow">Keep reading</span><h2 className="h2" data-split="">More <span className="serif">insights.</span></h2></div></div>
              <div className="posts" data-reveal-group="">
                <a className="post-card" href="/post/" data-cursor-label="Read"><div className="art art--teal"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>SEO</span><span>8 min</span></div><h3>Winning AI search: a field guide for brands</h3></a>
                <a className="post-card" href="/post/" data-cursor-label="Read"><div className="art art--ocean"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Performance</span><span>7 min</span></div><h3>MER over ROAS: the metric that saves DTC brands</h3></a>
                <a className="post-card" href="/post/" data-cursor-label="Read"><div className="art art--lime"><div className="art__inner"></div><div className="art__shape"></div></div><div className="post-card__meta mono"><span>Social</span><span>4 min</span></div><h3>The 3-second rule: hooks that stop the scroll</h3></a>
              </div>
            </div>
          </section>
        </main>


    </>
  );
}
