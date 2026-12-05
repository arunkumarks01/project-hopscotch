// YAP (look-dev 2026-12-04): the island from the hook. Golden late-afternoon light from the right.
// Shown with respect: a real place and real people, plain clothing, no "tribal" clichés. Yapese houses
// have tall saddle-shaped thatched roofs on raised stone platforms; stone money (rai / fei) stands
// upright along the village paths. Three looks: the dive from above, the stone-money path, and the
// family beside their giant stone.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Host, HostLook, HostState, FOOT_Y} from '../character/Host';
import {ACT, st} from './cast';
import {Cam, Plane} from './Classroom';
import {C, Contact, Finish, INK, InkDefs, mix, rng} from './look';
import {Fei, Glint} from './Props';

// ---- palette for the island (all mixed from the channel palette) ----------------------------------
const SEA = mix(C.insightTeal, C.inkNavy, 0.12);
const SEA_DEEP = mix(C.insightTeal, C.inkNavy, 0.55);
const LAGOON = mix(C.insightTeal, '#BFF4EA', 0.55);
const SAND = mix(C.paperCream, C.logicAmber, 0.3);
const JUNGLE = mix('#4E8B4A', C.insightTeal, 0.18);
const JUNGLE_DK = mix(JUNGLE, C.inkNavy, 0.38);
const JUNGLE_LT = mix(JUNGLE, '#E6F2A8', 0.35);
const THATCH = mix(C.logicAmber, '#7A5230', 0.45);
const THATCH_DK = mix(THATCH, C.inkNavy, 0.35);
const STONE_DK = mix(C.slate, C.inkNavy, 0.35);
const GOLD = '#FFD89A';

/** Closed Catmull-Rom spline through points → smooth SVG path. */
const smooth = (pts: [number, number][]) => {
  const n = pts.length;
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d + ' Z';
};
const inside = (p: [number, number], poly: [number, number][]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

// Yap's four main islands, traced loosely from the real map (north up, ~16 km top to bottom):
// Yap Proper (south-west), Gagil-Tomil (east), Maap and Rumung (north).
const ISLANDS: [number, number][][] = [
  [[-150, 40], [-128, -52], [-70, -118], [-6, -150], [36, -112], [28, -44], [70, 8], [62, 92], [22, 168], [-16, 252], [-66, 300], [-108, 252], [-118, 172], [-172, 118]],
  [[64, -138], [112, -198], [170, -222], [212, -170], [192, -100], [140, -58], [92, -72]],
  [[122, -262], [162, -300], [204, -292], [194, -246], [152, -234]],
  [[214, -330], [242, -352], [258, -322], [232, -304]],
];
const VILLAGE: [number, number] = [-96, 120];

/** Subdivide a coarse outline and jitter it, so coasts get coves and points like a real island. */
const organic = (pts: [number, number][], seed: number, amp = 7, steps = 3): [number, number][] => {
  const r = rng(seed);
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const nx = -(b[1] - a[1]), ny = b[0] - a[0], L = Math.hypot(nx, ny) || 1;
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      const j = k === 0 ? 0 : (r() - 0.5) * 2 * amp;
      out.push([a[0] + (b[0] - a[0]) * t + (nx / L) * j, a[1] + (b[1] - a[1]) * t + (ny / L) * j]);
    }
  }
  return out;
};
const COAST = ISLANDS.map((p, i) => organic(organic(p, 70 + i, i === 0 ? 14 : 8, 3), 170 + i, 4, 2));
const REEF = ISLANDS.map((p, i) => organic(p, 90 + i, 14, 2));

