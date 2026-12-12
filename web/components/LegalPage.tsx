import type { ReactNode } from 'react';

export type LegalSection = { id: string; title: string; body: ReactNode };

export default function LegalPage({ eyebrow, title, updated, summary, sections }: { eyebrow: string; title: string; updated: string; summary: ReactNode; sections: LegalSection[] }) {
  return (
    <main id="main">
      <article>
        <header className="article-hero container">
          <span className="eyebrow" data-hero-fade="">{eyebrow}</span>
          <h1 data-hero-split="">{title}</h1>
          <p className="mono muted" data-hero-fade="">Last updated: {updated}</p>
        </header>
        <div className="section section--tight">
          <div className="container prose legal">
            <div className="legal__summary">{summary}</div>
            <nav className="legal__toc" aria-label="Contents">
              <p className="mono muted">Contents</p>
              <ol>{sections.map((s, i) => <li key={s.id}><a href={`#${s.id}`}>{i + 1}. {s.title}</a></li>)}</ol>
            </nav>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="legal__section">
                <h2>{i + 1}. {s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
