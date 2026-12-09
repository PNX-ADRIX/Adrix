'use client';
/* 07 Fly through the work, in 3D (from the motion lab). Project cards float in a spiral down a
   fogged tunnel; the camera travels with the scroll and ends on "Your brand, next." with a button.
   One three.js canvas, cards drawn as canvas textures. Built when the section comes near.
   PLACEHOLDER: the cards mirror the sample projects on the Work page. When real project images
   exist, draw them into the card art (cardTexture) instead of the gradients. */
import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap, ScrollTrigger as ST, env, fontsReady } from '@/lib/runtime';

type Art = [base: string, a: string, b: string, ink: string];
const ART: Record<string, Art> = {
  rose: ['#2a0c13', '#ffcf99', '#ff5f7e', '#fff'],
  ocean: ['#071a2e', '#6ee7ff', '#1f5bff', '#fff'],
  lime: ['#0c1206', '#c6ff3d', '#1f8a4c', '#fff'],
  ember: ['#1c0d08', '#ff8a3d', '#ff2d55', '#fff'],
  violet: ['#10091f', '#f472b6', '#7c3aed', '#fff'],
  teal: ['#04201d', '#fef08a', '#14b8a6', '#fff'],
  sand: ['#e9dfcf', '#8b5cf6', '#c9b79c', '#1a1522'],
  mono: ['#0c0c0d', '#3a3a40', '#1d1d20', '#fff'],
};
// [word on the art, name, what we did, disciplines, art]
const WORK: [string, string, string, string, string][] = [
  ['solace', 'Solace Skin', 'Rebrand & paid social', 'Brand · Performance', 'rose'],
  ['orbital', 'Orbital', 'B2B brand & website', 'Brand · Web', 'ocean'],
  ['verve', 'Verve Athletics', 'Creator program & film', 'Social · Video', 'lime'],
  ['monarch', 'Monarch Foods', 'E-commerce & SEO', 'Web · SEO', 'ember'],
  ['halcyon', 'Halcyon', 'Identity system', 'Brand', 'violet'],
  ['nimbus', 'Nimbus Labs', 'Organic & paid search', 'SEO · Performance', 'teal'],
  ['fieldhouse', 'Fieldhouse', 'Paid social & UGC', 'Performance · Social', 'sand'],
  ['parallel', 'Parallel', 'Global brand film', 'Brand · Video', 'mono'],
  ['lumen', 'Lumen & Co', 'Portfolio website', 'Web', 'violet'],
  ['kiln', 'Kiln Coffee', 'Brand & social launch', 'Social · Brand', 'ember'],
  ['arcadia', 'Arcadia Hotels', 'Direct-booking engine', 'Web · Performance', 'ocean'],
  ['northpeak', 'Northpeak', 'Outdoor campaign film', 'Video', 'teal'],
];

const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

function cardTexture(i: number) {
  const [word, name, kind, cats, art] = WORK[i % WORK.length];
  const [base, a, b, ink] = ART[art];
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  rr(g, 0, 0, 512, 640, 34); g.fillStyle = '#120f1c'; g.fill();
  g.save(); rr(g, 16, 16, 480, 330, 24); g.clip();
  g.fillStyle = base; g.fillRect(16, 16, 480, 330);
  for (const [col, cx, cy, r] of [[a, 150, 110, 230], [b, 390, 280, 280]] as [string, number, number, number][]) {
    const grd = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    grd.addColorStop(0, col); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(16, 16, 480, 330);
  }
  g.fillStyle = ink; g.font = '700 84px "Inter Tight", Arial, sans-serif'; g.fillText(word, 40, 316);
  g.restore();
  g.fillStyle = 'rgba(243,241,250,.55)'; g.font = '500 20px "JetBrains Mono", monospace'; g.fillText(`${String(i + 1).padStart(2, '0')} · ${cats.toUpperCase()}`, 40, 400);
  g.fillStyle = '#f3f1fa'; g.font = '600 46px "Inter Tight", Arial, sans-serif'; g.fillText(name, 40, 466);
  g.fillStyle = 'rgba(199,195,216,.85)'; g.font = '400 26px "Inter Tight", Arial, sans-serif'; g.fillText(kind, 40, 512);
  return tex(c);
}

function endTexture() {
  const c = document.createElement('canvas'); c.width = 1400; c.height = 520;
  const g = c.getContext('2d')!;
  const grd = g.createLinearGradient(0, 0, 1400, 0);
  grd.addColorStop(0, '#22e4f2'); grd.addColorStop(0.4, '#4f9cf7'); grd.addColorStop(0.7, '#8b5cf6'); grd.addColorStop(1, '#d946ef');
  g.fillStyle = grd; g.font = '700 220px "Inter Tight", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('Your brand,', 700, 160); g.fillText('next.', 700, 380);
  return tex(c);
}

