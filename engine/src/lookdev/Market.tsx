// THE LOGIC BEHIND · Cryptocurrency · chapter 1 look-dev (2026-12-04): the barter market.
// A timeless, made-up village market. "The past" = warm late-afternoon light and an earthy palette
// (no sepia filter), the same rule as the approved old-map globe. New cast: You (the viewer's
// stand-in), the Shoemaker, the barbers and a fish seller, all on the channel rig with ink + light.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cam, Classroom, Plane} from './Classroom';
import {Fei, Glint} from './Props';
import {FOOT_Y, HostLook} from '../character/Host';
import {Pose} from '../character/poses';
import {ACT, HOST, st} from './cast';
import {C, Contact, Finish, Frame, INK, InkDefs, mix, rng, TLB_FONT} from './look';
import {Person} from './Yap';

// ---- palette for the market ------------------------------------------------------------------------
export const M = {
  wall: '#E9D3AE', wallDk: '#C9A97C', timber: '#8A6440', timberDk: '#5E4128', roof: '#B5633E', roofDk: '#8E4A2E',
  cobble: '#C9B48E', cobbleDk: '#A8916B', awnA: C.signalCoral, awnB: '#EBDDBF', awnC: C.insightTeal, awnD: C.logicAmber,
  apple: '#D2493A', appleHi: '#F07A5C', leaf: '#6E9A4E', light: '#FFD9A0', sky: '#F4E2BF',
};

// ---- new cast --------------------------------------------------------------------------------------
/** You: the viewer's stand-in. Friendly, ordinary, a plain denim-blue tee. */
export const YOU: HostLook = {body: 'regular', head: 'oval', skin: 'tan', hair: 'sidePart', hairColor: 'brown', facialHair: 'none', glasses: 'none', outfit: 'tshirt', outfitColor: mix(C.insightTeal, C.inkNavy, 0.38), print: 'plain'};
/** The Shoemaker: broad, mustache, half-moon glasses, leather apron, flat cap hiding a mop of hair. */
export const SHOEMAKER: HostLook = {body: 'broad', head: 'round', skin: 'light', hair: 'mop', hairColor: 'brown', facialHair: 'mustache', glasses: 'halfmoon', outfit: 'apron', hat: 'cap'};
/** The barbers: one smock, four different people. */
export const BARBERS: HostLook[] = [
  {body: 'slim', head: 'oval', skin: 'brown', hair: 'sidePart', hairColor: 'black', facialHair: 'mustache', glasses: 'none', outfit: 'barber'},
  {body: 'broad', head: 'square', skin: 'porcelain', hair: 'bald', hairColor: 'gray', facialHair: 'beard', glasses: 'none', outfit: 'barber'},
  {body: 'regular', head: 'round', skin: 'deep', hair: 'curly', hairColor: 'black', facialHair: 'none', glasses: 'round', outfit: 'barber'},
  {body: 'regular', head: 'oval', skin: 'light', hair: 'short', hairColor: 'auburn', facialHair: 'stubble', glasses: 'none', outfit: 'barber'},
];
/** The fish seller: a blue work apron. */
export const FISHER: HostLook = {body: 'slim', head: 'round', skin: 'brown', hair: 'bun', hairColor: 'black', facialHair: 'none', glasses: 'none', outfit: 'apron', outfitColor: mix(C.insightTeal, C.paperCream, 0.45)};

/** Acting poses for chapter 1 (angles: absolute forearm = upper + fore; 0 = down; + = outward). */
export const MACT: Record<string, Pose> = {
  // carrying a crate at the waist, both hands on its ends
  carry: {armL: {upper: 28, fore: -16, hand: 'fist'}, armR: {upper: 28, fore: -16, hand: 'fist'}, headTilt: -2, shoulderLift: 2, lean: -1, lookX: 0.3, lookY: 0, wave: 0},
  // one hand holds an apple up at shoulder height, the other on the hip
  offer: {armL: {upper: 40, fore: -100, hand: 'fist'}, armR: {upper: 52, fore: 118, hand: 'fist'}, headTilt: -5, shoulderLift: 3, lean: -2, lookX: 0.6, lookY: -0.1, wave: 0},
  // arms folded (the shoemaker's default)
  folded: {armL: {upper: -24, fore: -110, hand: 'fist'}, armR: {upper: -24, fore: -110, hand: 'fist'}, headTilt: 3, shoulderLift: 4, lean: 1, lookX: -0.3, lookY: 0, wave: 0},
  // lifting the cap with one hand (the haircut gag)
  capLift: {armL: {upper: 160, fore: 12, hand: 'fist'}, armR: {upper: 6, fore: -10, hand: 'fist'}, headTilt: -4, shoulderLift: 6, lean: 0, lookX: -0.4, lookY: -0.2, wave: 0},
  // slumped on a crate: shoulders down, head hanging
  slump: {armL: {upper: 10, fore: -40, hand: 'open'}, armR: {upper: 10, fore: -40, hand: 'open'}, headTilt: 12, shoulderLift: -6, lean: 6, lookX: 0, lookY: 0.9, wave: 0},
  // a firm head shake (barbers): lookX swings, the pose stays put
  no: {armL: {upper: -18, fore: -108, hand: 'fist'}, armR: {upper: -18, fore: -108, hand: 'fist'}, headTilt: 8, shoulderLift: 2, lean: 2, lookX: -0.9, lookY: 0.1, wave: 0},
};

/** Where a Person's head centre lands in world units (for props placed on heads). */
export const headAt = (x: number, feet: number, scale: number) => ({x, y: feet - (FOOT_Y - 212) * scale});

// ---- props ---------------------------------------------------------------------------------------------
export const Apple: React.FC<{x: number; y: number; r: number; rot?: number}> = ({x, y, r, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d={`M 0 ${-r * 0.72} C ${r * 0.9} ${-r * 1.25} ${r * 1.35} ${r * 0.2} ${r * 0.35} ${r * 0.95} Q 0 ${r * 0.8} ${-r * 0.35} ${r * 0.95} C ${-r * 1.35} ${r * 0.2} ${-r * 0.9} ${-r * 1.25} 0 ${-r * 0.72} Z`} fill={M.apple} />
    <ellipse cx={-r * 0.38} cy={-r * 0.2} rx={r * 0.2} ry={r * 0.34} fill={M.appleHi} opacity={0.8} transform={`rotate(20 ${-r * 0.38} ${-r * 0.2})`} />
    <path d={`M 0 ${-r * 0.7} Q ${r * 0.05} ${-r * 1.05} ${r * 0.18} ${-r * 1.2}`} stroke={M.timberDk} strokeWidth={r * 0.12} fill="none" strokeLinecap="round" />
    <path d={`M ${r * 0.12} ${-r * 0.98} Q ${r * 0.6} ${-r * 1.3} ${r * 0.8} ${-r * 0.95} Q ${r * 0.45} ${-r * 0.78} ${r * 0.12} ${-r * 0.98} Z`} fill={M.leaf} />
  </g>
);

/** A slatted wooden crate heaped with apples. (x, y) = centre of the crate's front face. */
export const AppleCrate: React.FC<{x: number; y: number; w: number; ink?: string}> = ({x, y, w, ink = INK.R}) => {
  const h = w * 0.5;
  const r = w * 0.085;
  const heap: [number, number][] = [[-0.36, -0.02], [-0.18, -0.06], [0, -0.03], [0.18, -0.07], [0.36, -0.02], [-0.27, -0.2], [-0.09, -0.24], [0.1, -0.22], [0.28, -0.19], [0.0, -0.38]];
  return (
    <g filter={`url(#${ink})`}>
      {heap.map(([ax, ay], i) => <Apple key={i} x={x + ax * w} y={y - h / 2 + ay * w} r={r} rot={(i * 37) % 40 - 20} />)}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={w * 0.02} fill={M.timber} />
      {[0, 1, 2].map((i) => <rect key={i} x={x - w / 2 + w * 0.03} y={y - h / 2 + h * (0.08 + i * 0.31)} width={w * 0.94} height={h * 0.24} rx={3} fill={mix(M.timber, M.wall, 0.25 + i * 0.05)} />)}
      <rect x={x - w / 2} y={y - h / 2} width={w * 0.07} height={h} fill={M.timberDk} />
      <rect x={x + w / 2 - w * 0.07} y={y - h / 2} width={w * 0.07} height={h} fill={M.timberDk} />
    </g>
  );
};

/** A comb (stuck in the shoemaker's mop). */
export const Comb: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={`url(#${INK.R}-thin)`}>
    <rect x={-40} y={-8} width={80} height={14} rx={4} fill={C.insightTeal} />
    {Array.from({length: 11}, (_, i) => <rect key={i} x={-37 + i * 7} y={4} width={4} height={18} rx={2} fill={C.insightTeal} />)}
  </g>
);

