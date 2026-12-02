import React from 'react';
import {staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BallCue, evaluateBall} from './cues';
import {FlagBall} from './FlagBall';
import {DEFAULT_JELLY, JellyParams} from './jelly';
import {HeldItem, Wearable} from './wearables';

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const rnd = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Shockwave ring + dust puffs + a few chunks where the ball lands. Strength s scales everything. */
const LandingFx: React.FC<{size: number; landings: {u: number; s: number}[]; uid: string}> = ({size, landings, uid}) => {
  if (!landings.length) return null;
  const W = size * 3;
  const H = size * 0.9;
  const gx = W / 2;
  const gy = size * 0.3;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: size / 2 - W / 2, top: size - gy, overflow: 'visible', pointerEvents: 'none'}}>
      {landings.map((l, li) => {
        const e = easeOut(l.u);
        const rx = size * (0.55 + 1.1 * l.s * e);
        return (
          <g key={`${uid}-${li}`}>
            <ellipse cx={gx} cy={gy} rx={rx} ry={rx * 0.16} fill="none" stroke="#fff" strokeWidth={size * 0.035 * (1 - l.u)} opacity={(1 - l.u) * 0.8 * Math.min(1, l.s + 0.3)} />
            {Array.from({length: 7}, (_, i) => {
              const dir = i % 2 ? 1 : -1;
              const spread = (0.3 + 0.7 * rnd(i + 3)) * (0.6 + 0.5 * l.s);
              const x = gx + dir * size * (0.3 + 1.0 * spread * e);
              const y = gy - size * 0.16 * Math.sin(Math.PI * Math.min(1, l.u * 1.3)) * (0.5 + rnd(i + 9));
              const r = size * (0.04 + 0.06 * l.u) * (0.7 + rnd(i + 5) * 0.6);
              return <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.6 * (1 - l.u) * Math.min(1, l.s + 0.3)} />;
            })}
            {Array.from({length: 4}, (_, i) => {
              const dir = i % 2 ? 1 : -1;
              const t = l.u * 26 / 30;
              const vx = (0.5 + rnd(i + 20)) * size * 1.1;
              const vy = (1.2 + rnd(i + 30)) * size * 1.4 * l.s;
              const x = gx + dir * vx * t;
              const y = gy - (vy * t - size * 3.2 * t * t);
              return <rect key={i} x={x - size * 0.016} y={y - size * 0.016} width={size * 0.032} height={size * 0.032} rx={size * 0.006} fill="#fff" opacity={Math.max(0, 1 - l.u * 1.2) * 0.8} transform={`rotate(${t * 500 * dir} ${x} ${y})`} />;
            })}
          </g>
        );
      })}
    </svg>
  );
};

/** A comic burst of radial lines and stars around the ball when it is hit. */
const ImpactBurst: React.FC<{size: number; u: number}> = ({size, u}) => {
  const W = size * 2.6;
  const e = easeOut(u);
  const lines = Array.from({length: 11}, (_, i) => {
    const a = (i / 11) * Math.PI * 2 + 0.2;
    const r0 = size * (0.72 + 0.28 * e);
    const r1 = r0 + size * (0.26 * (1 - u * 0.5)) * (0.7 + rnd(i) * 0.6);
    return {x0: W / 2 + Math.cos(a) * r0, y0: W / 2 + Math.sin(a) * r0, x1: W / 2 + Math.cos(a) * r1, y1: W / 2 + Math.sin(a) * r1};
  });
  return (
    <svg width={W} height={W} viewBox={`0 0 ${W} ${W}`} style={{position: 'absolute', left: size / 2 - W / 2, top: size / 2 - W / 2, overflow: 'visible', pointerEvents: 'none', opacity: 1 - u * u}}>
      {[{c: '#0a0d10', w: size * 0.07}, {c: '#ffe15a', w: size * 0.04}].map((st, k) => (
        <g key={k} stroke={st.c} strokeWidth={st.w} strokeLinecap="round">
          {lines.map((l, i) => <line key={i} x1={l.x0} y1={l.y0} x2={l.x1} y2={l.y1} />)}
        </g>
      ))}
    </svg>
  );
};

