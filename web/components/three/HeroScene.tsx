'use client';
/* Home hero: up to 262k GPU-simulated particles (GPGPU / FBO ping-pong) that drift as a
   nebula, assemble into the Adrix logo when the page enters, scatter from the cursor and
   tear away into a stream as you scroll. Bloom, film grain and a touch of chromatic
   aberration finish it. Quality scales with the device tier. */
import { useFrame, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { Bloom, ChromaticAberration, EffectComposer, Noise, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { GPUComputationRenderer, type Variable } from 'three/examples/jsm/misc/GPUComputationRenderer.js';
import LazyCanvas from './LazyCanvas';
import { NOISE } from './glsl';
import { sampleLogo } from './logoPoints';
import { getTier, hasWebGL2, reducedMotion, type Tier } from './quality';
import { gsap, rt, ScrollTrigger } from '@/lib/runtime';

const SIZES: Record<Tier, number> = { high: 512, mid: 384, low: 256 };
const DOWN: Record<Tier, Tier | null> = { high: 'mid', mid: 'low', low: null };
const FOV = 35;
const CAM_Z = 10;

const velocityShader = /* glsl */ `
uniform sampler2D tTarget;
uniform float uTime, uDelta, uAssemble, uScatter, uScale, uMouseForce, uMouseRadius;
uniform vec2 uOffset;
uniform vec3 uMouse;
${NOISE}
void main(){
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  vec3 pos = texture2D(texturePosition, uv).xyz;
  vec3 vel = texture2D(textureVelocity, uv).xyz;
  vec4 tg = texture2D(tTarget, uv);
  float seed = tg.w;
  vec3 target = vec3(tg.xy * uScale + uOffset, tg.z * uScale);

  float hold = uAssemble * (1.0 - uScatter);
  vec3 flow = curl(pos * 0.28 + vec3(0.0, 0.0, uTime * 0.06 + seed * 0.4));
  vec3 acc = (target - pos) * (7.5 * hold);                          // spring to the logo
  acc += flow * mix(1.6, 0.05, hold);                                  // nebula drift / idle shimmer
  acc += (flow * 3.0 + vec3(0.0, 1.2 + seed * 1.6, 1.6 + seed)) * uScatter; // tear-away stream

  vec3 d = pos - uMouse;
  float r = length(d.xy);
  float push = uMouseForce * smoothstep(uMouseRadius, 0.0, r);
  acc += normalize(vec3(d.xy, 0.25 + seed * 0.5) + 1e-5) * push * 60.0;

  vel += acc * uDelta;
  vel *= exp(-uDelta * mix(1.2, 4.2, hold));
  gl_FragColor = vec4(vel, 1.0);
}`;

const positionShader = /* glsl */ `
uniform float uDelta;
void main(){
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  vec4 pos = texture2D(texturePosition, uv);
  vec3 vel = texture2D(textureVelocity, uv).xyz;
  pos.xyz += vel * uDelta;
  gl_FragColor = pos;
}`;

const pointsVertex = /* glsl */ `
attribute vec2 reference;
attribute vec3 aColor;
attribute float aSeed;
uniform sampler2D tPos;
uniform sampler2D tVel;
uniform float uSize, uScatter, uAssemble, uGain;
varying vec3 vColor;
varying float vAlpha;
void main(){
  vec3 p = texture2D(tPos, reference).xyz;
  vec3 v = texture2D(tVel, reference).xyz;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float speed = length(v);
  gl_PointSize = uSize * (0.55 + aSeed * 0.9) / -mv.z;
  vec3 haze = mix(vec3(0.32, 0.3, 0.6), aColor, 0.6);
  vColor = mix(haze, aColor, uAssemble);
  vColor = mix(vColor, vec3(1.0, 0.97, 1.0), clamp(speed * 0.12, 0.0, 0.7));
  vAlpha = (0.1 + 0.9 * uAssemble) * (1.0 - uScatter * 0.75) * (0.55 + aSeed * 0.45) * uGain;
}`;

const pointsFragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor * a, a * vAlpha);
}`;

function Particles({ tier, host }: { tier: Tier; host: HTMLElement }) {
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const reduce = useMemo(reducedMotion, []);
  const SIZE = SIZES[tier];
  const COUNT = SIZE * SIZE;
  const group = useRef<THREE.Group>(null);

  const state = useMemo(() => ({
    assemble: { v: reduce ? 1 : 0 },
    scatter: { v: 0 },
    mouse: new THREE.Vector3(99, 99, 0),
    mouseNdc: new THREE.Vector2(0, 0),
    mouseForce: 0,
    lastMove: 0,
  }), [reduce]);

  // Logo targets, colours and the GPU simulation
  const sim = useMemo(() => {
    const logo = sampleLogo(COUNT);
    const gpu = new GPUComputationRenderer(SIZE, SIZE, gl);
    if (!gl.extensions.has('EXT_color_buffer_float')) gpu.setDataType(THREE.HalfFloatType);
    const pos0 = gpu.createTexture();
    const vel0 = gpu.createTexture();
    const p = pos0.image.data as unknown as Float32Array;
    for (let i = 0; i < COUNT; i++) {
      if (reduce) { p.set([logo.pos[i * 4] * 6, logo.pos[i * 4 + 1] * 6, logo.pos[i * 4 + 2] * 6, 1], i * 4); continue; }
      // start as a wide, deep nebula
      const r = 3 + Math.random() * 5;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      p.set([r * Math.sin(ph) * Math.cos(th) * 1.6, r * Math.sin(ph) * Math.sin(th) * 0.8, r * Math.cos(ph) - 4, 1], i * 4);
    }
    const target = new THREE.DataTexture(logo.pos, SIZE, SIZE, THREE.RGBAFormat, THREE.FloatType);
    target.needsUpdate = true;
    const velVar = gpu.addVariable('textureVelocity', velocityShader, vel0);
    const posVar = gpu.addVariable('texturePosition', positionShader, pos0);
    gpu.setVariableDependencies(velVar, [posVar, velVar]);
    gpu.setVariableDependencies(posVar, [posVar, velVar]);
    Object.assign(velVar.material.uniforms, {
      tTarget: { value: target }, uTime: { value: 0 }, uDelta: { value: 0 }, uAssemble: { value: 0 },
      uScatter: { value: 0 }, uScale: { value: 6 }, uOffset: { value: new THREE.Vector2() },
      uMouse: { value: new THREE.Vector3(99, 99, 0) }, uMouseForce: { value: 0 }, uMouseRadius: { value: 0.8 },
    });
    Object.assign(posVar.material.uniforms, { uDelta: { value: 0 } });
    const err = gpu.init();
    if (err) console.error('[Adrix] particle simulation failed:', err);

    const geo = new THREE.BufferGeometry();
    const refs = new Float32Array(COUNT * 2);
    const seeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      refs[i * 2] = ((i % SIZE) + 0.5) / SIZE;
      refs[i * 2 + 1] = (Math.floor(i / SIZE) + 0.5) / SIZE;
      seeds[i] = logo.pos[i * 4 + 3];
    }
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3));
    geo.setAttribute('reference', new THREE.BufferAttribute(refs, 2));
    geo.setAttribute('aColor', new THREE.BufferAttribute(logo.col, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { tPos: { value: null }, tVel: { value: null }, uSize: { value: 30 }, uScatter: { value: 0 }, uAssemble: { value: 0 }, uGain: { value: Math.min(1, Math.pow(65536 / COUNT, 0.7)) * 0.62 } },
      vertexShader: pointsVertex,
      fragmentShader: pointsFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { gpu, velVar: velVar as Variable, posVar: posVar as Variable, geo, mat, target };
  }, [gl, COUNT, SIZE, reduce]);

  useEffect(() => () => { sim.gpu.dispose(); sim.geo.dispose(); sim.mat.dispose(); sim.target.dispose(); }, [sim]);

  // Layout: logo width/position follow the old 2D hero (centre at 34% from the top on desktop)
  const layout = useMemo(() => {
    const w = size.width, h = size.height;
    const mobile = w < 700, tablet = w < 1100;
    const worldH = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const perPx = worldH / h;
    const lw = Math.min(w * (mobile ? 0.86 : 0.74), (h * (mobile ? 0.15 : tablet ? 0.2 : 0.29)) / 0.28);
    const cy = h * (mobile ? 0.2 : tablet ? 0.26 : 0.34);
    return { scale: lw * perPx, offsetY: (h / 2 - cy) * perPx, perPx };
  }, [size]);

  useEffect(() => {
    const u = sim.velVar.material.uniforms;
    u.uScale.value = layout.scale;
    u.uOffset.value.set(0, layout.offsetY);
    u.uMouseRadius.value = layout.scale * 0.09;
    sim.mat.uniforms.uSize.value = (tier === 'low' ? 36 : tier === 'mid' ? 30 : 26) * Math.min(gl.getPixelRatio(), 2) * (size.height / 900);
  }, [layout, sim, tier, gl, size]);

  // Assemble on enter, scatter on scroll, cursor tracking
  useEffect(() => {
    const assemble = () => {
      if (reduce) return;
      gsap.to(state.assemble, { v: 1, duration: 3.2, ease: 'power2.inOut', delay: 0.15 });
    };
    if (rt.entered) assemble(); else document.addEventListener('adrix:enter', assemble, { once: true });
    const section = host.closest('section') || host;
    const st = reduce ? null : ScrollTrigger.create({
      trigger: section, start: 'top top', end: 'bottom top', scrub: 0.6,
      onUpdate: (s) => { state.scatter.v = s.progress; },
    });
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      state.mouseNdc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      state.lastMove = performance.now();
    };
    window.addEventListener('pointermove', move);
    return () => { document.removeEventListener('adrix:enter', assemble); st?.kill(); window.removeEventListener('pointermove', move); };
  }, [host, reduce, state]);

  const ray = useMemo(() => new THREE.Raycaster(), []);
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);

  useFrame((three, delta) => {
    const dt = Math.min(delta, 1 / 20);
    const t = three.clock.elapsedTime;
    const u = sim.velVar.material.uniforms;
    // cursor → world point on the logo plane; force fades out when the pointer rests
    ray.setFromCamera(state.mouseNdc, camera);
    ray.ray.intersectPlane(plane, state.mouse);
    const active = performance.now() - state.lastMove < 140 ? 1 : 0;
    state.mouseForce += (active - state.mouseForce) * (active ? 0.25 : 0.06);
    u.uMouse.value.copy(state.mouse);
    u.uMouseForce.value = reduce ? 0 : state.mouseForce;
    u.uTime.value = t;
    u.uDelta.value = dt;
    u.uAssemble.value = state.assemble.v;
    u.uScatter.value = state.scatter.v;
    sim.posVar.material.uniforms.uDelta.value = dt;
    sim.gpu.compute();
    sim.mat.uniforms.tPos.value = sim.gpu.getCurrentRenderTarget(sim.posVar).texture;
    sim.mat.uniforms.tVel.value = sim.gpu.getCurrentRenderTarget(sim.velVar).texture;
    sim.mat.uniforms.uScatter.value = state.scatter.v;
    sim.mat.uniforms.uAssemble.value = state.assemble.v;
    // camera: gentle parallax + dolly through the stream on scroll
    const s = state.scatter.v;
    camera.position.x += (state.mouseNdc.x * 0.35 - camera.position.x) * 0.04;
    camera.position.y += (state.mouseNdc.y * 0.2 - camera.position.y) * 0.04;
    camera.position.z = CAM_Z - s * 3.2;
    camera.lookAt(camera.position.x * 0.6, camera.position.y * 0.6 + s * 0.8, 0);
    if (group.current) group.current.rotation.z = Math.sin(t * 0.1) * 0.01;
  });

  return (
    <group ref={group}>
      <points geometry={sim.geo} material={sim.mat} frustumCulled={false} />
    </group>
  );
}

function Effects({ tier }: { tier: Tier }) {
  const offset = useMemo(() => new THREE.Vector2(0.00035, 0.00025), []);
  if (tier === 'low') return null;
  return (
    <EffectComposer multisampling={0}>
      <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.2} luminanceSmoothing={0.35} radius={0.7} />
      <ChromaticAberration offset={offset} radialModulation modulationOffset={0.6} blendFunction={BlendFunction.NORMAL} />
      <Noise opacity={0.045} blendFunction={BlendFunction.OVERLAY} />
      <Vignette offset={0.25} darkness={0.75} />
    </EffectComposer>
  );
}

export default function HeroScene() {
  const host = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<Tier | null>(null);
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => { setTier(hasWebGL2() ? getTier() : null); setEl(host.current); }, []);

  return (
    <div ref={host} className="hero__canvas" aria-hidden="true">
      {tier && el && (
        <LazyCanvas
          className="gl-layer"
          dpr={tier === 'high' ? [1, 1.75] : [1, 1.25]}
          gl={{ antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false }}
          camera={{ fov: FOV, position: [0, 0, CAM_Z], near: 0.1, far: 100 }}
        >
          <color attach="background" args={['#0a0812']} />
          {/* drop a quality tier if the GPU can't hold the frame rate */}
          <PerformanceMonitor flipflops={1} onDecline={() => setTier((t) => (t && DOWN[t]) || t)} />
          <Particles tier={tier} host={el} />
          <Effects tier={tier} />
        </LazyCanvas>
      )}
    </div>
  );
}
