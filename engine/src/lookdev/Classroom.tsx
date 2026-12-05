// CLASSROOM: Sam and Mia's room, morning. Key light = big windows on the left (warm), cool fill from
// the open door on the right. Layers: back wall + floor (soft) -> back-row classmates (hazed) ->
// Sam / Mia / host (sharp, ink + rim) -> foreground desk corner and backpack (blurred, out of focus).
// A layered camera (cam.z zoom about a focus point; each layer scales by its own depth) gives real
// parallax, so one scene serves every hook shot.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HostLook, HostState} from '../character/Host';
import {ACT, st} from './cast';
import {C, Contact, Finish, INK, InkDefs, mix, rng} from './look';
import {Char} from './StyleSheet';

export type Cam = {z: number; fx: number; fy: number; blurBoost?: number};
export const WIDE: Cam = {z: 1, fx: 960, fy: 540};

const VP = {x: 980, y: 430}; // vanishing point (eye level of a standing kid)
const WALL_BASE = 700;

/** One parallax plane: scales by cam.z ** depth about the focus point. */
export const Plane: React.FC<{cam: Cam; depth: number; blur?: number; filter?: string; children: React.ReactNode}> = ({cam, depth, blur = 0, filter = '', children}) => {
  const z = Math.pow(cam.z, depth);
  const b = blur + Math.max(0, cam.z - 1) * (cam.blurBoost ?? 0) * Math.max(0, 1 - depth) * 6;
  return (
    <AbsoluteFill style={{filter: `${filter} ${b > 0.05 ? `blur(${b.toFixed(2)}px)` : ''}`.trim() || undefined}}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{overflow: 'hidden'}}>
        <g transform={`translate(${960} ${540}) scale(${z}) translate(${-cam.fx} ${-cam.fy})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

export const CLASS = {} as Record<string, string>;
const WOOD = mix(C.logicAmber, C.inkNavy, 0.45);
const BOARD = mix(C.insightTeal, C.deepInk, 0.64);
const WALL = mix(C.paperCream, C.logicAmber, 0.1);
const WAINSCOT = mix(C.insightTeal, C.paperCream, 0.5);
const FLOOR = mix(C.logicAmber, C.paperCream, 0.32);
const LIGHT = '#FFE9BC';
Object.assign(CLASS, {WOOD, BOARD, WALL, WAINSCOT, FLOOR, LIGHT});
export const CLASS_WALL_BASE = WALL_BASE;

export const Window: React.FC<{x: number; w: number}> = ({x, w}) => {
  const y = 150;
  const h = 360;
  return (
    <g>
      <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx={6} fill={C.snow} stroke={C.inkNavy} strokeWidth={4} />
      <defs>
        <linearGradient id={`sky${x}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE6F2" />
          <stop offset="1" stopColor="#FFF4D6" />
        </linearGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#sky${x})`} />
      {/* the tree outside, soft */}
      <g opacity={0.55} style={{filter: 'blur(3px)'}}>
        <circle cx={x + w * 0.25} cy={y + h * 0.72} r={w * 0.32} fill={mix(C.insightTeal, '#7FB069', 0.5)} />
        <circle cx={x + w * 0.6} cy={y + h * 0.8} r={w * 0.38} fill={mix(C.insightTeal, '#7FB069', 0.3)} />
      </g>
      <circle cx={x + w * 0.15} cy={y + h * 0.12} r={70} fill="#FFFBEA" opacity={0.85} style={{filter: 'blur(18px)'}} />
      {/* mullions */}
      <rect x={x + w / 2 - 5} y={y} width={10} height={h} fill={C.snow} />
      <rect x={x} y={y + h * 0.45 - 5} width={w} height={10} fill={C.snow} />
      <rect x={x - 22} y={y + h + 6} width={w + 44} height={18} rx={4} fill={C.snow} stroke={C.inkNavy} strokeWidth={4} />
    </g>
  );
};

