// CHAPTER 1 key frames beyond the market (look-dev 2026-12-04): back to Yap. Reuses the approved
// village, shore, globe and stone; new here are the living room, the canoe and raft, the route map,
// the tape measure, the receipt, the island's thought bubbles and the sunset grade.
import {geoInterpolate} from 'd3-geo';
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ACT, HOST, st} from './cast';
import {Cam, Plane} from './Classroom';
import {Globe, PALAU, YAP} from './Globe';
import {C, Contact, Finish, INK, InkDefs, mix, rng, TLB_FONT} from './look';
import {headAt, ThoughtBubble} from './Market';
import {Fei, Glint} from './Props';
import {DAD, ELDER, Gull, NEIGHBOR, Person, ShoreScene, VillageSet} from './Yap';

const TAPE = '#F2C230';
const WOOD = mix(C.logicAmber, '#6B4426', 0.6);
const WOOD_DK = mix(WOOD, C.inkNavy, 0.35);
const MAT = mix(C.paperCream, C.logicAmber, 0.45); // woven pandanus

/** Big map label: white with an ink outline, readable on a phone. */
export const MapLabel: React.FC<{x: number; y: number; t: string; size?: number; anchor?: 'start' | 'middle' | 'end'; spacing?: number; o?: number}> = ({x, y, t, size = 40, anchor = 'middle', spacing = 0, o = 1}) => (
  <text x={x} y={y} opacity={o} textAnchor={anchor} letterSpacing={spacing} fontFamily={TLB_FONT} fontWeight={800} fontSize={size} fill={C.snow} stroke={C.inkNavy} strokeWidth={size * 0.22} paintOrder="stroke" strokeLinejoin="round">{t}</text>
);
/** Open/closed Catmull-Rom through projected points. */
const smoothPath = (pts: [number, number][]) => {
  const n = pts.length;
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d + ' Z';
};
// Palau and Yap are too small for the 50m coastline data, so they're traced loosely here (lon, lat).
export const PALAU_LAND: [number, number][][] = [
  [[134.56, 7.75], [134.64, 7.7], [134.66, 7.6], [134.65, 7.48], [134.6, 7.38], [134.53, 7.34], [134.48, 7.37], [134.47, 7.47], [134.5, 7.6], [134.53, 7.7]], // Babeldaob
  [[134.44, 7.34], [134.5, 7.345], [134.49, 7.31], [134.45, 7.315]], // Koror
  [[134.45, 7.3], [134.4, 7.22], [134.34, 7.14], [134.3, 7.1], [134.32, 7.16], [134.38, 7.24]], // Rock Islands
  [[134.23, 7.03], [134.265, 7.03], [134.25, 6.98], [134.22, 6.99]], // Peleliu
  [[134.13, 6.92], [134.165, 6.92], [134.15, 6.885], [134.12, 6.89]], // Angaur
];
export const PALAU_REEF: [number, number][] = [[134.55, 8.0], [134.72, 7.78], [134.7, 7.5], [134.55, 7.25], [134.38, 7.05], [134.22, 6.93], [134.17, 7.02], [134.32, 7.25], [134.44, 7.6], [134.5, 7.9]];
export const YAP_LAND: [number, number][][] = [
  [[138.06, 9.55], [138.08, 9.57], [138.12, 9.58], [138.135, 9.56], [138.13, 9.52], [138.12, 9.48], [138.1, 9.44], [138.08, 9.43], [138.07, 9.46], [138.06, 9.5]],
  [[138.13, 9.555], [138.16, 9.585], [138.2, 9.6], [138.22, 9.57], [138.19, 9.53], [138.15, 9.52]],
  [[138.165, 9.595], [138.19, 9.625], [138.205, 9.615], [138.195, 9.595]],
];
const ISLE = mix(mix(C.paperCream, C.logicAmber, 0.42), '#7FB25E', 0.66);
const LAGOON = mix(C.insightTeal, '#BFF4EA', 0.55);
export const Isles: React.FC<{at: (p: [number, number]) => [number, number] | null; land: [number, number][][]; reef?: [number, number][]}> = ({at, land, reef}) => {
  const proj = (poly: [number, number][]) => poly.map(at).filter((p): p is [number, number] => !!p);
  return (
    <g>
      {reef && <path d={smoothPath(proj(reef))} fill={LAGOON} opacity={0.55} stroke="#E8FFF9" strokeWidth={5} strokeOpacity={0.6} />}
      {land.map((poly, i) => (
        <path key={i} d={smoothPath(proj(poly))} fill={ISLE} stroke={LAGOON} strokeWidth={16} paintOrder="stroke" filter={`url(#${INK.L}-thin)`} />
      ))}
    </g>
  );
};
/** A tiny outrigger canoe icon (for the route head). */
export const CanoeIcon: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter={`url(#${INK.R}-thin)`}>
    <path d="M -10 -8 Q -50 -60 -56 -120 Q 0 -96 70 -110 Q 30 -50 -10 -8 Z" fill={MAT} />
    <path d="M -90 -18 Q -80 0 -60 4 L 60 4 Q 80 0 90 -18 Q 60 18 0 20 Q -60 18 -90 -18 Z" fill={WOOD} />
  </g>
);
export const Dot: React.FC<{p: [number, number] | null; r?: number}> = ({p, r = 8}) => (p ? <circle cx={p[0]} cy={p[1]} r={r} fill={C.snow} stroke={C.inkNavy} strokeWidth={4} /> : null);

