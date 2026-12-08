'use client';
/* A react-three-fiber Canvas that only mounts near the viewport and stops rendering when it is
   scrolled away, so several WebGL scenes can share a page without burning the GPU. */
import { Canvas, type CanvasProps } from '@react-three/fiber';
import { useEffect, useRef, useState, type ReactNode } from 'react';

type Props = Omit<CanvasProps, 'children'> & { className?: string; children: ReactNode; fallback?: ReactNode };

export default function LazyCanvas({ className, children, fallback = null, ...canvas }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = host.current!;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) setMounted(true); }, { rootMargin: '50% 0px' });
    const vis = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    near.observe(el); vis.observe(el);
    return () => { near.disconnect(); vis.disconnect(); };
  }, []);

  return (
    <div ref={host} className={className} aria-hidden="true">
      {mounted ? (
        <Canvas frameloop={visible ? 'always' : 'never'} {...canvas}>
          {children}
        </Canvas>
      ) : fallback}
    </div>
  );
}
