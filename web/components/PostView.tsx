import type { CSSProperties } from 'react';
import { POSTS, type Post } from '@/lib/posts';
import { WHATSAPP_URL } from '@/lib/brand';

export function PostCard({ p, cats }: { p: Post; cats?: boolean }) {
  return (
    <a className="post-card" href={`/blog/${p.slug}/`} data-cats={cats ? p.cat : undefined} data-cursor-label="Read">
      <div className={`art art--${p.art}`}><div className="art__inner"></div><div className="art__shape"></div></div>
      <div className="post-card__meta mono"><span>{p.label}</span><span>{p.minutes} min</span></div>
      <h3>{p.title}</h3>
    </a>
  );
}

export default function PostView({ post }: { post: Post }) {
  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <>
      <div className="reading-progress" aria-hidden="true"></div>
      <main id="main">
        <article>
          <header className="article-hero container">
            <a className="link-arrow mono" href="/blog/" data-hero-fade="">← All insights</a>
            <h1 data-hero-split="">{post.title}</h1>
            <div className="flex between wrap gap-1 items-center" data-hero-fade="">
              <div className="person"><span className="avatar" style={{ background: 'var(--grad)' } as CSSProperties}>AX</span><span><strong>Adrix Team</strong><span>Nagpur</span></span></div>
              <span className="mono muted">{post.minutes} min read · {post.label}</span>
            </div>
          </header>
          <div className="container"><div className={`art art--${post.art} article-cover`} data-clip-reveal=""><div className="art__inner" data-parallax="8"></div><div className="art__shape"></div><div className="art__word">{post.word}</div></div></div>
          <div className="section">
            <div className="container prose">
              {post.body.map((b, i) => {
                if (b[0] === 'ul') return <ul key={i}>{b[1].map((li) => <li key={li}>{li}</li>)}</ul>;
                if (b[0] === 'h') return <h2 key={i}>{b[1]}</h2>;
                if (b[0] === 'q') return <blockquote key={i}>{b[1]}</blockquote>;
                return <p key={i}>{b[1]}</p>;
              })}
              <p><a className="link-arrow" href={WHATSAPP_URL} target="_blank" rel="noopener" style={{ color: 'var(--accent)' } as CSSProperties}>Talk to us on WhatsApp ↗</a></p>
            </div>
          </div>
        </article>
        <section className="section section--line">
          <div className="container">
            <div className="section-head"><div><span className="eyebrow">Keep reading</span><h2 className="h2" data-split="">More <span className="serif">insights.</span></h2></div></div>
            <div className="posts" data-reveal-group="">{more.map((p) => <PostCard key={p.slug} p={p} />)}</div>
          </div>
        </section>
      </main>
    </>
  );
}