// ---- LD-21 (62.6–65 s) "It's called Yap, and it's out in the Pacific." ---------------------------------
/** Modern colours now (we're back in the present-tense explanation); the pin on Yap, small labels for
 *  scale, and PACIFIC OCEAN spread across the water on "Pacific". */
export const GlobePacific: React.FC = () => (
  <>
    <InkDefs />
    <Globe
      lon={133} lat={12} R={2400} cx={960} cy={560} clouds={0.35} stars={false}
      pin={{at: YAP, drop: 0, ring: 0.5, label: 'YAP'}}
      overlay={(at) => {
        const ph = at([122.6, 12.2]), gu = at([144.8, 13.45]), pa = at(PALAU);
        return (
          <g>
            <Dot p={ph} />
            {ph && <MapLabel x={ph[0] - 10} y={ph[1] + 62} t="Philippines" size={34} />}
            <Dot p={gu} />
            {gu && <MapLabel x={gu[0] + 22} y={gu[1] - 18} t="Guam" size={34} anchor="start" />}
            <Dot p={pa} />
            {pa && <MapLabel x={pa[0] - 24} y={pa[1] + 14} t="Palau" size={34} anchor="end" />}
            <MapLabel x={1330} y={300} t="PACIFIC OCEAN" size={92} spacing={14} />
          </g>
        );
      }}
    />
  </>
);

// ---- LD-22 (69.1 s) "Carved on islands hundreds of miles away" ----------------------------------------
/** Close on the globe: a dotted route draws from Palau to Yap; a tiny stone waits at Palau. */
export const GlobeRoute: React.FC<{draw?: number}> = ({draw = 0.72}) => (
  <>
    <InkDefs />
    <Globe
      lon={136.25} lat={8.35} R={11500} cx={960} cy={560} clouds={0.2} stars={false}
      pin={{at: YAP, drop: 0, ring: 0.4}}
      overlay={(at) => {
        const QUARRY: [number, number] = [134.38, 7.2]; // Palau's Rock Islands, where the stones were cut
        const lerp = geoInterpolate(QUARRY, YAP);
        const N = 26;
        const dots = Array.from({length: N + 1}, (_, i) => i / N).filter((k) => k <= draw).map((k) => at(lerp(k) as [number, number]));
        const head = at(lerp(draw) as [number, number]);
        const pa = at(PALAU), q = at(QUARRY), yp = at(YAP);
        const r = rng(8);
        return (
          <g>
            {/* a few calm wave marks so the open sea isn't empty */}
            <g stroke="#E8FFF9" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.28}>
              {Array.from({length: 22}, (_, i) => {
                const x = r() * 1920, y = r() * 1080;
                return <path key={i} d={`M ${x} ${y} q 14 -10 28 0 q 14 10 28 0`} />;
              })}
            </g>
            <Isles at={at} land={PALAU_LAND} reef={PALAU_REEF} />
            <Isles at={at} land={YAP_LAND} />
            {dots.map((p, i) => p && <circle key={i} cx={p[0]} cy={p[1]} r={9} fill={C.snow} stroke={C.inkNavy} strokeWidth={4} />)}
            {head && (
              <g>
                <circle cx={head[0]} cy={head[1]} r={30} fill={C.logicAmber} opacity={0.35} style={{filter: 'blur(6px)'}} />
                <CanoeIcon x={head[0]} y={head[1] + 6} s={0.42} />
              </g>
            )}
            {q && <Fei x={q[0] - 30} y={q[1] + 40} d={84} turn={0.9} ink={INK.R} seed={31} />}
            {pa && <MapLabel x={pa[0] - 90} y={pa[1] - 40} t="PALAU" size={52} anchor="end" />}
            {yp && <MapLabel x={yp[0] + 50} y={yp[1] + 20} t="YAP" size={64} anchor="start" />}
          </g>
        );
      }}
    />
  </>
);

// ---- LD-23 (65–67 s) "Some stones were up to twelve feet wide." -------------------------------------
/** A retractable tape measure pulled up to height h (px); `feet` labels the ticks. */
export const TapeMeasure: React.FC<{x: number; y: number; h: number; feet?: number; tag?: string; tagScale?: number}> = ({x, y, h, feet = 12, tag = '12 ft', tagScale = 1}) => {
  const step = h / feet;
  return (
    <g>
      <g filter={`url(#${INK.R})`}>
        <rect x={x - 20} y={y - h} width={40} height={h} fill={TAPE} />
        <path d={`M ${x - 24} ${y - h} L ${x + 24} ${y - h} L ${x + 24} ${y - h + 12} L ${x - 24} ${y - h + 12} Z`} fill={C.slate} />
      </g>
      <g stroke={C.inkNavy} strokeWidth={3}>
        {Array.from({length: feet * 4 + 1}, (_, i) => {
          const yy = y - (i * step) / 4;
          const big = i % 4 === 0;
          return <line key={i} x1={x - 20} x2={x - 20 + (big ? 22 : 10)} y1={yy} y2={yy} />;
        })}
      </g>
      {Array.from({length: feet - 1}, (_, i) => (
        <text key={i} x={x + 10} y={y - (i + 1) * step + 8} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={800} fontSize={20} fill={C.inkNavy}>{i + 1}</text>
      ))}
      {/* the case on the ground */}
      <g filter={`url(#${INK.R})`}>
        <rect x={x - 46} y={y - 64} width={92} height={78} rx={18} fill={C.signalCoral} />
        <circle cx={x} cy={y - 25} r={20} fill={mix(C.signalCoral, C.inkNavy, 0.3)} />
      </g>
      {/* the tag at the top */}
      <g transform={`translate(${x - 40} ${y - h - 12}) rotate(-6) scale(${tagScale})`} filter={`url(#${INK.R})`} opacity={tagScale > 0.02 ? 1 : 0}>
        <rect x={-250} y={-74} width={250} height={108} rx={20} fill={C.logicAmber} />
        <text x={-125} y={10} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={800} fontSize={84} fill={C.inkNavy}>{tag}</text>
      </g>
    </g>
  );
};