export default function WorkTunnel() {
  const sec = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = sec.current!;
    const host = el.querySelector<HTMLElement>('.tunnel__canvas')!;
    const count = el.querySelector<HTMLElement>('.tunnel__count')!;
    const total = el.querySelector<HTMLElement>('.tunnel__total')!;
    const end = el.querySelector<HTMLElement>('.tunnel__end')!;
    const narrow = () => innerWidth < 760;
    const N = narrow() ? 8 : WORK.length, GAP = 420;
    total.textContent = String(N).padStart(2, '0');

    let target = env.reduce ? 1 : 0;
    const ctx = gsap.context(() => {
      if (!env.reduce) ST.create({ trigger: el, start: 'top top', end: '+=400%', pin: true, onUpdate: (s) => { target = s.progress; } });
    }, el);

    // The scene is built only when the section comes near, then renders only while visible.
    let disposed = false, raf = 0, visible = false;
    let teardown = () => {};
    const build = () => {
      let renderer: THREE.WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); }
      catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x0a0812, 500, 2600);
      const camera = new THREE.PerspectiveCamera(55, 1, 1, 5000);

      const geo = new THREE.PlaneGeometry(256, 320);
      const cards = Array.from({ length: N }, (_, i) => {
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: cardTexture(i), transparent: true, side: THREE.DoubleSide }));
        scene.add(m); return m;
      });
      const endPlane = new THREE.Mesh(new THREE.PlaneGeometry(700, 260), new THREE.MeshBasicMaterial({ map: endTexture(), transparent: true, fog: false }));
      scene.add(endPlane);
      // Dust along the tunnel
      const DN = 1800, dpos = new Float32Array(DN * 3);
      for (let i = 0; i < DN; i++) dpos.set([(Math.random() - 0.5) * 1800, (Math.random() - 0.5) * 1100, 600 - Math.random() * (N * GAP + 800)], i * 3);
      const dgeo = new THREE.BufferGeometry(); dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
      const dmat = new THREE.PointsMaterial({ color: 0x8a7bff, size: 2.2, transparent: true, opacity: 0.55, depthWrite: false });
      scene.add(new THREE.Points(dgeo, dmat));

      const place = () => {
        const R = narrow() ? 120 : 260;
        cards.forEach((m, i) => {
          const a = i * 2.35 + 0.6;
          m.position.set(Math.cos(a) * R * 1.35, Math.sin(a) * R * 0.75, -i * GAP);
          m.rotation.y = -m.position.x * 0.0011;
          m.rotation.x = m.position.y * 0.0008;
        });
        endPlane.position.set(0, 0, -(N - 1) * GAP - 1250);
      };
      const size = () => {
        const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
        place();
      };
      size();
      ST.addEventListener('refreshInit', size);

      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const move = (e: PointerEvent) => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; };
      el.addEventListener('pointermove', move);
      const zStart = 620, zEnd = -(N - 1) * GAP - 300;
      let p = target, endShown = false, last = -1;
      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        p += (target - p) * 0.07;
        mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
        const z = zStart + (zEnd - zStart) * p;
        camera.position.set(Math.sin(p * 7) * 50 + mouse.x * 80, Math.cos(p * 5) * 30 - mouse.y * 50, z);
        camera.lookAt(mouse.x * 40, -mouse.y * 30, z - 600);
        cards.forEach((m, i) => { m.rotation.z = Math.sin(performance.now() * 0.0004 + i) * 0.03; });
        renderer.render(scene, camera);
        const idx = Math.max(0, Math.min(N - 1, Math.floor((zStart - z + 200) / GAP)));
        if (idx !== last) { last = idx; count.textContent = String(idx + 1).padStart(2, '0'); }
        const show = p > 0.93;
        if (show !== endShown) { endShown = show; gsap.to(end, { autoAlpha: show ? 1 : 0, y: show ? 0 : 20, duration: 0.6, ease: 'power3.out' }); }
      };
      frame();

      teardown = () => {
        cancelAnimationFrame(raf);
        ST.removeEventListener('refreshInit', size);
        el.removeEventListener('pointermove', move);
        cards.forEach((m) => { (m.material as THREE.MeshBasicMaterial).map?.dispose(); (m.material as THREE.Material).dispose(); });
        (endPlane.material as THREE.MeshBasicMaterial).map?.dispose(); (endPlane.material as THREE.Material).dispose(); endPlane.geometry.dispose();
        geo.dispose(); dgeo.dispose(); dmat.dispose();
        renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
      };
    };

    let built = false;
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || built) return;
      built = true; near.disconnect();
      fontsReady().then(() => { if (!disposed) build(); }); // card text needs the web fonts
    }, { rootMargin: '100% 0px' });
    near.observe(el);
    const vis = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '120px' });
    vis.observe(el);

    return () => { disposed = true; near.disconnect(); vis.disconnect(); teardown(); ctx.revert(); };
  }, []);

  return (
    <section ref={sec} className="scene-pin tunnel" aria-label="Fly through our work">
      <div className="tunnel__canvas" aria-hidden="true"></div>
      <div className="container tunnel__hud">
        <span className="mono"><span className="tunnel__count">01</span> / <span className="tunnel__total">12</span></span>
        <span className="mono muted">Selected work</span>
      </div>
      <div className="tunnel__end">
        <a className="btn btn--primary btn--lg" href="/contact/"><span className="btn__label"><span data-text="Start your project">Start your project</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
      </div>
    </section>
  );
}