/** Cartoon symbols above the head: sweat drops, sparkles, anger vein, hearts, ?, !, zzz, money. */
const Emotes: React.FC<{size: number; emotes: {kind: string; u: number; t: number}[]}> = ({size, emotes}) => {
  if (!emotes.length) return null;
  const W = size * 2;
  const ink = '#0a0d10';
  const sw = Math.max(2, size * 0.014);
  return (
    <svg width={W} height={W} viewBox={`0 0 ${W} ${W}`} style={{position: 'absolute', left: size / 2 - W / 2, top: size / 2 - W * 0.62, overflow: 'visible', pointerEvents: 'none'}}>
      {emotes.map((e, k) => {
        const fade = Math.min(1, e.u * 8, (1 - e.u) * 6);
        const cx = W / 2;
        const top = W * 0.18;
        switch (e.kind) {
          case 'sweat':
            return (
              <g key={k} opacity={fade}>
                {[0, 1, 2].map((i) => {
                  const ph = (e.t * 1.5 + i / 3) % 1;
                  const x = cx + size * (0.38 + (i % 2) * 0.1) + (i - 1) * size * 0.05;
                  const y = top + size * 0.35 + ph * size * 0.32;
                  const s = size * 0.045 * (1 + (1 - ph) * 0.3);
                  return <path key={i} d={`M ${x} ${y - s * 2} Q ${x + s * 1.4} ${y} ${x} ${y + s * 1.2} Q ${x - s * 1.4} ${y} ${x} ${y - s * 2} Z`} fill="#8fd3ff" stroke={ink} strokeWidth={sw} opacity={1 - ph * 0.7} />;
                })}
              </g>
            );
          case 'sparkle':
            return (
              <g key={k} opacity={fade} fill="#fff6a8" stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round">
                {[[0.45, 0.05, 1], [-0.5, 0.15, 0.7], [0.1, -0.05, 0.55]].map(([dx, dy, s], i) => {
                  const r = size * 0.11 * (s as number) * (0.8 + 0.3 * Math.sin(e.t * 9 + i * 2));
                  const x = cx + size * (dx as number);
                  const y = top + size * 0.2 + size * (dy as number);
                  return <path key={i} d={`M ${x} ${y - r} Q ${x + r * 0.2} ${y - r * 0.2} ${x + r} ${y} Q ${x + r * 0.2} ${y + r * 0.2} ${x} ${y + r} Q ${x - r * 0.2} ${y + r * 0.2} ${x - r} ${y} Q ${x - r * 0.2} ${y - r * 0.2} ${x} ${y - r} Z`} />;
                })}
              </g>
            );
          case 'anger': {
            const x = cx + size * 0.42;
            const y = top + size * 0.28;
            const r = size * 0.1 * (1 + 0.12 * Math.sin(e.t * 16));
            return (
              <g key={k} opacity={fade} stroke="#e63946" strokeWidth={size * 0.035} strokeLinecap="round" fill="none">
                <path d={`M ${x - r} ${y - r * 0.4} Q ${x - r * 0.4} ${y - r * 0.4} ${x - r * 0.4} ${y - r}`} />
                <path d={`M ${x + r} ${y - r * 0.4} Q ${x + r * 0.4} ${y - r * 0.4} ${x + r * 0.4} ${y - r}`} />
                <path d={`M ${x - r} ${y + r * 0.4} Q ${x - r * 0.4} ${y + r * 0.4} ${x - r * 0.4} ${y + r}`} />
                <path d={`M ${x + r} ${y + r * 0.4} Q ${x + r * 0.4} ${y + r * 0.4} ${x + r * 0.4} ${y + r}`} />
              </g>
            );
          }
          case 'heart':
            return (
              <g key={k} opacity={fade}>
                {[0, 1].map((i) => {
                  const ph = (e.t * 0.9 + i * 0.5) % 1;
                  const x = cx + size * (0.34 + i * 0.16);
                  const y = top + size * 0.32 - ph * size * 0.32;
                  const s = size * 0.075;
                  return <path key={i} d={`M ${x} ${y + s} C ${x - s * 2} ${y - s * 0.4} ${x - s * 0.8} ${y - s * 1.4} ${x} ${y - s * 0.4} C ${x + s * 0.8} ${y - s * 1.4} ${x + s * 2} ${y - s * 0.4} ${x} ${y + s} Z`} fill="#ff4d79" stroke={ink} strokeWidth={sw} opacity={1 - ph * 0.6} />;
                })}
              </g>
            );
          case 'question':
          case 'exclaim': {
            const bob = Math.sin(e.t * 8) * size * 0.015;
            return (
              <text key={k} x={cx + size * 0.4} y={top + size * 0.42 + bob} fontSize={size * 0.5} fontWeight={900} textAnchor="middle" fill="#ffe15a" stroke={ink} strokeWidth={sw * 1.6} paintOrder="stroke" opacity={fade} fontFamily="Arial Black, Arial, sans-serif" transform={`rotate(${e.kind === 'exclaim' ? Math.sin(e.t * 22) * 4 : 8} ${cx + size * 0.4} ${top + size * 0.3})`}>
                {e.kind === 'question' ? '?' : '!'}
              </text>
            );
          }
          case 'zzz':
            return (
              <g key={k} opacity={fade} fontFamily="Arial Black, Arial, sans-serif" fontWeight={900} fill="#dfe9ff" stroke={ink} strokeWidth={sw} paintOrder="stroke">
                {[0, 1, 2].map((i) => {
                  const ph = (e.t * 0.7 + i / 3) % 1;
                  return <text key={i} x={cx + size * (0.36 + ph * 0.14)} y={top + size * 0.4 - ph * size * 0.3} fontSize={size * (0.14 + i * 0.05)} opacity={1 - ph * 0.7}>Z</text>;
                })}
              </g>
            );
          case 'money':
            return (
              <g key={k} opacity={fade} fontFamily="Arial Black, Arial, sans-serif" fontWeight={900} fill="#5cbf6a" stroke={ink} strokeWidth={sw} paintOrder="stroke">
                {[0, 1, 2].map((i) => {
                  const ph = (e.t * 0.9 + i / 3) % 1;
                  return <text key={i} x={cx + size * (-0.3 + i * 0.3)} y={top + size * 0.38 - ph * size * 0.28} fontSize={size * 0.2} textAnchor="middle" opacity={1 - ph * 0.6}>$</text>;
                })}
              </g>
            );
          default:
            return null;
        }
      })}
    </svg>
  );
};