export const TwelveFeet: React.FC = () => {
  const cam: Cam = {z: 1.08, fx: 900, fy: 560, blurBoost: 1};
  const D = 760; // twelve feet next to a ~6 ft host (scale 0.57 → ~380 px tall)
  return (
    <VillageSet cam={cam} backBlur={1.8}>
      <Plane cam={cam} depth={1}>
        <Fei x={1150} y={990} d={D} turn={0.9} ink={INK.R} seed={12} glint={0.7} />
        <TapeMeasure x={760} y={992} h={D} />
        <Person look={HOST} state={st({...ACT.idle, lookX: 0.7, lookY: -1, headTilt: -10}, 'surprised')} x={520} feet={995} scale={0.57} />
      </Plane>
    </VillageSet>
  );
};

// ---- LD-24 (67.6–68.5 s) "That's taller than your ceiling." -------------------------------------------
const CEIL = 128;
const FLOOR = 868;
const WALL = mix(C.paperCream, C.insightTeal, 0.14);
const Cat: React.FC<{x: number; y: number; s: number; eye?: number}> = ({x, y, s, eye = 1}) => {
  const fur = mix(C.logicAmber, C.signalCoral, 0.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter={`url(#${INK.L})`}>
        <path d="M 70 -10 Q 150 -20 140 -70 Q 132 -100 110 -84" stroke={fur} strokeWidth={18} fill="none" strokeLinecap="round" />
        <ellipse cx={0} cy={-36} rx={96} ry={46} fill={fur} />
        <circle cx={-78} cy={-64} r={42} fill={fur} />
        <path d="M -112 -86 L -110 -128 L -84 -100 Z" fill={fur} />
        <path d="M -70 -102 L -50 -136 L -42 -96 Z" fill={fur} />
      </g>
      {/* stripes */}
      <g stroke={mix(fur, C.inkNavy, 0.35)} strokeWidth={7} strokeLinecap="round" fill="none">
        {[-30, 0, 30].map((dx) => <path key={dx} d={`M ${dx} -80 Q ${dx + 8} -50 ${dx} -24`} />)}
      </g>
      {/* one eye shut, one eye open and swivelled toward the stone */}
      <path d="M -102 -66 Q -92 -58 -82 -66" stroke={C.inkNavy} strokeWidth={5} fill="none" strokeLinecap="round" />
      {eye > 0.1 ? (
        <g transform={`translate(-60 -68) scale(1 ${eye}) translate(60 68)`}>
          <ellipse cx={-60} cy={-68} rx={11} ry={13} fill="#F4E36A" stroke={C.inkNavy} strokeWidth={4} />
          <ellipse cx={-64} cy={-70} rx={4} ry={9} fill={C.inkNavy} />
        </g>
      ) : (
        <path d="M -70 -66 Q -60 -58 -50 -66" stroke={C.inkNavy} strokeWidth={5} fill="none" strokeLinecap="round" />
      )}
      <path d="M -82 -46 l -6 6 m 6 -6 l 6 6" stroke={C.inkNavy} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};
const Sofa: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
  const fab = mix(C.insightTeal, C.inkNavy, 0.25);
  return (
    <g filter={`url(#${INK.L})`}>
      <rect x={x} y={y - 260} width={w} height={170} rx={40} fill={fab} />
      <rect x={x + 30} y={y - 130} width={w - 60} height={80} rx={26} fill={mix(fab, C.paperCream, 0.12)} />
      <rect x={x - 30} y={y - 170} width={90} height={150} rx={36} fill={mix(fab, C.inkNavy, 0.1)} />
      <rect x={x + w - 60} y={y - 170} width={90} height={150} rx={36} fill={mix(fab, C.inkNavy, 0.1)} />
      <rect x={x} y={y - 60} width={w} height={50} rx={14} fill={mix(fab, C.inkNavy, 0.25)} />
      <rect x={x + 10} y={y - 14} width={22} height={18} fill={WOOD_DK} />
      <rect x={x + w - 32} y={y - 14} width={22} height={18} fill={WOOD_DK} />
      <rect x={x + 60} y={y - 220} width={130} height={100} rx={30} fill={C.signalCoral} transform={`rotate(-8 ${x + 125} ${y - 170})`} />
    </g>
  );
};

/** Animation: stoneX/spin (rolling in from the door), hit 0..1 (cracks + impact strokes), dust = seconds since the
 *  bonk (< 0: none), swing (lamp, degrees), pic (picture tilt), catEye 0..1, scrape 0..1 (ceiling scrape trail). */