/** A comic thought bubble: three trailing puffs from (fx, fy) up to a bubble at (x, y). */
export const ThoughtBubble: React.FC<{x: number; y: number; r: number; fx: number; fy: number; children?: React.ReactNode; o?: number}> = ({x, y, r, fx, fy, children, o = 1}) => {
  const lobes = Array.from({length: 9}, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    return [x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.62, r * 0.36] as const;
  });
  return (
    <g opacity={o}>
      <g filter={`url(#${INK.top})`} fill="#FFFDF6">
        {[0.25, 0.5, 0.72].map((k, i) => <circle key={i} cx={fx + (x - fx) * k} cy={fy + (y - fy) * k} r={r * (0.07 + i * 0.05)} />)}
        <ellipse cx={x} cy={y} rx={r * 0.95} ry={r * 0.72} />
        {lobes.map(([lx, ly, lr], i) => <circle key={i} cx={lx} cy={ly} r={lr} />)}
      </g>
      {children}
    </g>
  );
};

export const Scissors: React.FC<{x: number; y: number; s: number; open?: number}> = ({x, y, s, open = 0.5}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={C.inkNavy} strokeWidth={9} strokeLinecap="round">
    <g transform={`rotate(${-14 * open})`}>
      <path d="M 0 0 L 70 -10" stroke={C.slate} strokeWidth={12} />
      <circle cx={-26} cy={10} r={16} />
    </g>
    <g transform={`rotate(${14 * open})`}>
      <path d="M 0 0 L 70 10" stroke={C.slate} strokeWidth={12} />
      <circle cx={-26} cy={-10} r={16} />
    </g>
    <circle cx={0} cy={0} r={4} fill={C.inkNavy} />
  </g>
);

// ---- LD-14: chapter 1 cast sheet ----------------------------------------------------------------------
const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={800} fontSize={26} fill={C.inkNavy}>{t}</text>
);

export const MarketCastSheet: React.FC = () => {
  const FLOOR = 900, S = 0.66;
  const hd = headAt(840, FLOOR, S);
  return (
    <AbsoluteFill style={{background: mix(C.paperCream, M.light, 0.35)}}>
      <InkDefs rim={M.light} />
      <Frame>
        <rect x={0} y={FLOOR} width={1920} height={180} fill={mix(M.cobble, C.paperCream, 0.4)} />
        <text x={60} y={80} fontFamily={TLB_FONT} fontWeight={900} fontSize={44} fill={C.inkNavy}>Chapter 1 cast · the market</text>
        <text x={60} y={124} fontFamily={TLB_FONT} fontWeight={700} fontSize={26} fill={C.slate}>True scale, on one floor line, next to the host. Ink + light as approved.</text>
        <Person look={HOST} state={st(ACT.explain, 'happy')} x={160} feet={FLOOR} scale={S} />
        <Person look={YOU} state={st(MACT.carry, 'happy')} x={420} feet={FLOOR} scale={S} />
        <AppleCrate x={420} y={FLOOR - (FOOT_Y - 500) * S} w={170} />
        <Person look={SHOEMAKER} state={st(MACT.folded, 'deadpan', {hairPop: 0.12})} x={660} feet={FLOOR} scale={S} flip />
        <Person look={SHOEMAKER} state={st(MACT.capLift, 'awkward', {hatLift: 1, hairPop: 1.05})} x={840} feet={FLOOR} scale={S} flip />
        <Comb x={hd.x + 46} y={hd.y - 92} s={0.7} rot={-28} />
        <ThoughtBubble x={hd.x - 150} y={hd.y - 250} r={70} fx={hd.x - 50} fy={hd.y - 120}>
          <Scissors x={hd.x - 160} y={hd.y - 250} s={0.6} open={0.7} />
        </ThoughtBubble>
        {BARBERS.map((b, i) => (
          <Person key={i} look={b} state={st(i === 1 ? MACT.no : MACT.folded, i === 3 ? 'smug' : 'deadpan')} x={1060 + i * 175} feet={FLOOR} scale={S} flip={i % 2 === 1} />
        ))}
        <Person look={FISHER} state={st(ACT.explain, 'happy')} x={1780} feet={FLOOR} scale={S} flip />
        <Label x={160} y={FLOOR + 60} t="Host (scale)" />
        <Label x={420} y={FLOOR + 60} t="You" />
        <Label x={750} y={FLOOR + 60} t="Shoemaker: cap on / cap off" />
        <Label x={1322} y={FLOOR + 60} t="The barbers" />
        <Label x={1780} y={FLOOR + 60} t="Fish seller" />
      </Frame>
    </AbsoluteFill>
  );
};

// =====================================================================================================
// THE MARKET SET (chapter 1). Late afternoon, sun low on the right (the rig's default key side).
// Layers: warm sky + far roofs (soft) -> facades, stalls, cobbles, background traders (mid) ->
// subjects (sharp) -> out-of-focus bunting / baskets (front).
// =====================================================================================================
const HZ = 470; // horizon / eye level

export const MarketSky: React.FC<{sunX?: number}> = ({sunX = 1620}) => {
  const r = rng(71);
  return (
    <>
      <defs>
        <linearGradient id="mk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix(C.insightTeal, C.paperCream, 0.55)} />
          <stop offset="0.6" stopColor={mix(C.paperCream, M.light, 0.55)} />
          <stop offset="1" stopColor={mix(M.light, C.signalCoral, 0.18)} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={HZ + 500} fill="url(#mk-sky)" />
      <circle cx={sunX} cy={HZ - 170} r={320} fill="#FFE6B0" opacity={0.55} style={{filter: 'blur(40px)'}} />
      <circle cx={sunX} cy={HZ - 170} r={44} fill="#FFF4D8" />
      {/* far hills and a distant town on them */}
      <path d={`M -400 ${HZ + 40} Q 200 ${HZ - 90} 700 ${HZ - 20} Q 1100 ${HZ - 110} 1500 ${HZ - 30} Q 1900 ${HZ - 80} 2320 ${HZ + 10} L 2320 ${HZ + 300} L -400 ${HZ + 300} Z`} fill={mix(C.insightTeal, C.paperCream, 0.6)} />
      <g fill={mix(M.roof, C.paperCream, 0.55)}>
        {Array.from({length: 14}, (_, i) => {
          const x = 380 + i * 64 + r() * 20, h = 30 + r() * 26;
          return <path key={i} d={`M ${x} ${HZ - 60 + (i % 3) * 6} l 28 ${-h * 0.5} l 28 ${h * 0.5} v ${h * 0.7} h -56 Z`} />;
        })}
      </g>
      <g stroke={mix(C.slate, C.paperCream, 0.3)} strokeWidth={3} fill="none" strokeLinecap="round">
        {[[520, 150], [560, 175], [1180, 120]].map(([x, y], i) => <path key={i} d={`M ${x - 14} ${y} q 7 -8 14 0 q 7 -8 14 0`} />)}
      </g>
    </>
  );
};

