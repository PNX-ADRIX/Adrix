'use client';
/* 06 Results that draw themselves (from the motion lab), with real data. As you scroll, the
   subscriber bars for Krishi Saathi and Shetkari Gyaan grow, add up to the combined total, the
   "Monetised" milestones appear and the figures count up. SVG + GSAP, no WebGL.
   Source: YouTube Studio media kits, December 2026. Update DATA and STATS when the numbers change. */
import { useLayoutEffect, useRef } from 'react';
import { gsap, env } from '@/lib/runtime';

const DATA = [
  { name: 'Krishi Saathi', subs: 43.0, note: '379 videos' },
  { name: 'Shetkari Gyaan', subs: 58.9, note: '190 videos' },
];
const TOTAL = DATA.reduce((a, d) => a + d.subs, 0); // 101.9k
const STATS = [
  { to: TOTAL, dec: 1, suf: 'k', label: 'Subscribers combined' },
  { to: 4.0, dec: 1, suf: 'M', label: 'Views in 90 days (Shetkari Gyaan)' },
  { to: 2, dec: 0, suf: '', label: 'Channels monetised' },
];
const MAX = 110; // axis top, in thousands
const X0 = 60, X1 = 620, Y0 = 350, Y1 = 40, BW = 120;
const COLS = [X0 + 60, X0 + 240, X0 + 420]; // bar x positions: Krishi, Shetkari, Combined
const yOf = (v: number) => Y0 - ((Y0 - Y1) * v) / MAX;
const fmt = (s: (typeof STATS)[number], v: number) => `${v.toFixed(s.dec)}${s.suf}`;

export default function ResultsChart() {
  const sec = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = sec.current!;
    const bars = Array.from(el.querySelectorAll<SVGRectElement>('.rchart__bar'));
    const vals = Array.from(el.querySelectorAll<SVGTextElement>('.rchart__val'));
    const marks = Array.from(el.querySelectorAll<SVGGElement>('.rchart__marks > g')).map((g) => ({ g, on: false }));
    const statEls = Array.from(el.querySelectorAll<HTMLElement>('.rchart__stats b'));
    // Each bar grows in its own third of the scroll; the combined bar stacks both channels.
    const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

    const draw = (p: number) => {
      const k = seg(p, 0, 0.35), s = seg(p, 0.3, 0.65), c = seg(p, 0.6, 0.95);
      const heights = [DATA[0].subs * k, DATA[1].subs * s];
      const comb = [DATA[0].subs * c, DATA[1].subs * c];
      const set = (r: SVGRectElement, base: number, v: number) => { r.setAttribute('y', String(yOf(base + v))); r.setAttribute('height', String(Math.max(0, yOf(base) - yOf(base + v)))); };
      set(bars[0], 0, heights[0]); set(bars[1], 0, heights[1]);
      set(bars[2], 0, comb[0]); set(bars[3], comb[0], comb[1]);
      const shown = [heights[0], heights[1], comb[0] + comb[1]];
      vals.forEach((t, i) => { t.textContent = `${shown[i].toFixed(1)}k`; t.setAttribute('y', String(yOf(shown[i]) - 12)); t.style.opacity = shown[i] > 0.5 ? '1' : '0'; });
      [k >= 1, s >= 1].forEach((on, i) => {
        const m = marks[i];
        if (m.on !== on) { m.on = on; gsap.to(m.g, { opacity: on ? 1 : 0, y: on ? 0 : 8, duration: 0.45, ease: 'power2.out' }); }
      });
      statEls.forEach((b, i) => { b.textContent = fmt(STATS[i], STATS[i].to * p); });
    };

    const ctx = gsap.context(() => {
      marks.forEach((m) => gsap.set(m.g, { opacity: 0, y: 8 }));
      if (env.reduce) { draw(1); return; }
      draw(0);
      const state = { p: 0 };
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: '+=150%', pin: true, scrub: 0.6 } })
        .to(state, { p: 1, duration: 1, ease: 'none', onUpdate: () => draw(state.p) })
        .to({}, { duration: 0.2 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sec} className="scene-pin rchart" aria-label="Krishi Saathi and Shetkari Gyaan YouTube results">
      <div className="container rchart__grid">
        <div className="rchart__copy">
          <span className="eyebrow">The YouTube story</span>
          <h2 className="h2">Two channels, <span className="serif">100k+ farmers.</span></h2>
          <div className="rchart__stats">
            {STATS.map((s) => <div key={s.label}><b>{fmt(s, s.to)}</b><span>{s.label}</span></div>)}
          </div>
          <p className="mono muted">Source: YouTube Studio · December 2026</p>
        </div>
        <div className="rchart__chart">
          <svg viewBox="0 0 640 400" fill="none" role="img" aria-label="Subscribers: Krishi Saathi 43.0k, Shetkari Gyaan 58.9k, combined 101.9k">
            <defs>
              <linearGradient id="rc-a" x1="0" y1="350" x2="0" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#22e4f2" /><stop offset="1" stopColor="#4f9cf7" /></linearGradient>
              <linearGradient id="rc-b" x1="0" y1="350" x2="0" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#d946ef" /></linearGradient>
            </defs>
            <g className="rchart__gridlines">
              {[0, 25, 50, 75, 100].map((v) => <g key={v}><line x1={X0} x2={X1} y1={yOf(v)} y2={yOf(v)} /><text x={X0 - 10} y={yOf(v) + 4} textAnchor="end">{v}k</text></g>)}
              {['Krishi Saathi', 'Shetkari Gyaan', 'Combined'].map((n, i) => <text key={n} x={COLS[i] + BW / 2} y={Y0 + 26} textAnchor="middle">{n.toUpperCase()}</text>)}
            </g>
            <rect className="rchart__bar" x={COLS[0]} width={BW} rx="8" fill="url(#rc-a)" />
            <rect className="rchart__bar" x={COLS[1]} width={BW} rx="8" fill="url(#rc-b)" />
            <rect className="rchart__bar" x={COLS[2]} width={BW} rx="8" fill="url(#rc-a)" />
            <rect className="rchart__bar" x={COLS[2]} width={BW} rx="8" fill="url(#rc-b)" />
            {COLS.map((x) => <text key={x} className="rchart__val" x={x + BW / 2} textAnchor="middle" />)}
            <g className="rchart__marks">
              {DATA.map((d, i) => (
                <g key={d.name}>
                  <text className="rchart__label" x={COLS[i] + BW / 2} y={yOf(d.subs) - 52} textAnchor="middle">Monetised ✓</text>
                  <text className="rchart__note" x={COLS[i] + BW / 2} y={yOf(d.subs) - 34} textAnchor="middle">{d.note}</text>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