/** A school desk seen from the front at depth scale k, its top's front edge centred on (x, y). */
export const Desk: React.FC<{x: number; y: number; k: number; tint?: number}> = ({x, y, k, tint = 0}) => {
  const w = 300 * k;
  const top = mix(mix(C.logicAmber, C.paperCream, 0.25), C.inkNavy, tint);
  const body = mix(mix(C.slate, C.paperCream, 0.25), C.inkNavy, tint);
  return (
    <g filter={`url(#${INK.L}-thin)`}>
      <rect x={x - w / 2 + 6 * k} y={y + 60 * k} width={12 * k} height={170 * k} fill={mix(C.slate, C.inkNavy, 0.3 + tint)} />
      <rect x={x + w / 2 - 18 * k} y={y + 60 * k} width={12 * k} height={170 * k} fill={mix(C.slate, C.inkNavy, 0.3 + tint)} />
      <path d={`M ${x - w / 2 + 26 * k} ${y - 34 * k} L ${x + w / 2 - 26 * k} ${y - 34 * k} L ${x + w / 2} ${y} L ${x - w / 2} ${y} Z`} fill={top} />
      <rect x={x - w / 2} y={y} width={w} height={14 * k} fill={mix(top, C.inkNavy, 0.25)} />
      <rect x={x - w / 2 + 10 * k} y={y + 14 * k} width={w - 20 * k} height={210 * k} rx={4 * k} fill={body} />
      <rect x={x - w / 2 + 10 * k} y={y + 14 * k} width={w - 20 * k} height={22 * k} fill={mix(body, C.inkNavy, 0.12)} />
    </g>
  );
};

export const Chair: React.FC<{x: number; y: number; k: number; tint?: number}> = ({x, y, k, tint = 0}) => {
  const c = mix(C.signalCoral, C.inkNavy, 0.15 + tint);
  const leg = mix(C.slate, C.inkNavy, 0.35 + tint);
  return (
    <g filter={`url(#${INK.L}-thin)`}>
      <rect x={x - 70 * k} y={y} width={9 * k} height={120 * k} fill={leg} />
      <rect x={x + 61 * k} y={y} width={9 * k} height={120 * k} fill={leg} />
      <path d={`M ${x - 64 * k} ${y - 20 * k} L ${x + 64 * k} ${y - 20 * k} L ${x + 80 * k} ${y + 6 * k} L ${x - 80 * k} ${y + 6 * k} Z`} fill={c} />
      <rect x={x - 80 * k} y={y + 6 * k} width={160 * k} height={10 * k} fill={mix(c, C.inkNavy, 0.3)} />
    </g>
  );
};

export const KIDS: HostLook[] = [
  {age: 'kid', body: 'regular', head: 'round', skin: 'deep', hair: 'curly', hairColor: 'black', facialHair: 'none', glasses: 'none', outfit: 'tshirt', outfitColor: C.logicAmber},
  {age: 'kid', body: 'slim', head: 'oval', skin: 'porcelain', hair: 'long', hairColor: 'blonde', facialHair: 'none', glasses: 'none', outfit: 'sweater', outfitColor: mix(C.insightTeal, C.snow, 0.3)},
  {age: 'kid', body: 'regular', head: 'square', skin: 'tan', hair: 'short', hairColor: 'black', facialHair: 'none', glasses: 'round', outfit: 'hoodie', outfitColor: C.slate},
  {age: 'kid', body: 'slim', head: 'round', skin: 'brown', hair: 'sidePart', hairColor: 'brown', facialHair: 'none', glasses: 'none', outfit: 'tshirt', outfitColor: mix(C.signalCoral, C.snow, 0.35)},
];

/** The classroom's back wall, windows, alphabet strip, chalkboard, clock, open door and perspective floor (the
 *  approved LD-02 room), as one piece so later chapters can stage new shots in the same room. `board` replaces the
 *  chalk drawing (default: the hook's ₿ → ? sketch). Drawn in frame units for a depth-0.6 plane. */