/** A half-timbered market house. (x, y) = centre of its base. Varied by roof, storeys and dressing
 *  so a row never repeats. kind adds the shop front. */
export type FacadeStyle = {roof?: 'gable' | 'side' | 'steep'; chimney?: boolean; flowers?: boolean; lantern?: boolean; shutter?: string; upper?: boolean; seed?: number};
export const Facade: React.FC<{x: number; y: number; w: number; h: number; wall?: string; kind?: 'plain' | 'shoe' | 'barber' | 'bake'; ink?: string; doorDark?: boolean; style?: FacadeStyle; doorW?: number; children?: React.ReactNode}> = ({x, y, w, h, wall = M.wall, kind = 'plain', ink = INK.R, doorDark = true, style = {}, doorW = 0.28, children}) => {
  const {roof = 'gable', chimney = false, flowers = false, lantern = false, upper = true, seed = 1} = style;
  const shutter = style.shutter ?? (kind === 'barber' ? C.insightTeal : M.awnA);
  const l = x - w / 2, top = y - h;
  const dw = w * doorW, dh = Math.min(h * 0.62, h - h * 0.46);
  const roofH = roof === 'steep' ? w * 0.55 : roof === 'side' ? w * 0.22 : w * 0.34;
  const r = rng(seed * 13 + 1);
  const roofPath = roof === 'side'
    ? `M ${l - w * 0.07} ${top + 8} L ${l + w * 0.06} ${top - roofH} L ${l + w * 0.94} ${top - roofH} L ${l + w * 1.07} ${top + 8} Z`
    : `M ${l - w * 0.06} ${top + 6} L ${x} ${top - roofH} L ${l + w * 1.06} ${top + 6} Z`;
  const door = `M ${x - dw / 2} ${y} L ${x - dw / 2} ${y - dh + dw / 2} A ${dw / 2} ${dw / 2} 0 0 1 ${x + dw / 2} ${y - dh + dw / 2} L ${x + dw / 2} ${y} Z`;
  return (
    <g>
      <g filter={`url(#${ink}-thin)`}>
        {chimney && <rect x={x + w * 0.22} y={top - roofH * 0.95} width={w * 0.1} height={roofH * 0.7} fill={mix(M.roofDk, C.slate, 0.3)} />}
        <path d={roofPath} fill={M.roof} />
        <rect x={l} y={top} width={w} height={h} fill={wall} />
        {/* plaster patches: worn, not wallpaper */}
        {Array.from({length: 4}, (_, i) => <rect key={i} x={l + w * (0.1 + r() * 0.7)} y={top + h * (0.5 + r() * 0.4)} width={w * (0.06 + r() * 0.08)} height={h * 0.05} rx={h * 0.025} fill={M.wallDk} opacity={0.35} />)}
        <g stroke={M.timberDk} strokeWidth={w * 0.022} strokeLinecap="square">
          <line x1={l} y1={top + h * 0.42} x2={l + w} y2={top + h * 0.42} />
          <line x1={l + w * 0.04} y1={top} x2={l + w * 0.04} y2={y} />
          <line x1={l + w * 0.96} y1={top} x2={l + w * 0.96} y2={y} />
          {upper && <line x1={l + w * 0.04} y1={top} x2={l + w * 0.3} y2={top + h * 0.42} />}
          {upper && <line x1={l + w * 0.96} y1={top} x2={l + w * 0.7} y2={top + h * 0.42} />}
        </g>
        {/* eave shadow */}
        <rect x={l} y={top} width={w} height={h * 0.05} fill={C.deepInk} opacity={0.14} />
        {/* window up top */}
        <rect x={x - w * 0.14} y={top + h * 0.1} width={w * 0.28} height={h * 0.24} rx={4} fill={mix(C.inkNavy, C.insightTeal, 0.3)} />
        <rect x={x - w * 0.24} y={top + h * 0.1} width={w * 0.1} height={h * 0.24} fill={shutter} />
        <rect x={x + w * 0.14} y={top + h * 0.1} width={w * 0.1} height={h * 0.24} fill={shutter} />
        {flowers && <rect x={x - w * 0.17} y={top + h * 0.33} width={w * 0.34} height={h * 0.05} fill={M.timber} />}
        <path d={door} fill={doorDark ? mix(M.timberDk, C.deepInk, 0.45) : mix(M.wallDk, C.deepInk, 0.25)} />
      </g>
      {flowers && (
        <g>
          {Array.from({length: 7}, (_, i) => <circle key={i} cx={x - w * 0.15 + i * w * 0.05} cy={top + h * 0.325 - (i % 2) * 6} r={w * 0.028} fill={[C.signalCoral, M.leaf, C.logicAmber, M.leaf][i % 4]} />)}
        </g>
      )}
      {lantern && (
        <g filter={`url(#${ink}-thin)`}>
          <line x1={x + dw / 2 + w * 0.06} y1={y - dh - h * 0.02} x2={x + dw / 2 + w * 0.06} y2={y - dh + h * 0.06} stroke={C.inkNavy} strokeWidth={3} />
          <rect x={x + dw / 2 + w * 0.035} y={y - dh + h * 0.06} width={w * 0.05} height={w * 0.07} rx={3} fill={C.logicAmber} />
        </g>
      )}
      {lantern && <circle cx={x + dw / 2 + w * 0.06} cy={y - dh + h * 0.06 + w * 0.035} r={w * 0.08} fill="#FFE2A0" opacity={0.35} style={{filter: 'blur(6px)'}} />}
      <g stroke={M.roofDk} strokeWidth={3} opacity={0.6}>
        {roof === 'side'
          ? [0.33, 0.66].map((k) => <line key={k} x1={l + w * 0.06 - w * 0.13 * k} y1={top - roofH + (roofH + 8) * k} x2={l + w * 0.94 + w * 0.13 * k} y2={top - roofH + (roofH + 8) * k} />)
          : [0.25, 0.5, 0.75].map((k) => <line key={k} x1={x - (w * 0.56) * k} y1={top - roofH + roofH * k} x2={x + (w * 0.56) * k} y2={top - roofH + roofH * k} />)}
      </g>
      <path d={door.replace(/ Z$/, '')} fill="none" stroke={M.timber} strokeWidth={w * 0.03} />
      {children}
    </g>
  );
};

/** Shelves of shoes seen through a doorway (draw inside the door, before the shoemaker). */
export const ShoeShelves: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g>
    {[0.25, 0.5, 0.75].map((k, i) => (
      <g key={k}>
        <rect x={x - w / 2} y={y - h + h * k} width={w} height={6} fill={M.timber} />
        {Array.from({length: 4}, (_, j) => (
          <path key={j} d={`M ${x - w / 2 + 12 + j * (w / 4)} ${y - h + h * k} l 0 -18 q 4 -6 12 -4 l 4 10 q 14 0 16 12 Z`} fill={[C.signalCoral, M.timber, C.insightTeal, M.timberDk][(i + j) % 4]} opacity={0.75} />
        ))}
      </g>
    ))}
  </g>
);

