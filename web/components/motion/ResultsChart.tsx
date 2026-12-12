'use client';
/* 06 Results that draw themselves (from the motion lab). A case study's growth chart draws as
   you scroll, milestones appear on the line and the figures count up. SVG + GSAP, no WebGL.
   CURRENTLY UNUSED (removed from the Work page). The series, milestones and figures belong to the sample Solace Skin case study
   on the Work page. Replace them with the real client's numbers. */
import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger as ST, env } from '@/lib/runtime';

const SERIES = [10, 11, 10.6, 13, 16, 18, 22, 25.5, 28, 31, 33.5, 36, 39, 41.2]; // revenue index, every 2 weeks
const MAX = 45;
const TICKS = [0, 4, 8, 13]; // indexes labelled on the axis (weeks 0, 8, 16, 26)
const MARKS = [
  { i: 2, label: '120 ad variants live' },
  { i: 4, label: 'Weekly creative sprints' },
  { i: 8, label: 'CAC down 41%' },
  { i: 13, label: 'Revenue +312%' },
];
const STATS = [
  { to: 4.6, dec: 1, pre: '', suf: '×', label: 'Blended ROAS' },
  { to: -41, dec: 0, pre: '', suf: '%', label: 'Customer acquisition cost' },
  { to: 312, dec: 0, pre: '+', suf: '%', label: 'Revenue, 6 months' },
];
const X0 = 40, X1 = 620, Y0 = 360, Y1 = 40;
const pt = (i: number) => [X0 + ((X1 - X0) * i) / (SERIES.length - 1), Y0 - ((Y0 - Y1) * SERIES[i]) / MAX];
const fmt = (s: (typeof STATS)[number], v: number) => `${s.to < 0 && v < 0 ? '−' : s.pre}${Math.abs(v).toFixed(s.dec)}${s.suf}`;

function linePath() {
  const P = SERIES.map((_, i) => pt(i));
  let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
const LINE = linePath();
const LAST = SERIES.length - 1;

export default function ResultsChart() {
  const sec = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = sec.current!;
    const svg = el.querySelector('svg')!;
    const line = svg.querySelector<SVGPathElement>('.rchart__line')!;
    const clip = svg.querySelector('.rchart__clip')!;
    const head = svg.querySelector<SVGCircleElement>('.rchart__head')!;
    const markEls = Array.from(svg.querySelectorAll<SVGGElement>('.rchart__marks > g')).map((g, k) => ({ g, x: pt(MARKS[k].i)[0], on: false }));
    const statEls = Array.from(el.querySelectorAll<HTMLElement>('.rchart__stats b'));
    const len = line.getTotalLength();
    const samples = Array.from({ length: 241 }, (_, i) => line.getPointAtLength((len * i) / 240));
    const yAt = (x: number) => { let best = samples[0]; for (const s of samples) if (Math.abs(s.x - x) < Math.abs(best.x - x)) best = s; return best.y; };

    const draw = (p: number) => {
      const x = X0 + (X1 - X0) * p;
      clip.setAttribute('width', String(x + 8));
      head.setAttribute('cx', String(x)); head.setAttribute('cy', String(yAt(x)));
      head.style.opacity = p > 0.002 && p < 0.999 ? '1' : '0';
      markEls.forEach((m) => {
        const on = x >= m.x - 1;
        if (m.on !== on) { m.on = on; gsap.to(m.g, { opacity: on ? 1 : 0, y: on ? 0 : 8, duration: 0.45, ease: 'power2.out' }); }
      });
      statEls.forEach((b, k) => { b.textContent = fmt(STATS[k], STATS[k].to * p); });
    };

    const ctx = gsap.context(() => {
      markEls.forEach((m) => gsap.set(m.g, { opacity: 0, y: 8 }));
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
    <section ref={sec} className="scene-pin rchart" aria-label="Solace Skin results over 26 weeks">
      <div className="container rchart__grid">
        <div className="rchart__copy">
          <span className="eyebrow">The 26-week story</span>
          <h2 className="h2">From launch to <span className="serif">lift-off.</span></h2>
          <div className="rchart__stats">
            {STATS.map((s) => <div key={s.label}><b>{fmt(s, s.to)}</b><span>{s.label}</span></div>)}
          </div>
          <p className="mono muted">Solace Skin · weeks 0–26</p>
        </div>
        <div className="rchart__chart">
          <svg viewBox="0 0 640 400" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="rc-line" x1="40" y1="0" x2="620" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#22e4f2" /><stop offset=".35" stopColor="#4f9cf7" /><stop offset=".7" stopColor="#8b5cf6" /><stop offset="1" stopColor="#d946ef" /></linearGradient>
              <linearGradient id="rc-area" x1="0" y1="40" x2="0" y2="360" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#8b5cf6" stopOpacity=".38" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" /></linearGradient>
              <clipPath id="rc-clip"><rect className="rchart__clip" x="0" y="0" width="660" height="400" /></clipPath>
            </defs>
            <g className="rchart__gridlines">
              {[0, 0.25, 0.5, 0.75, 1].map((f) => { const y = Y0 - (Y0 - Y1) * f; return <line key={f} x1={X0} x2={X1} y1={y} y2={y} />; })}
              {TICKS.map((i) => <text key={i} x={pt(i)[0]} y={Y0 + 26} textAnchor="middle">WK {i * 2}</text>)}
            </g>
            <g clipPath="url(#rc-clip)">
              <path className="rchart__area" fill="url(#rc-area)" d={`${LINE} L${X1} ${Y0} L${X0} ${Y0} Z`} />
              <path className="rchart__line" d={LINE} stroke="url(#rc-line)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g className="rchart__marks">
              {MARKS.map((m) => {
                const [x, y] = pt(m.i);
                const above = m.i !== LAST;
                return (
                  <g key={m.label}>
                    <line x1={x} y1={y} x2={x} y2={above ? y - 46 : y + 46} stroke="rgba(243,241,250,.25)" strokeDasharray="3 3" />
                    <circle cx={x} cy={y} r="5" fill="#0a0812" stroke="#f3f1fa" strokeWidth="2" />
                    <text className="rchart__label" x={Math.min(x, X1 - 6)} y={above ? y - 54 : y + 62} textAnchor={m.i === LAST ? 'end' : 'middle'}>{m.label}</text>
                  </g>
                );
              })}
            </g>
            <circle className="rchart__head" r="8" fill="#fff" />
          </svg>
        </div>
      </div>
    </section>
  );
}