/** LD-08 (18.8 s): bursting through the clouds, Yap from above in golden light. */
export const YapAerial: React.FC<{zoom?: number; part?: number; t?: number}> = ({zoom = 1, part = 0, t = 0}) => {
  const r = rng(11);
  const k = 1.55 * zoom;
  const tf = `translate(1010 560) rotate(-14) scale(${k})`;
  const trees = COAST.flatMap((poly) => {
    const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
    const out: {x: number; y: number; s: number; c: string}[] = [];
    for (let i = 0; i < 520; i++) {
      const p: [number, number] = [Math.min(...xs) + r() * (Math.max(...xs) - Math.min(...xs)), Math.min(...ys) + r() * (Math.max(...ys) - Math.min(...ys))];
      if (!inside(p, poly)) continue;
      if (Math.hypot(p[0] - VILLAGE[0], p[1] - VILLAGE[1]) < 34) continue;
      out.push({x: p[0], y: p[1], s: 2.6 + r() * 3.4, c: mix(JUNGLE, JUNGLE_LT, r() * 0.5)});
    }
    return out;
  });
  const glints = Array.from({length: 26}, () => ({x: 1200 + r() * 700, y: 60 + r() * 520, s: 0.12 + r() * 0.22}));
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 80% at 70% 30%, ${mix(SEA, '#9FE6DA', 0.3)} 0%, ${SEA} 45%, ${SEA_DEEP} 100%)`}}>
      <InkDefs rim={GOLD} />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        {/* swell lines on the open sea */}
        <g stroke="#FFFFFF" strokeOpacity={0.08} strokeWidth={2.5} fill="none" strokeLinecap="round">
          {Array.from({length: 70}, (_, i) => {
            const x = r() * 1920, y = r() * 1080, w = 30 + r() * 60;
            return <path key={i} d={`M ${x} ${y} q ${w / 2} -8 ${w} 0`} />;
          })}
        </g>
        {/* cloud shadows on the water: depth (the clouds are between us and the sea) */}
        <g fill={C.deepInk} opacity={0.22} style={{filter: 'blur(30px)'}}>
          <ellipse cx={520} cy={300} rx={260} ry={120} />
          <ellipse cx={1500} cy={860} rx={300} ry={130} />
          <ellipse cx={1180} cy={260} rx={140} ry={70} />
        </g>
        <g transform={tf}>
          {/* outer reef: surf line, then the lagoon */}
          {/* reef drop-off: a darker teal halo, then the broken white surf line, then the lagoon shallows */}
          {REEF.map((p, i) => <path key={`d${i}`} d={smooth(p)} fill={mix(SEA, C.insightTeal, 0.5)} stroke={mix(SEA, C.insightTeal, 0.5)} strokeWidth={92} strokeLinejoin="round" opacity={0.7} style={{filter: 'blur(8px)'}} />)}
          {REEF.map((p, i) => <path key={`s${i}`} d={smooth(p)} fill="none" stroke="#FFFFFF" strokeWidth={66} strokeLinejoin="round" opacity={0.9} />)}
          {REEF.map((p, i) => <path key={`l${i}`} d={smooth(p)} fill={LAGOON} stroke={LAGOON} strokeWidth={58} strokeLinejoin="round" />)}
          {COAST.map((p, i) => <path key={`l2${i}`} d={smooth(p)} fill={mix(LAGOON, '#FFFFFF', 0.35)} stroke={mix(LAGOON, '#FFFFFF', 0.35)} strokeWidth={20} strokeLinejoin="round" />)}
          {/* beaches + land with ink coast */}
          <g filter={`url(#${INK.R}-thin)`}>
            {COAST.map((p, i) => <path key={`b${i}`} d={smooth(p)} fill={SAND} stroke={SAND} strokeWidth={8} strokeLinejoin="round" />)}
          </g>
          {COAST.map((p, i) => <path key={`g${i}`} d={smooth(p)} fill={JUNGLE} stroke={mix(JUNGLE, SAND, 0.3)} strokeWidth={2} />)}
          {/* hills: a ridge down the spine, shaded on the side away from the (right-hand) sun */}
          <path d="M -90 -90 Q -40 0 -60 120 Q -70 200 -70 260" stroke={JUNGLE_DK} strokeWidth={60} fill="none" strokeLinecap="round" opacity={0.35} transform="translate(-14 0)" style={{filter: 'blur(12px)'}} />
          <path d="M -90 -90 Q -40 0 -60 120 Q -70 200 -70 260" stroke={JUNGLE_LT} strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.3} transform="translate(12 -4)" style={{filter: 'blur(10px)'}} />
          <path d="M 110 -170 Q 160 -150 170 -110" stroke={JUNGLE_DK} strokeWidth={40} fill="none" strokeLinecap="round" opacity={0.3} transform="translate(-10 0)" style={{filter: 'blur(10px)'}} />
          {/* forest canopy */}
          {trees.map((t, i) => (
            <g key={i}>
              <circle cx={t.x - 1.4} cy={t.y + 1.2} r={t.s} fill={JUNGLE_DK} opacity={0.35} />
              <circle cx={t.x} cy={t.y} r={t.s} fill={t.c} />
              <circle cx={t.x + t.s * 0.3} cy={t.y - t.s * 0.3} r={t.s * 0.35} fill={JUNGLE_LT} opacity={0.45} />
            </g>
          ))}
          {/* the village: a clearing, a stone path, roofs, stone money */}
          <ellipse cx={VILLAGE[0]} cy={VILLAGE[1]} rx={22} ry={16} fill={mix(SAND, JUNGLE, 0.45)} style={{filter: 'blur(2px)'}} />
          <path d={`M ${VILLAGE[0] - 46} ${VILLAGE[1] + 30} Q ${VILLAGE[0] - 10} ${VILLAGE[1] + 6} ${VILLAGE[0] + 22} ${VILLAGE[1] - 26}`} stroke={C.paperCream} strokeWidth={3} fill="none" strokeDasharray="3 2" />
          {[[-110, 112, 20], [-84, 106, -30], [-94, 134, 60]].map(([x, y, a], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
              <path d="M -6 -3 L 6 -3 L 8 0 L 6 3 L -6 3 L -8 0 Z" fill={THATCH} stroke={THATCH_DK} strokeWidth={0.7} />
              <line x1={-7} x2={7} y1={0} y2={0} stroke={THATCH_DK} strokeWidth={0.7} />
            </g>
          ))}
          {[[-120, 140], [-104, 128], [-78, 116], [-72, 96]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.8} fill="#FFFFFF" stroke={C.inkNavy} strokeWidth={0.4} />
          ))}
        </g>
        {/* sun glitter on the water, under the sun (top right) */}
        {glints.map((g, i) => <Glint key={i} x={g.x} y={g.y} s={g.s} o={t ? 0.35 + 0.35 * Math.sin(t * 5 + i * 1.7) : 0.7} />)}
      </svg>
      {/* golden key light from the top right */}
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at 85% 10%, rgba(255,216,154,0.42) 0%, rgba(255,216,154,0) 70%)`, mixBlendMode: 'screen'}} />
      <CloudBurst part={part} />
      <Finish vignette={0.4} />
    </AbsoluteFill>
  );
};

/** Foreground cloud banks we have just burst through: soft, lit gold on top, in motion (streaked). */
const CloudBurst: React.FC<{part?: number}> = ({part = 0}) => {
  const r = rng(31);
  const banks = [
    {x: 60, y: 40, k: 1.3}, {x: 1880, y: 60, k: 1.0}, {x: 1860, y: 1050, k: 1.25}, {x: 80, y: 1060, k: 1.05}, {x: 960, y: -90, k: 0.8},
  ];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <defs>
          <radialGradient id="cb-puff" cx="40%" cy="30%" r="70%">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.6" stopColor="#FFF4E0" />
            <stop offset="1" stopColor={mix('#FFF4E0', C.slate, 0.35)} />
          </radialGradient>
        </defs>
        {banks.map((b, i) => {
          const puffs = Array.from({length: 10}, () => {
            const a = r() * Math.PI * 2;
            const d = r() * 230 * b.k;
            return {x: b.x + Math.cos(a) * d, y: b.y + Math.sin(a) * d * 0.7, rr: (110 + r() * 130) * b.k};
          });
          return (
            <g key={i} style={{filter: 'blur(12px)'}} transform={`translate(${(b.x - 960) * part * 1.3} ${(b.y - 540) * part * 1.3})`}>
              {/* shaded underside (away from the sun, top right), then the lit body */}
              {puffs.map((p, j) => <circle key={`u${j}`} cx={p.x - 26 * b.k} cy={p.y + 30 * b.k} r={p.rr} fill={mix('#FFF1DC', C.slate, 0.45)} />)}
              {puffs.map((p, j) => <circle key={j} cx={p.x} cy={p.y} r={p.rr * 0.94} fill="#FFF8EC" />)}
              {puffs.map((p, j) => <circle key={`h${j}`} cx={p.x + p.rr * 0.25} cy={p.y - p.rr * 0.3} r={p.rr * 0.5} fill="#FFFFFF" opacity={0.8} />)}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// ---- ground-level Yap ----------------------------------------------------------------------------

const HORIZON = 560;

/** A Yapese house: raised stone platform, posts, tall saddle-shaped thatched roof with lifted ends. */
export const House: React.FC<{x: number; y: number; w: number; ink?: string}> = ({x, y, w, ink = INK.R}) => {
  const h = w * 0.95;
  const k = w / 400;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <Contact cx={0} cy={0} rx={240} ry={22} o={0.3} />
      <g filter={`url(#${ink})`}>
        {/* stone platform */}
        <path d="M -230 0 L -214 -48 L 214 -48 L 230 0 Z" fill={STONE_DK} />
        {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-196 + i * 49} cy={-26} rx={20} ry={11} fill={mix(C.slate, C.paperCream, 0.25)} />)}
        {/* posts and wall */}
        <rect x={-150} y={-160} width={300} height={112} fill={mix(THATCH, C.paperCream, 0.25)} />
        <rect x={-30} y={-130} width={60} height={82} fill={mix(THATCH_DK, C.inkNavy, 0.4)} />
        {[-150, -76, 76, 146].map((px) => <rect key={px} x={px} y={-164} width={10} height={118} fill={mix(THATCH_DK, C.inkNavy, 0.2)} />)}
        {/* roof: saddle ridge, ends sweep up and out */}
        <path d={`M -238 -150 Q -120 -132 0 -134 Q 120 -132 238 -150 L 196 ${-h * 0.55} Q 120 ${-h * 0.6} 0 ${-h * 0.58} Q -120 ${-h * 0.6} -196 ${-h * 0.55} Z`} fill={THATCH} />
        <path d={`M -196 ${-h * 0.55} Q -232 ${-h * 0.66} -248 ${-h * 0.76} Q -150 ${-h * 0.66} 0 ${-h * 0.65} Q 150 ${-h * 0.66} 248 ${-h * 0.76} Q 232 ${-h * 0.66} 196 ${-h * 0.55} Q 120 ${-h * 0.6} 0 ${-h * 0.58} Q -120 ${-h * 0.6} -196 ${-h * 0.55} Z`} fill={THATCH_DK} />
      </g>
      {/* thatch strokes */}
      <g stroke={THATCH_DK} strokeOpacity={0.45} strokeWidth={3}>
        {Array.from({length: 22}, (_, i) => {
          const px = -220 + i * 21;
          return <line key={i} x1={px} y1={-140 + Math.abs(px) * 0.05} x2={px * 0.9} y2={-h * 0.56} />;
        })}
      </g>
    </g>
  );
};