/** The shoemaker's hanging boot sign on an iron bracket. swing in degrees. */
export const BootSign: React.FC<{x: number; y: number; s: number; swing?: number}> = ({x, y, s, swing = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 L 150 0 M 0 0 L 0 40 M 4 36 Q 40 30 50 4" stroke={C.inkNavy} strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={150} cy={0} r={5} fill={C.inkNavy} />
    <g transform={`rotate(${swing} 110 0)`} filter={`url(#${INK.R})`}>
      <line x1={86} y1={0} x2={86} y2={26} stroke={C.inkNavy} strokeWidth={4} />
      <line x1={134} y1={0} x2={134} y2={26} stroke={C.inkNavy} strokeWidth={4} />
      <path d="M 92 26 L 128 26 L 128 96 Q 128 108 140 110 L 168 116 Q 180 120 180 134 L 180 144 L 92 144 Z" fill={M.timber} />
      <path d="M 92 134 L 180 134 L 180 144 L 92 144 Z" fill={M.timberDk} />
      <path d="M 100 40 L 120 40" stroke={mix(M.timber, '#FFFFFF', 0.3)} strokeWidth={4} />
    </g>
  </g>
);

/** Striped barber pole on a bracket; phase scrolls the stripes. */
export const BarberPole: React.FC<{x: number; y: number; h: number; phase?: number}> = ({x, y, h, phase = 0}) => {
  const w = h * 0.22;
  const id = `bp${Math.round(x)}${Math.round(y)}`;
  return (
    <g filter={`url(#${INK.R}-thin)`}>
      <defs>
        <clipPath id={id}><rect x={x - w / 2} y={y - h} width={w} height={h} rx={w / 2} /></clipPath>
      </defs>
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={w / 2} fill={C.snow} />
      <g clipPath={`url(#${id})`}>
        {Array.from({length: 8}, (_, i) => {
          const yy = y - h + ((i * h) / 4 + phase * (h / 4)) % (h * 2) - h * 0.25;
          return <path key={i} d={`M ${x - w} ${yy + w} L ${x + w} ${yy - w * 0.4} L ${x + w} ${yy + w * 0.1} L ${x - w} ${yy + w * 1.5} Z`} fill={i % 2 ? C.signalCoral : mix(C.insightTeal, C.inkNavy, 0.2)} />;
        })}
      </g>
      <rect x={x - w * 0.7} y={y - h - w * 0.4} width={w * 1.4} height={w * 0.45} rx={w * 0.2} fill={C.logicAmber} />
      <rect x={x - w * 0.7} y={y - w * 0.05} width={w * 1.4} height={w * 0.45} rx={w * 0.2} fill={C.logicAmber} />
    </g>
  );
};

/** A market stall: posts, a scalloped striped awning, a counter with goods. */
const Stall: React.FC<{x: number; y: number; w: number; a: string; b: string; goods?: 'fruit' | 'pots' | 'fish' | 'bread'; ink?: string}> = ({x, y, w, a, b, goods = 'fruit', ink = INK.R}) => {
  const h = w * 0.78, l = x - w / 2, at = y - h;
  const n = 7, sw = w / n;
  return (
    <g filter={`url(#${ink}-thin)`}>
      <rect x={l + 4} y={at} width={w * 0.04} height={h} fill={M.timberDk} />
      <rect x={l + w - w * 0.04 - 4} y={at} width={w * 0.04} height={h} fill={M.timberDk} />
      <rect x={l} y={y - h * 0.38} width={w} height={h * 0.38} fill={M.timber} />
      <rect x={l} y={y - h * 0.38} width={w} height={h * 0.06} fill={M.timberDk} />
      {/* goods on the counter */}
      {Array.from({length: 7}, (_, i) => {
        const gx = l + w * 0.1 + i * (w * 0.8 / 6), gy = y - h * 0.38;
        if (goods === 'fruit') return <circle key={i} cx={gx} cy={gy - 10} r={w * 0.04} fill={i % 2 ? M.apple : C.logicAmber} />;
        if (goods === 'pots') return <path key={i} d={`M ${gx - 14} ${gy} q -6 -26 8 -30 h 12 q 14 4 8 30 Z`} fill={i % 2 ? M.roof : mix(M.roof, M.wall, 0.4)} />;
        if (goods === 'fish') return <ellipse key={i} cx={gx} cy={gy - 7} rx={w * 0.05} ry={w * 0.018} fill={mix(C.slate, C.snow, 0.3)} />;
        return <ellipse key={i} cx={gx} cy={gy - 9} rx={w * 0.05} ry={w * 0.03} fill={mix(C.logicAmber, M.timber, 0.4)} />;
      })}
      {/* awning */}
      <path d={`M ${l - w * 0.05} ${at + h * 0.2} L ${l + w * 0.08} ${at - h * 0.04} L ${l + w * 0.92} ${at - h * 0.04} L ${l + w * 1.05} ${at + h * 0.2} Z`} fill={a} />
      {Array.from({length: n}, (_, i) => i % 2 === 1 && (
        <path key={i} d={`M ${l + w * 0.08 + i * (w * 0.84 / n)} ${at - h * 0.04} L ${l + w * 0.08 + (i + 1) * (w * 0.84 / n)} ${at - h * 0.04} L ${l - w * 0.05 + (i + 1) * (w * 1.1 / n)} ${at + h * 0.2} L ${l - w * 0.05 + i * (w * 1.1 / n)} ${at + h * 0.2} Z`} fill={b} />
      ))}
      {Array.from({length: n}, (_, i) => <path key={`s${i}`} d={`M ${l - w * 0.05 + i * (w * 1.1 / n)} ${at + h * 0.2} a ${sw * 0.55} ${sw * 0.4} 0 0 0 ${w * 1.1 / n} 0 Z`} fill={i % 2 ? b : a} />)}
    </g>
  );
};

/** Cobbles in perspective from y0 down: packed stones over darker mortar, low contrast (a floor, not a pattern). */
export const Cobbles: React.FC<{y0: number}> = ({y0}) => {
  const r = rng(77);
  return (
    <>
      <rect x={-400} y={y0} width={2720} height={1400} fill={mix(M.cobble, M.cobbleDk, 0.55)} />
      {Array.from({length: 18}, (_, row) => {
        const t0 = Math.pow(row / 18, 1.7), t1 = Math.pow((row + 1) / 18, 1.7);
        const ya = y0 + t0 * 660, yb = y0 + t1 * 660;
        const sw = 22 + t0 * 120;
        const cnt = Math.ceil(2720 / sw) + 1;
        return Array.from({length: cnt}, (_, j) => {
          const w = sw * (0.8 + r() * 0.4);
          const cx = -400 + j * sw + (row % 2) * sw * 0.5;
          return <rect key={`${row}-${j}`} x={cx - w * 0.47} y={ya + (yb - ya) * 0.08} width={w * 0.94} height={(yb - ya) * 0.84} rx={(yb - ya) * 0.35} fill={mix(M.cobble, M.wall, 0.1 + r() * 0.25)} />;
        });
      })}
    </>
  );
};

/** A friendly cartoon goat. */
export const Goat: React.FC<{x: number; y: number; s: number; flip?: boolean; lying?: boolean}> = ({x, y, s, flip, lying}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter={`url(#${INK.R})`}>
    {!lying && [-50, -30, 34, 54].map((lx) => <rect key={lx} x={lx} y={-40} width={11} height={40} rx={5} fill={mix(C.snow, M.wallDk, 0.25)} />)}
    <ellipse cx={0} cy={lying ? -24 : -58} rx={72} ry={36} fill={mix(C.snow, M.wall, 0.35)} />
    <g transform={`translate(${70} ${lying ? -50 : -92})`}>
      <path d="M -16 -16 Q -26 -52 -6 -60 Q -14 -40 -2 -18 Z" fill={M.timberDk} />
      <ellipse cx={8} cy={0} rx={26} ry={20} fill={mix(C.snow, M.wall, 0.25)} transform="rotate(20)" />
      <path d="M 18 18 q 4 18 -6 26 q 2 -14 -4 -22 Z" fill={mix(C.snow, M.wallDk, 0.2)} />
      <ellipse cx={-14} cy={-6} rx={14} ry={6} fill={mix(C.snow, M.wallDk, 0.3)} transform="rotate(-30)" />
      <circle cx={10} cy={-4} r={4} fill={C.deepInk} />
    </g>
    <path d="M -72 -66 q -16 -6 -14 -20" stroke={mix(C.snow, M.wallDk, 0.3)} strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

/** Bunting strung across the top of frame (foreground, out of focus). */
const Bunting: React.FC<{y: number}> = ({y}) => (
  <g>
    <path d={`M -100 ${y} Q 960 ${y + 120} 2020 ${y}`} stroke={M.timberDk} strokeWidth={4} fill="none" />
    {Array.from({length: 17}, (_, i) => {
      const t = i / 16, x = -100 + t * 2120, yy = y + 4 * 120 * t * (1 - t) * 1.0;
      return <path key={i} d={`M ${x - 32} ${yy} L ${x + 32} ${yy} L ${x} ${yy + 70} Z`} fill={[M.awnA, M.awnD, M.awnC, M.awnB][i % 4]} />;
    })}
  </g>
);

/** The whole square. `subjects` = the sharp plane; layout picks the framing of the back row. */
/** t = seconds (ambient: bunting sway, barber pole, goat drift, the background swap); trade 0..1 = the fish and
 *  loaf change hands; tired = everyone flags (the goat lies down, the background traders slump). */
export const MarketSet: React.FC<{cam: Cam; children?: React.ReactNode; backBlur?: number; layout?: 'square' | 'shop'; front?: boolean; t?: number; trade?: number; tired?: number; goatX?: number}> = ({cam, children, backBlur = 0, layout = 'square', front = true, t = 0, trade = 0, tired = 0, goatX = 1030}) => (
  <AbsoluteFill style={{background: M.sky}}>
    <InkDefs rim={M.light} />
    <Plane cam={cam} depth={0.3} blur={1.4 + backBlur * 1.5}>
      <MarketSky />
    </Plane>
    <Plane cam={cam} depth={0.6} blur={0.8 + backBlur}>
      <Cobbles y0={600} />
      {/* a second row set back, peeking over the first (depth, not a flat line-up) */}
      <g opacity={0.9}>
        <Facade x={420} y={560} w={240} h={250} wall={mix(M.wall, C.paperCream, 0.4)} style={{roof: 'steep', seed: 7, upper: false}} />
        <Facade x={1080} y={556} w={260} h={270} wall={mix(M.wall, C.insightTeal, 0.08)} style={{roof: 'side', chimney: true, seed: 8}} />
        <Facade x={1450} y={560} w={220} h={240} style={{roof: 'steep', seed: 9}} />
      </g>
      <Facade x={150} y={640} w={340} h={300} wall={mix(M.wall, C.paperCream, 0.3)} kind="bake" style={{roof: 'side', chimney: true, flowers: true, seed: 2}} />
      {/* a shade tree between the houses */}
      <g>
        <rect x={352} y={420} width={22} height={220} rx={8} fill={M.timberDk} />
        {[[362, 360, 90], [300, 410, 70], [430, 400, 76], [362, 300, 64]].map(([tx, ty, tr], i) => <circle key={i} cx={tx} cy={ty} r={tr} fill={i % 2 ? M.leaf : mix(M.leaf, C.inkNavy, 0.18)} />)}
      </g>
      <Facade x={590} y={632} w={290} h={250} wall={mix(M.wall, C.signalCoral, 0.12)} style={{roof: 'gable', lantern: true, seed: 3, shutter: C.logicAmber}} />
      <Facade x={905} y={640} w={330} h={330} wall={mix(M.wall, C.insightTeal, 0.12)} kind="barber" style={{roof: 'steep', flowers: true, seed: 4}}>
        <BarberPole x={1050} y={545} h={110} phase={t * 0.8} />
      </Facade>
      <Facade x={1255} y={628} w={290} h={240} style={{roof: 'side', seed: 5, shutter: C.insightTeal}} />
      {/* background barter: a fish for a loaf (barter shown before it's named) */}
      <g opacity={0.92}>
        <Person look={FISHER} state={st(tired > 0.5 ? {...MACT.slump, lookY: 0.9} : {...ACT.explain, lookX: 0.8}, tired > 0.5 ? 'concerned' : 'happy', {breath: Math.sin(t * 1.7)})} x={760} feet={700} scale={0.3} />
        <Person look={BARBERS[3]} state={st(tired > 0.5 ? {...MACT.slump, lookY: 0.9} : {...ACT.explain, lookX: -0.8}, tired > 0.5 ? 'concerned' : 'happy', {breath: Math.sin(t * 1.5 + 1)})} x={880} feet={700} scale={0.3} flip />
        {tired <= 0.5 && <ellipse cx={812 + 20 * trade} cy={588 - Math.sin(trade * Math.PI) * 14} rx={16} ry={6} fill={mix(C.slate, C.snow, 0.3)} filter={`url(#${INK.R}-thin)`} />}
        {tired <= 0.5 && <ellipse cx={832 - 20 * trade} cy={592 - Math.sin(trade * Math.PI) * 10} rx={14} ry={9} fill={mix(C.logicAmber, M.timber, 0.4)} filter={`url(#${INK.R}-thin)`} />}
      </g>
      {/* haze between the back row and the stalls */}
      <rect x={-400} y={-300} width={2720} height={1600} fill={M.light} opacity={0.1} />
    </Plane>
    <Plane cam={cam} depth={0.8} blur={backBlur * 0.6}>
      {/* long late-afternoon shadows, falling away from the sun (to the left) */}
      <g fill={C.deepInk} opacity={0.14} style={{filter: 'blur(6px)'}}>
        <path d="M 165 800 L 495 800 L 330 860 L -10 860 Z" />
        {layout === 'square' && <path d="M 1100 790 L 1400 790 L 1240 850 L 940 850 Z" />}
        <path d="M 990 800 L 1080 800 L 1010 826 L 920 826 Z" />
      </g>
      <Stall x={330} y={800} w={330} a={M.awnA} b={M.awnB} goods="bread" />
      {layout === 'square' && <Stall x={1250} y={790} w={300} a={M.awnC} b={M.awnB} goods="pots" />}
      <Goat x={goatX} y={800} s={0.55} flip lying={tired > 0.5} />
    </Plane>
    {children}
    {/* low sun from the right + long-light warmth */}
    <AbsoluteFill style={{background: 'linear-gradient(250deg, rgba(255,214,150,0.38) 0%, rgba(255,214,150,0) 55%)', mixBlendMode: 'screen'}} />
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,0) 62%, ${C.deepInk}2A 100%)`}} />
    {front && (
      <Plane cam={cam} depth={1.3} blur={9}>
        <g transform={`rotate(${Math.sin(t * 1.3) * 0.6} 960 -30)`}><Bunting y={-30} /></g>
        <g>
          <path d="M -60 1100 Q -40 930 120 920 Q 260 930 260 1100 Z" fill={mix(M.timber, C.inkNavy, 0.25)} />
          {[0, 1, 2].map((i) => <circle key={i} cx={40 + i * 70} cy={930} r={36} fill={M.apple} />)}
        </g>
      </Plane>
    )}
    <Finish vignette={0.3} />
  </AbsoluteFill>
);

// ---- chapter 1 key frames (stills) ------------------------------------------------------------------

/** The carved chapter-card wheel: a Fei with the title incised into its face. */
export const CardWheel: React.FC<{x: number; y: number; d: number; turn?: number; title?: string; num?: string; ink?: string; spin?: number}> = ({x, y, d, turn = 0.96, title = 'BEFORE MONEY', num = '1', ink = INK.L, spin = 0}) => {
  const R = d / 2, cy = y - R;
  const carve = (node: (dy: number, fill: string, o: number) => React.ReactNode) => (
    <>
      {node(2.2, '#FFF8E8', 0.6)}
      {node(0, '#7A6646', 0.92)}
    </>
  );
  return (
    <g>
      <Fei x={x} y={y} d={d} turn={turn} ink={ink} seed={12} spin={spin} />
      <g transform={`translate(${x} ${cy}) scale(${turn} 1) rotate(${spin})`}>
        <defs>
          <path id="card-arc" d={`M ${-R * 0.58 * 0.94} ${R * 0.58 * 0.34} A ${R * 0.58} ${R * 0.58} 0 1 1 ${R * 0.58 * 0.94} ${R * 0.58 * 0.34}`} />
        </defs>
        {carve((dy, fill, o) => (
          <text key={`t${dy}`} transform={`translate(0 ${dy})`} fontFamily={TLB_FONT} fontWeight={900} fontSize={R * 0.21} letterSpacing={R * 0.008} fill={fill} opacity={o}>
            <textPath href="#card-arc" startOffset="50%" textAnchor="middle">{title}</textPath>
          </text>
        ))}
        {carve((dy, fill, o) => (
          <text key={`n${dy}`} x={0} y={R * 0.74 + dy} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={R * 0.34} fill={fill} opacity={o}>{num}</text>
        ))}
      </g>
    </g>
  );
};

/** LD-15 (31.5 s) chapter card: the carved wheel rolls in and settles between Sam and Mia. */
export const Ch1Card: React.FC = () => (
  <Classroom
    cam={{z: 1.55, fx: 1000, fy: 760, blurBoost: 1}}
    sam={st({...ACT.idle, armL: {upper: 40, fore: 40, hand: 'open'}, armR: {upper: 40, fore: 40, hand: 'open'}, lean: 7, lookX: 0.6, lookY: 0.5}, 'surprised')}
    mia={st({...ACT.reading, lookX: -0.9, lookY: 0.2, headTilt: 7}, 'deadpan')}
    overlay={<CardWheel x={1010} y={1068} d={360} />}
  />
);

/** LD-16 (35.0–38 s) the market square: You walks in with the apple crate, an apple mid-bounce. */
export const MarketWide: React.FC = () => {
  const s = 0.62, x = 640, feet = 1000;
  return (
    <MarketSet cam={{z: 1.04, fx: 960, fy: 560}}>
      <Plane cam={{z: 1.04, fx: 960, fy: 560}} depth={1}>
        <Person look={YOU} state={st({...MACT.carry, lookX: 0.5, lookY: -0.6}, 'happy')} x={x} feet={feet} scale={s} />
        <AppleCrate x={x} y={feet - (FOOT_Y - 500) * s} w={160} />
        <Apple x={x + 40} y={feet - (FOOT_Y - 330) * s} r={14} rot={30} />
      </Plane>
    </MarketSet>
  );
};

/** The shoe shop front, close, for the dialogue (subject plane): a wide doorway framing the
 *  shoemaker, a display window of shoes, the boot sign, a lantern, pots and a bench. */
export const ShopFront: React.FC<{children?: React.ReactNode; swing?: number}> = ({children, swing = -4}) => {
  const wall = mix(M.wall, C.logicAmber, 0.2);
  const DX = 1180, DW = 380, DTOP = 300, BASE = 1060;
  const r = rng(31);
  return (
    <g>
      <g filter={`url(#${INK.R}-thin)`}>
        <rect x={300} y={-200} width={1800} height={BASE + 260} fill={wall} />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={340 + r() * 1500} y={120 + r() * 800} width={60 + r() * 90} height={22} rx={11} fill={M.wallDk} opacity={0.3} />)}
        {/* timber frame */}
        <g fill={M.timberDk}>
          <rect x={300} y={-200} width={34} height={BASE + 260} />
          <rect x={300} y={196} width={1800} height={30} />
          <rect x={1880} y={-200} width={34} height={BASE + 260} />
        </g>
        {/* eave + tiles across the top */}
        <path d="M 260 -60 L 2140 -60 L 2140 40 L 260 70 Z" fill={M.roof} />
        <rect x={300} y={60} width={1800} height={22} fill={C.deepInk} opacity={0.15} />
        {/* display window with shoes */}
        <rect x={420} y={420} width={420} height={330} rx={8} fill={mix(C.inkNavy, C.insightTeal, 0.35)} />
        <rect x={400} y={740} width={460} height={26} rx={6} fill={M.timber} />
        {[520, 640].map((y) => <rect key={y} x={430} y={y} width={400} height={8} fill={M.timber} />)}
        {[[470, 520, C.signalCoral], [560, 520, M.timber], [650, 520, C.insightTeal], [740, 520, M.timberDk], [470, 640, M.timberDk], [575, 640, C.logicAmber], [690, 640, C.signalCoral], [780, 640, M.timber], [520, 740, M.timber], [700, 740, C.insightTeal]].map(([sx, sy, c], i) => (
          <path key={i} d={`M ${sx} ${sy} l 0 -34 q 8 -10 22 -7 l 6 18 q 30 2 34 23 Z`} fill={c as string} />
        ))}
        <path d="M 440 440 L 520 440 L 450 520 Z" fill="#FFFFFF" opacity={0.18} />
        {/* the doorway */}
        <path d={`M ${DX - DW / 2} ${BASE} L ${DX - DW / 2} ${DTOP + DW / 2} A ${DW / 2} ${DW / 2} 0 0 1 ${DX + DW / 2} ${DTOP + DW / 2} L ${DX + DW / 2} ${BASE} Z`} fill={mix(M.timberDk, C.deepInk, 0.5)} />
      </g>
      <ShoeShelves x={DX} y={BASE - 80} w={DW - 60} h={520} />
      <path d={`M ${DX - DW / 2} ${BASE} L ${DX - DW / 2} ${DTOP + DW / 2} A ${DW / 2} ${DW / 2} 0 0 1 ${DX + DW / 2} ${DTOP + DW / 2} L ${DX + DW / 2} ${BASE}`} fill="none" stroke={M.timber} strokeWidth={30} />
      {children}
      {/* lantern by the door, flower pots, a bench */}
      <g filter={`url(#${INK.R}-thin)`}>
        <rect x={DX + DW / 2 + 60} y={330} width={44} height={64} rx={8} fill={C.logicAmber} />
        <path d={`M ${DX + DW / 2 + 82} 330 L ${DX + DW / 2 + 82} 290 L ${DX + DW / 2 + 30} 290`} stroke={C.inkNavy} strokeWidth={6} fill="none" />
        {[1500, 1620].map((px, i) => (
          <g key={px}>
            <path d={`M ${px - 50} ${BASE - 90} L ${px + 50} ${BASE - 90} L ${px + 38} ${BASE} L ${px - 38} ${BASE} Z`} fill={M.roof} />
            {Array.from({length: 5}, (_, j) => <circle key={j} cx={px - 40 + j * 20} cy={BASE - 110 - (j % 2) * 18} r={22} fill={j % 2 ? M.leaf : i ? C.signalCoral : C.logicAmber} />)}
          </g>
        ))}
        <rect x={420} y={880} width={360} height={26} rx={6} fill={M.timber} />
        <rect x={450} y={906} width={20} height={154} fill={M.timberDk} />
        <rect x={730} y={906} width={20} height={154} fill={M.timberDk} />
      </g>
      <circle cx={DX + DW / 2 + 82} cy={362} r={110} fill="#FFE2A0" opacity={0.28} style={{filter: 'blur(14px)'}} />
      <BootSign x={330} y={250} s={1.5} swing={swing} />
      {/* doorstep */}
      <rect x={DX - DW / 2 - 30} y={BASE - 8} width={DW + 60} height={30} rx={6} fill={mix(M.cobbleDk, C.slate, 0.3)} />
    </g>
  );
};