export const ClassBackdrop: React.FC<{board?: React.ReactNode}> = ({board}) => (
  <g>
    <rect x={-400} y={-200} width={2720} height={WALL_BASE + 200} fill={WALL} />
    <rect x={-400} y={-200} width={2720} height={70 + 200} fill={mix(WALL, C.inkNavy, 0.08)} />
    <rect x={-400} y={520} width={2720} height={WALL_BASE - 520} fill={WAINSCOT} />
    <rect x={-400} y={512} width={2720} height={14} fill={WOOD} />
    <Window x={110} w={300} />
    <Window x={470} w={300} />
    {/* alphabet strip */}
    {'ABCDEFGHIJ'.split('').map((ch, i) => (
      <g key={ch}>
        <rect x={905 + i * 66} y={96} width={56} height={48} rx={6} fill={[C.signalCoral, C.logicAmber, C.insightTeal, C.snow][i % 4]} stroke={C.inkNavy} strokeWidth={3} />
        <text x={933 + i * 66} y={132} textAnchor="middle" fontFamily="Avenir Next, Arial" fontWeight={800} fontSize={30} fill={C.inkNavy}>{ch}</text>
      </g>
    ))}
    {/* chalkboard */}
    <rect x={886} y={166} width={688} height={322} rx={10} fill={WOOD} stroke={C.inkNavy} strokeWidth={4} />
    <rect x={904} y={182} width={652} height={290} rx={4} fill={BOARD} />
    {board ?? <DefaultBoard />}
    <rect x={900} y={478} width={660} height={12} rx={3} fill={mix(WOOD, C.snow, 0.15)} />
    <rect x={1010} y={466} width={30} height={12} rx={4} fill={C.snow} />
    <rect x={1220} y={462} width={56} height={16} rx={3} fill={C.slate} />
    {/* clock */}
    <g filter={`url(#${INK.L}-thin)`}>
      <circle cx={790} cy={120} r={42} fill={C.snow} />
      <line x1={790} y1={120} x2={790} y2={92} stroke={C.inkNavy} strokeWidth={5} strokeLinecap="round" />
      <line x1={790} y1={120} x2={810} y2={128} stroke={C.inkNavy} strokeWidth={5} strokeLinecap="round" />
    </g>
    {/* door, open onto a bright corridor */}
    <rect x={1640} y={160} width={230} height={WALL_BASE - 160} fill="#EAF3F4" />
    <rect x={1640} y={160} width={230} height={WALL_BASE - 160} fill={C.snow} opacity={0.5} />
    <path d={`M 1640 160 L 1640 ${WALL_BASE} L 1600 ${WALL_BASE + 26} L 1600 150 Z`} fill={mix(C.insightTeal, C.inkNavy, 0.25)} />
    <rect x={1626} y={146} width={258} height={WALL_BASE - 146} fill="none" stroke={WOOD} strokeWidth={16} />
    {/* floor in perspective */}
    <rect x={-400} y={WALL_BASE} width={2720} height={800} fill={FLOOR} />
    {Array.from({length: 26}, (_, i) => {
      const bx = -900 + i * 150;
      return <line key={i} x1={VP.x + (bx - VP.x) * ((WALL_BASE - VP.y) / (1500 - VP.y))} y1={WALL_BASE} x2={bx} y2={1500} stroke={mix(FLOOR, C.inkNavy, 0.18)} strokeWidth={3} />;
    })}
    {[760, 850, 980].map((y) => (
      <line key={y} x1={-400} y1={y} x2={2320} y2={y} stroke={mix(FLOOR, C.inkNavy, 0.12)} strokeWidth={2} />
    ))}
    <rect x={-400} y={WALL_BASE - 6} width={2720} height={10} fill={mix(WAINSCOT, C.inkNavy, 0.3)} />
    {/* window light on the floor */}
    <g opacity={0.5} style={{filter: 'blur(10px)'}}>
      <path d={`M 160 ${WALL_BASE} L 400 ${WALL_BASE} L 760 1080 L 300 1080 Z`} fill={LIGHT} />
      <path d={`M 520 ${WALL_BASE} L 760 ${WALL_BASE} L 1180 1080 L 720 1080 Z`} fill={LIGHT} />
    </g>
  </g>
);

