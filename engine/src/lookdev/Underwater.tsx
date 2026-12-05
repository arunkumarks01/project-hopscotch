// UNDER THE SEA (look-dev 2026-12-04): the hook's gag, "It was at the bottom of the sea."
// Light comes from the surface above (INK.top), the water darkens and cools with depth, and things
// further away fade into the blue (aerial perspective, underwater). Two looks: the descent and the
// giant stone on the sand with a crab sitting on it.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Contact, Finish, INK, InkDefs, mix, rng} from './look';
import {Fei} from './Props';

const SHALLOW = mix(C.insightTeal, '#9FEDE2', 0.35);
const MID = mix(C.insightTeal, C.inkNavy, 0.35);
const DEEP = mix(C.inkNavy, C.deepInk, 0.4);
const WATER_TINT = mix(C.insightTeal, C.inkNavy, 0.5);
const SANDY = mix(mix(C.paperCream, C.insightTeal, 0.3), MID, 0.3);

/** Shafts of sunlight from the surface. */
const Rays: React.FC<{o?: number; seed?: number}> = ({o = 0.3, seed = 3}) => {
  const r = rng(seed);
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', filter: 'blur(16px)'}}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <defs>
          <linearGradient id={`ray${seed}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E8FFF8" stopOpacity={o} />
            <stop offset="1" stopColor="#E8FFF8" stopOpacity={0} />
          </linearGradient>
        </defs>
        {Array.from({length: 7}, (_, i) => {
          const x = 120 + i * 270 + r() * 120;
          const w = 50 + r() * 90;
          return <path key={i} d={`M ${x} -20 L ${x + w} -20 L ${x + w * 2.6 + 160} 1100 L ${x + 120} 1100 Z`} fill={`url(#ray${seed})`} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** A simple fish: body, tail, eye. Ink outline at small scale. */
const Fish: React.FC<{x: number; y: number; s: number; color: string; flip?: boolean; ink?: boolean}> = ({x, y, s, color, flip, ink = true}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter={ink ? `url(#${INK.top}-fish)` : undefined}>
    <path d="M 40 0 Q 70 -22 78 -26 Q 72 0 78 26 Q 70 22 40 0 Z" fill={mix(color, C.inkNavy, 0.15)} />
    <path d="M -46 0 Q -20 -30 26 -18 Q 50 -8 50 0 Q 50 8 26 18 Q -20 30 -46 0 Z" fill={color} />
    <path d="M -8 -22 Q 8 -40 24 -18 Z" fill={mix(color, C.inkNavy, 0.2)} />
    <path d="M -40 2 Q -10 18 30 10" stroke={mix(color, '#FFFFFF', 0.4)} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
    <circle cx={-28} cy={-5} r={6} fill="#FFFFFF" />
    <circle cx={-29} cy={-5} r={3.4} fill={C.deepInk} />
  </g>
);

/** Rising bubble with a highlight. */
const Bubble: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 0.7}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="#DFFFF9" fillOpacity={0.12} stroke="#E8FFFB" strokeWidth={Math.max(1.5, r * 0.14)} />
    <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.22} fill="#FFFFFF" />
  </g>
);

/** Swaying seaweed strand. */
const Weed: React.FC<{x: number; y: number; h: number; bend?: number; color?: string}> = ({x, y, h, bend = 30, color = mix('#3E8E5A', C.insightTeal, 0.3)}) => (
  <path d={`M ${x - 8} ${y} Q ${x + bend} ${y - h * 0.35} ${x - bend * 0.6} ${y - h * 0.7} Q ${x + bend * 0.4} ${y - h * 0.9} ${x + 4} ${y - h} Q ${x + bend * 0.7} ${y - h * 0.88} ${x - bend * 0.4} ${y - h * 0.68} Q ${x + bend * 1.3} ${y - h * 0.34} ${x + 10} ${y} Z`} fill={color} />
);

/** Branching coral. */
const Coral: React.FC<{x: number; y: number; s: number; color?: string}> = ({x, y, s, color = mix(C.signalCoral, C.logicAmber, 0.25)}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={color} strokeLinecap="round" fill="none">
    <path d="M 0 0 L 0 -50 M 0 -30 L -26 -64 M -26 -64 L -34 -90 M -26 -64 L -12 -92 M 0 -50 L 18 -84 M 18 -84 L 10 -110 M 18 -84 L 36 -104 M 0 -20 L 30 -40 L 44 -62" strokeWidth={10} />
    <g fill={mix(color, '#FFFFFF', 0.3)} stroke="none">
      {[[-34, -90], [-12, -92], [10, -110], [36, -104], [44, -62]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={6} />)}
    </g>
  </g>
);

