'use client';
// Rough device tier so the heavy scenes scale down on phones and weak GPUs.
export type Tier = 'high' | 'mid' | 'low';

export function getTier(): Tier {
  if (typeof window === 'undefined') return 'mid';
  const nav = navigator as Navigator & { deviceMemory?: number };
  const coarse = matchMedia('(pointer: coarse)').matches;
  const cores = nav.hardwareConcurrency || 4;
  const mem = nav.deviceMemory || 8;
  const small = Math.min(screen.width, screen.height) < 500;
  if ((coarse && small) || cores <= 4 || mem <= 4) return 'low';
  if (coarse || cores <= 8) return 'mid';
  return 'high';
}

export function hasWebGL2() {
  if (typeof document === 'undefined') return false;
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

export const reducedMotion = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