export const LivingRoom: React.FC<{swing?: number; dust?: number; cam?: Cam; stoneX?: number; spin?: number; hit?: number; pic?: number; catEye?: number; scrape?: number}> = ({swing = -16, dust, cam = {z: 1.04, fx: 900, fy: 520}, stoneX = 560, spin = 0, hit = 1, pic = 9, catEye = 1, scrape = 0}) => {
  const r = rng(77);
  const hitX = stoneX;
  const fall = Math.max(0, dust ?? 0);
  const dustO = dust === undefined ? 1 : dust < 0 ? 0 : Math.min(1, dust * 6) * Math.max(0, 1 - Math.max(0, dust - 1.6) / 1.2);
  return (
    <AbsoluteFill style={{background: WALL}}>
      <InkDefs rim="#FFE2B0" />
      <Plane cam={cam} depth={0.9}>
        {/* ceiling (seen from below), cornice, wall with soft stripes, skirting, floor boards */}
        <rect x={-200} y={-200} width={2320} height={CEIL + 200} fill={mix(C.paperCream, C.snow, 0.5)} />
        <rect x={-200} y={CEIL} width={2320} height={FLOOR - CEIL} fill={WALL} />
        <g fill={mix(WALL, C.insightTeal, 0.25)} opacity={0.5}>
          {Array.from({length: 26}, (_, i) => <rect key={i} x={-200 + i * 90} y={CEIL} width={30} height={FLOOR - CEIL} />)}
        </g>
        <rect x={-200} y={CEIL - 6} width={2320} height={26} fill={mix(C.paperCream, C.slate, 0.15)} />
        <rect x={-200} y={FLOOR - 30} width={2320} height={30} fill={mix(C.paperCream, WOOD, 0.4)} />
        <rect x={-200} y={FLOOR} width={2320} height={400} fill={mix(WOOD, C.paperCream, 0.35)} />
        <g stroke={mix(WOOD, C.inkNavy, 0.2)} strokeWidth={3} opacity={0.5}>
          {Array.from({length: 20}, (_, i) => <line key={i} x1={-200 + i * 140} y1={FLOOR} x2={-800 + i * 200} y2={1300} />)}
        </g>
        {/* the doorway on the left, daylight beyond; the lintel splintered where the stone came through */}
        <rect x={150} y={330} width={500} height={FLOOR - 330} fill={mix('#BFE6D8', '#FFF0C8', 0.4)} />
        <path d={`M 150 ${FLOOR - 60} Q 400 ${FLOOR - 120} 650 ${FLOOR - 70} L 650 ${FLOOR} L 150 ${FLOOR} Z`} fill={mix('#7FB25E', C.paperCream, 0.3)} />
        <g filter={`url(#${INK.L})`} fill={mix(WOOD, C.paperCream, 0.25)}>
          <rect x={120} y={330} width={34} height={FLOOR - 330} />
          <rect x={646} y={330} width={34} height={FLOOR - 330} />
          <path d="M 110 300 L 300 300 L 318 334 L 284 318 L 270 346 L 248 320 L 110 334 Z" />
          <path d="M 690 300 L 820 300 L 820 334 L 700 334 L 712 316 Z" transform="rotate(16 690 300)" />
        </g>
        {/* tilted picture, a window with daylight */}
        <g transform={`rotate(${pic} 1420 330)`} filter={`url(#${INK.L})`}>
          <rect x={1320} y={250} width={200} height={160} fill={WOOD} />
          <rect x={1336} y={266} width={168} height={128} fill={mix(C.insightTeal, C.paperCream, 0.5)} />
          <Fei x={1420} y={384} d={90} turn={0.9} ink={`${INK.L}-thin`} seed={2} />
        </g>
        <line x1={1420} y1={220} x2={1400} y2={252} stroke={C.inkNavy} strokeWidth={3} />
        <g filter={`url(#${INK.L})`}>
          <rect x={1660} y={230} width={240} height={340} fill={mix('#BFE6D8', '#FFF0C8', 0.5)} />
          <rect x={1660} y={230} width={240} height={340} fill="none" stroke={C.snow} strokeWidth={16} />
          <line x1={1780} x2={1780} y1={230} y2={570} stroke={C.snow} strokeWidth={10} />
        </g>
        {/* rug */}
        <ellipse cx={1180} cy={970} rx={560} ry={70} fill={mix(C.signalCoral, C.paperCream, 0.45)} />
        <ellipse cx={1180} cy={970} rx={500} ry={56} fill="none" stroke={mix(C.signalCoral, C.paperCream, 0.1)} strokeWidth={8} strokeDasharray="22 14" />
      </Plane>
      <Plane cam={cam} depth={1}>
        {/* the stone's soft shadow on the back wall (daylight from the door, left) */}
        <ellipse cx={hitX + 110} cy={500} rx={360} ry={350} fill={C.deepInk} opacity={0.14} style={{filter: 'blur(26px)'}} />
        {/* the stone: wedged floor to ceiling, ceiling cracked where it bonked */}
        <Fei x={hitX} y={FLOOR + 30} d={FLOOR + 30 - CEIL} turn={0.95} ink={INK.L} seed={14} spin={spin} />
        {scrape > 0 && <path d={`M 240 ${CEIL + 4} Q ${240 + (hitX - 240) * 0.5} ${CEIL + 10} ${hitX} ${CEIL + 4}`} stroke={mix(C.slate, C.paperCream, 0.3)} strokeWidth={6} fill="none" strokeDasharray="30 12" opacity={scrape} />}
        <g stroke={C.inkNavy} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, hit * 3)} transform={`translate(${hitX} ${CEIL}) scale(${0.3 + 0.7 * Math.min(1, hit * 2)}) translate(${-hitX} ${-CEIL})`}>
          {[-150, -60, 20, 110, 190].map((dx, i) => (
            <path key={i} d={`M ${hitX + dx * 0.2} ${CEIL + 8} l ${dx * 0.4} ${-14 - (i % 2) * 14} l ${dx * 0.35} ${8 - i * 4} l ${dx * 0.3} ${-10}`} />
          ))}
        </g>
        {/* impact strokes: out at the ceiling either side of the hit, never on the stone's face */}
        <g stroke={C.inkNavy} strokeWidth={7} strokeLinecap="round" opacity={hit > 0 && hit < 1 ? 1 - hit : hit >= 1 ? 1 : 0}>
          {[[-1, 0], [-1, 1], [1, 0], [1, 1]].map(([sx, k], i) => (
            <line key={i} x1={hitX + sx * (205 + k * 40)} y1={CEIL + 18 + k * 46} x2={hitX + sx * (275 + k * 70)} y2={CEIL + 8 + k * 70} />
          ))}
        </g>
        {/* pendant lamp, swinging from the knock */}
        <g transform={`rotate(${swing} 1150 ${CEIL})`}>
          <line x1={1150} y1={CEIL} x2={1150} y2={CEIL + 230} stroke={C.inkNavy} strokeWidth={4} />
          <path d={`M 1086 ${CEIL + 300} Q 1150 ${CEIL + 200} 1214 ${CEIL + 300} Z`} fill={C.logicAmber} filter={`url(#${INK.L})`} />
          <ellipse cx={1150} cy={CEIL + 300} rx={64} ry={10} fill="#FFF4D0" />
        </g>
        {/* swing arcs trailing the lamp */}
        <g stroke={C.inkNavy} strokeWidth={4} fill="none" strokeLinecap="round" opacity={Math.min(0.45, Math.abs(swing) / 30)} transform={swing > 0 ? `scale(-1 1) translate(${-2300} 0)` : undefined}>
          <path d={`M ${1150} ${CEIL + 312} Q ${1190} ${CEIL + 330} ${1236} ${CEIL + 318}`} />
          <path d={`M ${1130} ${CEIL + 290} Q ${1170} ${CEIL + 306} ${1206} ${CEIL + 298}`} />
        </g>
        <Contact cx={1340} cy={FLOOR + 40} rx={340} o={0.32} />
        <Sofa x={1040} y={FLOOR + 40} w={620} />
        <Cat x={1440} y={FLOOR - 92} s={0.9} eye={catEye} />
        {/* plaster dust drifting down, chunks mid-fall */}
        <g opacity={dustO} transform={`translate(0 ${fall * 60})`}>
          {Array.from({length: 46}, (_, i) => {
            const x = hitX + (r() - 0.5) * 900, y = CEIL + 20 + r() * r() * 260;
            return <circle key={i} cx={x} cy={y} r={2 + r() * 6} fill={C.snow} opacity={0.85 - (y - CEIL) / 400} />;
          })}
          <g style={{filter: 'blur(10px)'}} fill={C.snow} opacity={0.6}>
            <ellipse cx={hitX - 120 - fall * 40} cy={CEIL + 50} rx={140 + fall * 60} ry={40 + fall * 10} />
            <ellipse cx={hitX + 150 + fall * 40} cy={CEIL + 60} rx={120 + fall * 60} ry={36 + fall * 10} />
          </g>
          {[[-430, 240, 18], [420, 300, 16], [470, 420, 11]].map(([dx, y, s], i) => (
            <path key={i} d={`M ${hitX + dx} ${CEIL + y + fall * fall * 200} l ${s} ${-s * 0.4} l ${s * 0.5} ${s} l ${-s * 1.2} ${s * 0.5} Z`} fill={mix(C.paperCream, C.slate, 0.2)} stroke={C.inkNavy} strokeWidth={3} />
          ))}
        </g>
      </Plane>
      {/* daylight from the door, warm lamp pool */}
      <AbsoluteFill style={{background: 'linear-gradient(100deg, rgba(255,246,220,0.35) 0%, rgba(255,246,220,0) 45%)', mixBlendMode: 'screen'}} />
      {/* FRONT: a houseplant leaf, out of focus */}
      <Plane cam={cam} depth={1.3} blur={9}>
        <g fill={mix('#4E8B4A', C.inkNavy, 0.45)}>
          {[-40, -15, 10].map((a, i) => <path key={i} d="M 1960 1100 Q 1760 900 1700 700 Q 1840 860 2000 1000 Z" transform={`rotate(${a} 1960 1100)`} />)}
        </g>
      </Plane>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};

