// Ported from ../blog.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { POSTS } from '@/lib/posts';
import { PostCard } from '@/components/PostView';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';

export const metadata: Metadata = {
  title: "Insights — Adrix",
  description: "Stories and lessons from Adrix client work: YouTube growth, Instagram, websites, SEO and real estate marketing.",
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
                <p className="lead" data-hero-fade="">What we did for our clients, what worked and what you can use for your own brand.</p>
                <span className="mono muted" data-hero-fade="">Stories from our client work</span>
              </div>
            </div>
          </section>

          <section className="section section--tight">
            <div className="container">
              <a className="post-featured" href={`/blog/${POSTS[0].slug}/`} data-cursor-label="Read">
                <div className={`art art--${POSTS[0].art}`} data-clip-reveal=""><div className="art__inner" data-parallax="8"></div><div className="art__shape"></div><div className="art__word">{POSTS[0].word}</div></div>
                <div>
                  <span className="eyebrow">Featured · {POSTS[0].label}</span>
                  <h2 data-split="">{POSTS[0].title}</h2>
                  <p className="lead" data-reveal="">{POSTS[0].excerpt}</p>
                  <p className="mono muted mt-2" data-reveal="">{POSTS[0].minutes} min read · {POSTS[0].label}</p>
                </div>
              </a>
            </div>
          </section>

          <section className="section section--tight" data-filter-scope="">
            <div className="container">
              <div className="work-toolbar">
                <div className="filters" data-filter-group="" role="group" aria-label="Filter articles">
                  <button className="chip is-active" data-filter="all">All</button>
                  <button className="chip" data-filter="youtube">YouTube</button>
                  <button className="chip" data-filter="social">Social</button>
                  <button className="chip" data-filter="web">Web</button>
                  <button className="chip" data-filter="seo">SEO</button>
                  <button className="chip" data-filter="performance">Performance</button>
                </div>
              </div>
              <div className="posts" data-reveal-group="">
                {POSTS.slice(1).map((p) => <PostCard key={p.slug} p={p} cats />)}
              </div>
            </div>
          </section>

          <section className="section section--line">
            <div className="container split">
              <div><span className="eyebrow">Newsletter</span><h2 className="h2 mt-2" data-split="">Get the <span className="serif">dispatch.</span></h2></div>
              <div>
                <p className="lead" data-reveal="">One email a month with what is working for our clients right now.</p>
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