/** A hand seen from behind its owner, fingers wrapped round an apple held up (You, OTS). */
export const HandWithApple: React.FC<{x: number; y: number; r: number; skin: string; sleeve: string}> = ({x, y, r, skin, sleeve}) => (
  <g filter={`url(#${INK.R})`}>
    <path d={`M ${x - r * 2.6} ${y + r * 8} Q ${x - r * 1.9} ${y + r * 3.4} ${x - r * 0.4} ${y + r * 1.4}`} stroke={skin} strokeWidth={r * 1.1} strokeLinecap="round" fill="none" />
    <path d={`M ${x - r * 3.2} ${y + r * 9} Q ${x - r * 2.9} ${y + r * 6.4} ${x - r * 2.2} ${y + r * 6}`} stroke={sleeve} strokeWidth={r * 1.6} strokeLinecap="round" fill="none" />
    <Apple x={x} y={y} r={r} rot={-8} />
    {/* fingers curl over the front of the apple, thumb on the side */}
    {[-0.5, -0.12, 0.26].map((fx, i) => <rect key={i} x={x + fx * r - r * 0.17} y={y + r * 0.1 + i * r * 0.05} width={r * 0.34} height={r * 0.95} rx={r * 0.17} fill={skin} transform={`rotate(${-20 + i * 8} ${x + fx * r} ${y + r * 0.6})`} />)}
    <ellipse cx={x - r * 0.15} cy={y + r * 1.05} rx={r * 0.7} ry={r * 0.42} fill={skin} />
    <rect x={x - r * 1.05} y={y - r * 0.1} width={r * 0.34} height={r * 0.9} rx={r * 0.17} fill={skin} transform={`rotate(24 ${x - r * 0.9} ${y + r * 0.4})`} />
  </g>
);