// ---- LD-25 (71.5 s) "so getting one home was an adventure." ------------------------------------------
/** Smooth open curve through points (Catmull-Rom), as a path continuation. */
const curve = (pts: [number, number][]) => {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d;
};
const SWELL: [number, number][] = [[-400, 700], [100, 640], [520, 706], [860, 690], [1180, 604], [1500, 548], [1820, 610], [2400, 650]];
const shift = (pts: [number, number][], dy: number, rip = 0, ph = 0): [number, number][] => {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    for (let k = 0; k < 4; k++) {
      const t = k / 4;
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + dy + (k % 2 ? -rip : rip) * Math.sin(i + k + ph)]);
    }
  }
  out.push([pts[pts.length - 1][0], pts[pts.length - 1][1] + dy]);
  return out;
};
const wave = (y: number, amp: number, len: number, phase: number, x0 = -400, x1 = 2400, bottom = 1400) => {
  let d = `M ${x0} ${y}`;
  for (let x = x0; x < x1; x += len) d += ` q ${len / 4} ${-amp * (1 + 0.3 * Math.sin(x * 0.01 + phase))} ${len / 2} 0 q ${len / 4} ${amp * 0.5} ${len / 2} 0`;
  return d + ` L ${x1} ${bottom} L ${x0} ${bottom} Z`;
};
export const Canoe: React.FC<{x: number; y: number; rot?: number; lean?: number; stroke?: number}> = ({x, y, rot = 0, lean = 8, stroke = 0}) => {
  const s = 0.36;
  const top = -22;
  const feet = top + (780 - 560) * s;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {/* outrigger on the far side */}
      <g filter={`url(#${INK.R}-thin)`}>
        {[-150, 60].map((bx) => <path key={bx} d={`M ${bx} ${top} L ${bx - 20} -96`} stroke={WOOD_DK} strokeWidth={10} strokeLinecap="round" />)}
        <ellipse cx={-50} cy={-98} rx={230} ry={13} fill={WOOD_DK} />
      </g>
      {/* crab-claw sail */}
      <g filter={`url(#${INK.R})`}>
        <path d="M -10 -40 Q -140 -200 -170 -400 Q 10 -330 240 -360 Q 120 -170 -10 -40 Z" fill={MAT} />
      </g>
      <g stroke={mix(MAT, C.inkNavy, 0.25)} strokeWidth={3} opacity={0.6}>
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-60 - i * 12} ${-110 - i * 38} Q ${40} ${-130 - i * 34} ${110 + i * 18} ${-120 - i * 32}`} fill="none" />)}
      </g>
      <path d="M -10 -40 Q -140 -200 -170 -400" stroke={WOOD_DK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M -10 -40 Q 120 -170 240 -360" stroke={WOOD_DK} strokeWidth={9} fill="none" strokeLinecap="round" />
      {/* two paddlers, leaning into it */}
      <Person look={DAD} state={st({...ACT.idle, armR: {upper: 50, fore: 70, hand: 'fist'}, armL: {upper: 8, fore: -30, hand: 'fist'}, lean, lookX: 0.8}, 'concerned', {breath: Math.sin(stroke * 6)})} x={-150} feet={feet} scale={s} />
      <Person look={NEIGHBOR} state={st({...ACT.idle, armR: {upper: 50, fore: 70, hand: 'fist'}, armL: {upper: 8, fore: -30, hand: 'fist'}, lean, lookX: -0.9, lookY: -0.2}, 'surprised', {breath: Math.sin(stroke * 6 + 1)})} x={120} feet={feet} scale={s} />
      {/* paddles */}
      {[-150, 120].map((px, i) => (
        <g key={px} transform={`rotate(${Math.sin((stroke + i * 0.15) * Math.PI * 2) * 9} ${px + 56} -136)`}>
          <line x1={px + 56} y1={-136} x2={px + 156} y2={44} stroke={WOOD_DK} strokeWidth={8} strokeLinecap="round" />
          <ellipse cx={px + 158} cy={48} rx={12} ry={30} transform={`rotate(-29 ${px + 158} 48)`} fill={WOOD} stroke={C.inkNavy} strokeWidth={3} />
        </g>
      ))}
      {/* hull: upswept ends, a painted band */}
      <g filter={`url(#${INK.R})`}>
        <path d={`M -310 -84 Q -280 -30 -230 ${top} L 230 ${top} Q 280 -30 310 -84 Q 300 -36 262 12 Q 0 42 -262 12 Q -300 -36 -310 -84 Z`} fill={WOOD} />
      </g>
      <path d={`M -250 -6 Q 0 14 250 -6`} stroke={C.signalCoral} strokeWidth={10} fill="none" />
      <path d={`M -238 ${top + 2} L 238 ${top + 2}`} stroke={mix(WOOD, C.paperCream, 0.35)} strokeWidth={6} />
    </g>
  );
};
export const Raft: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <g filter={`url(#${INK.R}-thin)`}>
      {Array.from({length: 7}, (_, i) => {
        const yy = -46 + i * 11;
        return <rect key={i} x={-200 + i * 6} y={yy} width={400} height={16} rx={8} fill={mix('#C8B060', WOOD, i * 0.07)} />;
      })}
    </g>
    <g stroke={WOOD_DK} strokeWidth={2} opacity={0.7}>
      {Array.from({length: 7}, (_, i) => [-120, -10, 100].map((nx) => <line key={`${i}${nx}`} x1={nx + i * 6 + (i % 2) * 30} x2={nx + i * 6 + (i % 2) * 30} y1={-46 + i * 11} y2={-30 + i * 11} />))}
    </g>
    <g stroke={mix(MAT, WOOD_DK, 0.5)} strokeWidth={6}>
      {[-150, 0, 150].map((lx) => <line key={lx} x1={lx} y1={-50} x2={lx + 30} y2={30} />)}
    </g>
    <Fei x={20} y={-38} d={280} lying tilt={0.3} ink={INK.R} seed={40} />
  </g>
);

