'use client';
/* Flowing topographic shader behind interior page heroes: domain-warped fBm with contour
   lines, a cursor glow and a scroll drift. */
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import LazyCanvas from './LazyCanvas';
import { reducedMotion } from './quality';
import { ScrollTrigger } from '@/lib/runtime';

const frag = /* glsl */ `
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
  vec3 accent = g < .5 ? mix(uCyan, uViolet, g * 2.) : mix(uViolet, uMagenta, g * 2. - 1.);
  vec3 col = vec3(.039, .031, .071);
  col = mix(col, accent * .8, smoothstep(.5, 1., f) * .8);
  col = mix(col, vec3(.9, .85, 1.), smoothstep(.8, 1.1, f) * .25);
  float c = abs(fract(f * 9. - uTime * .015) - .5);
  col += smoothstep(.035, 0., c) * (.05 + glow * .18) * vec3(.92, .9, 1.);
  col += accent * glow * .1;
  float vig = smoothstep(1.25, .2, length((vUv - .5) * vec2(1.4, 1.)));
  col *= mix(.35, 1., vig);
  gl_FragColor = vec4(col, 1.);
}`;

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

function Plane({ host }: { host: React.RefObject<HTMLDivElement | null> }) {
  const size = useThree((s) => s.size);
  const target = useRef(new THREE.Vector2(0.7, 0.6));
  const reduce = useMemo(reducedMotion, []);
  const uniforms = useMemo(() => ({
    uTime: { value: Math.random() * 100 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uMouse: { value: new THREE.Vector2(0.7, 0.6) },
    // Raw sRGB values on purpose: THREE.Color would convert hex to linear (three's colour
    // management), which darkens the shader compared with the original site.
    uCyan: { value: rgb('#22e4f2') },
    uViolet: { value: rgb('#8b5cf6') },
    uMagenta: { value: rgb('#d946ef') },
    uScroll: { value: 0 },
  }), []);
  uniforms.uRes.value.set(size.width, size.height);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.current.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    };
    window.addEventListener('pointermove', move);
    const st = reduce ? null : ScrollTrigger.create({
      trigger: el, start: 'top top', end: 'bottom top', scrub: true,
      onUpdate: (s) => { uniforms.uScroll.value = s.progress; },
    });
    return () => { window.removeEventListener('pointermove', move); st?.kill(); };
  }, [host, reduce, uniforms]);

  useFrame((_, dt) => {
    if (!reduce) uniforms.uTime.value += Math.min(dt, 0.05);
    uniforms.uMouse.value.lerp(target.current, 0.04);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }"
        fragmentShader={frag}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function ShaderBackdrop({ className = 'page-hero__bg' }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  return (
    <div ref={host} className={className} aria-hidden="true">
      <LazyCanvas
        className="gl-layer"
        dpr={[0.5, 0.9]}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        orthographic
        camera={{ position: [0, 0, 1] }}
      >
        <Plane host={host} />
      </LazyCanvas>
    </div>
  );
}
