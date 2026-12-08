/* =========================================================
   ADRIX — Flowing topographic shader background for page heroes.
   Domain-warped fBm with contour lines and a cursor glow.
   ========================================================= */
(() => {
  const hosts = document.querySelectorAll('[data-shader]');
  if (!hosts.length || !window.THREE) return;
  const THREE = window.THREE;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  hosts.forEach((host) => {
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false }); } catch (e) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5) * 0.6);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = {
      uTime: { value: Math.random() * 100 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.7, 0.6) },
      uCyan: { value: new THREE.Color('#22e4f2') },
      uViolet: { value: new THREE.Color('#8b5cf6') },
      uMagenta: { value: new THREE.Color('#d946ef') },
      uScroll: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: /* glsl */ `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime, uScroll;
        uniform vec2 uRes, uMouse;
        uniform vec3 uCyan, uViolet, uMagenta;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p);
          vec2 u = f * f * (3. - 2. * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
        }
        float fbm(vec2 p){
          float v = 0., a = .5;
          mat2 r = mat2(.8, -.6, .6, .8);
          for (int i = 0; i < 5; i++){ v += a * noise(p); p = r * p * 2.02; a *= .5; }
          return v;
        }
        void main(){
          vec2 asp = vec2(uRes.x / uRes.y, 1.);
          vec2 p = (vUv - .5) * asp;
          p.y -= uScroll * .4;
          float t = uTime * .05;
          vec2 q = vec2(fbm(p * 1.5 + t), fbm(p * 1.5 - t + 4.2));
          vec2 r = vec2(fbm(p * 2. + q * 2.2 + vec2(1.7, 9.2) + t * 1.3), fbm(p * 2. + q * 2.2 + vec2(8.3, 2.8) - t));
          float f = fbm(p * 1.3 + r * 1.9);
          vec2 m = (uMouse - .5) * asp;
          float glow = smoothstep(.75, 0., length(p - m));
          float g = clamp(vUv.x * .8 + q.x * .5 - .1, 0., 1.);
          vec3 uAccent = g < .5 ? mix(uCyan, uViolet, g * 2.) : mix(uViolet, uMagenta, g * 2. - 1.);
          vec3 col = vec3(.039, .031, .071);
          col = mix(col, uAccent * .8, smoothstep(.5, 1., f) * .8);
          col = mix(col, vec3(.9, .85, 1.), smoothstep(.8, 1.1, f) * .25);
          float c = abs(fract(f * 9. - uTime * .015) - .5);
          col += smoothstep(.035, 0., c) * (.05 + glow * .18) * vec3(.92, .9, 1.);
          col += uAccent * glow * .1;
          float vig = smoothstep(1.25, .2, length((vUv - .5) * vec2(1.4, 1.)));
          col *= mix(.35, 1., vig);
          gl_FragColor = vec4(col, 1.);
        }`,
    });
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

    const resize = () => {
      const r = host.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      uniforms.uRes.value.set(r.width, r.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const target = new THREE.Vector2(0.7, 0.6);
    window.addEventListener('pointermove', (e) => {
      const r = host.getBoundingClientRect();
      target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    });

    let visible = true;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(host);
    if (window.gsap && window.ScrollTrigger && !reduce) {
      window.gsap.to(uniforms.uScroll, { value: 1, ease: 'none', scrollTrigger: { trigger: host, start: 'top top', end: 'bottom top', scrub: true } });
    }
    const clock = new THREE.Clock();
    const loop = () => {
      requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!reduce) uniforms.uTime.value += dt;
      uniforms.uMouse.value.lerp(target, 0.04);
      renderer.render(scene, camera);
    };
    loop();
  });
})();