export const CanoeVoyage: React.FC<{t?: number; cam?: Cam; lean?: number}> = ({t = 0, cam = {z: 1.14, fx: 960, fy: 560}, lean = 8}) => {
  const r = rng(61);
  const HZ = 470;
  return (
    <AbsoluteFill style={{background: mix(C.slate, C.paperCream, 0.4)}}>
      <InkDefs rim="#FFE2B0" />
      <Plane cam={cam} depth={0.3}>
        <defs>
          <linearGradient id="canoe-sky" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={mix(C.slate, C.inkNavy, 0.35)} />
            <stop offset="0.45" stopColor={mix(C.slate, C.paperCream, 0.45)} />
            <stop offset="1" stopColor={mix(C.paperCream, C.logicAmber, 0.4)} />
          </linearGradient>
        </defs>
        <rect x={-400} y={-200} width={2720} height={HZ + 260} fill="url(#canoe-sky)" />
        <circle cx={1660} cy={240} r={320} fill="#FFE7AE" opacity={0.55} style={{filter: 'blur(40px)'}} />
        <circle cx={1660} cy={240} r={52} fill="#FFF6DC" />
        {/* the storm passing on the left: heavy cloud, slanting rain */}
        <g stroke={mix(C.slate, C.inkNavy, 0.3)} strokeWidth={4} opacity={0.5}>
          {Array.from({length: 70}, (_, i) => {
            const x = -100 + r() * 900, y = 160 + r() * 260;
            return <line key={i} x1={x} y1={y} x2={x - 26} y2={y + 70} />;
          })}
        </g>
        <g fill={mix(C.slate, C.inkNavy, 0.45)} style={{filter: 'blur(4px)'}}>
          <ellipse cx={300 + t * 20} cy={-40} rx={760} ry={200} />
          {Array.from({length: 11}, (_, i) => <circle key={i} cx={-160 + i * 92 + t * 20} cy={150 - Math.sin((i / 10) * Math.PI) * 90} r={90 + r() * 50} />)}
        </g>
        <g fill={mix(C.slate, C.paperCream, 0.2)} opacity={0.6} style={{filter: 'blur(4px)'}}>
          {Array.from({length: 6}, (_, i) => <circle key={i} cx={40 + i * 120 + t * 20} cy={250 + (i % 2) * 20} r={60} />)}
        </g>
      </Plane>
      <Plane cam={cam} depth={0.55}>
        <rect x={-400} y={HZ} width={2720} height={800} fill={mix(C.insightTeal, C.inkNavy, 0.35)} />
        <rect x={1460} y={HZ} width={400} height={120} fill="#FFF1C8" opacity={0.35} style={{filter: 'blur(12px)'}} />
        <path d={wave(HZ + 50, 22, 220, 1 + t)} fill={mix(C.insightTeal, C.inkNavy, 0.28)} />
        <path d={wave(HZ + 110, 34, 300, 2 + t)} fill={mix(C.insightTeal, C.inkNavy, 0.2)} />
        <Gull x={1300} y={300} s={0.5} />
      </Plane>
      <Plane cam={cam} depth={1}>
        {/* the swell the canoe rides, the trough the raft sits in */}
        <path d={`${curve(SWELL)} L 2400 1400 L -400 1400 Z`} fill={mix(C.insightTeal, C.inkNavy, 0.16)} />
        <path d={curve(SWELL.slice(4, 7))} stroke="#EFFFFA" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} transform="translate(0 -4)" />
        {/* tow rope, sagging into the water between them */}
        <path d="M 880 580 Q 790 690 700 684" stroke={mix(MAT, WOOD_DK, 0.4)} strokeWidth={7} fill="none" strokeLinecap="round" />
        <Raft x={520} y={690 + Math.sin(t * 2.1 + 1.5) * 12} rot={6 + Math.sin(t * 1.9 + 1) * 6} s={0.95} />
        <Canoe x={1180} y={606 + Math.sin(t * 2.1) * 10} rot={-5 + Math.sin(t * 1.7) * 4} lean={lean} stroke={t * 0.9} />
        {/* the near face of the swell, lapping over the hulls, with foam along its lip */}
        <path d={`${curve(shift(SWELL, 22, 7, t * 3))} L 2400 1400 L -400 1400 Z`} fill={mix(C.insightTeal, C.inkNavy, 0.08)} />
        <path d={curve(shift(SWELL, 22, 7, t * 3))} stroke="#E8FFF9" strokeWidth={5} fill="none" opacity={0.55} />
        <g stroke="#E8FFF9" strokeLinecap="round" opacity={0.4}>
          {Array.from({length: 30}, (_, i) => {
            const x = r() * 1920, y = 740 + r() * 260;
            return <line key={i} x1={x} x2={x + 30 + r() * 60} y1={y} y2={y - 4} strokeWidth={3 + (y - 700) / 70} />;
          })}
        </g>
        {/* spray at the bow and against the raft */}
        <g fill="#F2FFFB">
          {Array.from({length: 26}, (_, i) => {
            const bow = i < 16;
            const x = bow ? 1460 + r() * 90 : 300 + r() * 80, y = bow ? 520 + r() * 90 : 640 + r() * 60;
            return <circle key={i} cx={x} cy={y} r={3 + r() * 7} opacity={0.85} />;
          })}
        </g>
        <path d="M 1420 600 Q 1490 560 1520 600 Q 1560 560 1590 610" stroke="#F2FFFB" strokeWidth={9} fill="none" strokeLinecap="round" />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(250deg, rgba(255,216,154,0.3) 0%, rgba(255,216,154,0) 50%)', mixBlendMode: 'screen'}} />
      {/* FRONT: a big wave rolling past the lens */}
      <Plane cam={cam} depth={1.3} blur={8}>
        <path d={`M -400 1040 Q 100 920 600 1000 Q 1100 1080 1500 960 Q 1900 860 2400 980 L 2400 1400 L -400 1400 Z`} fill={mix(C.insightTeal, C.inkNavy, 0.3)} />
        <path d="M 1280 985 Q 1500 920 1720 925" stroke="#E8FFF9" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.7} />
      </Plane>
      <Finish vignette={0.34} />
    </AbsoluteFill>
  );
};

