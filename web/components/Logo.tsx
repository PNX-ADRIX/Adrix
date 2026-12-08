import { useId } from 'react';
import { LOGO_GRADIENT, LOGO_PATHS, LOGO_VIEWBOX } from '@/lib/brand';

/** The traced Adrix logo as inline SVG; each instance gets its own gradient id. */
export default function Logo({ className }: { className?: string }) {
  const id = `lg-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const g = LOGO_GRADIENT;
  return (
    <svg viewBox={LOGO_VIEWBOX} fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2}>
          {g.stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        {LOGO_PATHS.map((d) => <path key={d.slice(0, 24)} fillRule="evenodd" d={d} />)}
      </g>
    </svg>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18 18 6M18 6H8.5M18 6v9.5" />
    </svg>
  );
}
