// TROPICS — a living island: drifting clouds, gulls, a smoking volcano, sailboats, glittering sea, a veranda parliament with
// lanterns, swaying palms, light rays and floating pollen/fireflies. Four moods (dawn / day / golden / dusk) re-light the
// whole thing, so a video can travel from sunrise to twilight. Everything is a pure function of the frame.
// Frame is 0..1920 x 0..1080 (viewBox bleeds to -240..2160 x -135..1215). Vertical (9:16) shows roughly x 580..1340.
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from '../brand/palette';

export type Mood = 'dawn' | 'day' | 'golden' | 'dusk';
export const MoodCtx = React.createContext<Mood>('day');

type MoodPalette = {
  top: string; mid: string; low: string; sun: string; sunX: number; sunY: number; sunR: number;
  sea1: string; sea2: string; cloud: string; cloudShade: string; hill: string; hill2: string; foam: string;
  grass1: string; grass2: string; sand1: string; sand2: string; roof: string; roofDark: string; lamp: number; stars: number;
  wash: string; washOpacity: number;
};

export const MOODS: Record<Mood, MoodPalette> = {
  dawn: {top: '#4b5fbf', mid: '#f193a4', low: '#ffd9a8', sun: '#fff1c4', sunX: 760, sunY: 590, sunR: 330, sea1: '#4a7fb4', sea2: '#f2ab8e', cloud: '#ffd9d2', cloudShade: '#f59fb4', hill: '#3b6a7d', hill2: '#2b4e66', foam: '#fff0e6', grass1: '#3f8e5a', grass2: '#2d6c47', sand1: '#f3d3a6', sand2: '#d9ad82', roof: '#e8bc6c', roofDark: '#a67a33', lamp: 0.8, stars: 0.35, wash: '#ff9f80', washOpacity: 0.2},
  day: {top: '#2f9fe6', mid: '#86d0f4', low: '#d8f3fb', sun: '#fffbe6', sunX: 1230, sunY: 150, sunR: 300, sea1: '#22b3c9', sea2: '#5ad4d6', cloud: '#ffffff', cloudShade: '#cfe9f7', hill: '#3f8f7a', hill2: '#2d7466', foam: '#ffffff', grass1: '#4fae57', grass2: '#2f8444', sand1: '#f0d9a0', sand2: '#d9b877', roof: '#d9b25a', roofDark: '#8a5f22', lamp: 0, stars: 0, wash: '#fff2c4', washOpacity: 0.06},
  golden: {top: '#e8764a', mid: '#ffb468', low: '#ffe3a6', sun: '#fff0b8', sunX: 1180, sunY: 470, sunR: 360, sea1: '#e48a62', sea2: '#ffd08a', cloud: '#ffd7a0', cloudShade: '#ff9a6a', hill: '#4a6e4f', hill2: '#35553f', foam: '#fff3dc', grass1: '#5b9a4a', grass2: '#3d7a3c', sand1: '#f5d59a', sand2: '#dca966', roof: '#e8b457', roofDark: '#9b6420', lamp: 0.55, stars: 0, wash: '#ff9a3c', washOpacity: 0.22},
  dusk: {top: '#231f63', mid: '#7e4aa0', low: '#ff8e6e', sun: '#ffc9a0', sunX: 1360, sunY: 625, sunR: 300, sea1: '#2f2f78', sea2: '#b0599a', cloud: '#e8a2c8', cloudShade: '#7a4a9a', hill: '#2b2f5c', hill2: '#1d2148', foam: '#ffd9e8', grass1: '#2f6a58', grass2: '#1f4a44', sand1: '#b98f9a', sand2: '#8a6580', roof: '#b8905a', roofDark: '#5a3c2c', lamp: 1, stars: 1, wash: '#7a4aff', washOpacity: 0.16},
};

export const moodSky = (m: Mood) => MOODS[m].top;
export const moodGround = (m: Mood) => MOODS[m].sand2;

const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const useT = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return frame / fps;
};
const wrap = (v: number, lo: number, hi: number) => lo + ((((v - lo) % (hi - lo)) + (hi - lo)) % (hi - lo));

