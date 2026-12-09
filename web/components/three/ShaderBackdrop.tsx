'use client';
/* Flowing topographic shader behind interior page heroes: domain-warped fBm with contour
   lines, a cursor glow and a scroll drift. A straight port of the original site's
   js/shader-bg.js, drawn with plain WebGL (no three.js / react-three-fiber) so it starts on the
   first frame, exactly as before. */
import { useEffect, useRef } from 'react';
import { ScrollTrigger } from '@/lib/runtime';

const VERT = `attribute vec2 aPos; varying vec2 vUv;
void main(){ vUv = aPos * .5 + .5; gl_Position = vec4(aPos, 0., 1.); }`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform float uTime, uScroll;
uniform vec2 uRes, uMouse;
const vec3 uCyan = vec3(0.133, 0.894, 0.949);    /* #22e4f2 */
const vec3 uViolet = vec3(0.545, 0.361, 0.965);  /* #8b5cf6 */
const vec3 uMagenta = vec3(0.851, 0.275, 0.937); /* #d946ef */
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
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

export default function ShaderBackdrop({ className = 'page-hero__bg' }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return; // no WebGL: the CSS background stands in
    el.appendChild(canvas);

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uScroll = gl.getUniformLocation(prog, 'uScroll');
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let time = Math.random() * 100;
    let scroll = 0;
    const mouse = { x: 0.7, y: 0.6 };
    const target = { x: 0.7, y: 0.6 };

    // Same resolution as the original: 60% of the device pixel ratio (capped at 1.5)
    const resize = () => {
      const r = el.getBoundingClientRect();
      const pr = Math.min(window.devicePixelRatio || 1, 1.5) * 0.6;
      canvas.width = Math.max(1, Math.floor(r.width * pr));
      canvas.height = Math.max(1, Math.floor(r.height * pr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, r.width, r.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = (e.clientX - r.left) / r.width;
      target.y = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener('pointermove', move);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const st = reduce ? null : ScrollTrigger.create({
      trigger: el, start: 'top top', end: 'bottom top', scrub: true,
      onUpdate: (s) => { scroll = s.progress; },
    });

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      if (!reduce) time += dt;
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;
      gl.uniform1f(uTime, time);
      gl.uniform1f(uScroll, scroll);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    loop(last);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      st?.kill();
      window.removeEventListener('pointermove', move);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    };
  }, []);

  return <div ref={host} className={className} aria-hidden="true" />;
}
