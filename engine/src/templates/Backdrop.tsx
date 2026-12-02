import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {shade} from '../brand/palette';
import {BG, Bg, isDark} from './common';

export type BackdropKind = 'shapes' | 'stripes' | 'bubbles' | 'grid';

const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Subtle animated background in the scene's own colour. Always motion, never competing with the text. */
export const Backdrop: React.FC<{kind: BackdropKind; bg: Bg}> = ({kind, bg}) => {
  const frame = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const t = frame / 30;
  const base = BG[bg];
  const lighter = shade(base, 0.14);
  const darker = shade(base, -0.1);
  const line = shade(base, isDark(bg) ? 0.3 : -0.25);
  const unit = Math.min(W, H);

  if (kind === 'stripes') {
    const size = unit * 0.18;
    return (
      <AbsoluteFill
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, ${darker} 0, ${darker} ${size / 2}px, transparent ${size / 2}px, transparent ${size}px)`,
          backgroundSize: '200% 200%',
          backgroundPosition: `${(t * unit * 0.06) % (size * 1.4142)}px ${(t * unit * 0.06) % (size * 1.4142)}px`,
          opacity: 0.55,
        }}
      />
    );
  }

  if (kind === 'grid') {
    const cell = unit * 0.09;
    const off = (t * unit * 0.025) % cell;
    return (
      <AbsoluteFill>
        <svg width={W} height={H}>
          {Array.from({length: Math.ceil(W / cell) + 2}, (_, i) => (
            <line key={`v${i}`} x1={i * cell - off} y1={0} x2={i * cell - off} y2={H} stroke={line} strokeWidth={2} opacity={0.35} />
          ))}
          {Array.from({length: Math.ceil(H / cell) + 2}, (_, i) => (
            <line key={`h${i}`} x1={0} y1={i * cell - off} x2={W} y2={i * cell - off} stroke={line} strokeWidth={2} opacity={0.35} />
          ))}
          {/* a slowly drawing "logic line" across the grid */}
          <polyline
            points={`${-cell},${H * 0.8} ${W * 0.25},${H * 0.62} ${W * 0.5},${H * 0.7} ${W * 0.75},${H * 0.4} ${W + cell},${H * 0.3}`}
            fill="none"
            stroke={line}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={W * 2}
            strokeDashoffset={W * 2 - Math.min(1, t / 2.2) * W * 2}
            opacity={0.5}
          />
        </svg>
      </AbsoluteFill>
    );
  }

  if (kind === 'bubbles') {
    const r = rng(11);
    return (
      <AbsoluteFill>
        <svg width={W} height={H}>
          {Array.from({length: 22}, (_, i) => {
            const rad = unit * (0.015 + r() * 0.05);
            const speed = unit * (0.05 + r() * 0.09);
            const x0 = r() * W;
            const phase = r() * H * 2;
            const y = H + rad - ((t * speed + phase) % (H + rad * 2));
            const x = x0 + Math.sin(t * 0.9 + i) * unit * 0.02;
            return <circle key={i} cx={x} cy={y} r={rad} fill={i % 3 === 0 ? lighter : darker} opacity={0.55} />;
          })}
        </svg>
      </AbsoluteFill>
    );
  }

  // shapes: big soft shapes drifting and slowly turning
  const r = rng(5);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        {Array.from({length: 8}, (_, i) => {
          const size = unit * (0.18 + r() * 0.3);
          const cx = r() * W + Math.sin(t * 0.25 + i * 1.7) * unit * 0.06;
          const cy = r() * H + Math.cos(t * 0.2 + i) * unit * 0.06;
          const rot = t * (4 + i * 1.5) * (i % 2 ? 1 : -1);
          const fill = i % 2 ? lighter : darker;
          return i % 3 === 0 ? (
            <circle key={i} cx={cx} cy={cy} r={size / 2} fill={fill} opacity={0.6} />
          ) : (
            <rect key={i} x={cx - size / 2} y={cy - size / 2} width={size} height={size} rx={size * 0.28} fill={fill} opacity={0.6} transform={`rotate(${rot} ${cx} ${cy})`} />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