const Cloud: React.FC<{x: number; y: number; s: number; fill: string; shade: string; opacity?: number}> = ({x, y, s, fill, shade, opacity = 0.95}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
    <ellipse cx={0} cy={26} rx={190} ry={20} fill={shade} opacity={0.5} />
    <ellipse cx={0} cy={0} rx={170} ry={34} fill={fill} />
    <ellipse cx={-70} cy={-22} rx={72} ry={36} fill={fill} />
    <ellipse cx={20} cy={-36} rx={80} ry={42} fill={fill} />
    <ellipse cx={92} cy={-12} rx={58} ry={30} fill={fill} />
  </g>
);

const Gull: React.FC<{x: number; y: number; s: number; phase: number; t: number; color: string}> = ({x, y, s, phase, t, color}) => {
  const f = Math.sin(t * 8 + phase);
  return (
    <path transform={`translate(${x} ${y}) scale(${s})`} d={`M -22 ${4 - f * 8} Q -11 ${-12 - f * 14} 0 0 Q 11 ${-12 - f * 14} 22 ${4 - f * 8}`} fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
  );
};

const Sailboat: React.FC<{x: number; y: number; s: number; t: number; phase: number; sail: string}> = ({x, y, s, t, phase, sail}) => (
  <g transform={`translate(${x + Math.sin(t * 0.25 + phase) * 14} ${y + Math.sin(t * 1.3 + phase) * 2.5}) rotate(${Math.sin(t * 1.1 + phase) * 2.2}) scale(${s})`}>
    <path d="M -34 0 L 34 0 L 24 14 L -24 14 Z" fill="#7a4a2a" stroke="#3a2415" strokeWidth={3} strokeLinejoin="round" />
    <path d="M 0 -4 L 0 -76" stroke="#3a2415" strokeWidth={3.5} />
    <path d="M 3 -72 Q 30 -40 26 -6 L 3 -6 Z" fill={sail} stroke="#3a2415" strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M -3 -62 Q -22 -34 -24 -6 L -3 -6 Z" fill={sail} opacity={0.85} stroke="#3a2415" strokeWidth={2.5} strokeLinejoin="round" />
  </g>
);