const DefaultBoard: React.FC = () => (
  <g stroke="#F2F0E6" strokeOpacity={0.78} strokeWidth={4} fill="none" strokeLinecap="round">
    <circle cx={1050} cy={300} r={58} />
    <path d="M 1036 266 L 1036 334 M 1046 258 L 1046 266 M 1046 334 L 1046 342 M 1036 268 Q 1078 268 1074 290 Q 1072 300 1038 300 Q 1082 300 1080 318 Q 1078 334 1036 332" />
    <path d="M 1140 300 L 1190 300 M 1180 290 L 1192 300 L 1180 310" />
    <path d="M 1232 270 Q 1232 248 1254 248 Q 1278 248 1278 270 Q 1278 288 1256 296 L 1256 318 M 1256 336 L 1256 338" />
    <path d="M 1340 260 L 1440 260 M 1340 300 L 1470 300 M 1340 340 L 1410 340" strokeOpacity={0.4} />
  </g>
);

export type ClassroomProps = {
  cam?: Cam;
  sam?: HostState;
  mia?: HostState;
  host?: HostState | null;
  /** Classmates' reactions: index -> state */
  kids?: (HostState | undefined)[];
  /** Extra things drawn in the subject plane (e.g. the hologram coin), in frame units. */
  overlay?: React.ReactNode;
  /** Mia holds her book (reading); off when her arms are crossed. */
  miaBook?: boolean;
  /** Host's x in the doorway (he leans in from the corridor; clipped to the door opening). */
  hostX?: number;
};

/** Sam's spot (feet on his chair) and Mia's seat, exported so props can be placed relative to them. */
export const SAM_POS = {x: 760, feet: 900, scale: 0.92};
export const MIA_POS = {x: 1250, feet: 1046, scale: 0.92};