/** A coconut palm: curved trunk with rings, crown of tapered fronds. */
export const Palm: React.FC<{x: number; y: number; h: number; lean?: number; tone?: string; trunk?: string; sway?: number}> = ({x, y, h, lean = 0.2, tone = JUNGLE, trunk = mix(THATCH, C.slate, 0.3), sway = 0}) => {
  const tx = x + lean * h, ty = y - h;
  const fr = h * 0.42;
  return (
    <g>
      <path d={`M ${x - h * 0.025} ${y} Q ${x + lean * h * 0.2} ${y - h * 0.6} ${tx - h * 0.012} ${ty} L ${tx + h * 0.012} ${ty} Q ${x + lean * h * 0.2 + h * 0.035} ${y - h * 0.6} ${x + h * 0.025} ${y} Z`} fill={trunk} />
      <g transform={`rotate(${sway} ${tx} ${ty})`}>
      {[-160, -125, -90, -55, -20, 20, 55, 90].map((a, i) => {
        const rad = ((a - 90) * Math.PI) / 180;
        const ex = tx + Math.cos(rad) * fr, ey = ty + Math.sin(rad) * fr * 0.55 + fr * 0.35;
        const mx = tx + Math.cos(rad) * fr * 0.5, my = ty + Math.sin(rad) * fr * 0.5 - fr * 0.12;
        return <path key={i} d={`M ${tx} ${ty} Q ${mx} ${my - fr * 0.1} ${ex} ${ey} Q ${mx} ${my + fr * 0.08} ${tx} ${ty + fr * 0.05} Z`} fill={i % 2 ? tone : mix(tone, C.inkNavy, 0.2)} />;
      })}
      </g>
      <circle cx={tx} cy={ty + 6} r={h * 0.03} fill={mix(THATCH_DK, C.inkNavy, 0.3)} />
    </g>
  );
};