const Palm: React.FC<{x: number; y: number; s: number; lean: number; t: number; phase: number; flip?: boolean; dark?: number}> = ({x, y, s, lean, t, phase, flip, dark = 0}) => {
  const sway = Math.sin(t * 0.9 + phase) * 1.6;
  const leaf = (a: number, i: number) => {
    const ang = (a * Math.PI) / 180;
    const wob = Math.sin(t * 1.6 + phase + i) * 7;
    const ex = Math.sin(ang) * 220;
    const ey = 36 + Math.abs(a) * 0.55 + wob;
    return (
      <g key={i}>
        <path d={`M 0 0 Q ${ex * 0.55} ${-52 + wob * 0.4} ${ex} ${ey} Q ${ex * 0.55} ${-14} 0 0 Z`} fill={i % 2 ? '#2a8c49' : '#38a65a'} stroke="#164d2a" strokeWidth={3.5} strokeLinejoin="round" />
        <path d={`M 0 0 Q ${ex * 0.5} ${-34 + wob * 0.3} ${ex * 0.92} ${ey * 0.92}`} fill="none" stroke="#164d2a" strokeWidth={2} opacity={0.5} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${sway})`}>
      <path d={`M -11 0 Q ${lean * 0.4} -150 ${lean} -300 L ${lean + 15} -300 Q ${lean * 0.4 + 15} -150 11 0 Z`} fill="#8a5a33" stroke="#4a2f19" strokeWidth={4} />
      {[40, 80, 120, 160, 200, 240].map((yy) => <path key={yy} d={`M ${-9 + (lean * yy) / 800} ${-yy} q 10 5 20 0`} fill="none" stroke="#4a2f19" strokeWidth={3} opacity={0.5} />)}
      <g transform={`translate(${lean + 7} -300)`}>
        {[-150, -112, -74, -36, 0, 36, 74, 112, 150].map(leaf)}
        <circle cx={-6} cy={10} r={10} fill="#6b4423" /><circle cx={12} cy={12} r={9} fill="#6b4423" />
      </g>
      {dark > 0 && <rect x={-60} y={-340} width={400} height={360} fill="#0a0e27" opacity={dark} style={{mixBlendMode: 'multiply'}} />}
    </g>
  );
};

/** Sparkle glints on water. */
const Glints: React.FC<{t: number; m: MoodPalette; y0: number; y1: number; x0: number; x1: number; n: number; seed: number}> = ({t, m, y0, y1, x0, x1, n, seed}) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const x = x0 + r() * (x1 - x0);
        const y = y0 + r() * (y1 - y0);
        const ph = r() * 6.28;
        const k = Math.max(0, Math.sin(t * (2 + r() * 2) + ph));
        const w = (6 + r() * 12) * (0.4 + 0.6 * ((y - y0) / (y1 - y0)));
        return <path key={i} d={`M ${x - w} ${y} L ${x} ${y - w * 0.35} L ${x + w} ${y} L ${x} ${y + w * 0.35} Z`} fill={m.foam} opacity={k * 0.85} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------
export const TropicsBack: React.FC = () => {
  const mood = React.useContext(MoodCtx);
  const m = MOODS[mood];
  const t = useT();
  const id = (s: string) => `tp-${s}-${mood}`;
  const rays = Array.from({length: 11}, (_, i) => i);
  const stars = Array.from({length: 46}, (_, i) => i);
  const sr = rng(7);
  const sp = stars.map(() => ({x: -200 + sr() * 2300, y: -120 + sr() * 600, r: 1.6 + sr() * 2.4, ph: sr() * 6.28}));
  const smoke = [0, 1, 2, 3, 4, 5];
  return (
    <g>
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.top} />
          <stop offset="0.55" stopColor={m.mid} />
          <stop offset="1" stopColor={m.low} />
        </linearGradient>
        <linearGradient id={id('sea')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.sea1} />
          <stop offset="1" stopColor={m.sea2} />
        </linearGradient>
        <radialGradient id={id('sun')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={m.sun} />
          <stop offset="0.22" stopColor={m.sun} stopOpacity="0.9" />
          <stop offset="0.5" stopColor={m.sun} stopOpacity="0.28" />
          <stop offset="1" stopColor={m.sun} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('haze')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.low} stopOpacity="0" />
          <stop offset="1" stopColor={m.low} stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <rect x={-240} y={-135} width={2400} height={780} fill={`url(#${id('sky')})`} />
      {m.stars > 0 && sp.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={m.stars * (0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 + s.ph)))} />)}
      <circle cx={m.sunX} cy={m.sunY} r={m.sunR} fill={`url(#${id('sun')})`} />
      <circle cx={m.sunX} cy={m.sunY} r={m.sunR * 0.14} fill={m.sun} />
      <g style={{mixBlendMode: 'screen'}} opacity={mood === 'day' ? 0.5 : 0.8}>
        {rays.map((i) => {
          const a = ((i / rays.length) * 360 + t * 3) * (Math.PI / 180);
          const w = 0.06 + 0.02 * Math.sin(t * 0.8 + i);
          const R = 1700;
          return <polygon key={i} points={`${m.sunX},${m.sunY} ${m.sunX + Math.cos(a - w) * R},${m.sunY + Math.sin(a - w) * R} ${m.sunX + Math.cos(a + w) * R},${m.sunY + Math.sin(a + w) * R}`} fill={m.sun} opacity={0.09 + 0.04 * Math.sin(t * 0.9 + i * 1.7)} />;
        })}
      </g>
      {[[200, 150, 1.0, 14], [820, 85, 1.3, 9], [1500, 250, 0.9, 11], [2000, 120, 1.2, 7], [-100, 300, 0.8, 16]].map(([x, y, s, v], i) => (
        <Cloud key={i} x={wrap((x as number) + t * (v as number), -380, 2380)} y={y as number} s={s as number} fill={m.cloud} shade={m.cloudShade} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => <Gull key={i} x={wrap(-200 + t * (46 + i * 3) + i * 90, -260, 2300)} y={230 + i * 18 + Math.sin(t * 0.7 + i) * 14} s={0.8 + (i % 3) * 0.18} phase={i * 1.3} t={t} color={mood === 'dusk' ? '#2a1f4a' : '#27404f'} />)}
      {/* far island, volcano and smoke */}
      <path d="M -240 650 L 120 560 L 380 600 L 640 520 L 760 580 L 860 610 L 980 610 L 1040 520 L 1110 400 L 1150 300 L 1190 270 L 1230 300 L 1280 420 L 1360 540 L 1480 600 L 1700 560 L 1900 610 L 2160 570 L 2160 680 L -240 680 Z" fill={m.hill2} />
      <path d="M -240 660 L 180 590 L 500 640 L 780 600 L 1000 640 L 1320 590 L 1560 640 L 1900 600 L 2160 640 L 2160 700 L -240 700 Z" fill={m.hill} />
      <path d="M 1150 300 L 1190 270 L 1230 300 L 1205 312 L 1190 296 L 1172 314 Z" fill={m.hill2} opacity={0.8} />
      {mood === 'dusk' || mood === 'golden' ? <ellipse cx={1190} cy={282} rx={22} ry={8} fill="#ff7a3a" opacity={0.85 + 0.15 * Math.sin(t * 5)} /> : null}
      {smoke.map((i) => {
        const p = (t * 0.16 + i / smoke.length) % 1;
        return <circle key={i} cx={1190 + p * 90 + Math.sin(t + i) * 8} cy={274 - p * 230} r={18 + p * 52} fill={mood === 'day' ? '#f1f1f5' : m.cloud} opacity={(1 - p) * 0.62} />;
      })}
      <rect x={-240} y={520} width={2400} height={130} fill={`url(#${id('haze')})`} />
      {/* sea */}
      <rect x={-240} y={640} width={2400} height={170} fill={`url(#${id('sea')})`} />
      <path d={`M -240 640 Q 400 ${634 + Math.sin(t) * 2} 960 640 T 2160 640 L 2160 650 L -240 650 Z`} fill={m.foam} opacity={0.35} />
      {m.sunY > 450 && <rect x={m.sunX - 70} y={640} width={140} height={170} fill={m.sun} opacity={0.34} />}
      <Glints t={t} m={m} y0={650} y1={800} x0={-200} x1={2100} n={60} seed={3} />
      {Array.from({length: 22}, (_, i) => <path key={i} d={`M ${-200 + i * 112 + Math.sin(t * 0.8 + i) * 12} ${668 + (i % 4) * 30} q 14 -7 28 0`} fill="none" stroke={m.foam} strokeWidth={3.5} strokeLinecap="round" opacity={0.55} />)}
      <Sailboat x={460} y={656} s={0.9} t={t} phase={0} sail={mood === 'dusk' ? '#ffd9e8' : '#ffffff'} />
      <Sailboat x={1560} y={668} s={0.65} t={t} phase={2} sail="#ffcf5a" />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------
export const TropicsMid: React.FC = () => {
  const mood = React.useContext(MoodCtx);
  const m = MOODS[mood];
  const t = useT();
  const id = (s: string) => `tp-${s}-${mood}`;
  const lamp = m.lamp;
  const flick = (i: number) => 0.85 + 0.15 * Math.sin(t * 9 + i * 2.1) * Math.sin(t * 5.3 + i);
  return (
    <g>
      <defs>
        <linearGradient id={id('grass')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.grass1} />
          <stop offset="1" stopColor={m.grass2} />
        </linearGradient>
        <linearGradient id={id('sand')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.sand1} />
          <stop offset="1" stopColor={m.sand2} />
        </linearGradient>
        <radialGradient id={id('lamp')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff1b0" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffc860" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffa030" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* far palms on the shore, behind the hall */}
      <Palm x={560} y={800} s={0.7} lean={-50} t={t} phase={0.5} />
      <Palm x={1380} y={805} s={0.78} lean={60} t={t} phase={2.1} flip />
      {/* shoreline + ground */}
      <path d="M -240 800 Q 500 790 960 798 T 2160 796 L 2160 1215 L -240 1215 Z" fill={`url(#${id('grass')})`} />
      <path d="M -240 960 Q 400 905 960 950 T 2160 935 L 2160 1215 L -240 1215 Z" fill={`url(#${id('sand')})`} />
      <path d={`M -240 802 Q 500 ${792 + Math.sin(t * 1.5) * 3} 960 800 T 2160 798`} fill="none" stroke={m.foam} strokeWidth={9} strokeLinecap="round" opacity={0.7} />
      {Array.from({length: 18}, (_, i) => <path key={i} d={`M ${-120 + i * 130} ${840 + (i % 3) * 36} q 8 -16 16 0 q 8 -16 16 0`} fill="none" stroke={m.grass2} strokeWidth={4} strokeLinecap="round" opacity={0.7} />)}
      {/* the veranda: a wide plank deck the balls stand on */}
      <g stroke="#3a2415" strokeWidth={6} strokeLinejoin="round">
        <rect x={360} y={728} width={1200} height={56} fill="#a86f3c" />
        <rect x={380} y={784} width={1160} height={38} fill="#8a5a2f" />
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M ${400 + i * 50} 728 L ${400 + i * 50} 784`} stroke="#5b3a1d" strokeWidth={3} fill="none" opacity={0.6} />)}
        {[400, 700, 1220, 1500].map((x) => <rect key={x} x={x - 10} y={796} width={20} height={70} fill="#6b4423" />)}
        {/* steps */}
        <rect x={880} y={822} width={160} height={24} fill="#b27a45" /><rect x={860} y={846} width={200} height={24} fill="#9a6a3c" />
      </g>
      {/* the hall, smaller so the island shows around it */}
      <g transform="translate(960 728) scale(0.72) translate(-960 -728)">
        <g stroke="#3a2415" strokeWidth={6} strokeLinejoin="round">
          <rect x={700} y={430} width={520} height={300} fill="#7a4d2a" />
          <rect x={760} y={470} width={400} height={260} fill="#2a1a10" />
          {lamp > 0 && <rect x={760} y={470} width={400} height={260} fill="#ffb347" opacity={0.28 * lamp * flick(0)} stroke="none" />}
          {[700, 790, 880, 1020, 1110, 1200].map((x) => (
            <g key={x}>
              <rect x={x - 14} y={420} width={28} height={320} fill="#a46a37" />
              {[470, 540, 610, 680].map((y) => <path key={y} d={`M ${x - 14} ${y} L ${x + 14} ${y + 14}`} stroke="#5b3a1d" strokeWidth={4} fill="none" />)}
            </g>
          ))}
          <path d="M 590 446 L 960 186 L 1330 446 Z" fill={m.roof} />
          <path d="M 590 446 L 1330 446" stroke={m.roofDark} strokeWidth={8} />
          {Array.from({length: 23}, (_, i) => <path key={i} d={`M ${604 + i * 33} 446 l 8 26 l 8 -26`} fill={m.roof} strokeWidth={3.5} />)}
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${700 + i * 90} ${320 - i * 6} L 960 200`} stroke={m.roofDark} strokeWidth={3} fill="none" opacity={0.5} />)}
          <rect x={830} y={330} width={260} height={56} rx={8} fill="#2a1a10" />
          <text x={960} y={369} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={25} letterSpacing={3} fill="#f6e2a8" stroke="none">PARLIAMENT</text>
          <path d="M 960 186 L 960 128" strokeWidth={5} />
          <g transform={`translate(960 128) skewY(${Math.sin(t * 3) * 3})`}>
            <rect x={0} y={0} width={74} height={44} fill="#1a1a1a" /><rect x={0} y={22} width={74} height={22} fill="#e6b800" />
            <path d={`M 0 0 Q ${24 + Math.sin(t * 4) * 5} -4 ${74} 0 L 74 22 L 0 22 Z`} fill="#c8312b" />
          </g>
        </g>
        {/* string lanterns across the front of the hall */}
        <path d="M 600 470 Q 960 560 1320 470" fill="none" stroke="#3a2415" strokeWidth={3} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const u = (i + 0.5) / 7;
          const x = 600 + u * 720;
          const y = 470 + 4 * 45 * u * (1 - u) * 2.1;
          return (
            <g key={i}>
              {lamp > 0 && <circle cx={x} cy={y + 14} r={46} fill={`url(#${id('lamp')})`} opacity={lamp * flick(i)} style={{mixBlendMode: 'screen'}} />}
              <circle cx={x} cy={y + 14} r={9} fill={lamp > 0 ? '#ffe9a0' : '#e8504a'} stroke="#3a2415" strokeWidth={2.5} />
            </g>
          );
        })}
      </g>
      {/* tiki torches on the veranda */}
      {[430, 1490].map((x, i) => (
        <g key={x}>
          <rect x={x - 6} y={640} width={12} height={92} fill="#6b4423" stroke="#3a2415" strokeWidth={3} />
          <path d={`M ${x} 620 q ${10 + Math.sin(t * 9 + i) * 3} -30 0 -64 q -${10 + Math.cos(t * 8 + i) * 3} 30 0 64 Z`} fill="#ff9a2a" stroke="#c8520a" strokeWidth={2.5} />
          <circle cx={x} cy={600} r={42} fill={`url(#${id('lamp')})`} opacity={Math.max(0.35, lamp) * flick(i + 3)} style={{mixBlendMode: 'screen'}} />
        </g>
      ))}
      <Palm x={360} y={840} s={1.12} lean={-44} t={t} phase={1} />
      <Palm x={1560} y={850} s={1.2} lean={52} t={t} phase={3.3} flip />
      {/* flower bushes */}
      {[[560, 930, 1.1], [1380, 940, 1.2], [210, 980, 0.9], [1730, 990, 1]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx={0} cy={0} rx={70} ry={42} fill={m.grass2} stroke="#124d27" strokeWidth={4} />
          {[-34, -6, 26, 48].map((dx, k) => <circle key={k} cx={dx} cy={-12 + (k % 2) * 14} r={9} fill={k % 2 ? '#ff5d73' : '#ffd166'} stroke="#7a1f2e" strokeWidth={2} />)}
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------
export const TropicsFront: React.FC = () => {
  const mood = React.useContext(MoodCtx);
  const t = useT();
  const sway = (ph: number, a = 2.4) => Math.sin(t * 0.8 + ph) * a;
  const motes = Array.from({length: 34}, (_, i) => i);
  const r = rng(21);
  const mp = motes.map(() => ({x: r() * 2400 - 240, y: r() * 1350 - 135, sp: 10 + r() * 22, ph: r() * 6.28, s: 2 + r() * 4}));
  const night = mood === 'dusk';
  return (
    <g>
      {/* big foreground leaves framing the shot */}
      {[[-60, 1260, 0], [1980, 1260, 1]].map(([x, y, flip], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1) rotate(${sway(i * 2)})`}>
          {[-30, -62, -96, -132].map((a, k) => (
            <path key={k} d={`M 0 0 Q ${140 + k * 30} ${a * 3.2} ${380 + k * 40} ${a * 2.4}  Q ${160 + k * 20} ${a * 2.2} 0 -30 Z`} fill={k % 2 ? '#1f7a3e' : '#2a9650'} stroke="#124d27" strokeWidth={5} opacity={night ? 0.9 : 1} />
          ))}
        </g>
      ))}
      {[[250, 1195], [1700, 1205], [1520, 1180]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${sway(i, 6)})`}>
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-22} rx={14} ry={26} fill="#ff5d73" stroke="#7a1f2e" strokeWidth={3} transform={`rotate(${a})`} />)}
          <circle r={9} fill="#ffd166" />
        </g>
      ))}
      {/* floating pollen by day, fireflies at dusk */}
      {mp.map((p, i) => {
        const x = p.x + Math.sin(t * 0.6 + p.ph) * 40;
        const y = wrap(p.y - t * p.sp, -135, 1215);
        const a = night ? 0.4 + 0.6 * Math.max(0, Math.sin(t * 2.4 + p.ph)) : 0.5 * (0.5 + 0.5 * Math.sin(t + p.ph));
        return (
          <g key={i} opacity={a}>
            {night && <circle cx={x} cy={y} r={p.s * 4} fill="#ffe98a" opacity={0.3} />}
            <circle cx={x} cy={y} r={p.s * (night ? 0.8 : 0.7)} fill={night ? '#fff3b0' : '#fffbe0'} />
          </g>
        );
      })}
    </g>
  );
};
