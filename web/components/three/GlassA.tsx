'use client';
/* The Adrix "A" mark extruded into refractive glass for the closing call-to-action.
   Lit by procedural light-formers (no HDR download), it turns with the cursor and scroll. */
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, MeshTransmissionMaterial } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import LazyCanvas from './LazyCanvas';
import { getTier, hasWebGL2, reducedMotion, type Tier } from './quality';
import { LOGO_PATHS } from '@/lib/brand';
import { ScrollTrigger } from '@/lib/runtime';
import { logoColor } from './logoPoints';

/** The three A pieces are plain polygons (M x y L … Z), so they map straight to THREE.Shapes. */
function aShapes() {
  return LOGO_PATHS.slice(0, 3).map((d) => {
    const nums = d.replace(/[MZ]/g, ' ').trim().split(/\s+/).map(Number);
    const shape = new THREE.Shape();
    for (let i = 0; i < nums.length; i += 2) {
      const x = nums[i], y = -nums[i + 1];
      if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
  });
}

function Mark({ tier, host }: { tier: Tier; host: HTMLElement }) {
  const ref = useRef<THREE.Group>(null);
  const reduce = useMemo(reducedMotion, []);
  const pointer = useRef(new THREE.Vector2());
  const progress = useRef(0);

  const geometry = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(aShapes(), {
      depth: 46, bevelEnabled: true, bevelThickness: 9, bevelSize: 5, bevelSegments: tier === 'low' ? 3 : 8, curveSegments: 1,
    });
    geo.center();
    geo.computeVertexNormals();
    const s = 3.1 / 240;
    geo.scale(s, s, s);
    return geo;
  }, [tier]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const move = (e: PointerEvent) => pointer.current.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    window.addEventListener('pointermove', move);
    const st = ScrollTrigger.create({ trigger: host.closest('section') || host, start: 'top bottom', end: 'bottom bottom', scrub: true, onUpdate: (s) => { progress.current = s.progress; } });
    return () => { window.removeEventListener('pointermove', move); st.kill(); };
  }, [host]);

  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const p = progress.current;
    const targetY = (reduce ? 0 : -0.9 + p * 0.9 + Math.sin(t * 0.25) * 0.25) + pointer.current.x * 0.45;
    const targetX = -0.12 + pointer.current.y * -0.25;
    g.rotation.y += (targetY - g.rotation.y) * Math.min(1, dt * 3);
    g.rotation.x += (targetX - g.rotation.x) * Math.min(1, dt * 3);
    const sc = 0.82 + p * 0.18;
    g.scale.setScalar(sc);
  });

  const [cyan, violet] = useMemo(() => [logoColor(10, 60), logoColor(200, 330)].map((c) => new THREE.Color(...c)), []);

  return (
    <>
      <Float speed={reduce ? 0 : 1.4} rotationIntensity={0.15} floatIntensity={0.4}>
        <group ref={ref}>
          <mesh geometry={geometry}>
            <MeshTransmissionMaterial
              samples={tier === 'high' ? 10 : 4}
              resolution={tier === 'high' ? 1024 : 512}
              thickness={0.9}
              roughness={0.04}
              transmission={1}
              ior={1.42}
              chromaticAberration={0.32}
              anisotropicBlur={0.15}
              distortion={0.25}
              distortionScale={0.4}
              temporalDistortion={reduce ? 0 : 0.12}
              clearcoat={1}
              attenuationDistance={2.2}
              attenuationColor="#c9b8ff"
              color="#f3f0ff"
              background={new THREE.Color('#0a0812')}
            />
          </mesh>
        </group>
      </Float>
      {/* soft coloured light behind the glass so the refraction has something to bend */}
      <Orb position={[-1.1, 0.7, -2.6]} scale={3.2} color={cyan} />
      <Orb position={[1.2, -0.6, -3]} scale={4} color={violet} />
      <mesh position={[0.1, 0.2, -3.6]} rotation={[0.2, 0, 0.6]}>
        <torusGeometry args={[1.9, 0.025, 16, 160]} />
        <meshBasicMaterial color="#d946ef" toneMapped={false} transparent opacity={0.7} />
      </mesh>
    </>
  );
}

const orbFrag = /* glsl */ `
uniform vec3 uColor;
varying vec2 vUv;
void main(){
  float d = length(vUv - 0.5) * 2.0;
  float a = pow(clamp(1.0 - d, 0.0, 1.0), 2.2);
  gl_FragColor = vec4(uColor * a * 1.4, a);
}`;
function Orb({ color, ...props }: { color: THREE.Color; position: [number, number, number]; scale: number }) {
  const uniforms = useMemo(() => ({ uColor: { value: color } }), [color]);
  return (
    <mesh {...props}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial uniforms={uniforms} vertexShader="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }" fragmentShader={orbFrag} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </mesh>
  );
}

/** Right of the headline on wide screens, above it (smaller) on phones. */
function Placement({ children }: { children: React.ReactNode }) {
  const vp = useThree((s) => s.viewport);
  const wide = vp.aspect > 1.2;
  return <group position={[wide ? vp.width * 0.16 : 0, wide ? 0.15 : vp.height * 0.24, 0]} scale={wide ? 0.9 : Math.min(0.85, vp.width / 4.6)}>{children}</group>;
}

export default function GlassA({ className = 'cta__glass' }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<Tier | null>(null);
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => { setTier(hasWebGL2() ? getTier() : null); setEl(host.current); }, []);

  return (
    <div ref={host} className={className} aria-hidden="true">
      {tier && el && (
        <LazyCanvas
          className="gl-layer"
          dpr={tier === 'high' ? [1, 1.75] : [1, 1.25]}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          camera={{ fov: 30, position: [0, 0, 9] }}
        >
          <color attach="background" args={['#0a0812']} />
          <Placement>
            <Mark tier={tier} host={el} />
          </Placement>
          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={3} position={[0, 3, 4]} scale={[8, 1.4, 1]} color="#ffffff" />
            <Lightformer form="rect" intensity={2.2} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color="#22e4f2" />
            <Lightformer form="rect" intensity={2.2} position={[5, -1, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color="#b944e0" />
            <Lightformer form="ring" intensity={1.5} position={[0, 0, -6]} scale={4} color="#8b5cf6" />
          </Environment>
          {tier !== 'low' && (
            <EffectComposer multisampling={0}>
              <Bloom mipmapBlur intensity={0.7} luminanceThreshold={0.55} radius={0.6} />
            </EffectComposer>
          )}
        </LazyCanvas>
      )}
    </div>
  );
}