/**
 * A country ball on the ground. Its bottom-centre is the ground contact point, so position the wrapper where the ball
 * should stand. `size` = the diameter of an un-squashed round ball in px (the jelly body is wider, by default 1.4x).
 */
export const BallActor: React.FC<{
  flag: string; // circle-flags name, e.g. "it", "gb-eng", "ch"
  size: number;
  cues?: BallCue[];
  mouthless?: boolean;
  jelly?: Partial<JellyParams>;
  seed?: string;
  shadow?: boolean;
  fx?: boolean; // landing shockwave/dust + hit bursts
  wearable?: Wearable;
  held?: {item: HeldItem; side: 'left' | 'right'};
  faceItem?: 'none' | 'mustache';
  blur?: number; // depth of field, px
  glow?: string; // rim-light colour (e.g. a sunset), overrides jelly.rim
}> = ({flag, size, cues = [], mouthless = true, jelly, seed = flag, shadow = true, fx = true, wearable = 'none', held, faceItem = 'none', blur = 0, glow}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const params = {...DEFAULT_JELLY, ...jelly, ...(glow ? {rim: glow} : {})};
  const st = evaluateBall(cues, frame, fps, params, seed);
  const k = size / 160; // px per ball-box unit
  const lift = Math.min(st.lift, 8);
  const shadowScale = 1 - 0.35 * Math.min(1, lift / 2);
  const breathe = Math.sin((frame / fps) * 2 * Math.PI * 0.55 + (seed.length % 7)) * 0.008; // idle breathing

  return (
    <div style={{position: 'relative', width: size, height: size, zIndex: Math.abs(st.x) > 0.02 ? 5 : undefined, transformOrigin: '50% 100%', transform: `translateX(${st.x * size * params.wx}px) scale(${st.scale})`, filter: blur > 0 ? `blur(${blur}px)` : undefined}}>
      {shadow && (
        <div
          style={{
            position: 'absolute',
            left: size / 2 - size * 0.62 * shadowScale,
            width: size * 1.24 * shadowScale,
            bottom: -size * 0.035,
            height: size * 0.13,
            borderRadius: '50%',
            background: '#000',
            opacity: 0.24 * (1 - 0.5 * Math.min(1, lift / 2)),
          }}
        />
      )}
      {fx && <LandingFx size={size} landings={st.landings} uid={seed} />}
      <svg
        viewBox="35 30 280 220"
        style={{
          position: 'absolute',
          left: size / 2 - 140 * k,
          top: size - 200 * k,
          width: 280 * k,
          height: 220 * k,
          overflow: 'visible',
          shapeRendering: 'geometricPrecision',
          transform: `translate(${st.sway * size * 0.6}px, ${-lift * 80 * k}px) rotate(${st.sway * 26 + st.lean}deg) scale(${1 - breathe * 0.6}, ${1 + breathe})`,
          transformOrigin: '50% 90%',
        }}
      >
        <FlagBall
          uid={`${seed}-${flag}`}
          flagHref={staticFile(`flags/${flag}.svg`)}
          jelly={{params, state: st.jelly, seed}}
          mouthless={mouthless}
          expression={st.expression}
          turn={st.turn}
          look={st.look}
          blink={st.blink}
          mouthOpen={st.mouthOpen}
          wearable={st.wearable ?? wearable}
          held={st.held ?? held}
          faceItem={faceItem}
          swing={st.sway * 45 + st.lean * 1.4}
        />
      </svg>
      {fx && st.impact !== null && <ImpactBurst size={size} u={st.impact} />}
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-lift * 80 * k}px)`}}><Emotes size={size} emotes={st.emotes} /></div>
    </div>
  );
};
