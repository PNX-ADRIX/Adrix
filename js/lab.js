/* =========================================================
   ADRIX — Motion lab: seven storytelling variants.
   Needs GSAP + ScrollTrigger + SplitText, three.js r149, and js/main.js first
   (main.js sets up Lenis and exposes window.__adrixLogo / window.__lenis).
   ========================================================= */
(() => {
  'use strict';
  const { gsap, ScrollTrigger: ST } = window;
  if (!gsap || !ST) return;
  gsap.registerPlugin(ST);
  const THREE = window.THREE;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const narrow = () => innerWidth < 760;
  const LOGO = window.__adrixLogo;
  const nums = (d) => (d.match(/-?\d+\.?\d*/g) || []).map(Number);
  const boundsOf = (paths) => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    paths.forEach((d) => { const n = nums(d); for (let i = 0; i < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]); } });
    return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  };
  const watch = (el, cb) => new IntersectionObserver(([e]) => cb(e.isIntersecting), { rootMargin: '120px' }).observe(el);
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  const jumpTo = (y) => (window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.2 }) : window.scrollTo({ top: y, behavior: 'smooth' }));

  /* -------------------------------------------------------
     01 Fly into the A: the A is a window cut into a curtain;
     the window zooms until the world behind fills the screen.
     ------------------------------------------------------- */
  function setupFly() {
    const sec = $('[data-fly]');
    if (!sec || !LOGO) return;
    const A = LOGO.paths.slice(0, 3);
    const stage = $('.fly__stage', sec);
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'fly__curtain');
    svg.setAttribute('aria-hidden', 'true');
    const paths = A.map((d) => `<path fill-rule="evenodd" d="${d}"/>`).join('');
    // The curtain is one evenodd path: the screen rectangle with the A cut out of it
    // (computed each frame; an SVG <mask> renders at the wrong scale on some high-DPI screens).
    svg.innerHTML = `<path class="fly__crect" fill-rule="evenodd"/><g class="fly__edge" fill="none">${paths}</g>`;
    stage.appendChild(svg);
    if (reduce) { sec.classList.add('is-static'); return; }

    const b = boundsOf(A);
    // Deepest point inside the A: the zoom flies into it, so it is the last thing to leave the screen.
    const anchor = (() => {
      const ctx = document.createElement('canvas').getContext('2d');
      const P = A.map((d) => new Path2D(d));
      const pad = b.w * 0.12, N = 64, ins = [], outs = [];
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
    })();

    const curtain = $('.fly__crect', svg), edge = $('.fly__edge', svg);
    const polys = A.flatMap((d) => d.split('M').filter(Boolean).map(nums));
    let W = 1, H = 1, k0 = 1, kEnd = 1, px0 = 0, py0 = 0;
    const state = { p: 0 };
    const smooth = (a, c, x) => { const t = Math.min(1, Math.max(0, (x - a) / (c - a))); return t * t * (3 - 2 * t); };
    const apply = () => {
      const e = state.p;
      const k = k0 * Math.pow(kEnd / k0, e);
      const m = smooth(0, 0.55, e);
      const px = px0 + (W / 2 - px0) * m, py = py0 + (H / 2 - py0) * m;
      const t = `translate(${px.toFixed(2)} ${py.toFixed(2)}) scale(${k.toFixed(4)}) translate(${-anchor.x} ${-anchor.y})`;
      let d = `M0 0H${W}V${H}H0Z`;
      for (const n of polys) {
        d += 'M';
        for (let i = 0; i < n.length; i += 2) d += `${((n[i] - anchor.x) * k + px).toFixed(1)} ${((n[i + 1] - anchor.y) * k + py).toFixed(1)} `;
        d += 'Z';
      }
      curtain.setAttribute('d', d);
      edge.setAttribute('transform', t);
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

    gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=230%', pin: true, scrub: 0.6 } })
      .to('.fly__intro', { opacity: 0, y: -30, duration: 0.12, ease: 'none' }, 0)
      .to(state, { p: 1, duration: 0.72, ease: 'power1.in', onUpdate: apply }, 0.06)
      .fromTo('.fly__world-bg', { scale: 1.4 }, { scale: 1, duration: 0.8, ease: 'none' }, 0)
      .set(svg, { autoAlpha: 0 }, 0.79)
      .from('.fly__world-copy > *', { y: 60, opacity: 0, stagger: 0.05, duration: 0.14, ease: 'power2.out' }, 0.8)
      .to({}, { duration: 0.08 });
  }

  /* -------------------------------------------------------
     02 Noise to signal: one point cloud morphs through four
     shapes (noise, a signal wave, 3D growth bars, the logo).
     ------------------------------------------------------- */
  function setupStory3D() {
    const sec = $('[data-story3d]');
    if (!sec) return;
    const host = $('.story3d__canvas', sec);
    const steps = $$('.story3d__step', sec);
    const bar = $('.story3d__progress i', sec);
    let renderer;
    try { if (!THREE) throw 0; renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' }); }
    catch (e) { sec.classList.add('is-static'); return; }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 1, 6000);
    camera.position.set(0, 0, 1000);
    const group = new THREE.Group();
    scene.add(group);
    const uniforms = {
      uTime: { value: 0 }, uStage: { value: reduce ? 3 : 0 }, uPixel: { value: dpr }, uSpan: { value: 600 },
      uCyan: { value: new THREE.Color('#22e4f2') }, uBlue: { value: new THREE.Color('#4f9cf7') },
      uViolet: { value: new THREE.Color('#8b5cf6') }, uMagenta: { value: new THREE.Color('#d946ef') },
    };
    const material = new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false,
      vertexShader: /* glsl */ `
        attribute vec3 aP0; attribute vec3 aP1; attribute vec3 aP2; attribute vec3 aP3;
        attribute float aSeed; attribute float aSize;
        uniform float uTime, uStage, uPixel, uSpan;
        varying float vCalm; varying float vGrad; varying float vSeed; varying float vAlpha;
        float ease(float t){ return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.) / 2.; }
        float seg(float k){ return ease(clamp((uStage - k) * 1.4 - aSeed * .4, 0., 1.)); }
        void main(){
          vec3 p = mix(aP0, aP1, seg(0.));
          p = mix(p, aP2, seg(1.));
          p = mix(p, aP3, seg(2.));
          float calm = clamp(uStage, 0., 1.);
          float jit = mix(18., 1.2, calm);
          p += vec3(sin(uTime * .7 + aSeed * 40.), cos(uTime * .6 + aSeed * 31.), sin(uTime * .5 + aSeed * 17.)) * jit;
          float wave = max(0., 1. - abs(uStage - 1.));
          p.y += sin(p.x * .018 - uTime * 2.4) * 7. * wave;
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPixel * (900. / -mv.z);
          vCalm = calm;
          vSeed = aSeed;
          vGrad = clamp(p.x / uSpan + .5 - p.y / uSpan * .5, 0., 1.);
          vAlpha = mix(.38, 1., calm);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uCyan, uBlue, uViolet, uMagenta;
        varying float vCalm; varying float vGrad; varying float vSeed; varying float vAlpha;
        void main(){
          float d = length(gl_PointCoord - .5);
          if (d > .5) discard;
          float a = smoothstep(.5, .08, d);
          vec3 g = vGrad < .33 ? mix(uCyan, uBlue, vGrad / .33) : vGrad < .66 ? mix(uBlue, uViolet, (vGrad - .33) / .33) : mix(uViolet, uMagenta, (vGrad - .66) / .34);
          vec3 grey = vec3(.62, .6, .72);
          vec3 col = mix(grey, g, vCalm);
          col = mix(col, vec3(1.), step(.93, vSeed) * .5);
          gl_FragColor = vec4(col, a * vAlpha);
        }`,
    });

    let points = null, cx = 0, cy = 0;
    const logoTargets = (count, span) => {
      if (!LOGO) return null;
      const [vx, vy, vw, vh] = LOGO.viewBox.split(' ').map(Number);
      const cw = 900, ch = Math.round((cw * vh) / vw);
      const c = document.createElement('canvas'); c.width = cw; c.height = ch;
      const ctx = c.getContext('2d');
      ctx.scale(cw / vw, cw / vw); ctx.translate(-vx, -vy); ctx.fillStyle = '#fff';
      LOGO.paths.forEach((d) => ctx.fill(new Path2D(d), 'evenodd'));
      const data = ctx.getImageData(0, 0, cw, ch).data, px = [];
      for (let y = 0; y < ch; y += 2) for (let x = 0; x < cw; x += 2) if (data[(y * cw + x) * 4 + 3] > 128) px.push(x, y);
      const out = new Float32Array(count * 3), s = span / cw, n = px.length / 2;
      for (let i = 0; i < count; i++) {
        const k = (Math.random() * n) | 0;
        out.set([(px[k * 2] - cw / 2) * s + gauss() * 1.2, -(px[k * 2 + 1] - ch / 2) * s + gauss() * 1.2, gauss() * 5], i * 3);
      }
      return out;
    };
    const build = () => {
      const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      const VH = 2 * 1000 * Math.tan((20 * Math.PI) / 180), VW = VH * camera.aspect;
      const small = narrow();
      cx = small ? 0 : VW * 0.19; cy = small ? VH * 0.17 : 0;
      group.position.set(cx, cy, 0);
      const span = small ? VW * 0.86 : Math.min(VW * 0.5, 760);
      uniforms.uSpan.value = span;
      const N = small ? 4200 : 9000;
      const P0 = new Float32Array(N * 3), P1 = new Float32Array(N * 3), P2 = new Float32Array(N * 3);
      const seed = new Float32Array(N), size = new Float32Array(N);
      // Growth bars: 8 boxes growing ~1.38x each
      const B = 8, gap = span / B, bw = gap * 0.62, base = -VH * (small ? 0.16 : 0.28);
      const hs = Array.from({ length: B }, (_, k) => VH * (small ? 0.035 : 0.06) * Math.pow(1.38, k));
      const total = hs.reduce((a, v) => a + v, 0);
      for (let i = 0; i < N; i++) {
        P0.set([(Math.random() - 0.5) * VW * 1.15 - cx, (Math.random() - 0.5) * VH * 1.1 - cy, -Math.random() * 1500 + 320], i * 3);
        const t = Math.random();
        P1.set([(t - 0.5) * span, Math.sin(t * Math.PI * 3) * Math.sin(t * Math.PI) * VH * 0.08 + gauss() * 2.5, gauss() * 6], i * 3);
        let r = Math.random() * total, k = 0;
        while (r > hs[k] && k < B - 1) { r -= hs[k]; k++; }
        P2.set([-span / 2 + gap * (k + 0.5) + (Math.random() - 0.5) * bw, base + Math.random() * hs[k], (Math.random() - 0.5) * bw * 0.8], i * 3);
        seed[i] = Math.random();
        size[i] = (small ? 2.1 : 2.3) + Math.random() * 1.6;
      }
      const P3 = logoTargets(N, span * 1.02) || P1;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(P0.slice(), 3));
      geo.setAttribute('aP0', new THREE.BufferAttribute(P0, 3));
      geo.setAttribute('aP1', new THREE.BufferAttribute(P1, 3));
      geo.setAttribute('aP2', new THREE.BufferAttribute(P2, 3));
      geo.setAttribute('aP3', new THREE.BufferAttribute(P3, 3));
      geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
      geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
      if (points) { group.remove(points); points.geometry.dispose(); }
      points = new THREE.Points(geo, material);
      points.frustumCulled = false;
      group.add(points);
    };

    // Scroll: 4 holds and 3 morphs (hold, morph, hold, morph, hold, morph, hold)
    const toStage = (p) => {
      const x = Math.min(6.999, p * 7), i = Math.floor(x), f = x - i;
      return i % 2 === 0 ? i / 2 : (i - 1) / 2 + f;
    };
    let target = uniforms.uStage.value, active = -1;
    const setActive = (i) => {
      if (i === active) return;
      active = i;
      steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
    };
    setActive(reduce ? 3 : 0);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    sec.addEventListener('pointermove', (e) => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; });
    let visible = false;
    watch(sec, (v) => (visible = v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const pick = (arr, s) => { const i = Math.min(arr.length - 2, Math.floor(s)); return lerp(arr[i], arr[i + 1], s - i); };
    const clock = new THREE.Clock();
    const frame = () => {
      requestAnimationFrame(frame);
      if (!visible || !points) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!reduce) uniforms.uTime.value += dt;
      uniforms.uStage.value = lerp(uniforms.uStage.value, target, 0.08);
      const s = uniforms.uStage.value;
      group.rotation.y = pick([0.35, 0.05, -0.55, 0], s) + Math.sin(uniforms.uTime.value * 0.2) * 0.05 * (1 - Math.min(1, Math.max(0, s - 2)));
      group.rotation.x = pick([0.12, 0, 0.18, 0], s);
      mouse.x = lerp(mouse.x, mouse.tx, 0.05); mouse.y = lerp(mouse.y, mouse.ty, 0.05);
      camera.position.x = mouse.x * 60; camera.position.y = -mouse.y * 40;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    build();
    frame();
    ST.addEventListener('refreshInit', build);
    if (reduce) return;
    ST.create({
      trigger: sec, start: 'top top', end: '+=320%', pin: true,
      onUpdate: (self) => {
        target = toStage(self.progress);
        setActive(Math.round(target));
        gsap.set(bar, { scaleX: self.progress });
      },
    });
  }

  /* -------------------------------------------------------
     03 Pinned chapters
     ------------------------------------------------------- */
  function setupChapters() {
    const sec = $('[data-chapters]');
    if (!sec) return;
    const items = $$('.chapters__item', sec);
    const scenes = $$('.chapters__scene', sec);
    const fills = items.map((it) => $('.chapters__bar i', it));
    // Build bars
    const noise = $('.bars--noise', sec), signal = $('.bars--signal', sec), COUNT = 28, KEY = 17;
    noise.innerHTML = '<i></i>'.repeat(COUNT);
    signal.innerHTML = Array.from({ length: COUNT }, (_, i) => `<i${i === KEY ? ' class="is-key"' : ''} style="height:${i === KEY ? 96 : 14 + Math.round(Math.abs(Math.sin(i * 1.7)) * 26)}%"></i>`).join('');
    const noiseBars = $$('i', noise);
    let jitter = null;
    if (!reduce) jitter = gsap.to(noiseBars, { scaleY: () => gsap.utils.random(0.12, 1), duration: 0.32, ease: 'sine.inOut', repeat: -1, repeatRefresh: true, stagger: { each: 0.015, from: 'random' }, paused: true });
    watch(sec, (v) => jitter && (v ? jitter.play() : jitter.pause()));
    const line = $('.mini-chart__line', sec), dot = $('.mini-chart__dot', sec);
    const len = line.getTotalLength();
    gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set(dot, { scale: 0, transformOrigin: 'center' });
    const enterScene = (k) => {
      if (k === 1) gsap.fromTo($('.is-key', signal), { scaleY: 0.15 }, { scaleY: 1, duration: 1.1, ease: 'expo.out', transformOrigin: 'bottom' });
      if (k === 2) gsap.fromTo($('.loud', sec), { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: 'expo.out' });
      if (k === 3) {
        gsap.fromTo(line, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' });
        gsap.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.5, delay: 1.4, ease: 'back.out(3)' });
      }
    };
    let active = 0;
    const show = (i) => {
      if (i === active) return;
      const prev = active; active = i;
      items.forEach((el, k) => el.classList.toggle('is-active', k === i));
      scenes.forEach((s, k) => s.classList.toggle('is-on', k === i));
      if (reduce) { gsap.set(scenes, { clipPath: (k) => (k === i ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)') }); return; }
      const down = i > prev;
      gsap.fromTo(scenes[i], { clipPath: down ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 0.9, ease: 'expo.inOut', overwrite: true });
      gsap.to(scenes[prev], { clipPath: down ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)', duration: 0.9, ease: 'expo.inOut', overwrite: true });
      enterScene(i);
    };
    const st = ST.create({
      trigger: sec, start: 'top top', end: '+=300%', pin: true,
      onUpdate: (self) => {
        const f = self.progress * 4, i = Math.min(3, Math.floor(f));
        show(i);
        fills.forEach((el, k) => gsap.set(el, { scaleX: k < i ? 1 : k === i ? Math.min(1, f - i) : 0 }));
      },
    });
    items.forEach((it, k) => it.addEventListener('click', () => jumpTo(st.start + (st.end - st.start) * ((k + 0.5) / 4))));
  }

  /* -------------------------------------------------------
     04 Statement lights up
     ------------------------------------------------------- */
  function setupStatement() {
    const sec = $('[data-statement]');
    if (!sec || !window.SplitText) return;
    const text = $('.statement__text', sec);
    const split = new window.SplitText(text, { type: 'words', wordsClass: 'st-w' });
    if (reduce) return;
    const words = split.words;
    gsap.set(words, { opacity: 0.14 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=140%', pin: true, scrub: 0.5 } });
    const per = 1 / words.length;
    tl.to(words, { opacity: 1, ease: 'none', duration: per * 2, stagger: per }, 0);
    tl.to({}, { duration: 0.15 });
  }

  /* -------------------------------------------------------
     05 Letters assemble in 3D
     ------------------------------------------------------- */
  function setupLetters() {
    const sec = $('[data-letters]');
    if (!sec || !window.SplitText) return;
    const text = $('.letters__text', sec);
    const split = new window.SplitText(text, { type: 'words,chars', charsClass: 'letters__c' });
    const chars = split.chars;
    const paint = () => {
      // one gradient across each line, so the colour runs through the letters
      const lines = new Map();
      chars.forEach((c) => { const t = c.parentElement.offsetTop + c.offsetTop; if (!lines.has(t)) lines.set(t, []); lines.get(t).push(c); });
      lines.forEach((row) => {
        const x0 = row[0].offsetLeft + row[0].parentElement.offsetLeft;
        const last = row[row.length - 1];
        const w = last.offsetLeft + last.parentElement.offsetLeft + last.offsetWidth - x0;
        row.forEach((c) => { c.style.backgroundSize = `${w}px 100%`; c.style.backgroundPosition = `${-(c.offsetLeft + c.parentElement.offsetLeft - x0)}px 0`; });
      });
    };
    paint();
    ST.addEventListener('refreshInit', paint);
    if (reduce) { gsap.set(chars, { '--tf': 'rgba(243,241,250,0)' }); return; }
    const R = gsap.utils.random;
    gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=170%', pin: true, scrub: 0.8 } })
      .from(chars, {
        x: () => R(-0.7, 0.7) * innerWidth, y: () => R(-0.6, 0.6) * innerHeight, z: () => R(-2400, 500),
        rotationX: () => R(-200, 200), rotationY: () => R(-200, 200), rotationZ: () => R(-90, 90),
        opacity: 0, duration: 1, ease: 'power3.out', stagger: { each: 0.025, from: 'random' },
      })
      .to(chars, { '--tf': 'rgba(243,241,250,0)', duration: 0.4, stagger: 0.02, ease: 'none' }, '-=0.1')
      .to({}, { duration: 0.2 });
  }

  /* -------------------------------------------------------
     06 Results that draw themselves
     ------------------------------------------------------- */
  function setupResults() {
    const sec = $('[data-results]');
    if (!sec) return;
    const svg = $('svg', sec);
    const X0 = 40, X1 = 620, Y0 = 360, Y1 = 40;
    const data = [8, 9, 8.6, 11, 13, 12.4, 17, 21, 24.5, 31, 38, 47, 58]; // sample weekly index
    const max = 60;
    const pt = (i) => [X0 + ((X1 - X0) * i) / (data.length - 1), Y0 - ((Y0 - Y1) * data[i]) / max];
    const P = data.map((_, i) => pt(i));
    let d = `M${P[0][0]} ${P[0][1]}`;
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    const line = $('.results__line', svg);
    line.setAttribute('d', d);
    $('.results__area', svg).setAttribute('d', `${d} L${X1} ${Y0} L${X0} ${Y0} Z`);
    const NS = 'http://www.w3.org/2000/svg';
    const grid = $('.results__grid-lines', svg);
    [0, 0.25, 0.5, 0.75, 1].forEach((f) => { const y = Y0 - (Y0 - Y1) * f; const l = document.createElementNS(NS, 'line'); l.setAttribute('x1', X0); l.setAttribute('x2', X1); l.setAttribute('y1', y); l.setAttribute('y2', y); grid.appendChild(l); });
    [0, 4, 8, 12].forEach((w) => { const t = document.createElementNS(NS, 'text'); t.setAttribute('x', pt(w)[0]); t.setAttribute('y', Y0 + 26); t.setAttribute('text-anchor', 'middle'); t.textContent = `WK ${w}`; grid.appendChild(t); });
    const marks = [
      { w: 2, label: 'First winning hook' },
      { w: 6, label: 'Cost per lead halves' },
      { w: 9, label: 'Scaled to 4 channels' },
      { w: 12, label: 'Revenue +186%' },
    ];
    const mg = $('.results__marks', svg);
    const markEls = marks.map((m) => {
      const [x, y] = pt(m.w);
      const g = document.createElementNS(NS, 'g');
      const above = m.w !== 12;
      const lx = Math.min(x, X1 - 6);
      g.innerHTML = `<line x1="${x}" y1="${y}" x2="${x}" y2="${above ? y - 46 : y + 46}" stroke="rgba(243,241,250,.25)" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="5" fill="#0a0812" stroke="#f3f1fa" stroke-width="2"/><text class="mk-label" x="${lx}" y="${above ? y - 54 : y + 62}" text-anchor="${m.w === 12 ? 'end' : 'middle'}">${m.label}</text>`;
      mg.appendChild(g);
      return { g, x };
    });
    const clip = $('.results__clip', svg), head = $('.results__head', svg);
    const len = line.getTotalLength();
    const samples = Array.from({ length: 241 }, (_, i) => line.getPointAtLength((len * i) / 240));
    const yAt = (x) => { let best = samples[0]; for (const s of samples) if (Math.abs(s.x - x) < Math.abs(best.x - x)) best = s; return best.y; };
    const stats = $$('.results__stats b', sec).map((el) => ({ el, to: parseFloat(el.dataset.to), dec: +el.dataset.dec || 0, pre: el.dataset.prefix || '', suf: el.dataset.suffix || '' }));
    const draw = (p) => {
      const x = X0 + (X1 - X0) * p;
      clip.setAttribute('width', x + 8);
      head.setAttribute('cx', x); head.setAttribute('cy', yAt(x));
      head.style.opacity = p > 0.002 && p < 0.999 ? 1 : 0;
      markEls.forEach((m) => {
        const on = x >= m.x - 1;
        if (m.on !== on) { m.on = on; gsap.to(m.g, { opacity: on ? 1 : 0, y: on ? 0 : 8, duration: 0.45, ease: 'power2.out' }); }
      });
      stats.forEach((s) => { const v = s.to * p; s.el.textContent = `${s.to < 0 && v < 0 ? '−' : s.pre}${Math.abs(v).toFixed(s.dec)}${s.suf}`; });
    };
    markEls.forEach((m) => gsap.set(m.g, { opacity: 0, y: 8 }));
    if (reduce) { draw(1); return; }
    draw(0);
    const state = { p: 0 };
    gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=150%', pin: true, scrub: 0.6 } })
      .to(state, { p: 1, duration: 1, ease: 'none', onUpdate: () => draw(state.p) })
      .to({}, { duration: 0.2 });
  }

  /* -------------------------------------------------------
     07 Fly through the work: cards float in a spiral down a
     fogged tunnel; the camera travels with the scroll.
     ------------------------------------------------------- */
  function setupTunnel() {
    const sec = $('[data-tunnel]');
    if (!sec) return;
    const host = $('.tunnel__canvas', sec);
    let renderer;
    try { if (!THREE) throw 0; renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); }
    catch (e) { return; }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0812, 500, 2600);
    const camera = new THREE.PerspectiveCamera(55, 1, 1, 5000);

    const WORK = [
      ['DTC skincare', 'Brand + paid social', '+186%', 'revenue in 90 days'],
      ['Fintech app', 'Launch campaign', '3.2×', 'return on ad spend'],
      ['B2B SaaS', 'Rebrand + website', '−41%', 'cost per lead'],
      ['Coffee roaster', 'Social & content', '2.4M', 'organic views'],
      ['Fashion label', 'Video & motion', '+68%', 'add-to-cart rate'],
      ['Health clinic', 'SEO', '#1', 'for 40 local searches'],
      ['Travel startup', 'Performance media', '5.1×', 'ROAS at scale'],
      ['Edtech platform', 'Web & CRO', '+92%', 'sign-up rate'],
    ];
    const HUES = [['#22e4f2', '#4f9cf7'], ['#4f9cf7', '#8b5cf6'], ['#8b5cf6', '#d946ef'], ['#22e4f2', '#8b5cf6'], ['#d946ef', '#4f9cf7']];
    const N = narrow() ? 10 : 16, GAP = 420;
    const total = $('.tunnel__total', sec), count = $('.tunnel__count', sec);
    total.textContent = String(N).padStart(2, '0');
    const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
    const cardTexture = (i) => {
      const [name, kind, metric, label] = WORK[i % WORK.length];
      const [c1, c2] = HUES[i % HUES.length];
      const c = document.createElement('canvas'); c.width = 512; c.height = 640;
      const g = c.getContext('2d');
      rr(g, 0, 0, 512, 640, 34); g.fillStyle = '#120f1c'; g.fill();
      g.save(); rr(g, 16, 16, 480, 330, 24); g.clip();
      const grd = g.createLinearGradient(16, 16, 496, 346); grd.addColorStop(0, c1); grd.addColorStop(1, c2);
      g.fillStyle = grd; g.fillRect(16, 16, 480, 330);
      g.globalAlpha = 0.18; g.strokeStyle = '#fff'; g.lineWidth = 2;
      for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(380, 260, 40 + k * 36, 0, Math.PI * 2); g.stroke(); }
      g.globalAlpha = 1; g.fillStyle = '#fff'; g.font = '700 104px "Inter Tight", Arial, sans-serif'; g.fillText(metric, 40, 300);
      g.restore();
      g.fillStyle = 'rgba(243,241,250,.55)'; g.font = '500 20px "JetBrains Mono", monospace'; g.fillText(`${String(i + 1).padStart(2, '0')} · ${kind.toUpperCase()}`, 40, 400);
      g.fillStyle = '#f3f1fa'; g.font = '600 46px "Inter Tight", Arial, sans-serif'; g.fillText(name, 40, 466);
      g.fillStyle = 'rgba(199,195,216,.85)'; g.font = '400 26px "Inter Tight", Arial, sans-serif'; g.fillText(label, 40, 512);
      g.fillStyle = 'rgba(243,241,250,.35)'; g.font = '500 16px "JetBrains Mono", monospace'; g.fillText('SAMPLE', 40, 596);
      const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
    };
    const endTexture = () => {
      const c = document.createElement('canvas'); c.width = 1400; c.height = 520;
      const g = c.getContext('2d');
      const grd = g.createLinearGradient(0, 0, 1400, 0); grd.addColorStop(0, '#22e4f2'); grd.addColorStop(0.4, '#4f9cf7'); grd.addColorStop(0.7, '#8b5cf6'); grd.addColorStop(1, '#d946ef');
      g.fillStyle = grd; g.font = '700 220px "Inter Tight", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('Your brand,', 700, 160); g.fillText('next.', 700, 380);
      return new THREE.CanvasTexture(c);
    };
    const cards = [];
    const geo = new THREE.PlaneGeometry(256, 320);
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
    for (let i = 0; i < N; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: cardTexture(i), transparent: true, side: THREE.DoubleSide }));
      cards.push(m); scene.add(m);
    }
    const endPlane = new THREE.Mesh(new THREE.PlaneGeometry(700, 260), new THREE.MeshBasicMaterial({ map: endTexture(), transparent: true, fog: false }));
    scene.add(endPlane);
    // Dust along the tunnel
    const DN = 1800, dpos = new Float32Array(DN * 3);
    for (let i = 0; i < DN; i++) dpos.set([(Math.random() - 0.5) * 1800, (Math.random() - 0.5) * 1100, 600 - Math.random() * (N * GAP + 800)], i * 3);
    const dgeo = new THREE.BufferGeometry(); dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
    scene.add(new THREE.Points(dgeo, new THREE.PointsMaterial({ color: 0x8a7bff, size: 2.2, transparent: true, opacity: 0.55, depthWrite: false })));
    place();

    const zStart = 620, zEnd = -(N - 1) * GAP - 300;
    let target = 0, p = 0;
    const size = () => {
      const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      place();
    };
    size();
    ST.addEventListener('refreshInit', size);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    sec.addEventListener('pointermove', (e) => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; });
    let visible = false;
    watch(sec, (v) => (visible = v));
    const end = $('.tunnel__end', sec);
    let endShown = false, last = -1;
    const frame = () => {
      requestAnimationFrame(frame);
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
    if (reduce) { target = p = 1; return; }
    ST.create({ trigger: sec, start: 'top top', end: '+=400%', pin: true, onUpdate: (self) => (target = self.progress) });
  }

  /* -------------------------------------------------------
     Dock: jump between variants, shows where you are
     ------------------------------------------------------- */
  function setupDock() {
    const dock = $('.lab-dock');
    if (!dock) return;
    const links = $$('a', dock);
    const hero = $('.lab-hero');
    ST.create({ trigger: hero, start: 'bottom 40%', onToggle: (s) => dock.classList.toggle('is-shown', s.isActive), end: () => document.documentElement.scrollHeight });
    links.forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      const spec = document.getElementById(id);
      if (!spec) return;
      const next = spec.nextElementSibling; // a pinned demo sits inside GSAP's pin-spacer
      const demo = next && (next.classList.contains('lab-demo') || next.classList.contains('pin-spacer')) ? next : spec;
      ST.create({
        trigger: spec, endTrigger: demo, start: 'top 55%', end: 'bottom 45%',
        onToggle: (s) => s.isActive && links.forEach((l) => l.classList.toggle('is-active', l === a)),
      });
    });
  }

  // Build in page order so pins measure correctly
  setupFly();
  setupStory3D();
  setupChapters();
  setupStatement();
  setupLetters();
  setupResults();
  setupTunnel();
  setupDock();
  const refresh = () => ST.refresh();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  window.addEventListener('load', refresh);
})();