/** The crab: coral shell, eyes on stalks (one half-lidded in a blink), claws up a little. */
export const Crab: React.FC<{x: number; y: number; s: number; blink?: number; claw?: number}> = ({x, y, s, blink = 0.55, claw = 0}) => {
  const shell = mix(C.signalCoral, '#E2553A', 0.4);
  const eye = (ex: number, ey: number) => (
    <g>
      <line x1={ex * 0.6} y1={-30} x2={ex} y2={ey + 8} stroke={mix(shell, C.inkNavy, 0.25)} strokeWidth={7} strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={13} fill="#FFFFFF" />
      <circle cx={ex + 2} cy={ey + 2} r={6.5} fill={C.deepInk} />
      {/* lid */}
      <path d={`M ${ex - 13} ${ey} A 13 13 0 0 1 ${ex + 13} ${ey} L ${ex + 13} ${ey - 13 + 26 * blink} L ${ex - 13} ${ey - 13 + 26 * blink} Z`} fill={shell} clipPath="url(#crab-eye)" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id="crab-eye">
          <circle cx={-22} cy={-62} r={13} />
          <circle cx={22} cy={-62} r={13} />
        </clipPath>
      </defs>
      <Contact cx={0} cy={6} rx={78} ry={12} o={0.35} />
      <g filter={`url(#${INK.top})`}>
        {/* legs */}
        {[-1, 1].map((side) =>
          [0, 1, 2].map((i) => (
            <path key={`${side}${i}`} d={`M ${side * 40} ${-8 + i * 8} Q ${side * (78 + i * 6)} ${-30 + i * 10} ${side * (88 + i * 8)} ${6 + i * 2}`} stroke={mix(shell, C.inkNavy, 0.12)} strokeWidth={9} fill="none" strokeLinecap="round" />
          )),
        )}
        {/* claws */}
        {[-1, 1].map((side) => (
          <g key={side} transform={side === 1 && claw ? `rotate(${-claw} 38 -22)` : undefined}>
            <path d={`M ${side * 38} -22 Q ${side * 70} -46 ${side * 74} -62`} stroke={shell} strokeWidth={12} fill="none" strokeLinecap="round" />
            <path d={`M ${side * 74} -62 m ${-side * 14} 0 a 18 22 0 1 0 ${side * 30} -10 l ${-side * 10} 8 z`} fill={shell} />
          </g>
        ))}
        {eye(-22, -62)}
        {eye(22, -62)}
        {/* shell */}
        <path d="M -56 0 Q -60 -44 0 -48 Q 60 -44 56 0 Q 0 14 -56 0 Z" fill={shell} />
        <path d="M -38 -30 Q 0 -44 38 -30" stroke={mix(shell, '#FFFFFF', 0.45)} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M -12 -10 Q 0 -4 12 -10" stroke={C.inkNavy} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

const UnderDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      {/* fish-sized ink: thin outline, light from above */}
      <filter id={`${INK.top}-fish`} x="-25%" y="-25%" width="150%" height="150%">
        <feMorphology in="SourceAlpha" operator="dilate" radius={3} result="d" />
        <feFlood floodColor={C.inkNavy} />
        <feComposite in2="d" operator="in" result="o" />
        <feMerge>
          <feMergeNode in="o" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  </svg>
);

/** Surface seen from below: a bright rippled ceiling. */
const Surface: React.FC<{y: number}> = ({y}) => {
  const r = rng(61);
  return (
    <g>
      <path d={`M -40 -40 L 1960 -40 L 1960 ${y} ${Array.from({length: 25}, (_, i) => `Q ${1920 - i * 80 - 40} ${y + (i % 2 ? 16 : -10)} ${1920 - (i + 1) * 80} ${y}`).join(' ')} L -40 ${y} Z`} fill={mix(SHALLOW, '#FFFFFF', 0.45)} />
      <g stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={4} fill="none" strokeLinecap="round">
        {Array.from({length: 40}, (_, i) => {
          const x = r() * 1920, yy = r() * (y - 10);
          return <path key={i} d={`M ${x} ${yy} q 20 -10 40 0 q 20 10 40 0`} />;
        })}
      </g>
    </g>
  );
};

/** LD-11 (24.8 s): the camera sinks under: fish, darker blue, bubbles rising past. */
export const UnderDescent: React.FC<{t?: number}> = ({t = 0}) => {
  const r = rng(71);
  const school = Array.from({length: 16}, (_, i) => ({x: 1080 + Math.cos(i * 0.7) * 260 + (r() - 0.5) * 80, y: 420 + Math.sin(i * 0.9) * 110 + i * 6, s: 0.5 + r() * 0.2}));
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${SHALLOW} 0%, ${mix(SHALLOW, MID, 0.6)} 30%, ${MID} 60%, ${DEEP} 100%)`}}>
      <InkDefs rim="#DFFFF7" />
      <UnderDefs />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Surface y={110} />
        {/* the floor far below, with the stone just readable: where we're going */}
        <g opacity={0.35} style={{filter: 'blur(5px)'}}>
          <path d="M -40 1080 Q 500 960 960 990 Q 1400 1010 1960 950 L 1960 1120 L -40 1120 Z" fill={mix(SANDY, DEEP, 0.55)} />
          <ellipse cx={980} cy={990} rx={190} ry={44} fill={mix(SANDY, DEEP, 0.2)} />
          <ellipse cx={980} cy={990} rx={40} ry={10} fill={DEEP} />
        </g>
        {/* school of fish turning together (mid) */}
        {school.map((f, i) => <Fish key={i} x={f.x - t * 70 + Math.sin(t * 2 + i) * 6} y={f.y + Math.sin(t * 1.6 + i * 0.5) * 12} s={f.s} color={mix(C.logicAmber, '#FFE08A', 0.3)} flip={false} />)}
        {/* bubbles: from our own splash, rising past the lens */}
        {Array.from({length: 26}, (_, i) => {
          const x = 260 + r() * 520 + Math.sin(i) * 40;
          const y0 = 160 + r() * 900;
          const y = 160 + ((((y0 - 160 - t * (160 + (i % 5) * 50)) % 900) + 900) % 900);
          return <Bubble key={i} x={x + Math.sin(t * 3 + i) * 6} y={y} r={6 + r() * 26} o={0.55 + r() * 0.35} />;
        })}
      </svg>
      <Rays o={0.4} />
      {/* foreground: a big fish crossing, out of focus */}
      <AbsoluteFill style={{filter: 'blur(9px)'}}>
        <svg viewBox="0 0 1920 1080" width="100%" height="100%">
          <Fish x={1700 - t * 260} y={860} s={3.2} color={mix(C.signalCoral, C.logicAmber, 0.35)} flip ink={false} />
          {Array.from({length: 6}, (_, i) => <Bubble key={i} x={140 + i * 40} y={920 - i * 120 - t * 420} r={40 + i * 6} o={0.5} />)}
        </svg>
      </AbsoluteFill>
      <Finish vignette={0.45} tint={C.deepInk} />
    </AbsoluteFill>
  );
};

/** LD-12 (26.2 s): the giant stone on the sand, a crab sitting on top, blinking. ⏸ a beat of stillness. */
export const UnderStone: React.FC<{t?: number; blink?: number; claw?: number; stoneGlint?: number; children?: React.ReactNode}> = ({t = 0, blink = 0.55, claw = 0, stoneGlint = 0, children}) => {
  const r = rng(83);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${mix(MID, SHALLOW, 0.25)} 0%, ${MID} 45%, ${mix(MID, DEEP, 0.5)} 100%)`}}>
      <InkDefs rim="#DFFFF7" shadow={C.deepInk} />
      <UnderDefs />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        {/* far: rocks and kelp fading into the blue */}
        <g opacity={0.75} style={{filter: 'blur(5px)'}}>
          <path d="M -40 640 Q 160 520 360 600 Q 520 500 700 620 L 700 760 L -40 760 Z" fill={mix(MID, DEEP, 0.35)} />
          <path d="M 1240 630 Q 1420 520 1600 590 Q 1780 500 1960 600 L 1960 760 L 1240 760 Z" fill={mix(MID, DEEP, 0.35)} />
          {Array.from({length: 7}, (_, i) => <Weed key={i} x={120 + i * 260 + r() * 60} y={700} h={200 + r() * 160} bend={30 + Math.sin(t * 1.2 + i) * 12} color={mix(WATER_TINT, MID, 0.2)} />)}
          {Array.from({length: 5}, (_, i) => <Fish key={`f${i}`} x={300 + i * 330 - t * 30} y={300 + r() * 160} s={0.5} color={mix(MID, '#FFFFFF', 0.2)} ink={false} />)}
        </g>
        {/* the sand floor with ripples, lit in moving patches (caustics) */}
        <path d="M -40 700 Q 500 650 960 670 Q 1400 690 1960 650 L 1960 1120 L -40 1120 Z" fill={SANDY} />
        <g stroke={mix(SANDY, C.inkNavy, 0.2)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5}>
          {Array.from({length: 18}, (_, i) => {
            const y = 720 + i * 22 + i * i * 0.9;
            return <path key={i} d={`M -40 ${y} q 120 -12 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0`} />;
          })}
        </g>
        <g fill="#F4FFF8" opacity={0.22} style={{filter: 'blur(10px)'}}>
          {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={r() * 1920} cy={740 + r() * 320} rx={60 + r() * 90} ry={14 + r() * 16} />)}
        </g>
        {/* mid: corals and weed framing the stone */}
        <Weed x={300} y={860} h={420} bend={40 + Math.sin(t * 1.3) * 14} />
        <Weed x={360} y={880} h={330} bend={-30 + Math.sin(t * 1.5 + 1) * 12} />
        <Coral x={210} y={900} s={1.4} />
        <Coral x={1620} y={890} s={1.2} color={mix(C.logicAmber, '#FFD27A', 0.2)} />
        <Weed x={1720} y={880} h={380} bend={-36 + Math.sin(t * 1.4 + 2) * 12} />
        {/* the stone, still upright, sunk into the sand, a little moss: it's been down here a long time */}
        <Fei x={930} y={1010} d={660} turn={0.8} ink={INK.top} seed={12} tint={C.insightTeal} moss={0.8} glint={stoneGlint} />
        {/* sand banked up against its foot */}
        <path d="M 420 1120 Q 470 880 700 870 Q 930 850 1160 880 Q 1380 900 1460 1120 Z" fill={SANDY} />
        <g stroke={mix(SANDY, C.inkNavy, 0.2)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5}>
          <path d="M 520 960 Q 760 900 1000 915 Q 1220 925 1380 990" />
          <path d="M 470 1040 Q 760 990 1040 1000 Q 1280 1010 1430 1070" />
        </g>
        <Contact cx={940} cy={880} rx={300} ry={18} o={0.25} />
        <Crab x={985} y={356} s={1.0} blink={blink} claw={claw} />
        {/* two curious fish nosing past the stone (mid-ground life) */}
        <Fish x={1460 - t * 90} y={520 + Math.sin(t * 2) * 8} s={0.7} color={mix(C.logicAmber, '#FFE08A', 0.3)} />
        <Fish x={1540 - t * 80} y={566 + Math.sin(t * 2 + 1) * 8} s={0.55} color={mix(C.logicAmber, '#FFE08A', 0.3)} />
        {/* a couple of small bubbles from the crab */}
        <Bubble x={950} y={250 - ((t * 60) % 120)} r={7} />
        <Bubble x={962} y={205 - ((t * 50) % 120)} r={5} />
        {children}
      </svg>
      <Rays o={0.32} seed={9} />
      {/* foreground: weed and a coral fan, out of focus */}
      <AbsoluteFill style={{filter: 'blur(10px)'}}>
        <svg viewBox="0 0 1920 1080" width="100%" height="100%">
          <Weed x={80} y={1120} h={700} bend={60 + Math.sin(t * 1.1) * 18} color={mix('#2F6E4A', C.deepInk, 0.25)} />
          <Weed x={1880} y={1120} h={620} bend={-50 + Math.sin(t * 1.2 + 2) * 16} color={mix('#2F6E4A', C.deepInk, 0.25)} />
          <Coral x={1500} y={1140} s={2.6} color={mix(C.signalCoral, C.deepInk, 0.35)} />
        </svg>
      </AbsoluteFill>
      {/* depth grade: cooler and darker at the edges and bottom */}
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,0) 50%, ${C.deepInk}55 100%)`}} />
      <Finish vignette={0.5} tint={C.deepInk} />
    </AbsoluteFill>
  );
};