// ---- LD-26 (77.9–80.6 s) "So when one was sold… it just stayed put. No receipt." -------------------
export const Receipt: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <g filter={`url(#${INK.R})`}>
      <path d="M -60 -100 Q -20 -110 60 -96 Q 74 0 56 100 L 44 90 L 32 102 L 20 90 L 8 102 L -4 90 L -16 102 L -28 90 L -40 102 L -52 90 L -64 100 Q -78 0 -60 -100 Z" fill="#FFFDF4" />
    </g>
    <g stroke={C.slate} strokeWidth={5} strokeLinecap="round">
      {[-70, -46, -22, 2, 26].map((yy, i) => <line key={yy} x1={-40} x2={i === 4 ? 0 : 40} y1={yy} y2={yy + 2} />)}
      <line x1={-40} x2={44} y1={56} y2={58} strokeWidth={8} stroke={C.inkNavy} />
    </g>
    {/* breeze lines */}
    <g stroke={C.snow} strokeWidth={6} strokeLinecap="round" opacity={0.9}>
      <path d="M -170 -40 Q -120 -60 -90 -50" fill="none" />
      <path d="M -190 20 Q -130 0 -96 12" fill="none" />
    </g>
  </g>
);

export const StoneSale: React.FC = () => {
  const cam: Cam = {z: 1.3, fx: 1040, fy: 660, blurBoost: 1};
  const S = 0.62;
  return (
    <VillageSet cam={cam} backBlur={2}>
      <Plane cam={cam} depth={1}>
        <Fei x={640} y={1004} d={600} turn={0.8} ink={INK.R} seed={33} glint={0.4} />
        {/* the elder (seller) pats the stone goodbye with one hand and shakes with the other */}
        <Person look={ELDER} state={st({...ACT.idle, armR: {upper: 70, fore: 20, hand: 'open'}, armL: {upper: 64, fore: 18, hand: 'open'}, lookX: 0.6, headTilt: -4}, 'happy')} x={980} feet={1000} scale={S} />
        <Person look={NEIGHBOR} state={st({...ACT.idle, armR: {upper: 70, fore: 20, hand: 'fist'}, lookX: 0.6, headTilt: 3}, 'happy')} x={1302} feet={1002} scale={S} flip />
      </Plane>
      <Plane cam={cam} depth={1.12} blur={0.8}>
        <Receipt x={1420} y={420} s={1.1} rot={-18} />
      </Plane>
    </VillageSet>
  );
};

