/* =========================================================
   ADRIX — Hero particles: thousands of points assemble into
   the Adrix logo, drift, repel from the cursor and scatter on scroll.
   Requires three.js (r149 UMD) + GSAP.
   ========================================================= */
(() => {
  const host = document.querySelector('[data-particles]');
  if (!host || !window.THREE) return;
  const THREE = window.THREE;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const word = host.dataset.particles || 'Adrix';

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return; }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
  camera.position.z = 10;

  const uniforms = {
    uTime: { value: 0 },
    uProgress: { value: reduce ? 1 : 0 },
    uScatter: { value: 0 },
    uMouse: { value: new THREE.Vector2(99999, 99999) },
    uPixel: { value: dpr },
    uRadius: { value: 150 },
    uWidth: { value: 1 },
    uCyan: { value: new THREE.Color('#22e4f2') },
    uViolet: { value: new THREE.Color('#8b5cf6') },
    uMagenta: { value: new THREE.Color('#d946ef') },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      attribute vec3 aTarget;
      attribute vec3 aRandom;
      attribute float aSeed;
      attribute float aSize;
      uniform float uTime, uProgress, uScatter, uPixel, uRadius, uWidth;
      uniform vec2 uMouse;
      varying float vAlpha;
      varying float vGrad;
      varying float vHeat;
      varying float vSeed;
      float ease(float t){ return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.) / 2.; }
      void main(){
        float delay = aSeed * .45;
        float p = ease(clamp((uProgress - delay) / .55, 0., 1.));
        vec3 pos = mix(aRandom, aTarget, p);
        // curl-ish idle drift
        pos.x += sin(uTime * .9 + aSeed * 31.) * 1.6 + sin(uTime * .35 + aTarget.y * .01) * 2.;
        pos.y += cos(uTime * .8 + aSeed * 47.) * 1.6;
        // scatter as the hero scrolls away
        vec3 dir = normalize(aRandom - aTarget + vec3(.001));
        pos += dir * uScatter * (220. + aSeed * 520.);
        pos.y += uScatter * aSeed * 180.;
        // cursor repulsion
        vec2 d = pos.xy - uMouse;
        float dist = length(d);
        float f = smoothstep(uRadius, 0., dist);
        pos.xy += normalize(d + .0001) * f * uRadius * .6;
        vHeat = f;
        vGrad = clamp(aTarget.x / uWidth + .5 - (aTarget.y / uWidth) * .35, 0., 1.);
        vSeed = aSeed;
        vAlpha = mix(.18, 1., p) * (1. - uScatter * .8) * (aSize < 1.6 ? .45 : 1.);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
        gl_PointSize = aSize * uPixel * (1. + f * 1.4);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uCyan, uViolet, uMagenta;
      varying float vAlpha;
      varying float vGrad;
      varying float vHeat;
      varying float vSeed;
      void main(){
        vec2 c = gl_PointCoord - .5;
        float d = length(c);
        if (d > .5) discard;
        float a = smoothstep(.5, .05, d);
        vec3 base = vGrad < .55 ? mix(uCyan, uViolet, vGrad / .55) : mix(uViolet, uMagenta, (vGrad - .55) / .45);
        float white = clamp(vHeat * .8 + step(.9, vSeed) * .55, 0., 1.);
        gl_FragColor = vec4(mix(base, vec3(1.), white), a * vAlpha);
      }`,
  });

  let points = null;
  let W = 0;
  let H = 0;

  function sample(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    const mobile = w < 760;
    const fontFamily = 'Poppins, "Inter Tight", Arial, sans-serif';
    let fs = 100;
    ctx.font = `600 ${fs}px ${fontFamily}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${-fs * 0.03}px`;
    const mw = ctx.measureText(word).width;
    const tablet = !mobile && w < 1100;
    fs = Math.min((w * (mobile ? 0.86 : 0.74)) / (mw / 100), h * (mobile ? 0.2 : tablet ? 0.26 : 0.38));
    ctx.font = `600 ${fs}px ${fontFamily}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${-fs * 0.03}px`;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const cy = h * (mobile ? 0.2 : tablet ? 0.25 : 0.34);
    const logo = window.__adrixLogo;
    if (logo && window.Path2D) {
      // Draw the exact Adrix logo (traced paths from js/main.js) instead of typeset text
      const [vx, vy, vw, vh] = logo.viewBox.split(' ').map(Number);
      const lw = Math.min(w * (mobile ? 0.86 : 0.74), (h * (mobile ? 0.15 : tablet ? 0.2 : 0.29) * vw) / vh);
      const k = lw / vw;
      ctx.save();
      ctx.translate(w / 2 - lw / 2, cy - (vh * k) / 2);
      ctx.scale(k, k);
      ctx.translate(-vx, -vy);
      logo.paths.forEach((d) => ctx.fill(new Path2D(d), 'evenodd'));
      ctx.restore();
    } else {
      ctx.fillText(word, w / 2, cy);
    }
    const data = ctx.getImageData(0, 0, w, h).data;
    const pts = [];
    const stepPx = 2;
    for (let y = 0; y < h; y += stepPx) {
      for (let x = 0; x < w; x += stepPx) {
        if (data[(y * w + x) * 4 + 3] > 128) pts.push(x, y);
      }
    }
    return pts;
  }

  function build() {
    const rect = host.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    renderer.setSize(W, H, false);
    camera.left = -W / 2; camera.right = W / 2; camera.top = H / 2; camera.bottom = -H / 2;
    camera.updateProjectionMatrix();

    const raw = sample(W, H);
    const candidates = raw.length / 2;
    const mobile = W < 760;
    const textCount = Math.min(candidates, mobile ? 4200 : 11000);
    const dustCount = mobile ? 500 : 1400;
    const total = textCount + dustCount;

    const target = new Float32Array(total * 3);
    const random = new Float32Array(total * 3);
    const seed = new Float32Array(total);
    const size = new Float32Array(total);
    const R = Math.max(W, H) * 0.75;

    for (let i = 0; i < total; i++) {
      let tx, ty, tz;
      if (i < textCount) {
        const k = (Math.random() * candidates) | 0;
        tx = raw[k * 2] - W / 2 + (Math.random() - 0.5) * 1.5;
        ty = H / 2 - raw[k * 2 + 1] + (Math.random() - 0.5) * 1.5;
        tz = 0;
        size[i] = (mobile ? 1.7 : 2.0) + Math.random() * 1.4;
      } else {
        tx = (Math.random() - 0.5) * W * 1.1;
        ty = (Math.random() - 0.5) * H * 1.1;
        tz = 0;
        size[i] = 0.8 + Math.random() * 0.7;
      }
      target.set([tx, ty, tz], i * 3);
      const a = Math.random() * Math.PI * 2;
      const r = R * (0.4 + Math.random() * 0.8);
      random.set([Math.cos(a) * r, Math.sin(a) * r * 0.8, (Math.random() - 0.5) * 400], i * 3);
      seed[i] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(target.slice(), 3));
    geo.setAttribute('aTarget', new THREE.BufferAttribute(target, 3));
    geo.setAttribute('aRandom', new THREE.BufferAttribute(random, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));

    if (points) { scene.remove(points); points.geometry.dispose(); }
    points = new THREE.Points(geo, material);
    points.frustumCulled = false;
    scene.add(points);
    uniforms.uRadius.value = mobile ? 90 : 150;
    uniforms.uWidth.value = W;
  }

  // Mouse (smoothed)
  const mouse = { x: 99999, y: 99999, tx: 99999, ty: 99999 };
  window.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    mouse.tx = e.clientX - r.left - W / 2;
    mouse.ty = H / 2 - (e.clientY - r.top);
    if (mouse.x > 9999) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
  });
  host.addEventListener('pointerleave', () => { mouse.tx = 99999; mouse.ty = 99999; });

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(host);

  const clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible || !points) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reduce) uniforms.uTime.value += dt;
    if (mouse.tx > 9999) { mouse.x = 99999; mouse.y = 99999; } else {
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
    }
    uniforms.uMouse.value.set(mouse.x, mouse.y);
    renderer.render(scene, camera);
  }

  const start = () => {
    if (reduce || !window.gsap) { uniforms.uProgress.value = 1; return; }
    window.gsap.to(uniforms.uProgress, { value: 1, duration: 3.2, ease: 'power2.out' });
  };

  const fontReady = document.fonts ? document.fonts.load('600 100px Poppins').catch(() => {}) : Promise.resolve();
  Promise.race([fontReady, new Promise((r) => setTimeout(r, 1500))]).then(() => {
    build();
    frame();
    if (window.__adrixEntered) start(); else document.addEventListener('adrix:enter', start, { once: true });

    if (window.gsap && window.ScrollTrigger && !reduce) {
      window.gsap.to(uniforms.uScatter, {
        value: 1, ease: 'none',
        scrollTrigger: { trigger: host.closest('section') || host, start: 'top top', end: 'bottom top', scrub: true },
      });
    }
    let lastW = W;
    let t;
    window.addEventListener('resize', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const w = Math.round(host.getBoundingClientRect().width);
        if (Math.abs(w - lastW) > 40) { lastW = w; build(); }
        else { const r = host.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); }
      }, 200);
    });
  });
})();
