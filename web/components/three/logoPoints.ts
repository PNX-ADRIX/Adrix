'use client';
import { LOGO_GRADIENT, LOGO_PATHS, LOGO_VIEWBOX } from '@/lib/brand';

const [VX, VY, VW, VH] = LOGO_VIEWBOX.split(' ').map(Number);
export const LOGO_ASPECT = VH / VW; // height / width

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** Logo gradient colour at a point in SVG user space (same linearGradient as the artwork). */
export function logoColor(x: number, y: number) {
  const g = LOGO_GRADIENT;
  const dx = g.x2 - g.x1, dy = g.y2 - g.y1;
  const t = Math.min(1, Math.max(0, ((x - g.x1) * dx + (y - g.y1) * dy) / (dx * dx + dy * dy)));
  const s = g.stops;
  let i = 0;
  while (i < s.length - 2 && t > s[i + 1][0]) i++;
  const [o0, c0] = s[i];
  const [o1, c1] = s[i + 1];
  const k = (t - o0) / (o1 - o0 || 1);
  const a = hexToRgb(c0), b = hexToRgb(c1);
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

/**
 * Sample `count` points inside the logo shapes. Returns positions in logo units
 * (width 1, centred on 0, y up), a per-point thickness offset in `z`, and gradient colours.
 * `onlyA` keeps just the three pieces of the A mark.
 */
export function sampleLogo(count: number, { onlyA = false, res = 1400 } = {}) {
  const paths = onlyA ? LOGO_PATHS.slice(0, 3) : LOGO_PATHS;
  const minX = onlyA ? 4.4 : VX, w = onlyA ? 240 : VW;
  const scale = res / w;
  const cw = res, ch = Math.ceil(VH * scale);
  const c = document.createElement('canvas');
  c.width = cw; c.height = ch;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.setTransform(scale, 0, 0, scale, -minX * scale, -VY * scale);
  ctx.fillStyle = '#fff';
  paths.forEach((d) => ctx.fill(new Path2D(d), 'evenodd'));
  const data = ctx.getImageData(0, 0, cw, ch).data;
  const filled: number[] = [];
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (data[(y * cw + x) * 4 + 3] > 128) filled.push(x, y);
  const n = filled.length / 2;
  const pos = new Float32Array(count * 4);
  const col = new Float32Array(count * 3);
  const aspect = ch / cw;
  for (let i = 0; i < count; i++) {
    const k = (Math.random() * n) | 0;
    const px = filled[k * 2] + Math.random();
    const py = filled[k * 2 + 1] + Math.random();
    pos[i * 4] = px / cw - 0.5;
    pos[i * 4 + 1] = (0.5 - py / ch) * aspect;
    pos[i * 4 + 2] = (Math.random() - 0.5) * 0.035 * (Math.random() < 0.85 ? 1 : 3);
    pos[i * 4 + 3] = Math.random();
    const [r, g, b] = logoColor(px / scale + minX, py / scale + VY);
    col.set([r, g, b], i * 3);
  }
  return { pos, col, aspect };
}
