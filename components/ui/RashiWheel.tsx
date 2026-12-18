'use client';

/**
 * RashiWheel — a geometric zodiac wheel drawn from code.
 *
 * The site previously used Lucide line icons inside grey circles, which is the
 * single loudest "generated UI" signal on a page: free icons, uniform circles,
 * no craft. This replaces that with something constructed rather than imported.
 *
 * The construction is real, not decorative:
 *
 *   12 outer spokes       the twelve rāśi, 30° apart
 *   108 inner ticks       the 108 nakṣatra padas (27 × 4), 3°20′ apart
 *    9 planet rings       the nine grahas, as small discs on the second ring
 *   1 centre             the lagna, marked with a brass dot
 *
 * Every value is derived from those counts, so the wheel is a diagram of the
 * same numbers the engine computes — not a stock illustration of "astrology".
 *
 * Colours come from CSS variables so the wheel inherits the surface it sits on:
 * pass `tone="ink"` on a dark section, `tone="paper"` on a light one.
 */

import React, { useMemo } from 'react';

export interface RashiWheelProps {
  /** Diameter in px. The SVG scales, so this only sets the box. */
  size?: number;
  /** Which surface it sits on — swaps the stroke palette. */
  tone?: 'ink' | 'paper';
  /** Optional rāśi index (0–11) to mark, e.g. the natal Moon sign. */
  highlightRashi?: number | null;
  /** Optional planet dots: rāśi index 0–11 for each graha. */
  planets?: Array<{ rashi: number; label?: string }>;
  /** Slow rotation. Off by default — this is an instrument, not a toy. */
  spin?: boolean;
  className?: string;
}

const TAU = Math.PI * 2;
const CX = 200;
const CY = 200;

/** Point on a circle, angle measured from 12 o'clock, clockwise. */
function pt(r: number, deg: number): [number, number] {
  const a = (deg - 90) * (Math.PI / 180);
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

/** An arc path between two angles at a radius. */
function arc(r: number, from: number, to: number): string {
  const [x1, y1] = pt(r, from);
  const [x2, y2] = pt(r, to);
  const large = to - from > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

export const RashiWheel: React.FC<RashiWheelProps> = ({
  size = 400,
  tone = 'ink',
  highlightRashi = null,
  planets = [],
  spin = false,
  className = '',
}) => {
  const ink = tone === 'ink';

  const c = {
    ring: ink ? 'rgba(199,154,62,0.42)' : 'rgba(46,63,110,0.26)',
    ringStrong: ink ? 'rgba(199,154,62,0.78)' : 'rgba(46,63,110,0.52)',
    tick: ink ? 'rgba(199,154,62,0.26)' : 'rgba(46,63,110,0.15)',
    spoke: ink ? 'rgba(199,154,62,0.30)' : 'rgba(46,63,110,0.19)',
    brass: '#C79A3E',
    copper: '#2E3F6E',
    centre: ink ? '#F6F0E4' : '#1C1813',
    planet: ink ? '#E8D08A' : '#2E3F6E',
  };

  // 108 padas, every 3°20′. Drawn once and reused.
  const padaTicks = useMemo(() => {
    const out: Array<{ x1: number; y1: number; x2: number; y2: number; major: boolean }> = [];
    for (let i = 0; i < 108; i++) {
      const deg = i * (360 / 108);
      const major = i % 9 === 0; // every ninth pada is a nakṣatra boundary
      const outer = 150;
      const inner = major ? 138 : 144;
      const [x1, y1] = pt(outer, deg);
      const [x2, y2] = pt(inner, deg);
      out.push({ x1, y1, x2, y2, major });
    }
    return out;
  }, []);

  const spokes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const deg = i * 30;
        const [x1, y1] = pt(96, deg);
        const [x2, y2] = pt(170, deg);
        return { x1, y1, x2, y2, deg, i };
      }),
    []
  );

  return (
    <svg
      viewBox="0 0 400 400"
      width={size}
      height={size}
      role="img"
      aria-label="Zodiac wheel with twelve signs and 108 nakshatra padas"
      className={`${className} ${spin ? 'rashi-wheel-spin' : ''}`}
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <radialGradient id="rw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor={ink ? '#C79A3E' : '#2E3F6E'} stopOpacity="0" />
          <stop offset="100%" stopColor={ink ? '#C79A3E' : '#2E3F6E'} stopOpacity={ink ? 0.10 : 0.06} />
        </radialGradient>
      </defs>

      {/* Soft wash behind the rings */}
      <circle cx={CX} cy={CY} r={190} fill="url(#rw-glow)" />

      {/* Concentric rings — outer boundary, nakṣatra band, sign band, core */}
      <circle cx={CX} cy={CY} r={190} fill="none" stroke={c.ringStrong} strokeWidth={1} />
      <circle cx={CX} cy={CY} r={170} fill="none" stroke={c.ring} strokeWidth={0.75} />
      <circle cx={CX} cy={CY} r={150} fill="none" stroke={c.ringStrong} strokeWidth={1} />
      <circle cx={CX} cy={CY} r={96} fill="none" stroke={c.ring} strokeWidth={0.75} />
      <circle cx={CX} cy={CY} r={60} fill="none" stroke={c.ring} strokeWidth={0.5} />

      {/* 108 pada ticks */}
      <g>
        {padaTicks.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={t.major ? c.ringStrong : c.tick}
            strokeWidth={t.major ? 0.9 : 0.6}
          />
        ))}
      </g>

      {/* 12 rāśi spokes */}
      <g>
        {spokes.map((s) => (
          <line key={s.i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={c.spoke} strokeWidth={0.9} />
        ))}
      </g>

      {/* Highlighted rāśi — an arc in brass between its two spokes */}
      {highlightRashi !== null && highlightRashi >= 0 && highlightRashi < 12 && (
        <path
          d={arc(133, highlightRashi * 30, highlightRashi * 30 + 30)}
          fill="none"
          stroke={c.brass}
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.95}
        />
      )}

      {/* Planet discs on the second ring, positioned by rāśi */}
      {planets.map((p, i) => {
        const deg = p.rashi * 30 + 15;
        const [x, y] = pt(170, deg);
        return <circle key={i} cx={x} cy={y} r={3.2} fill={c.planet} />;
      })}

      {/* Centre — the lagna mark */}
      <circle cx={CX} cy={CY} r={7} fill="none" stroke={c.brass} strokeWidth={1.4} />
      <circle cx={CX} cy={CY} r={2.2} fill={c.centre} />

      {/* Cardinal cross-hairs, faint */}
      <g stroke={c.tick} strokeWidth={0.6}>
        <line x1={CX} y1={CY - 190} x2={CX} y2={CY - 170} />
        <line x1={CX} y1={CY + 170} x2={CX} y2={CY + 190} />
        <line x1={CX - 190} y1={CY} x2={CX - 170} y2={CY} />
        <line x1={CX + 170} y1={CY} x2={CX + 190} y2={CY} />
      </g>
    </svg>
  );
};

export default RashiWheel;