/** LD-17 (39.0–41.5 s) over You's shoulder: the shoemaker in his doorway, an apple held up to him. */
export const ShoeShopOTS: React.FC = () => {
  const cam = {z: 1.22, fx: 1060, fy: 600};
  return (
    <MarketSet cam={cam} backBlur={1.5} layout="shop" front={false}>
      <Plane cam={cam} depth={1}>
        <ShopFront>
          <Person look={SHOEMAKER} state={st({...MACT.folded, lookX: -0.5, lookY: 0.3}, 'deadpan', {hairPop: 0.12})} x={1180} feet={1090} scale={1.08} flip />
        </ShopFront>
      </Plane>
      {/* You, out of focus in the foreground: the back of the head, the shoulder, the crate */}
      <Plane cam={cam} depth={1.3} blur={8}>
        <path d="M 140 1200 Q 170 800 520 770 Q 780 780 840 1200 Z" fill={YOU.outfitColor} />
        <rect x={420} y={700} width={110} height={110} rx={40} fill={mix('#D49A6A', C.inkNavy, 0.15)} />
        <ellipse cx={470} cy={600} rx={150} ry={168} fill="#5A3A22" />
        <ellipse cx={612} cy={640} rx={24} ry={38} fill="#D49A6A" />
        <path d="M 700 1200 L 740 1000 L 1100 1000 L 1140 1200 Z" fill={M.timber} />
        {[780, 870, 960, 1050].map((ax, i) => <circle key={i} cx={ax} cy={990 - (i % 2) * 22} r={50} fill={M.apple} />)}
      </Plane>
      <Plane cam={cam} depth={1.12} blur={1.2}>
        <HandWithApple x={800} y={560} r={56} skin="#D49A6A" sleeve={YOU.outfitColor!} />
        <Glint x={775} y={525} s={0.9} />
      </Plane>
    </MarketSet>
  );
};

