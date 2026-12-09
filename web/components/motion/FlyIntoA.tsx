'use client';
/* 01 Fly into the A (from the motion lab). The A of the logo is a window cut into a curtain;
   scrolling zooms the window until the world behind it fills the screen. SVG + GSAP only, no
   WebGL. Placed once, straight after the home hero. */
import { useLayoutEffect, useRef } from 'react';
import { LOGO_PATHS } from '@/lib/brand';
import { gsap, ScrollTrigger as ST, env } from '@/lib/runtime';

const A = LOGO_PATHS.slice(0, 3); // the three shapes of the A mark
const nums = (d: string) => (d.match(/-?\d+\.?\d*/g) || []).map(Number);

function bounds(paths: string[]) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  paths.forEach((d) => {
    const n = nums(d);
    for (let i = 0; i < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]); }
  });
  return { x0, y0, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}

// Deepest point inside the A: the zoom flies into it, so it is the last thing to leave the screen.
function deepestPoint(b: ReturnType<typeof bounds>) {
  const ctx = document.createElement('canvas').getContext('2d')!;
  const P = A.map((d) => new Path2D(d));
  const pad = b.w * 0.12, N = 64, ins: number[][] = [], outs: number[][] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const x = b.x0 - pad + ((b.w + pad * 2) * (i + 0.5)) / N;
    const y = b.y0 - pad + ((b.h + pad * 2) * (j + 0.5)) / N;
    (P.some((p) => ctx.isPointInPath(p, x, y, 'evenodd')) ? ins : outs).push([x, y]);
  }
  let best = ins[0], bd = -1;
  for (const p of ins) {
    let m = Infinity;
    for (const o of outs) { const dx = p[0] - o[0], dy = p[1] - o[1], d = dx * dx + dy * dy; if (d < m) { m = d; if (m <= bd) break; } }
    if (m > bd) { bd = m; best = p; }
  }
  return { x: best[0], y: best[1], r: Math.sqrt(bd) };
}

export default function FlyIntoA() {
  const sec = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = sec.current!;
    const stage = el.querySelector<HTMLElement>('.fly__stage')!;
    const svg = el.querySelector<SVGSVGElement>('.fly__curtain')!;
    const curtain = svg.querySelector('.fly__crect')!;
    const edge = svg.querySelector<SVGGElement>('.fly__edge')!;
    if (env.reduce) { el.classList.add('is-static'); return; }

    const b = bounds(A);
    const anchor = deepestPoint(b);
    const polys = A.flatMap((d) => d.split('M').filter(Boolean).map(nums));
    let W = 1, H = 1, k0 = 1, kEnd = 1, px0 = 0, py0 = 0;
    const state = { p: 0 };
    const smooth = (a: number, c: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (c - a))); return t * t * (3 - 2 * t); };
    // The curtain is one evenodd path: the screen rectangle with the A cut out of it
    // (an SVG <mask> renders at the wrong scale on some high-DPI screens).
    const apply = () => {
      const e = state.p;
      const k = k0 * Math.pow(kEnd / k0, e);
      const m = smooth(0, 0.55, e);
      const px = px0 + (W / 2 - px0) * m, py = py0 + (H / 2 - py0) * m;
      let d = `M0 0H${W}V${H}H0Z`;
      for (const n of polys) {
        d += 'M';
        for (let i = 0; i < n.length; i += 2) d += `${((n[i] - anchor.x) * k + px).toFixed(1)} ${((n[i + 1] - anchor.y) * k + py).toFixed(1)} `;
        d += 'Z';
      }
      curtain.setAttribute('d', d);
      edge.setAttribute('transform', `translate(${px.toFixed(2)} ${py.toFixed(2)}) scale(${k.toFixed(4)}) translate(${-anchor.x} ${-anchor.y})`);
      edge.style.opacity = String(1 - smooth(0, 0.25, e));
    };
    const layout = () => {
      W = stage.clientWidth; H = stage.clientHeight;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      k0 = Math.min((H * 0.44) / b.h, (W * 0.62) / b.w);
      kEnd = (Math.hypot(W, H) / 2 / anchor.r) * 1.25;
      px0 = W / 2 + (anchor.x - b.cx) * k0;
      py0 = H * 0.45 + (anchor.y - b.cy) * k0;
      apply();
    };
    layout();
    ST.addEventListener('refreshInit', layout);

    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: '+=230%', pin: true, scrub: 0.6 } })
        .to('.fly__intro', { opacity: 0, y: -30, duration: 0.12, ease: 'none' }, 0)
        .to(state, { p: 1, duration: 0.72, ease: 'power1.in', onUpdate: apply }, 0.06)
        .fromTo('.fly__world-bg', { scale: 1.4 }, { scale: 1, duration: 0.8, ease: 'none' }, 0)
        .set(svg, { autoAlpha: 0 }, 0.79)
        .from('.fly__world-copy > *', { y: 60, opacity: 0, stagger: 0.05, duration: 0.14, ease: 'power2.out' }, 0.8)
        .to({}, { duration: 0.08 });
    }, el);

    return () => { ST.removeEventListener('refreshInit', layout); ctx.revert(); };
  }, []);

  return (
    <section ref={sec} className="scene-pin fly" aria-label="Chapter one">
      <div className="fly__stage">
        <div className="fly__world">
          <div className="fly__world-bg" aria-hidden="true"></div>
          <div className="container fly__world-copy">
            <span className="eyebrow">Chapter one</span>
            <h2 className="display">Every feed is <span className="serif">noise.</span></h2>
            <p className="lead">Your customer scrolls past hundreds of brands before lunch. The ones they remember say one thing, loudly.</p>
          </div>
        </div>
        <svg className="fly__curtain" aria-hidden="true">
          <path className="fly__crect" fillRule="evenodd" />
          <g className="fly__edge" fill="none">
            {A.map((d) => <path key={d} fillRule="evenodd" d={d} />)}
          </g>
        </svg>
        <div className="fly__intro">
          <span className="mono muted">Scroll to fly in</span>
          <p className="fly__intro-line">It starts with one mark.</p>
        </div>
      </div>
    </section>
  );
}