/** A gull, wings up. */
export const Gull: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M -40 0 Q -20 -22 0 0 Q 20 -22 40 0 Q 20 -10 0 6 Q -20 -10 -40 0 Z" fill={C.snow} stroke={C.inkNavy} strokeWidth={3} strokeLinejoin="round" />
);

/** Sky, sea and far islands: golden hour, the sun low on the right. */
const SkyAndSea: React.FC<{sunX?: number}> = ({sunX = 1500}) => {
  const r = rng(41);
  return (
    <>
      <defs>
        <linearGradient id="yap-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix(C.insightTeal, C.paperCream, 0.35)} />
          <stop offset="0.55" stopColor={mix(C.paperCream, C.logicAmber, 0.35)} />
          <stop offset="1" stopColor={mix(C.logicAmber, C.signalCoral, 0.25)} />
        </linearGradient>
        <radialGradient id="yap-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFF8E0" />
          <stop offset="0.25" stopColor="#FFE7AE" stopOpacity={0.9} />
          <stop offset="1" stopColor="#FFD89A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-200} width={2720} height={HORIZON + 200} fill="url(#yap-sky)" />
      <circle cx={sunX} cy={HORIZON - 140} r={360} fill="url(#yap-sun)" />
      <circle cx={sunX} cy={HORIZON - 140} r={46} fill="#FFF6DC" />
      {/* soft cumulus, lit from the sun side */}
      <g style={{filter: 'blur(3px)'}}>
        {[[300, 170, 1], [820, 110, 0.7], [1180, 230, 0.6], [1840, 150, 0.9]].map(([x, y, k], i) => (
          <g key={i} fill="#FFF6E6" opacity={0.85}>
            {Array.from({length: 6}, (_, j) => <circle key={j} cx={x + (j - 2.5) * 46 * k} cy={y - Math.sin((j / 5) * Math.PI) * 38 * k} r={(40 + r() * 26) * k} />)}
            <rect x={x - 150 * k} y={y} width={300 * k} height={30 * k} rx={15 * k} />
          </g>
        ))}
      </g>
      {/* far islands */}
      <path d={`M -200 ${HORIZON} Q 120 ${HORIZON - 60} 360 ${HORIZON - 30} Q 520 ${HORIZON - 70} 700 ${HORIZON} Z`} fill={mix(C.insightTeal, C.paperCream, 0.45)} />
      {/* sea */}
      <rect x={-400} y={HORIZON} width={2720} height={200} fill={mix(C.insightTeal, C.paperCream, 0.2)} />
      <rect x={sunX - 120} y={HORIZON} width={240} height={140} fill="#FFF1C8" opacity={0.45} style={{filter: 'blur(10px)'}} />
      <g stroke="#FFF7DE" strokeLinecap="round" opacity={0.7}>
        {Array.from({length: 40}, (_, i) => {
          const yy = HORIZON + 6 + r() * 90;
          const xx = sunX + (r() - 0.5) * (120 + (yy - HORIZON) * 4);
          return <line key={i} x1={xx} x2={xx + 16 + r() * 30} y1={yy} y2={yy} strokeWidth={2 + (yy - HORIZON) / 30} />;
        })}
      </g>
    </>
  );
};

/** Ground: grass, the stone path receding toward the sea. */
const Ground: React.FC = () => {
  const r = rng(53);
  const top = HORIZON + 60;
  const rows = 14;
  return (
    <>
      <path d={`M -400 ${top} Q 960 ${top - 20} 2320 ${top} L 2320 1300 L -400 1300 Z`} fill={mix(JUNGLE, C.logicAmber, 0.28)} />
      <rect x={-400} y={top} width={2720} height={700} fill={mix(JUNGLE, C.inkNavy, 0.2)} opacity={0.0} />
      {/* path: flat stones, perspective */}
      <path d={`M 900 ${top} L 1010 ${top} L 1420 1300 L 480 1300 Z`} fill={mix(SAND, C.slate, 0.25)} />
      {Array.from({length: rows}, (_, i) => {
        const t0 = Math.pow(i / rows, 1.8), t1 = Math.pow((i + 1) / rows, 1.8);
        const y0 = top + t0 * 740, y1 = top + t1 * 740;
        const half0 = 55 + t0 * 470;
        const n = 3;
        return Array.from({length: n}, (_, j) => {
          const cx = 955 + (j - 1) * (half0 * 0.62) + (r() - 0.5) * half0 * 0.12;
          return <rect key={`${i}-${j}`} x={cx - half0 * 0.28} y={y0 + (y1 - y0) * 0.1} width={half0 * 0.56} height={(y1 - y0) * 0.8} rx={(y1 - y0) * 0.3} fill={mix(C.slate, C.paperCream, 0.4 + r() * 0.15)} />;
        });
      })}
      {/* sun patches and long shadows across the grass */}
      <g style={{filter: 'blur(18px)'}}>
        <ellipse cx={1500} cy={760} rx={420} ry={60} fill="#FFE2A0" opacity={0.35} />
        <ellipse cx={300} cy={940} rx={380} ry={70} fill="#FFE2A0" opacity={0.25} />
        <ellipse cx={1500} cy={1010} rx={380} ry={60} fill={C.deepInk} opacity={0.12} />
      </g>
      {/* shrubs (croton, fern) hugging the path edges */}
      {[[560, 700, 0.6], [1350, 690, 0.55], [330, 790, 0.9], [1620, 820, 1], [180, 1000, 1.3], [1780, 1010, 1.2]].map(([x, y, k], i) => (
        <g key={`sh${i}`} transform={`translate(${x} ${y}) scale(${k})`}>
          {[-70, -40, -12, 16, 44, 72].map((a, j) => (
            <path key={j} d="M 0 0 Q -14 -50 0 -96 Q 14 -50 0 0 Z" transform={`rotate(${a})`} fill={j % 2 ? mix(JUNGLE, C.inkNavy, 0.2) : mix(JUNGLE, '#C9D86A', 0.25)} />
          ))}
          {i % 2 === 0 && [-30, 20].map((a, j) => <path key={`c${j}`} d="M 0 0 Q -12 -40 0 -72 Q 12 -40 0 0 Z" transform={`rotate(${a})`} fill={mix(C.signalCoral, C.logicAmber, 0.4)} />)}
        </g>
      ))}
      {/* grass blades */}
      <g fill={mix(JUNGLE, C.inkNavy, 0.15)}>
        {Array.from({length: 60}, (_, i) => {
          const y = top + 20 + r() * 500;
          let x = r() * 1920;
          const pathHalf = 55 + ((y - top) / 740) * 470;
          if (Math.abs(x - 955) < pathHalf + 30) x += x > 955 ? pathHalf : -pathHalf;
          const s = 0.5 + ((y - top) / 500) * 1.6;
          return <path key={i} d={`M ${x - 9 * s} ${y} Q ${x - 8 * s} ${y - 14 * s} ${x - 14 * s} ${y - 24 * s} Q ${x - 2 * s} ${y - 14 * s} ${x} ${y} Q ${x + 1 * s} ${y - 18 * s} ${x + 6 * s} ${y - 28 * s} Q ${x + 6 * s} ${y - 12 * s} ${x + 10 * s} ${y} Z`} />;
        })}
      </g>
    </>
  );
};

/** The full village set at a camera. `family` adds the family and their giant stone in the foreground. */
export const VillageSet: React.FC<{cam: Cam; children?: React.ReactNode; backBlur?: number; t?: number; farHouses?: [number, number, number][]}> = ({cam, children, backBlur = 0, t = 0, farHouses = []}) => (
  <AbsoluteFill style={{background: mix(C.paperCream, C.logicAmber, 0.3)}}>
    <InkDefs rim={GOLD} />
    <Plane cam={cam} depth={0.3} blur={backBlur * 1.6}>
      <SkyAndSea />
      <Gull x={640 + t * 40} y={250 + Math.sin(t * 1.3) * 10} s={0.7} />
      <Gull x={720 + t * 34} y={300 + Math.sin(t * 1.1 + 1) * 8} s={0.5} />
    </Plane>
    <Plane cam={cam} depth={0.6} blur={backBlur * 1.2}>
      <Ground />
      {/* back palms, hazed */}
      <g opacity={0.75}>
        <Palm x={180} y={640} h={360} lean={0.18} tone={mix(JUNGLE, C.paperCream, 0.35)} sway={Math.sin(t * 1.4) * 3} />
        <Palm x={1760} y={640} h={420} lean={-0.2} tone={mix(JUNGLE, C.paperCream, 0.35)} sway={Math.sin(t * 1.2 + 2) * 3} />
        <Palm x={1240} y={620} h={300} lean={0.12} tone={mix(JUNGLE, C.paperCream, 0.4)} sway={Math.sin(t * 1.6 + 4) * 3} />
      </g>
      {farHouses.map(([x, y, w], i) => <House key={i} x={x} y={y} w={w} />)}
      <House x={420} y={700} w={420} />
      <House x={1560} y={712} w={380} />
    </Plane>
    <Plane cam={cam} depth={0.8} blur={backBlur * 0.6}>
      {/* stone money lining the path, near to far */}
      <Fei x={800} y={668} d={96} turn={0.6} ink={`${INK.R}-thin`} seed={1} />
      <Fei x={1120} y={672} d={110} turn={0.6} ink={`${INK.R}-thin`} seed={2} />
      <Fei x={700} y={730} d={170} turn={0.7} ink={`${INK.R}-thin`} seed={4} />
      <Fei x={1230} y={746} d={200} turn={0.68} ink={INK.R} seed={5} />
      <Fei x={560} y={830} d={260} turn={0.75} ink={INK.R} seed={6} />
    </Plane>
    {children}
    {/* golden light from the right + long-light haze */}
    <AbsoluteFill style={{background: 'linear-gradient(255deg, rgba(255,216,154,0.36) 0%, rgba(255,216,154,0) 55%)', mixBlendMode: 'screen'}} />
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,0) 60%, ${C.deepInk}30 100%)`}} />
    {/* FRONT: out-of-focus fronds frame the shot */}
    <Plane cam={cam} depth={1.3} blur={10}>
      <g fill={mix(JUNGLE, C.inkNavy, 0.45)}>
        {[-30, -10, 12, 30].map((a, i) => (
          <path key={i} d="M -60 -40 Q 160 40 330 210 Q 150 90 -60 20 Z" transform={`rotate(${a} -60 -20)`} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={`f${i}`} d={`M ${1700 + i * 40} 1120 Q ${1640 + i * 50} 960 ${1560 + i * 70} ${900 + i * 10} Q ${1690 + i * 40} 980 ${1740 + i * 40} 1120 Z`} />
        ))}
      </g>
    </Plane>
    <Finish vignette={0.32} />
  </AbsoluteFill>
);

/** LD-09 (18.8–20.5 s): craning down onto the stone-money path, tracking along it. */
export const YapPath: React.FC = () => <VillageSet cam={{z: 1.08, fx: 960, fy: 600}} />;

// ---- the family --------------------------------------------------------------------------------
export const DAD: HostLook = {body: 'broad', head: 'square', skin: 'deep', hair: 'short', hairColor: 'black', facialHair: 'beard', glasses: 'none', outfit: 'tshirt', outfitColor: '#5E8571', print: 'plain'};
export const MUM: HostLook = {body: 'slim', head: 'oval', skin: 'brown', hair: 'long', hairColor: 'black', facialHair: 'none', glasses: 'none', outfit: 'tshirt', outfitColor: '#C0654A', print: 'plain'};
export const KID: HostLook = {age: 'kid', body: 'regular', head: 'round', skin: 'brown', hair: 'curly', hairColor: 'black', facialHair: 'none', glasses: 'none', outfit: 'tshirt', outfitColor: '#D9A441', print: 'plain'};

export const Person: React.FC<{look: HostLook; state: HostState; x: number; feet: number; scale: number; flip?: boolean}> = ({look, state, x, feet, scale, flip}) => (
  <g>
    <Contact cx={x - 30 * scale} cy={feet + 4} rx={150 * scale} o={0.3} />
    <g transform={`translate(${x} ${feet}) scale(${flip ? -scale : scale} ${scale}) translate(-200 ${-FOOT_Y})`}>
      <Host look={look} state={state} ink={{filter: flip ? INK.L : INK.R}} />
    </g>
  </g>
);

/** LD-10 (20.5 s): the family stands proudly beside their giant stone; light glints on its rim. */
export const YapFamily: React.FC = () => (
  <VillageSet cam={{z: 1.5, fx: 1000, fy: 640, blurBoost: 1}} backBlur={2.2}>
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Fei x={640} y={1000} d={800} turn={0.84} ink={INK.R} seed={9} glint={1} />
        <Person look={DAD} state={st(ACT.braggart, 'proud')} x={1190} feet={1010} scale={0.8} />
        <Person look={KID} state={st({...ACT.idle, lookX: -0.8, lookY: -0.6, headTilt: -6}, 'happy')} x={1380} feet={1040} scale={0.8} />
        <Person look={MUM} state={st({...ACT.explain, lookX: 0.6, lookY: -0.2}, 'happy')} x={1590} feet={1010} scale={0.78} flip />
      </svg>
    </AbsoluteFill>
  </VillageSet>
);

// ---- the shore, seen from the water (27.0 s "And everyone agreed it still counted.") ------------
export const ELDER: HostLook = {body: 'regular', head: 'oval', skin: 'deep', hair: 'short', hairColor: 'gray', facialHair: 'mustache', glasses: 'none', outfit: 'tshirt', outfitColor: mix(C.slate, C.paperCream, 0.35), print: 'plain'};
export const ELDER2: HostLook = {body: 'slim', head: 'round', skin: 'brown', hair: 'bun', hairColor: 'gray', facialHair: 'none', glasses: 'none', outfit: 'tshirt', outfitColor: mix(C.insightTeal, C.paperCream, 0.3), print: 'plain'};
export const NEIGHBOR: HostLook = {body: 'regular', head: 'round', skin: 'tan', hair: 'curly', hairColor: 'black', facialHair: 'none', glasses: 'none', outfit: 'tshirt', outfitColor: mix(C.logicAmber, C.signalCoral, 0.4), print: 'plain'};

/** Villagers on the beach beside a stone, facing the sea (= the camera, which bobs at water level).
 *  `nod` 0..1 = how far down everyone's heads are (they nod together). */
export const ShoreScene: React.FC<{cam?: Cam; t?: number; nod?: number; sunset?: number; kidPalm?: boolean; children?: React.ReactNode; kidState?: HostState}> = ({cam = {z: 1, fx: 960, fy: 540}, t = 0, nod = 0, sunset = 0, kidPalm = false, children, kidState}) => {
  const r = rng(97);
  const nodPose = (extra: Partial<typeof ACT.idle> = {}) => ({...ACT.idle, lookY: 0.15 + nod * 0.75, headTilt: nod * 4, ...extra});
  const BEACH = 800;
  return (
    <AbsoluteFill style={{background: mix(C.paperCream, C.logicAmber, 0.3)}}>
      <InkDefs rim={GOLD} />
      <Plane cam={cam} depth={0.3}>
        <defs>
          <linearGradient id="shore-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={mix(mix(C.insightTeal, C.paperCream, 0.4), mix(C.signalCoral, C.inkNavy, 0.25), sunset)} />
            <stop offset="0.6" stopColor={mix(mix(C.paperCream, C.logicAmber, 0.3), mix(C.signalCoral, C.logicAmber, 0.5), sunset)} />
            <stop offset="1" stopColor={mix(mix(C.paperCream, C.logicAmber, 0.45), '#FFD58A', sunset)} />
          </linearGradient>
        </defs>
        <rect x={-400} y={-200} width={2720} height={1400} fill="url(#shore-sky)" />
        <circle cx={1560} cy={260 + sunset * 300} r={300} fill="#FFE7AE" opacity={0.45 + sunset * 0.3} style={{filter: 'blur(40px)'}} />
        {sunset > 0 && <circle cx={1560} cy={600} r={90} fill="#FFE2A0" opacity={sunset} />}
        <g fill="#FFF6E6" opacity={0.8} style={{filter: 'blur(3px)'}}>
          {[[360, 160], [1100, 110]].map(([x, y], i) => (
            <g key={i} transform={`translate(${t * 12} 0)`}>
              {Array.from({length: 5}, (_, j) => <circle key={j} cx={x + (j - 2) * 50} cy={y - Math.sin((j / 4) * Math.PI) * 34} r={40 + r() * 20} />)}
            </g>
          ))}
        </g>
        {/* the island's green hills behind the village */}
        <path d="M -400 640 Q 200 420 760 520 Q 1200 380 1700 500 Q 2100 560 2320 520 L 2320 800 L -400 800 Z" fill={mix(JUNGLE, C.paperCream, 0.4)} />
      </Plane>
      <Plane cam={cam} depth={0.55}>
        <Palm x={170} y={720} h={420} lean={0.15} sway={Math.sin(t * 1.3) * 3} />
        <Palm x={1760} y={720} h={460} lean={-0.18} sway={Math.sin(t * 1.1 + 1) * 3} />
        <Palm x={1400} y={700} h={340} lean={0.1} tone={mix(JUNGLE, C.paperCream, 0.25)} sway={Math.sin(t * 1.5 + 3) * 3} />
        <House x={430} y={730} w={330} />
        <House x={1580} y={736} w={300} />
      </Plane>
      <Plane cam={cam} depth={0.85}>
        <path d={`M -400 ${BEACH - 120} Q 960 ${BEACH - 150} 2320 ${BEACH - 120} L 2320 1300 L -400 1300 Z`} fill={SAND} />
        <path d={`M -400 ${BEACH + 20} Q 960 ${BEACH} 2320 ${BEACH + 20} L 2320 1300 L -400 1300 Z`} fill={mix(SAND, C.insightTeal, 0.25)} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Fei x={960} y={BEACH} d={280} turn={0.95} ink={INK.R} seed={21} />
        <Person look={ELDER} state={st(nodPose({lookX: 0.2}), 'neutral')} x={300} feet={BEACH + 6} scale={0.5} />
        <Person look={DAD} state={st(nodPose({armL: ACT.braggart.armL}), 'happy')} x={520} feet={BEACH + 10} scale={0.52} />
        <Person look={KID} state={kidState ?? st(kidPalm ? {...ACT.emptyHand, lookX: 0.3, lookY: -0.2} : nodPose(), kidPalm ? 'proud' : 'happy')} x={690} feet={BEACH + 16} scale={0.52} />
        <Person look={MUM} state={st(nodPose(), 'happy')} x={1230} feet={BEACH + 10} scale={0.5} flip />
        <Person look={NEIGHBOR} state={st(nodPose({lookX: -0.2}), 'neutral')} x={1420} feet={BEACH + 8} scale={0.52} flip />
        <Person look={ELDER2} state={st(nodPose(), 'happy')} x={1610} feet={BEACH + 6} scale={0.48} flip />
        {children}
      </Plane>
      {/* golden light from the right (stronger and pinker at sunset) */}
      <AbsoluteFill style={{background: 'linear-gradient(250deg, rgba(255,216,154,0.34) 0%, rgba(255,216,154,0) 55%)', mixBlendMode: 'screen'}} />
      {sunset > 0 && <AbsoluteFill style={{background: `linear-gradient(250deg, rgba(255,170,110,${0.35 * sunset}) 0%, rgba(240,120,110,${0.12 * sunset}) 70%)`, mixBlendMode: 'soft-light'}} />}
      {/* FRONT: the sea we're floating in */}
      <Plane cam={cam} depth={1.2}>
        <path d={`M -400 ${BEACH + 90} ${Array.from({length: 22}, (_, i) => `Q ${-400 + i * 130 + 65} ${BEACH + 90 + (i % 2 ? 10 : -10) + Math.sin(t * 2 + i) * 6} ${-400 + (i + 1) * 130} ${BEACH + 90}`).join(' ')} L 2460 1400 L -400 1400 Z`} fill={mix(C.insightTeal, C.inkNavy, 0.12)} />
        <g stroke="#E8FFF9" strokeLinecap="round" opacity={0.55}>
          {Array.from({length: 26}, (_, i) => {
            const x = ((r() * 2400 + t * (30 + (i % 4) * 12)) % 2400) - 300;
            const y = BEACH + 120 + r() * 220;
            return <line key={i} x1={x} x2={x + 40 + r() * 60} y1={y} y2={y} strokeWidth={3 + (y - BEACH) / 60} />;
          })}
        </g>
      </Plane>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};