/** LD-18 (43.4 s) punch-in: the cap comes off, the mop springs up, a comb stuck in it; scissors bubble. */
export const HaircutGag: React.FC = () => {
  const cam = {z: 1.7, fx: 1150, fy: 380};
  const s = 1.08, hd = headAt(1180, 1090, s);
  return (
    <MarketSet cam={cam} backBlur={2} layout="shop" front={false}>
      <Plane cam={cam} depth={1}>
        <ShopFront>
          <Person look={SHOEMAKER} state={st({...MACT.capLift}, 'awkward', {hatLift: 1, hairPop: 1.12})} x={1180} feet={1090} scale={s} flip />
          <Comb x={hd.x - 70} y={hd.y - 150} s={1.1} rot={22} />
        </ShopFront>
        <ThoughtBubble x={hd.x - 330} y={hd.y - 230} r={110} fx={hd.x - 120} fy={hd.y - 120}>
          <Scissors x={hd.x - 345} y={hd.y - 230} s={1} open={0.8} />
        </ThoughtBubble>
      </Plane>
    </MarketSet>
  );
};

/** LD-19 (45.0–48 s) the street of barbers, to the horizon. You passes; every barber says no; the nearest eats a pear. */
/** Animation params: t (ambient), cam (zoom about fx, fy), you = {x, step, offer} (walking past),
 *  shake(i) = head-shake lookX for barber i (0 = the nearest right-hand door, then farther), bite 0..1. */
export const BarberStreet: React.FC<{t?: number; cam?: Cam; youX?: number; youStep?: number; youOffer?: number; shake?: (i: number) => number | null; bite?: number}> = ({t = 0, cam = {z: 1, fx: 960, fy: 540}, youX = 520, youStep, youOffer = 1, shake, bite = 0}) => {
  const VX = 1180, VY = 430;
  const at = (t: number, side: 1 | -1) => {
    // t = 0 near .. 1 far; returns base point and scale along the street edge
    const k = Math.pow(1 - t, 1.6) * 0.95 + 0.05;
    return {x: VX + side * 820 * k, y: VY + 640 * k, k};
  };
  const shops = [0.0, 0.22, 0.4, 0.55, 0.67, 0.77, 0.85];
  return (
    <AbsoluteFill style={{background: M.sky}}>
      <InkDefs rim={M.light} />
      <Frame>
        <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.fx} ${-cam.fy})`}>
        <MarketSky sunX={1500} />
        <path d={`M ${VX - 60} ${VY} L ${VX + 60} ${VY} L 2400 1080 L -400 1080 Z`} fill={M.cobble} />
        <g stroke={M.cobbleDk} strokeWidth={3} opacity={0.5}>
          {Array.from({length: 18}, (_, i) => { const y = VY + Math.pow(i / 18, 1.8) * 650; return <line key={i} x1={0} x2={1920} y1={y} y2={y} />; })}
        </g>
        {[-1, 1].map((side) => shops.slice().reverse().map((t, i) => {
          const p = at(t, side as 1 | -1);
          const w = 520 * p.k;
          return (
            <g key={`${side}-${i}`} opacity={1 - t * 0.35}>
              <Facade x={p.x + side * w * 0.42} y={p.y} w={w} h={w * 0.95} wall={mix(M.wall, i % 2 ? C.insightTeal : C.signalCoral, 0.12)} kind="barber" />
              <BarberPole x={p.x - side * w * 0.04} y={p.y - w * 0.32} h={w * 0.4} phase={i * 0.3 + t * 0.8} />
            </g>
          );
        }))}
        {/* barbers in their doorways, far to near (heads shaking: alternate lookX) */}
        {shops.slice(1).reverse().map((t, i) => {
          const p = at(t, 1);
          const w = 520 * p.k;
          const sh = shake ? shake(shops.length - 1 - i) : null;
          return <Person key={`b${i}`} look={BARBERS[i % 4]} state={st({...MACT.no, lookX: sh ?? (i % 2 ? 0.9 : -0.9), headTilt: sh === null || sh === undefined ? 8 : 8 - sh * 6}, 'deadpan', {blink: (t * 0.7 + i * 0.37) % 3 < 0.12 ? 1 : 0})} x={p.x + w * 0.42} feet={p.y} scale={0.62 * p.k / 0.95} flip />;
        })}
        {[0.55, 0.77].map((t, i) => {
          const p = at(t, -1);
          const w = 520 * p.k;
          const sh = shake ? shake(10 + i) : null;
          return <Person key={`l${i}`} look={BARBERS[(i + 2) % 4]} state={st({...MACT.no, lookX: sh ?? (i % 2 ? -0.9 : 0.9)}, 'deadpan')} x={p.x - w * 0.42} feet={p.y} scale={0.62 * p.k / 0.95} />;
        })}
        {/* the nearest barber: munching a pear */}
        <Person look={BARBERS[1]} state={st({...MACT.no, armR: {upper: 40 + bite * 10, fore: 120 + bite * 8, hand: 'fist'}, lookX: shake?.(0) ?? -0.4, headTilt: 8 - bite * 6}, 'smug', {mouthOpen: bite * 0.6})} x={1640} feet={1060} scale={0.62} flip />
        <g filter={`url(#${INK.R})`} transform={`translate(${1548 + bite * 8} ${735 - bite * 14}) rotate(-25) scale(0.75)`}>
          <path d="M 0 -40 C 24 -40 22 -10 30 10 C 40 40 20 56 0 56 C -20 56 -40 40 -30 10 C -22 -10 -24 -40 0 -40 Z" fill="#B9C95A" />
          <path d="M 18 -10 q 14 6 12 22 q -10 -4 -12 -22 Z" fill="#F4F0D0" />
        </g>
        {/* You, carrying the crate past, holding up an apple */}
        <Person look={YOU} state={st(youOffer > 0.5 ? {...MACT.offer, lookX: 0.8} : {...MACT.carry, lookX: 0.8}, 'happy', {step: youStep, breath: Math.sin(t * 1.8)})} x={youX} feet={1070 - (youStep !== undefined ? Math.abs(Math.sin(youStep * Math.PI * 2)) * 8 : 0)} scale={0.66} />
        <AppleCrate x={youX - 190} y={1010} w={190} />
        {youOffer > 0.5 && <Apple x={youX + 0.66 * 205} y={1070 - (FOOT_Y - 300) * 0.66} r={20} />}
        </g>
      </Frame>
      <AbsoluteFill style={{background: 'linear-gradient(250deg, rgba(255,214,150,0.34) 0%, rgba(255,214,150,0) 55%)', mixBlendMode: 'screen'}} />
      <Finish vignette={0.32} />
    </AbsoluteFill>
  );
};