export const Classroom: React.FC<ClassroomProps> = ({cam = WIDE, sam, mia, host = null, kids = [], overlay, miaBook = true, hostX = 1765}) => {
  const r = rng(11);
  return (
    <AbsoluteFill style={{background: WALL}}>
      <InkDefs rim={LIGHT} />
      {/* BACK: wall, windows, board, door, floor */}
      <Plane cam={cam} depth={0.6} blur={1.1}>
        <ClassBackdrop />
        {host && (
          <g clipPath="url(#door-open)">
            <defs>
              <clipPath id="door-open">
                <rect x={1400} y={-200} width={484} height={WALL_BASE + 260} />
              </clipPath>
            </defs>
            <Contact cx={hostX} cy={WALL_BASE + 4} rx={70} o={0.22} />
            <Char look={{...HOST_LOOK}} state={host} x={hostX} footY={WALL_BASE + 2} scale={0.6} ink={INK.R} />
          </g>
        )}
      </Plane>

      {/* MID: back row of classmates, hazed */}
      <Plane cam={cam} depth={0.82} blur={0.7} filter="saturate(0.85)">
        {[360, 640, 1450].map((x, i) => (
          <g key={x}>
            <Char look={KIDS[i]} state={kids[i] ?? st(ACT.idle, i === 1 ? 'curious' : 'neutral')} x={x} footY={904} scale={0.6} />
            <Desk x={x} y={742} k={0.72} tint={0.06} />
          </g>
        ))}
        {/* atmospheric haze between back row and subjects */}
        <rect x={-400} y={-200} width={2720} height={1500} fill={LIGHT} opacity={0.12} />
      </Plane>

      {/* LIGHT: god rays through the windows (only where light really is) */}
      <Plane cam={cam} depth={0.9} blur={22}>
        <g opacity={0.32} style={{mixBlendMode: 'screen'}}>
          <path d="M 110 160 L 410 160 L 900 1080 L 380 1080 Z" fill={LIGHT} />
          <path d="M 470 160 L 770 160 L 1280 1080 L 760 1080 Z" fill={LIGHT} />
        </g>
      </Plane>

      {/* SUBJECTS: Sam on his chair, Mia at her desk */}
      <Plane cam={cam} depth={1}>
        {/* Sam's desk and chair */}
        <Desk x={430} y={905} k={1} />
        <Contact cx={SAM_POS.x} cy={1046} rx={120} o={0.25} />
        <Chair x={SAM_POS.x} y={SAM_POS.feet + 18} k={1.05} />
        {sam && <Char look={SAM_LOOK} state={sam} x={SAM_POS.x} footY={SAM_POS.feet + 2} scale={SAM_POS.scale} />}
        {/* Mia seated: her desk hides her legs */}
        {mia && <Char look={MIA_LOOK} state={mia} x={MIA_POS.x} footY={MIA_POS.feet} scale={MIA_POS.scale} />}
        <Desk x={MIA_POS.x} y={866} k={1.08} />
        {mia && miaBook && <MiaBook x={MIA_POS.x} y={884} open />}
        {/* a pencil and a sharpener on her desk */}
        <g filter={`url(#${INK.L}-thin)`}>
          <rect x={1340} y={838} width={70} height={9} rx={4} fill={C.logicAmber} transform="rotate(-8 1340 838)" />
          <rect x={1112} y={834} width={22} height={16} rx={3} fill={C.insightTeal} />
        </g>
        {overlay}
      </Plane>

      {/* LIGHT FALLOFF: the room gets cooler and darker away from the windows */}
      <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(255,233,188,0.10) 0%, rgba(0,0,0,0) 38%, ${C.deepInk}2E 100%)`}} />
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,0) 55%, ${C.deepInk}22 100%)`}} />
      {/* FRONT: out-of-focus desk corner and backpack frame the shot */}
      <Plane cam={cam} depth={1.25} blur={7}>
        <g>
          <path d="M -60 930 L 330 930 L 380 1000 L -60 1000 Z" fill={mix(C.logicAmber, C.paperCream, 0.2)} />
          <rect x={-60} y={1000} width={440} height={120} fill={mix(C.slate, C.inkNavy, 0.25)} />
          <rect x={150} y={850} width={64} height={90} rx={10} fill={C.signalCoral} />
          {Array.from({length: 4}, (_, i) => (
            <rect key={i} x={160 + i * 13} y={790 + r() * 20} width={9} height={80} rx={4} fill={[C.logicAmber, C.insightTeal, C.snow, C.inkNavy][i]} />
          ))}
          <path d="M 1760 1100 Q 1730 900 1860 860 Q 1990 840 2000 1100 Z" fill={mix(C.insightTeal, C.inkNavy, 0.35)} />
          <rect x={1790} y={950} width={160} height={60} rx={14} fill={mix(C.insightTeal, C.inkNavy, 0.5)} />
        </g>
      </Plane>
      <Finish vignette={0.32} />
    </AbsoluteFill>
  );
};

// looks imported lazily to avoid a cycle with cast.ts
import {HOST as HOST_LOOK, MIA as MIA_LOOK, SAM as SAM_LOOK} from './cast';

const MiaBook: React.FC<{x: number; y: number; open: boolean}> = ({x, y, open}) => (
  <g filter={`url(#${INK.L}-thin)`}>
    {/* hardcover book held up, slightly tilted, pages facing her */}
    <path d={`M ${x - 74} ${y - 70} L ${x + 2} ${y - 60} L ${x + 2} ${y + 34} L ${x - 74} ${y + 24} Z`} fill={C.insightTeal} />
    <path d={`M ${x + 2} ${y - 60} L ${x + 78} ${y - 70} L ${x + 78} ${y + 24} L ${x + 2} ${y + 34} Z`} fill={mix(C.insightTeal, C.inkNavy, 0.2)} />
    <rect x={x - 3} y={y - 62} width={10} height={98} fill={mix(C.insightTeal, C.inkNavy, 0.45)} />
    {open && <path d={`M ${x - 66} ${y - 72} L ${x + 70} ${y - 72}`} stroke={C.snow} strokeWidth={5} />}
  </g>
);