// ---- LD-27 (82.4 s) "The whole island just remembered." -----------------------------------------------
/** What each house is thinking: the stone, with the buyer beside it. */
export const Memory: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g>
    <Fei x={x - 34 * k} y={y + 46 * k} d={104 * k} turn={0.9} ink={`${INK.R}-thin`} seed={33} />
    <Person look={NEIGHBOR} state={st({...ACT.idle, lookX: -0.5}, 'happy')} x={x + 46 * k} feet={y + 52 * k} scale={0.14 * k} flip />
  </g>
);
export const IslandRemembers: React.FC = () => {
  const cam: Cam = {z: 1, fx: 960, fy: 520};
  const bubbles: [number, number, number, number, number][] = [
    // x, y, r, from-x, from-y (the roof it rises from)
    [430, 220, 132, 430, 370],
    [1560, 270, 120, 1560, 440],
    [700, 450, 78, 690, 560],
    [1270, 440, 82, 1250, 560],
  ];
  return (
    <VillageSet cam={cam} farHouses={[[690, 650, 190], [1250, 652, 200]]}>
      <Plane cam={cam} depth={0.6}>
        {bubbles.map(([x, y, rr, fx, fy], i) => (
          <ThoughtBubble key={i} x={x} y={y} r={rr} fx={fx} fy={fy}>
            <Memory x={x} y={y - rr * 0.18} k={rr / 120} />
          </ThoughtBubble>
        ))}
      </Plane>
    </VillageSet>
  );
};

// ---- LD-28 (88.5–92.4 s) "money doesn't have to be something you hold… everyone remembers." -------
export const StoneOutline: React.FC<{x: number; y: number; r: number; o?: number; w?: number}> = ({x, y, r, o = 1, w = 6}) => (
  <g opacity={o} fill="none" stroke="#FFE3A0" strokeWidth={w}>
    <circle cx={x} cy={y} r={r} />
    <circle cx={x} cy={y} r={r * 0.24} />
  </g>
);
export const SunsetMemory: React.FC = () => {
  // [x, feet, scale] of each villager, and where their memory bubble has drifted to
  const people: [number, number, number, number, number][] = [
    [300, 806, 0.5, 430, 400], [520, 810, 0.52, 610, 300], [690, 816, 0.52, 812, 250],
    [1230, 810, 0.5, 1110, 262], [1420, 808, 0.52, 1320, 320], [1610, 806, 0.48, 1500, 410],
  ];
  const ring = {x: 960, y: 210};
  return (
    <ShoreScene sunset={1} kidPalm t={0.4}>
      {people.map(([x, f, s, bx, by], i) => {
        const h = headAt(x, f, s);
        return (
          <g key={i}>
            <circle cx={(h.x + bx) / 2} cy={(h.y - 70 + by) / 2} r={6} fill="#FFF4D8" opacity={0.6} />
            <circle cx={bx} cy={by} r={46} fill="#FFF4D8" opacity={0.28} stroke="#FFF4D8" strokeWidth={3} />
            <StoneOutline x={bx} y={by} r={26} w={5} />
          </g>
        );
      })}
      {/* the glowing ring the memories gather into */}
      <g style={{filter: 'blur(14px)'}}>
        <StoneOutline x={ring.x} y={ring.y} r={120} w={34} o={0.8} />
      </g>
      <StoneOutline x={ring.x} y={ring.y} r={120} w={10} />
      <Glint x={ring.x - 70} y={ring.y - 94} s={0.5} />
    </ShoreScene>
  );
};