// ---- the table: shells, peppercorns, shiny metal ----------------------------------------------------
export const Cowrie: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={30} ry={20} fill="#F6EBD3" />
    <ellipse cx={-6} cy={-6} rx={14} ry={7} fill="#FFFFFF" opacity={0.6} />
    <path d="M -22 4 Q 0 -2 22 4" stroke={mix(M.wallDk, C.inkNavy, 0.3)} strokeWidth={4} fill="none" strokeLinecap="round" />
    {[-14, -6, 2, 10, 18].map((tx) => <line key={tx} x1={tx} y1={1} x2={tx} y2={7} stroke={mix(M.wallDk, C.inkNavy, 0.3)} strokeWidth={2} />)}
    <circle cx={-18} cy={-10} r={3} fill={M.wallDk} opacity={0.5} />
  </g>
);
export const PepperSack: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const r = rng(5);
  const burlap = mix(M.wall, M.timber, 0.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter={`url(#${INK.R}-thin)`}>
        {/* sack body: soft, slumped, with a rolled-down open mouth */}
        <path d="M -78 0 Q -96 -60 -66 -104 Q -40 -126 0 -124 Q 40 -126 66 -104 Q 96 -60 78 0 Z" fill={burlap} />
        <ellipse cx={0} cy={-112} rx={62} ry={20} fill={mix(burlap, M.timberDk, 0.25)} />
        <ellipse cx={0} cy={-114} rx={50} ry={13} fill="#3A2A1E" />
      </g>
      {/* weave + folds */}
      <g stroke={mix(burlap, M.timberDk, 0.4)} strokeWidth={2} opacity={0.45}>
        {[-50, -25, 0, 25, 50].map((wx) => <line key={wx} x1={wx} y1={-96} x2={wx * 1.1} y2={-6} />)}
        {[-80, -56, -32].map((wy) => <line key={wy} x1={-80} y1={wy} x2={80} y2={wy} />)}
      </g>
      <path d="M -40 -96 Q -30 -60 -46 -14 M 36 -98 Q 26 -56 40 -10" stroke={mix(burlap, M.timberDk, 0.5)} strokeWidth={4} fill="none" opacity={0.6} />
      {/* heaped peppercorns in the mouth, and a spill rolling out in front */}
      {Array.from({length: 22}, (_, i) => <circle key={i} cx={-42 + r() * 84} cy={-120 + r() * 10 - Math.abs(Math.sin(i)) * 8} r={6} fill={i % 3 ? '#2E211A' : '#4A3426'} />)}
      {Array.from({length: 16}, (_, i) => <circle key={`s${i}`} cx={60 + r() * 120} cy={-4 + r() * 10} r={6} fill={i % 3 ? '#2E211A' : '#4A3426'} />)}
      <circle cx={196} cy={4} r={6} fill="#2E211A" />
    </g>
  );
};
export const CopperRings: React.FC<{x: number; y: number; s: number; glint?: number}> = ({x, y, s, glint = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 -6 Q 0 14 150 -6" stroke={M.timberDk} strokeWidth={5} fill="none" />
    {[-110, -55, 0, 55, 110].map((rx, i) => (
      <g key={i}>
        <ellipse cx={rx} cy={-14 + Math.abs(rx) * -0.03} rx={30} ry={22} fill="none" stroke="#C97B3E" strokeWidth={13} />
        <path d={`M ${rx - 22} ${-26} A 30 22 0 0 1 ${rx + 10} ${-35}`} stroke="#F7C48A" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    ))}
    {glint > 0 && <Glint x={-40} y={-40} s={0.8} o={glint} />}
  </g>
);

/** LD-20 (51–60 s) the market table: shells, peppercorns, shiny metal; the traders behind nod together. */
export const MarketTable: React.FC = () => {
  const cam = {z: 1, fx: 960, fy: 540};
  const r = rng(19);
  const nod = {...ACT.idle, lookY: 0.75, headTilt: 5};
  return (
    <MarketSet cam={cam} backBlur={2.6} front={false}>
      <Plane cam={cam} depth={0.9} blur={1.4}>
        <Person look={SHOEMAKER} state={st(nod, 'neutral', {hairPop: 0.12})} x={420} feet={1000} scale={0.7} />
        <Person look={BARBERS[0]} state={st(nod, 'neutral')} x={760} feet={995} scale={0.68} />
        <Person look={FISHER} state={st(nod, 'happy')} x={1160} feet={995} scale={0.68} flip />
        <Person look={YOU} state={st(nod, 'happy')} x={1500} feet={1000} scale={0.7} flip />
      </Plane>
      <Plane cam={cam} depth={1}>
        {/* table: plank top, a woven runner hanging over the front edge */}
        <g filter={`url(#${INK.R})`}>
          <path d="M 60 720 L 1860 720 L 1990 880 L -70 880 Z" fill={mix(M.timber, M.wall, 0.35)} />
          <rect x={-70} y={880} width={2060} height={220} fill={M.timber} />
          <path d="M 640 720 L 1280 720 L 1300 880 L 1290 1010 L 630 1010 L 620 880 Z" fill={mix(C.insightTeal, C.paperCream, 0.25)} />
        </g>
        <g stroke={mix(M.timber, C.inkNavy, 0.2)} strokeWidth={3} opacity={0.45}>
          {[760, 810, 850].map((y) => <line key={y} x1={0} x2={1920} y1={y} y2={y} />)}
        </g>
        <g stroke={C.signalCoral} strokeWidth={8} opacity={0.8}>
          {[900, 940, 980].map((y) => <line key={y} x1={626} x2={1294} y1={y} y2={y} strokeDasharray={y === 940 ? '18 14' : undefined} />)}
        </g>
        <Contact cx={420} cy={830} rx={230} o={0.3} />
        {Array.from({length: 12}, (_, i) => <Cowrie key={i} x={260 + r() * 320} y={790 + r() * 60} s={1.4 + r() * 0.4} rot={r() * 80 - 40} />)}
        <Contact cx={960} cy={840} rx={150} o={0.3} />
        <PepperSack x={920} y={845} s={1.5} />
        <Contact cx={1500} cy={832} rx={240} o={0.25} />
        <CopperRings x={1500} y={832} s={1.55} />
      </Plane>
    </MarketSet>
  );
};
