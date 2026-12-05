// Look-dev stills for chapter 3, "A notebook everyone checks" (153.25–245.3 s), 2026-12-05.
// Shot list: channels/the-logic-behind/videos/cryptocurrency/STORYBOARD.md, chapter 3 rows (C3-01…).
// Built with the approved kit only: Sam's classroom (ClassBackdrop, desks, chairs, classmates from the hook),
// the host rig, the Notebook prop (pages = blocks, fingerprint stamps, chain), the chapter 2 coin and wallet,
// the globe and the chapter 1 market square, so it reads as the same hand.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {skinTones} from '../brand/palette';
import {HostLook, HostState} from '../character/Host';
import {OUTFITS} from '../character/outfits';
import {ArmPose, Pose, POSES} from '../character/poses';
import {ACT, MIA, SAM, st} from './cast';
import {GoldCoin, HandDown, NotebookClosed, Txt, Wallet, WOOD, WOOD_LT} from './Chapter2';
import {GLOW} from './Chapter2Sets';
import {Cam, Chair, CLASS, ClassBackdrop, Desk, KIDS, Plane, WIDE} from './Classroom';
import {Globe} from './Globe';
import {C, Contact, Finish, INK, InkDefs, mix, rng, TLB_FONT} from './look';
import {BARBERS, FISHER, MarketSet, SHOEMAKER} from './Market';
import {Glint} from './Props';
import {Person} from './Yap';

// ---- the class: the hook's four classmates plus six more, Sam and Mia --------------------------------------
export const CLASSMATES: HostLook[] = [
  ...KIDS,
  {age: 'kid', body: 'regular', head: 'oval', skin: 'light', hair: 'short', hairColor: 'auburn', facialHair: 'none', glasses: 'none', outfit: 'sweater', outfitColor: mix(C.logicAmber, C.snow, 0.3)},
  {age: 'kid', body: 'slim', head: 'round', skin: 'deep', hair: 'bun', hairColor: 'black', facialHair: 'none', glasses: 'round', outfit: 'tshirt', outfitColor: C.insightTeal},
  {age: 'kid', body: 'regular', head: 'square', skin: 'porcelain', hair: 'spiky', hairColor: 'blonde', facialHair: 'none', glasses: 'none', outfit: 'hoodie', outfitColor: mix(C.signalCoral, C.inkNavy, 0.2)},
  {age: 'kid', body: 'slim', head: 'oval', skin: 'tan', hair: 'long', hairColor: 'black', facialHair: 'none', glasses: 'square', outfit: 'sweater', outfitColor: mix(C.slate, C.snow, 0.35)},
  {age: 'kid', body: 'regular', head: 'round', skin: 'brown', hair: 'curly', hairColor: 'brown', facialHair: 'none', glasses: 'none', outfit: 'tshirt', outfitColor: mix(C.logicAmber, C.signalCoral, 0.4)},
  {age: 'kid', body: 'slim', head: 'square', skin: 'light', hair: 'sidePart', hairColor: 'black', facialHair: 'none', glasses: 'round', outfit: 'hoodie', outfitColor: mix(C.insightTeal, C.inkNavy, 0.3)},
];

// ---- rig helpers: where a kid's hand / head lands in the world -----------------------------------------
const KID_GEO = {regular: {torsoW: 126, limb: 27}, slim: {torsoW: 112, limb: 24}, broad: {torsoW: 148, limb: 31}};
/** Rig point → world for a kid placed by Person/Char at (x, feet, s). */
const kidPt = (x: number, feet: number, s: number, px: number, py: number) => ({x: x + 0.9 * (px - 200) * s, y: feet + 0.9 * (py - 628) * s});
/** Centre of a kid's hand for an arm pose (side 'L' = viewer-left arm). */
export const kidHand = (x: number, feet: number, s: number, side: 'L' | 'R', arm: ArmPose, look: HostLook = SAM, lift = 0) => {
  const g = KID_GEO[look.body];
  const sd = side === 'L' ? 1 : -1;
  const inset = g.torsoW / 2 - g.limb / 2 - 3;
  const sx = 200 - sd * inset, sy = 356 - lift;
  const u = (arm.upper * Math.PI) / 180, f = ((arm.upper + arm.fore) * Math.PI) / 180;
  const ex = sx - sd * 80 * Math.sin(u), ey = sy + 80 * Math.cos(u);
  const hx = ex - sd * (72 + g.limb * 0.5) * Math.sin(f), hy = ey + (72 + g.limb * 0.5) * Math.cos(f);
  return kidPt(x, feet, s, hx, hy);
};
export const kidHead = (x: number, feet: number, s: number) => ({x, y: feet - 374.4 * s});

/** Kid poses for this chapter. */
export const KACT: Record<string, Pose> = {
  // lifts their copy of the notebook up beside their head (right hand), proud
  lift: {...POSES.idle, armR: {upper: 158, fore: -12, hand: 'fist'}, headTilt: -4, lookX: 0.3, lookY: -0.3},
  // writing: head down, the right hand on the desk
  write: {...POSES.idle, armL: {upper: 18, fore: -70, hand: 'fist'}, armR: {upper: 22, fore: -64, hand: 'fist'}, headTilt: 6, lookX: 0.1, lookY: 0.9},
  // slams a rubber stamp down (right hand high, about to hit)
  stamp: {...POSES.idle, armL: {upper: 18, fore: -70, hand: 'fist'}, armR: {upper: 120, fore: -20, hand: 'fist'}, headTilt: -3, lookX: 0.2, lookY: 0.7, lean: 3},
  // Sam, grand: one arm up at the ceiling, the other flung out
  universe: {armL: {upper: 120, fore: 25, hand: 'open'}, armR: {upper: 165, fore: 8, hand: 'point'}, headTilt: -8, shoulderLift: 6, lean: -4, lookX: 0.4, lookY: -0.9, wave: 0},
  // Mia hands over coins: right arm reaching out, palm up
  give: {...POSES.idle, armL: {upper: 98, fore: -14, hand: 'palm'}, armR: {upper: 4, fore: -6, hand: 'fist'}, headTilt: 3, lookX: -0.8, lookY: 0.2},
  // Sam receives: left arm reaching out, palm up
  take: {...POSES.idle, armL: {upper: 4, fore: -6, hand: 'fist'}, armR: {upper: 92, fore: -10, hand: 'palm'}, headTilt: -4, lookX: 0.8, lookY: 0.2},
  // tiptoe sneak with something held up in both hands
  sneak: {armL: {upper: 80, fore: -60, hand: 'fist'}, armR: {upper: 70, fore: -120, hand: 'fist'}, headTilt: -10, shoulderLift: 10, lean: 8, lookX: 0.8, lookY: 0, wave: 0},
  // holds an open wallet out toward camera (both hands)
  showWallet: {armL: {upper: 30, fore: -100, hand: 'fist'}, armR: {upper: 30, fore: -100, hand: 'fist'}, headTilt: 4, shoulderLift: 0, lean: 2, lookX: 0, lookY: 0.4, wave: 0},
};

// ---- props ------------------------------------------------------------------------------------------------
/** A small paper slip: one payment ("MIA → SAM 2"). */
export const Slip: React.FC<{x: number; y: number; w?: number; rot?: number; text: string; amt: string}> = ({x, y, w = 200, rot = 0, text, amt}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <g filter={`url(#${INK.L}-thin)`}>
      <rect x={-w / 2} y={-w * 0.18} width={w} height={w * 0.36} rx={6} fill={C.snow} />
    </g>
    <Txt x={-w / 2 + 12} y={w * 0.045} size={w * 0.1} anchor="start" fill={C.inkNavy}>{text}</Txt>
    <circle cx={w / 2 - w * 0.11} cy={0} r={w * 0.085} fill={C.logicAmber} stroke={C.inkNavy} strokeWidth={3} />
    <Txt x={w / 2 - w * 0.11} y={w * 0.045} size={w * 0.11} fill={C.inkNavy}>{amt}</Txt>
  </g>
);

/** The fingerprint stamp from the Notebook prop (concentric arcs), any size / colour. */
export const Fingerprint: React.FC<{x: number; y: number; r: number; c: string; rot?: number; o?: number}> = ({x, y, r, c, rot = 0, o = 0.92}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    {[1, 0.77, 0.55, 0.32].map((k, i) => (
      <path key={i} d={`M ${-r * k} ${r * 0.18} A ${r * k} ${r * k * 1.15} 0 1 1 ${r * k} ${r * 0.18}`} fill="none" stroke={c} strokeWidth={r * 0.15} strokeLinecap="round" />
    ))}
  </g>
);

/** Chain links between two points (alternating flat and edge-on links, as on the Notebook prop). */
export const Chain: React.FC<{x1: number; y1: number; x2: number; y2: number; s?: number; c?: string; glow?: number}> = ({x1, y1, x2, y2, s = 1, c = mix(C.slate, C.snow, 0.35), glow = 0}) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const n = Math.max(2, Math.round(len / (30 * s)));
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${a})`}>
      {glow > 0 && <rect x={0} y={-16 * s} width={len} height={32 * s} rx={16 * s} fill={GLOW} opacity={0.35 * glow} style={{filter: `blur(${10 * s}px)`}} />}
      <g filter={`url(#${INK.L}-thin)`}>
        {Array.from({length: n}, (_, i) => {
          const cx = ((i + 0.5) / n) * len;
          return i % 2 === 0 ? (
            <rect key={i} x={cx - 20 * s} y={-11 * s} width={40 * s} height={22 * s} rx={11 * s} fill="none" stroke={glow ? mix(c, GLOW, glow * 0.7) : c} strokeWidth={8 * s} />
          ) : (
            <rect key={i} x={cx - 19 * s} y={-4 * s} width={38 * s} height={8 * s} rx={4 * s} fill={glow ? mix(c, GLOW, glow * 0.7) : mix(c, C.inkNavy, 0.1)} />
          );
        })}
      </g>
    </g>
  );
};

/** A glass snack jar with coins and a paper label. */
export const SnackJar: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
  const h = w * 1.25, r = rng(303);
  return (
    <g>
      <Contact cx={x} cy={y + 4} rx={w * 0.6} o={0.25} />
      {Array.from({length: 22}, (_, i) => (
        <GoldCoin key={i} x={x - w * 0.36 + r() * w * 0.72} y={y - 14 - (i / 22) * h * 0.42 - r() * 10} r={w * 0.09} tilt={0.35 + r() * 0.3} />
      ))}
      {Array.from({length: 6}, (_, i) => (
        <rect key={i} x={x - w * 0.3 + r() * w * 0.5} y={y - h * 0.5 - r() * h * 0.12} width={w * 0.2} height={w * 0.08} rx={3} fill={[C.signalCoral, C.insightTeal, C.logicAmber][i % 3]} transform={`rotate(${r() * 60 - 30} ${x} ${y - h * 0.5})`} />
      ))}
      <path d={`M ${x - w / 2} ${y - h} L ${x + w / 2} ${y - h} L ${x + w / 2 + 6} ${y - 18} Q ${x + w / 2} ${y} ${x + w / 2 - 20} ${y} L ${x - w / 2 + 20} ${y} Q ${x - w / 2} ${y} ${x - w / 2 - 6} ${y - 18} Z`} fill="#E9F6F4" opacity={0.32} stroke={mix(C.inkNavy, C.snow, 0.3)} strokeWidth={4} />
      <rect x={x - w / 2 + 12} y={y - h + 16} width={10} height={h - 40} rx={5} fill={C.snow} opacity={0.75} />
      <g filter={`url(#${INK.L}-thin)`}>
        <rect x={x - w / 2 - 8} y={y - h - 26} width={w + 16} height={28} rx={8} fill={C.signalCoral} />
      </g>
      <g transform={`rotate(-4 ${x} ${y - h * 0.62})`}>
        <rect x={x - w * 0.42} y={y - h * 0.78} width={w * 0.84} height={w * 0.34} rx={6} fill={C.paperCream} stroke={C.inkNavy} strokeWidth={3} />
        <Txt x={x} y={y - h * 0.78 + w * 0.15} size={w * 0.12}>SNACK</Txt>
        <Txt x={x} y={y - h * 0.78 + w * 0.29} size={w * 0.12}>FUND</Txt>
      </g>
    </g>
  );
};

/** A red rubber stamp (handle + base). */
export const RubberStamp: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={`url(#${INK.L}-thin)`}>
    <ellipse cx={0} cy={-70} rx={22} ry={22} fill={mix(C.signalCoral, C.inkNavy, 0.25)} />
    <rect x={-9} y={-58} width={18} height={40} fill={mix(WOOD, C.inkNavy, 0.2)} />
    <rect x={-40} y={-22} width={80} height={24} rx={4} fill={WOOD_LT} />
    <rect x={-42} y={2} width={84} height={10} rx={2} fill={C.signalCoral} />
  </g>
);

/** The REJECTED mark, as stamped ink. */
export const Rejected: React.FC<{x: number; y: number; s: number; rot?: number; o?: number}> = ({x, y, s, rot = -10, o = 0.92}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-34} width={240} height={68} rx={8} fill="none" stroke={C.signalCoral} strokeWidth={8} />
    <text x={0} y={17} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={48} fill={C.signalCoral} letterSpacing={3}>REJECTED</text>
  </g>
);

/** Sunglasses (Sam's "sneaky" look), centred on the eyes. */
export const Shades: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -86 -8 L 86 -8" stroke={C.deepInk} strokeWidth={8} />
    <path d="M -80 -10 L -12 -10 Q -10 30 -46 30 Q -82 30 -80 -10 Z" fill={C.deepInk} />
    <path d="M 12 -10 L 80 -10 Q 82 30 46 30 Q 10 30 12 -10 Z" fill={C.deepInk} />
    <path d="M -66 -2 L -50 -2" stroke={C.snow} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
    <path d="M 26 -2 L 42 -2" stroke={C.snow} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** A domino eye-mask. */
export const EyeMask: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -98 -6 Q -96 -34 -50 -30 Q -16 -28 0 -14 Q 16 -28 50 -30 Q 96 -34 98 -6 Q 96 28 50 26 Q 18 24 0 10 Q -18 24 -50 26 Q -96 28 -98 -6 Z" fill={C.deepInk} />
    <ellipse cx={-46} cy={-2} rx={22} ry={13} fill={skinTones.light} />
    <ellipse cx={46} cy={-2} rx={22} ry={13} fill={skinTones.light} />
    <circle cx={-42} cy={-1} r={8} fill={C.deepInk} />
    <circle cx={50} cy={-1} r={8} fill={C.deepInk} />
    <path d="M -98 -6 L -130 -16 M -98 -6 L -128 8" stroke={C.deepInk} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** The block: a notebook closed into a chunky cube (front face + top + side), with its page number,
 *  its own fingerprint, and a small copy of the previous page's fingerprint (the link). */
export const Block: React.FC<{x: number; y: number; s: number; n: number; fp: string; prev?: string; letter?: string; bad?: number; glow?: number; fpK?: number; prevK?: number}> = ({x, y, s, n, fp, prev, letter, bad = 0, glow = 0, fpK = 1, prevK = 1}) => {
  const W = 220, H = 190, D = 70;
  const cover = mix(C.insightTeal, C.signalCoral, bad * 0.15);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Contact cx={10} cy={H / 2 + 8} rx={W * 0.62} o={0.3} />
      {glow > 0 && <rect x={-W / 2 - 30} y={-H / 2 - 50} width={W + D + 60} height={H + 100} rx={40} fill={GLOW} opacity={0.3 * glow} style={{filter: 'blur(24px)'}} />}
      <g filter={`url(#${INK.L})`}>
        {/* top: cream page edges */}
        <path d={`M ${-W / 2} ${-H / 2} L ${-W / 2 + D} ${-H / 2 - D * 0.55} L ${W / 2 + D} ${-H / 2 - D * 0.55} L ${W / 2} ${-H / 2} Z`} fill={mix(C.paperCream, C.logicAmber, 0.18)} />
        {/* side: page stack */}
        <path d={`M ${W / 2} ${-H / 2} L ${W / 2 + D} ${-H / 2 - D * 0.55} L ${W / 2 + D} ${H / 2 - D * 0.55} L ${W / 2} ${H / 2} Z`} fill={mix(C.paperCream, C.slate, 0.2)} />
        {/* front: the cover */}
        <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={10} fill={cover} />
      </g>
      {Array.from({length: 6}, (_, i) => (
        <line key={i} x1={W / 2 + 6} y1={-H / 2 + 8 + i * 28 - 4} x2={W / 2 + D - 6} y2={-H / 2 - D * 0.55 + 12 + i * 28} stroke={C.slate} strokeWidth={2} opacity={0.35} />
      ))}
      <rect x={-W / 2 + 16} y={-H / 2 + 16} width={92} height={30} rx={8} fill={C.inkNavy} />
      <Txt x={-W / 2 + 62} y={-H / 2 + 38} size={19} fill={C.snow}>{`PAGE ${n}`}</Txt>
      <rect x={-W / 2 + 10} y={-H / 2} width={14} height={H} fill={C.inkNavy} opacity={0.18} />
      <circle cx={W / 2 - 52} cy={18} r={42} fill={C.snow} opacity={0.9} />
      {fpK > 0 && <Fingerprint x={W / 2 - 52} y={18} r={30 * fpK} c={fp} />}
      {prev && prevK > 0 && (
        <g>
          <circle cx={-W / 2 + 46} cy={40} r={24 * prevK} fill={C.snow} opacity={0.75} />
          <Fingerprint x={-W / 2 + 46} y={40} r={16 * prevK} c={prev} o={0.85} />
        </g>
      )}
      {letter && <Txt x={-34} y={H / 2 - 22} size={104} fill={C.snow} o={0.95}>{letter}</Txt>}
      {bad > 0 && fpK > 0 && (
        <g opacity={bad}>
          <circle cx={W / 2 - 52} cy={18} r={48} fill="none" stroke={C.signalCoral} strokeWidth={9} />
          <path d={`M ${W / 2 - 84} -14 L ${W / 2 - 20} 50 M ${W / 2 - 20} -14 L ${W / 2 - 84} 50`} stroke={C.signalCoral} strokeWidth={10} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ---- the classroom, full ------------------------------------------------------------------------------------
type RowDef = {depth: number; k: number; deskY: number; xs: number[]; blur: number};
export const ROWS3: RowDef[] = [
  {depth: 0.74, k: 0.56, deskY: 728, xs: [300, 560, 820, 1100, 1360, 1620], blur: 1.0},
  {depth: 0.86, k: 0.72, deskY: 792, xs: [150, 470, 790, 1130, 1450, 1770], blur: 0.6},
];
export const seatOf = (x: number, deskY: number, k: number) => ({x, feet: deskY + 165 * k, s: 0.83 * k});

/** Chalk lettering on the board (frame units of the back plane: board inner area x 904–1556, y 182–472). */
export const Chalk: React.FC<{lines: string[]; size?: number; y0?: number}> = ({lines, size = 56, y0}) => (
  <g>
    {lines.map((l, i) => (
      <text key={i} x={1230} y={(y0 ?? 330 - ((lines.length - 1) * size * 0.6)) + i * size * 1.2} textAnchor="middle" fontFamily="Chalkboard SE, Comic Sans MS, Avenir Next" fontWeight={700} fontSize={size} fill="#F2F0E6" opacity={0.86}>{l}</text>
    ))}
  </g>
);

/** The teacher's desk at the front, with the snack jar and an empty chair ("No treasurer."). */
export const TeacherDesk: React.FC<{x: number; y: number; s: number; jar?: boolean; plate?: boolean}> = ({x, y, s, jar = true, plate = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Chair x={60} y={-40} k={1.1} tint={0.05} />
    <g filter={`url(#${INK.L})`}>
      <path d="M -260 -40 L 260 -40 L 290 0 L -290 0 Z" fill={WOOD_LT} />
      <rect x={-290} y={0} width={580} height={22} fill={mix(WOOD_LT, C.inkNavy, 0.25)} />
      <rect x={-270} y={22} width={540} height={230} rx={6} fill={WOOD} />
    </g>
    <rect x={-240} y={50} width={200} height={170} rx={6} fill={mix(WOOD, C.inkNavy, 0.15)} />
    {jar && <SnackJar x={-120} y={-30} w={120} />}
    {plate && (
      <g>
        <g filter={`url(#${INK.L}-thin)`}>
          <path d="M 60 -30 L 220 -30 L 230 -6 L 50 -6 Z" fill={C.paperCream} />
        </g>
        <Txt x={140} y={-12} size={18}>TREASURER</Txt>
        <path d="M 66 -22 L 214 -12" stroke={C.signalCoral} strokeWidth={5} strokeLinecap="round" />
      </g>
    )}
  </g>
);

type ClassFullProps = {
  cam?: Cam;
  board?: React.ReactNode;
  /** state for each classmate in the two back rows (row-major) */
  kid?: (i: number, row: number) => HostState;
  /** what each classmate holds: 'book' (lifted copy), 'write' (book flat + pencil), 'stamp', none */
  holding?: (i: number, row: number) => 'book' | 'write' | 'stamp' | 'none';
  /** drawn in the subject plane (depth 1), before the foreground */
  children?: React.ReactNode;
  teacher?: boolean;
  dim?: number;
  front?: boolean;
  /** animation (opt-in): ambient seconds for the pencils, each copy's pop-up scale, the REJECTED marks */
  t?: number;
  bookK?: (i: number, row: number) => number;
  rejected?: boolean;
};

/** Every kid's little copy, held at their raised hand. */
export const KidBook: React.FC<{x: number; y: number; w: number; rot?: number}> = ({x, y, w, rot = -8}) => <NotebookClosed x={x} y={y} w={w} rot={rot} />;
export const FlatBook: React.FC<{x: number; y: number; w: number; marks?: number; rejected?: boolean}> = ({x, y, w, marks = 3, rejected}) => (
  <g transform={`translate(${x} ${y})`}>
    <g filter={`url(#${INK.L}-thin)`}>
      <path d={`M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2 - w * 0.08} ${-w * 0.24} L ${-w / 2 + w * 0.08} ${-w * 0.24} Z`} fill={C.snow} />
    </g>
    <line x1={0} y1={0} x2={0} y2={-w * 0.24} stroke={C.slate} strokeWidth={2} opacity={0.5} />
    {Array.from({length: marks}, (_, i) => <line key={i} x1={-w * 0.36 + i * 4} y1={-w * 0.06 - i * w * 0.05} x2={-w * 0.1} y2={-w * 0.06 - i * w * 0.05} stroke={C.slate} strokeWidth={2.4} opacity={0.6} />)}
    {rejected && <Rejected x={w * 0.2} y={-w * 0.12} s={w / 520} rot={-8} />}
  </g>
);

export const ClassFull: React.FC<ClassFullProps> = ({cam = WIDE, board, kid, holding, children, teacher = true, dim = 0, front = true, t, bookK, rejected = true}) => {
  let n = 0;
  return (
    <AbsoluteFill style={{background: CLASS.WALL}}>
      <InkDefs rim={CLASS.LIGHT} />
      <Plane cam={cam} depth={0.6} blur={1.2}>
        <ClassBackdrop board={board} />
        {teacher && <TeacherDesk x={1700} y={760} s={0.62} />}
      </Plane>
      {ROWS3.map((row, ri) => (
        <Plane key={ri} cam={cam} depth={row.depth} blur={row.blur} filter={ri === 0 ? 'saturate(0.85)' : ''}>
          {row.xs.map((x, i) => {
            const idx = n++;
            const look = CLASSMATES[(idx * 7 + ri * 3) % CLASSMATES.length];
            const p = seatOf(x, row.deskY, row.k);
            const h = holding ? holding(i, ri) : 'none';
            const state = kid ? kid(i, ri) : st(h === 'book' ? KACT.lift : h === 'write' ? KACT.write : h === 'stamp' ? KACT.stamp : ACT.idle, h === 'book' ? 'proud' : 'neutral');
            const hand = kidHand(p.x, p.feet, p.s, 'R', state.pose.armR, look, state.pose.shoulderLift);
            return (
              <g key={i}>
                <Person look={look} state={state} x={p.x} feet={p.feet} scale={p.s} />
                <Desk x={x} y={row.deskY} k={row.k} tint={0.05 - ri * 0.03} />
                {h === 'book' && (bookK ? bookK(i, ri) : 1) > 0 && <KidBook x={hand.x + 6 * row.k} y={hand.y - 36 * row.k} w={72 * row.k * (bookK ? bookK(i, ri) : 1)} rot={-10 + ((i * 7) % 9)} />}
                {h === 'write' && (
                  <g>
                    <FlatBook x={x - 10 * row.k} y={row.deskY - 6 * row.k} w={110 * row.k} />
                    <rect x={hand.x - 3} y={hand.y - 40 * row.k} width={7 * row.k} height={44 * row.k} rx={3} fill={C.logicAmber} transform={`rotate(${20 + (i % 3) * 8 + (t === undefined ? 0 : Math.sin(t * 17 + i * 1.9 + ri) * 18)} ${hand.x} ${hand.y})`} />
                  </g>
                )}
                {h === 'stamp' && (
                  <g>
                    <FlatBook x={x - 10 * row.k} y={row.deskY - 6 * row.k} w={110 * row.k} rejected={rejected} />
                    <RubberStamp x={hand.x} y={hand.y + 40 * row.k} s={0.55 * row.k} rot={-8} />
                  </g>
                )}
              </g>
            );
          })}
          <rect x={-400} y={-200} width={2720} height={1500} fill={CLASS.LIGHT} opacity={ri === 0 ? 0.1 : 0.05} />
        </Plane>
      ))}
      <Plane cam={cam} depth={0.9} blur={22}>
        <g opacity={0.28} style={{mixBlendMode: 'screen'}}>
          <path d="M 110 160 L 410 160 L 900 1080 L 380 1080 Z" fill={CLASS.LIGHT} />
          <path d="M 470 160 L 770 160 L 1280 1080 L 760 1080 Z" fill={CLASS.LIGHT} />
        </g>
      </Plane>
      <Plane cam={cam} depth={1}>{children}</Plane>
      <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(255,233,188,0.10) 0%, rgba(0,0,0,0) 38%, ${C.deepInk}2E 100%)`}} />
      {dim > 0 && <AbsoluteFill style={{background: C.deepInk, opacity: dim}} />}
      {front && (
        <Plane cam={cam} depth={1.25} blur={7}>
          <path d="M 1760 1100 Q 1730 900 1860 860 Q 1990 840 2000 1100 Z" fill={mix(C.insightTeal, C.inkNavy, 0.35)} />
          <rect x={1790} y={950} width={160} height={60} rx={14} fill={mix(C.insightTeal, C.inkNavy, 0.5)} />
        </Plane>
      )}
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};

/** Front row: a kid seated at their desk in the subject plane. */
export const FrontKid: React.FC<{look: HostLook; state: HostState; x: number; deskY: number; k?: number; under?: React.ReactNode; over?: React.ReactNode; deskLift?: number; deskRot?: number}> = ({look, state, x, deskY, k = 1, under, over, deskLift = 0, deskRot = 0}) => {
  const p = seatOf(x, deskY, k);
  return (
    <g>
      <Person look={look} state={state} x={p.x} feet={p.feet} scale={p.s} />
      {under}
      <g transform={`translate(0 ${-deskLift}) rotate(${deskRot} ${x} ${deskY})`}>
        <Desk x={x} y={deskY} k={k} />
        {over}
      </g>
    </g>
  );
};

// =================================================================================================================
// LD-41 C3-01 (153.25 s) the chapter card: a notebook on Sam's desk; his hand turns to the title page.
// =================================================================================================================
type CardProps = {turn?: number; badge?: number; stamp?: number; hand?: {x: number; y: number; rot: number}; cam?: Cam};
/** `turn` (opt-in, 0 → 1) animates the page from lying over the title page to lying over the left page. */
export const Ch3Card: React.FC<CardProps> = ({turn, badge = 1, stamp = 1, hand = {x: 600, y: -10, rot: 34}, cam = WIDE}) => {
  const skin = skinTones[SAM.skin];
  const sleeve = OUTFITS.hoodie.sleeve;
  return (
    <AbsoluteFill style={{background: WOOD_LT}}>
      <InkDefs rim="#FFE9C2" />
      <Plane cam={cam} depth={1}>
        <rect x={-200} y={-200} width={2320} height={1480} fill={mix(C.logicAmber, C.paperCream, 0.25)} />
        <g stroke={mix(C.logicAmber, C.inkNavy, 0.25)} strokeWidth={4} opacity={0.35} fill="none">
          {[90, 260, 470, 720, 990].map((gy, i) => <path key={gy} d={`M -200 ${gy} Q 900 ${gy - 18 + i * 7} 2120 ${gy + 12}`} />)}
        </g>
        <path d="M -200 -200 L 700 -200 L 1400 1280 L -200 1280 Z" fill="#FFF3D6" opacity={0.18} />
        {/* the open notebook */}
        <Contact cx={960} cy={940} rx={760} ry={60} o={0.3} />
        <g filter={`url(#${INK.L})`}>
          <path d="M 220 170 Q 590 120 960 160 Q 1330 120 1700 170 L 1720 940 Q 1340 900 960 940 Q 580 900 200 940 Z" fill={C.insightTeal} />
          <path d="M 236 180 Q 600 140 960 176 Q 1320 140 1684 180 L 1700 924 Q 1330 886 960 924 Q 590 886 220 924 Z" fill={mix(C.paperCream, C.logicAmber, 0.2)} />
          {/* left page: the class list, ruled */}
          <path d="M 250 190 Q 600 150 950 186 L 950 910 Q 600 872 236 910 Z" fill={C.snow} />
          {/* right page: the title page */}
          <path d="M 970 186 Q 1320 150 1670 190 L 1684 910 Q 1320 872 970 910 Z" fill={C.snow} />
        </g>
        <rect x={946} y={170} width={28} height={760} fill={C.inkNavy} opacity={0.12} style={{filter: 'blur(6px)'}} />
        {Array.from({length: 11}, (_, i) => <line key={i} x1={300} x2={900} y1={260 + i * 58} y2={256 + i * 58} stroke={C.slate} strokeWidth={3} opacity={0.25} />)}
        <text x={320} y={250} fontFamily="Chalkboard SE, Comic Sans MS" fontSize={34} fill={C.slate} opacity={0.7}>Class 5B</text>
        {/* the "3" badge and the title, like the chapter 2 card's badge */}
        {badge > 0 && (
          <g transform={badge === 1 ? undefined : `translate(1320 360) scale(${badge}) translate(-1320 -360)`}>
            <g filter={`url(#${INK.L}-thin)`}>
              <circle cx={1320} cy={360} r={92} fill={C.logicAmber} />
            </g>
            <Txt x={1320} y={398} size={112} fill={C.inkNavy}>3</Txt>
          </g>
        )}
        <Txt x={1320} y={580} size={72}>A NOTEBOOK</Txt>
        <Txt x={1320} y={670} size={72}>EVERYONE</Txt>
        <Txt x={1320} y={760} size={72} fill={C.insightTeal}>CHECKS</Txt>
        {stamp > 0 && <Fingerprint x={1560} y={850} r={34 * stamp} c={C.signalCoral} rot={10} />}
        {/* the page Sam is turning, mid-flip */}
        {turn === undefined ? (
          <g>
            <path d="M 950 186 Q 760 150 560 120 Q 500 400 520 820 Q 740 840 950 910 Z" fill={C.inkNavy} opacity={0.12} style={{filter: 'blur(14px)'}} />
            <g filter={`url(#${INK.L}-thin)`}>
              <path d="M 950 186 Q 740 120 540 60 Q 460 330 440 760 Q 680 820 950 910 Z" fill={mix(C.snow, C.slate, 0.08)} />
            </g>
            {Array.from({length: 8}, (_, i) => <line key={i} x1={540} x2={910} y1={240 + i * 64 - i * 4} y2={280 + i * 64} stroke={C.slate} strokeWidth={3} opacity={0.16} />)}
          </g>
        ) : (
          <TurningPage turn={turn} />
        )}
        {/* desk clutter: pencil, eraser, two coins */}
        <g filter={`url(#${INK.L}-thin)`}>
          <rect x={1700} y={980} width={300} height={22} rx={10} fill={C.logicAmber} transform="rotate(-14 1700 980)" />
          <rect x={60} y={980} width={120} height={60} rx={12} fill={mix(C.signalCoral, C.snow, 0.5)} transform="rotate(10 60 980)" />
        </g>
        <GoldCoin x={150} y={360} r={40} tilt={0.9} />
        <GoldCoin x={210} y={420} r={40} tilt={0.85} />
        <Glint x={1240} y={300} s={0.8} />
      </Plane>
      <Plane cam={WIDE} depth={1.15} blur={1.2}>
        <HandDown x={hand.x} y={hand.y} s={1.05} skin={skin} sleeve={sleeve} rot={hand.rot} />
      </Plane>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};

/** The card's turning page: lies over the title page at 0, lifts and folds over the spine, lies over the left page at 1. */
const TurningPage: React.FC<{turn: number}> = ({turn}) => {
  const sx = Math.cos(Math.PI * turn), lift = Math.sin(Math.PI * turn);
  const d = `M 960 186 Q 1320 ${150 - lift * 90} ${1670 - lift * 60} ${190 - lift * 130} L ${1684 - lift * 100} ${910 - lift * 150} Q 1320 ${872 - lift * 50} 960 910 Z`;
  return (
    <g>
      <path d={d} transform={`translate(960 0) scale(${sx * 0.98} 1) translate(-960 0)`} fill={C.inkNavy} opacity={0.08 + 0.1 * lift} style={{filter: `blur(${6 + 14 * lift}px)`}} />
      <g transform={`translate(960 0) scale(${sx} 1) translate(-960 0)`}>
        <g filter={`url(#${INK.L}-thin)`}>
          <path d={d} fill={mix(C.snow, C.slate, 0.04 + 0.12 * lift)} />
        </g>
        {Array.from({length: 10}, (_, i) => <line key={i} x1={1010} x2={1600 - lift * 80} y1={260 + i * 62 - lift * (40 + i * 6)} y2={256 + i * 62 - lift * (60 + i * 8)} stroke={C.slate} strokeWidth={3} opacity={0.18} />)}
      </g>
    </g>
  );
};

// =================================================================================================================
// LD-42 C3-02/03 (157.45–164.98) Sam's class; the snack fund; no treasurer; every kid lifts their own copy.
// =================================================================================================================
export const SAM_X = 700, MIA_X = 1240, FRONT_Y = 905;
/** The class snack jar on a little stool, with the crossed-out TREASURER card hanging off it. */
export const JarStool: React.FC<{x: number; y: number; s?: number; cross?: number; swing?: number}> = ({x, y, s = 1, cross = 1, swing = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Contact cx={0} cy={250} rx={110} o={0.3} />
    <g filter={`url(#${INK.L})`}>
      <rect x={-80} y={20} width={14} height={230} fill={mix(WOOD, C.inkNavy, 0.2)} transform="rotate(4 -73 20)" />
      <rect x={66} y={20} width={14} height={230} fill={mix(WOOD, C.inkNavy, 0.2)} transform="rotate(-4 73 20)" />
      <rect x={-100} y={0} width={200} height={28} rx={8} fill={WOOD_LT} />
    </g>
    <SnackJar x={0} y={2} w={130} />
    <g transform={swing ? `rotate(${swing} 0 28) rotate(-6 0 90)` : 'rotate(-6 0 90)'}>
      <path d="M -40 28 L 0 66 L 40 28" fill="none" stroke={C.slate} strokeWidth={3} />
      <g filter={`url(#${INK.L}-thin)`}>
        <rect x={-92} y={64} width={184} height={50} rx={6} fill={C.paperCream} />
      </g>
      <Txt x={0} y={98} size={24}>TREASURER</Txt>
      {cross > 0 && <path d="M -80 104 L 80 76" stroke={C.signalCoral} strokeWidth={7} strokeLinecap="round" pathLength={cross < 1 ? 1 : undefined} strokeDasharray={cross < 1 ? `${cross} 1` : undefined} />}
    </g>
  </g>
);
export const ClassCopies: React.FC = () => {
  const sp = seatOf(SAM_X, FRONT_Y, 1), mp = seatOf(MIA_X, FRONT_Y, 1);
  const sh = kidHand(sp.x, sp.feet, sp.s, 'R', KACT.lift.armR, SAM);
  const mh = kidHand(mp.x, mp.feet, mp.s, 'R', KACT.lift.armR, MIA);
  return (
    <ClassFull
      cam={{z: 1.02, fx: 960, fy: 560}}
      board={<Chalk lines={['SNACK FUND', 'no treasurer!']} size={58} />}
      holding={() => 'book'}
      teacher={false}
    >
      <JarStool x={970} y={760} s={0.9} />
      <FrontKid look={SAM} state={st({...KACT.lift, lookX: 0.4}, 'proud')} x={SAM_X} deskY={FRONT_Y} over={<KidBook x={sh.x + 6} y={sh.y - 36} w={86} rot={-6} />} />
      <FrontKid look={MIA} state={st({...KACT.lift, lookX: -0.3}, 'happy')} x={MIA_X} deskY={FRONT_Y} over={<KidBook x={mh.x + 6} y={mh.y - 36} w={86} rot={4} />} />
      <Glint x={sh.x + 40} y={sh.y - 90} s={0.6} />
    </ClassFull>
  );
};

// =================================================================================================================
// LD-43 C3-04 (165.26–169.76) Mia pays Sam two coins, out loud; everyone writes it down.
// =================================================================================================================
export const MiaPays: React.FC = () => {
  const cam = {z: 1.42, fx: 970, fy: 640};
  const sp = seatOf(SAM_X, FRONT_Y, 1), mp = seatOf(MIA_X, FRONT_Y, 1);
  const give = kidHand(mp.x, mp.feet, mp.s, 'L', KACT.give.armL, MIA);
  const take = kidHand(sp.x, sp.feet, sp.s, 'R', KACT.take.armR, SAM);
  const mx = MIA_X, my = mp.feet - 374.4 * mp.s;
  return (
    <ClassFull cam={cam} board={<Chalk lines={['SNACK FUND']} size={58} />} holding={() => 'write'}>
      <FrontKid look={SAM} state={st({...KACT.take, lookX: 0.9, lookY: 0.4}, 'happy')} x={SAM_X} deskY={FRONT_Y} over={<FlatBook x={SAM_X - 60} y={FRONT_Y - 8} w={150} />} />
      <FrontKid look={MIA} state={st({...KACT.give, lookX: -0.9, lookY: 0.3}, 'neutral', {mouthOpen: 0.4})} x={MIA_X} deskY={FRONT_Y} over={<FlatBook x={MIA_X + 60} y={FRONT_Y - 8} w={150} />} />
      {/* two coins, mid-air between her palm and his */}
      <GoldCoin x={lerp(give.x, take.x, 0.34)} y={give.y - 44} r={30} tilt={0.9} />
      <GoldCoin x={lerp(give.x, take.x, 0.64)} y={give.y - 22} r={30} tilt={0.7} />
      <path d={`M ${give.x - 20} ${give.y - 60} Q ${(give.x + take.x) / 2} ${give.y - 140} ${take.x + 30} ${take.y - 50}`} fill="none" stroke={C.inkNavy} strokeWidth={4} strokeDasharray="3 14" strokeLinecap="round" opacity={0.4} />
      {/* she says it out loud */}
      <g transform={`translate(${mx + 170} ${my - 150})`}>
        <g filter={`url(#${INK.L}-thin)`}>
          <path d="M -150 -56 Q -150 -80 -126 -80 L 126 -80 Q 150 -80 150 -56 L 150 30 Q 150 54 126 54 L -60 54 L -110 96 L -96 54 L -126 54 Q -150 54 -150 30 Z" fill={C.snow} />
        </g>
        <Txt x={0} y={-18} size={34}>MIA → SAM</Txt>
        <Txt x={0} y={30} size={40} fill={mix(C.logicAmber, C.inkNavy, 0.25)}>2 coins</Txt>
      </g>
    </ClassFull>
  );
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// =================================================================================================================
// LD-44 C3-05…08 (169.98–175.74) "From… the universe." Sam stands on his chair, arms to the ceiling; stars burst
// out of it; his copy says SAM 100. Mia, close, flat stare.
// =================================================================================================================
type UniverseProps = {cam?: Cam; cosmos?: number; dim?: number; card?: number; sam?: HostState; mia?: HostState; kid?: (i: number, row: number) => HostState; children?: React.ReactNode};
export const UNI = {x: 760, feet: 900, s: 0.92};
export const Universe: React.FC<UniverseProps> = ({cam = {z: 1.1, fx: 900, fy: 520}, cosmos = 1, dim = 0.16, card = 1, sam, mia, kid, children}) => {
  const sx = UNI.x, sfeet = UNI.feet, ss = UNI.s;
  const r = rng(44);
  const nb = kidHand(sx, sfeet, ss, 'L', sam ? sam.pose.armL : KACT.universe.armL, SAM);
  return (
    <ClassFull cam={cam} board={<Chalk lines={['SNACK FUND']} size={58} />} dim={dim} kid={kid ?? ((i, ri) => st({...ACT.idle, lookX: (760 - ROWS3[ri].xs[i]) / 900, lookY: -0.5, headTilt: (i % 3) * 4 - 4}, i % 2 ? 'surprised' : 'curious'))}>
      {/* the cosmos opening in the ceiling */}
      <g opacity={cosmos < 1 ? cosmos : undefined} transform={cosmos < 1 ? `translate(820 -40) scale(${0.5 + 0.5 * cosmos}) translate(-820 40)` : undefined}>
        <ellipse cx={820} cy={-40} rx={620} ry={300} fill={mix(C.deepInk, '#3B2A6A', 0.4)} opacity={0.95} style={{filter: 'blur(30px)'}} />
        <ellipse cx={820} cy={-60} rx={480} ry={210} fill={mix('#3B2A6A', C.insightTeal, 0.25)} opacity={0.8} style={{filter: 'blur(22px)'}} />
        {Array.from({length: 70}, (_, i) => {
          const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 1;
          return <circle key={i} cx={820 + Math.cos(a) * d * 560} cy={-40 + Math.sin(a) * d * 240} r={1.5 + r() * 3} fill={C.snow} opacity={0.5 + r() * 0.5} />;
        })}
        {[[620, 120, 1.2], [980, 60, 1.5], [1180, 170, 0.9], [440, 60, 0.8], [860, 230, 0.7]].map(([x, y, s], i) => <Glint key={i} x={x} y={y} s={s} />)}
      </g>
      {/* light pouring down onto Sam */}
      <path d={`M ${sx - 340} -40 L ${sx + 380} -40 L ${sx + 210} 1000 L ${sx - 220} 1000 Z`} fill="#FFF2C8" opacity={0.2 * cosmos} style={{filter: 'blur(16px)'}} />
      <Contact cx={sx} cy={1046} rx={120} o={0.25} />
      <Chair x={sx} y={sfeet + 18} k={1.05} />
      <Person look={SAM} state={sam ?? st(KACT.universe, 'proud', {mouthOpen: 0.7})} x={sx} feet={sfeet} scale={ss} />
      {/* his copy in his flung hand: SAM 100 */}
      {card > 0 && <g transform={`translate(${nb.x - 40} ${nb.y - 20}) rotate(-14)${card < 1 ? ` scale(${card})` : ''}`}>
        <g filter={`url(#${INK.L}-thin)`}>
          <rect x={-70} y={-50} width={140} height={100} rx={8} fill={C.snow} />
        </g>
        <Txt x={0} y={-8} size={26}>SAM</Txt>
        <Txt x={0} y={36} size={40} fill={C.signalCoral}>100</Txt>
      </g>}
      {/* Mia, close, at the right edge: the flat stare */}
      <Person look={MIA} state={mia ?? st({...ACT.crossed, lookX: -0.9, lookY: -0.4, headTilt: 6}, 'deadpan')} x={1520} feet={1330} scale={1.25} />
      {children}
    </ClassFull>
  );
};

// =================================================================================================================
// LD-45 C3-09/10 (176.34–183.48) the rules poster; the kids check it.
// =================================================================================================================
type RulesProps = {cam?: Cam; r1?: number; r2?: number; coins?: number; slip?: number; sig?: number; hand?: {x: number; y: number; rot: number}};
const popT = (k: number, cx: number, cy: number) => (k >= 1 ? undefined : `translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`);
export const RulesPoster: React.FC<RulesProps> = ({cam = {z: 1, fx: 960, fy: 540}, r1 = 1, r2 = 1, coins = 3, slip = 1, sig = 1, hand = {x: 500, y: 500, rot: 200}}) => {
  return (
    <AbsoluteFill style={{background: CLASS.WALL}}>
      <InkDefs rim={CLASS.LIGHT} />
      <Plane cam={cam} depth={0.7} blur={1.5}>
        <rect x={-200} y={-200} width={2320} height={1480} fill={CLASS.WALL} />
        <rect x={-200} y={760} width={2320} height={600} fill={CLASS.WAINSCOT} />
        <rect x={-200} y={752} width={2320} height={14} fill={CLASS.WOOD} />
        {/* a pinned kids' drawing and the alphabet strip, soft */}
        {'KLMNOP'.split('').map((ch, i) => (
          <g key={ch}>
            <rect x={120 + i * 66} y={80} width={56} height={48} rx={6} fill={[C.signalCoral, C.logicAmber, C.insightTeal, C.snow][i % 4]} stroke={C.inkNavy} strokeWidth={3} />
            <text x={148 + i * 66} y={116} textAnchor="middle" fontFamily="Avenir Next, Arial" fontWeight={800} fontSize={30} fill={C.inkNavy}>{ch}</text>
          </g>
        ))}
        <rect x={1540} y={160} width={240} height={190} fill={C.snow} stroke={C.inkNavy} strokeWidth={3} transform="rotate(4 1660 255)" />
        <circle cx={1620} cy={260} r={40} fill={C.logicAmber} opacity={0.7} />
        <path d="M 1580 320 L 1760 320 L 1700 250 Z" fill={C.insightTeal} opacity={0.7} />
      </Plane>
      <Plane cam={cam} depth={1}>
        {/* the poster */}
        <Contact cx={960} cy={1010} rx={10} o={0} />
        <g filter={`url(#${INK.L})`}>
          <rect x={420} y={90} width={1080} height={800} rx={12} fill={C.paperCream} />
        </g>
        <rect x={420} y={90} width={1080} height={150} rx={12} fill={C.insightTeal} />
        <rect x={420} y={200} width={1080} height={40} fill={C.insightTeal} />
        <Txt x={960} y={196} size={84} fill={C.snow}>THE RULES</Txt>
        {[[470, 102], [1450, 102]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill={C.signalCoral} stroke={C.inkNavy} strokeWidth={3} />)}
        {/* rule 1 */}
        {r1 > 0 && <g opacity={r1 < 1 ? r1 : undefined} transform={r1 < 1 ? `translate(${(1 - r1) * -60} 0)` : undefined}>
        <g filter={`url(#${INK.L}-thin)`}>
          <circle cx={540} cy={360} r={50} fill={C.logicAmber} />
        </g>
        <Txt x={540} y={384} size={64}>1</Txt>
        <Txt x={620} y={350} size={50} anchor="start">Every coin needs</Txt>
        <Txt x={620} y={412} size={50} anchor="start" fill={C.insightTeal}>a real history</Txt>
        </g>}
        {/* icon: a coin with its trail of earlier owners */}
        {[0, 1, 2].filter((i) => coins > i).map((i) => (
          <g key={i}>
            <GoldCoin x={1130 + i * 110} y={380} r={30 * Math.min(1, coins - i)} tilt={0.9} />
            {i < 2 && coins >= i + 1.5 && <path d={`M ${1166 + i * 110} 380 L ${1206 + i * 110} 380 M ${1196 + i * 110} 370 L ${1208 + i * 110} 380 L ${1196 + i * 110} 390`} stroke={C.inkNavy} strokeWidth={5} fill="none" strokeLinecap="round" />}
          </g>
        ))}
        <line x1={480} x2={1440} y1={490} y2={490} stroke={C.slate} strokeWidth={3} opacity={0.3} />
        {/* rule 2 */}
        {r2 > 0 && <g opacity={r2 < 1 ? r2 : undefined} transform={r2 < 1 ? `translate(${(1 - r2) * -60} 0)` : undefined}>
        <g filter={`url(#${INK.L}-thin)`}>
          <circle cx={540} cy={600} r={50} fill={C.logicAmber} />
        </g>
        <Txt x={540} y={624} size={64}>2</Txt>
        <Txt x={620} y={590} size={50} anchor="start">Every move needs its</Txt>
        <Txt x={620} y={652} size={50} anchor="start" fill={C.insightTeal}>owner's signature</Txt>
        </g>}
        {/* icon: a slip with a signature */}
        {slip > 0 && <g transform={popT(slip, 1270, 720)}><Slip x={1270} y={720} w={300} rot={-4} text="MIA → SAM" amt="2" /></g>}
        {sig > 0 && <path d="M 1190 790 q 20 -40 40 0 t 40 -10 q 20 -30 30 0 q 10 20 40 -10" stroke={C.inkNavy} strokeWidth={4} fill="none" strokeLinecap="round" pathLength={sig < 1 ? 1 : undefined} strokeDasharray={sig < 1 ? `${sig} 1` : undefined} />}
        {sig >= 1 && <Txt x={1290} y={840} size={22} fill={C.slate} weight={600}>signed: Mia</Txt>}
        <Glint x={1460} y={120} s={0.7} />
      </Plane>
      {/* foreground: backs of two kids' heads and a pointing finger at rule 1 */}
      <Plane cam={cam} depth={1.25} blur={5}>
        <ellipse cx={330} cy={1120} rx={220} ry={260} fill={mix(C.inkNavy, '#3A2A1E', 0.5)} />
        <rect x={120} y={1160} width={420} height={200} rx={60} fill={mix(C.insightTeal, C.inkNavy, 0.3)} />
        <ellipse cx={1640} cy={1150} rx={200} ry={240} fill={mix('#6B4A2A', C.inkNavy, 0.3)} />
        <rect x={1460} y={1180} width={400} height={200} rx={60} fill={mix(C.logicAmber, C.inkNavy, 0.25)} />
      </Plane>
      <Plane cam={cam} depth={1.12} blur={2}>
        <HandDown x={hand.x} y={hand.y} s={0.95} skin={skinTones.tan} sleeve={mix(C.insightTeal, C.inkNavy, 0.25)} rot={hand.rot} />
      </Plane>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};

// =================================================================================================================
// LD-46 C3-11 (183.92–187.87) every single notebook says no: thirty kids stamp REJECTED at once; Sam's desk jumps.
// =================================================================================================================
export const RejectedGag: React.FC = () => {
  const cam = {z: 1.18, fx: 930, fy: 600};
  const r = rng(46);
  return (
    <ClassFull cam={cam} board={<Chalk lines={['SNACK FUND']} size={58} />} holding={() => 'stamp'} kid={(i, ri) => st({...KACT.stamp, lookX: (800 - ROWS3[ri].xs[i]) / 1400}, i % 2 ? 'deadpan' : 'smug')}>
      {/* front row: two more stampers either side of Sam */}
      {[380, 1260].map((x, i) => {
        const look = CLASSMATES[i === 0 ? 2 : 6];
        const p = seatOf(x, FRONT_Y, 1);
        const hand = kidHand(p.x, p.feet, p.s, 'R', KACT.stamp.armR, look);
        return (
          <FrontKid key={x} look={look} state={st({...KACT.stamp, lookX: i === 0 ? 0.6 : -0.6}, 'deadpan')} x={x} deskY={FRONT_Y}
            over={<g><FlatBook x={x - 10} y={FRONT_Y - 6} w={150} rejected /><RubberStamp x={hand.x} y={hand.y + 40} s={0.6} rot={-8} /></g>} />
        );
      })}
      {/* Sam: his desk jumps off the floor */}
      <FrontKid look={SAM} state={st({...ACT.idle, armL: {upper: 40, fore: -30, hand: 'open'}, armR: {upper: 40, fore: -30, hand: 'open'}, shoulderLift: 12, lookY: -0.2}, 'surprised')} x={SAM_X + 120} deskY={FRONT_Y}
        deskLift={46} deskRot={-4}
        over={<g><FlatBook x={SAM_X + 110} y={FRONT_Y - 10} w={150} /><Rejected x={SAM_X + 150} y={FRONT_Y - 30} s={0.3} rot={-12} /></g>} />
      {/* motion lines and dust under the jumping desk */}
      {[-120, -40, 60, 140].map((dx, i) => <line key={i} x1={SAM_X + 120 + dx} y1={FRONT_Y + 250} x2={SAM_X + 120 + dx * 1.2} y2={FRONT_Y + 300} stroke={C.inkNavy} strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={SAM_X + 20 + r() * 220} cy={FRONT_Y + 300 + r() * 30} r={14 + r() * 16} fill={C.snow} opacity={0.6} />)}
      {/* big REJECTED marks popping off the page */}
      <Rejected x={560} y={330} s={1.1} rot={-14} />
      <Rejected x={1380} y={470} s={0.9} rot={8} />
    </ClassFull>
  );
};

// =================================================================================================================
// LD-47 C3-12 (188.18–193.55) overhead: every desk joined to every other; "decentralized" chalked on the board.
// =================================================================================================================
export const TopKid: React.FC<{x: number; y: number; hair: string; shirt: string; s?: number}> = ({x, y, hair, shirt, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter={`url(#${INK.top}-thin)`}>
      <ellipse cx={0} cy={24} rx={52} ry={30} fill={shirt} />
      <circle cx={0} cy={0} r={30} fill={hair} />
    </g>
  </g>
);
export const Overhead: React.FC<{cam?: Cam; web?: number; chalk?: number; t?: number}> = ({cam = {z: 1, fx: 960, fy: 540}, web = 1, chalk = 1, t}) => {
  const r = rng(47);
  /** each line lights in turn as `web` runs 0 → 1 (spreading from the front-left desk) */
  const wk = (i: number, j: number) => (web >= 1 ? 1 : Math.max(0, Math.min(1, (web - ((i + j) / 28) * 0.75) / 0.25)));
  const cols = [380, 680, 980, 1280, 1580], rows = [400, 610, 820];
  const desks = rows.flatMap((y) => cols.map((x) => ({x: x + (r() - 0.5) * 20, y: y + (r() - 0.5) * 16})));
  const HAIRS = ['#2B1B12', '#6B4A2A', '#C9A35B', '#1A1A1A', '#8A3B22'];
  const SHIRTS = [C.logicAmber, C.insightTeal, C.signalCoral, C.slate, mix(C.insightTeal, C.snow, 0.3)];
  return (
    <AbsoluteFill style={{background: CLASS.FLOOR}}>
      <InkDefs rim={CLASS.LIGHT} />
      <Plane cam={cam} depth={1}>
        <rect x={-200} y={-200} width={2320} height={1480} fill={CLASS.FLOOR} />
        {Array.from({length: 20}, (_, i) => <line key={i} x1={-200} x2={2120} y1={i * 70} y2={i * 70} stroke={mix(CLASS.FLOOR, C.inkNavy, 0.12)} strokeWidth={3} />)}
        {/* window light on the floor */}
        <path d="M -200 200 L 300 120 L 900 1280 L -200 1280 Z" fill={CLASS.LIGHT} opacity={0.25} />
        {/* the board along the top edge, seen from above */}
        <rect x={500} y={40} width={920} height={170} rx={10} fill={CLASS.WOOD} stroke={C.inkNavy} strokeWidth={4} />
        <rect x={516} y={54} width={888} height={140} rx={4} fill={CLASS.BOARD} />
        {chalk > 0 && chalk < 1 && <defs><clipPath id="ov-chalk"><rect x={516} y={54} width={888 * chalk} height={140} /></clipPath></defs>}
        {chalk > 0 && <text x={960} y={150} textAnchor="middle" fontFamily="Chalkboard SE, Comic Sans MS, Avenir Next" fontWeight={700} fontSize={78} fill="#F2F0E6" opacity={0.9} clipPath={chalk < 1 ? 'url(#ov-chalk)' : undefined}>decentralized</text>}
        {/* the web: every desk to every other */}
        <g stroke={GLOW} strokeLinecap="round">
          {desks.flatMap((a, i) => desks.slice(i + 1).map((b, j) => {
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            const k = wk(i, i + 1 + j);
            return k > 0 ? <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={k < 1 ? a.x + (b.x - a.x) * k : b.x} y2={k < 1 ? a.y + (b.y - a.y) * k : b.y} strokeWidth={d < 450 ? 4 : 2} opacity={d < 450 ? 0.75 : 0.28} /> : null;
          }))}
        </g>
        <g stroke={GLOW} opacity={0.4 * web} style={{filter: 'blur(6px)'}}>
          {desks.flatMap((a, i) => desks.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < 450).map((b, j) => <line key={`${i}g${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeWidth={10} />))}
        </g>
        {desks.map((d, i) => (
          <g key={i}>
            <rect x={d.x - 110} y={d.y - 62} width={220} height={110} rx={10} fill={mix(C.logicAmber, C.paperCream, 0.25)} stroke={C.inkNavy} strokeWidth={4} />
            {/* each desk's own copy, open */}
            <rect x={d.x - 52} y={d.y - 44} width={104} height={64} rx={4} fill={C.snow} stroke={C.insightTeal} strokeWidth={5} />
            <line x1={d.x} y1={d.y - 44} x2={d.x} y2={d.y + 20} stroke={C.slate} strokeWidth={2} opacity={0.5} />
            <circle cx={d.x} cy={d.y - 12} r={16} fill={GLOW} opacity={t === undefined ? 0.6 : 0.3 + 0.35 * web * (1 + Math.sin(t * 6 + i * 1.3))} style={{filter: 'blur(6px)'}} />
            <TopKid x={d.x} y={d.y + 92} hair={HAIRS[i % HAIRS.length]} shirt={SHIRTS[(i * 3) % SHIRTS.length]} />
          </g>
        ))}
        {/* the teacher's desk: empty (no boss) */}
        <rect x={1640} y={250} width={240} height={130} rx={10} fill={CLASS.WOOD} stroke={C.inkNavy} strokeWidth={4} />
        <circle cx={1760} cy={420} r={36} fill={mix(C.signalCoral, C.inkNavy, 0.15)} stroke={C.inkNavy} strokeWidth={4} />
        <SnackJarTop x={1700} y={300} />
      </Plane>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};
export const SnackJarTop: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <circle cx={x} cy={y} r={34} fill="#E9F6F4" opacity={0.5} stroke={C.inkNavy} strokeWidth={3} />
    {[[-10, -8], [8, 6], [12, -12], [-6, 12]].map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={y + dy} r={9} fill={C.logicAmber} />)}
    <circle cx={x} cy={y} r={36} fill="none" stroke={C.signalCoral} strokeWidth={6} />
  </g>
);

// =================================================================================================================
// LD-48 C3-13 (194.20–198.98) the world at night: computers everywhere, each with a copy, each checking.
// =================================================================================================================
export const CITIES: [number, number][] = [
  [-74, 40.7], [-87.6, 41.9], [-118, 34], [-122.4, 37.8], [-99, 19.4], [-46.6, -23.5], [-58.4, -34.6], [-77, -12], [-43.2, -22.9], [-79.4, 43.6], [-73.6, 45.5], [-95.4, 29.8], [-84.4, 33.7], [-80.2, 25.8],
  [-0.1, 51.5], [2.35, 48.85], [13.4, 52.5], [-3.7, 40.4], [12.5, 41.9], [18, 59.3], [21, 52.2], [-9.1, 38.7], [4.9, 52.4], [-6.3, 53.3], [30.5, 50.4], [28.9, 41], [31.2, 30], [3.4, 6.5], [-17.4, 14.7], [36.8, -1.3], [18.4, -33.9], [28, -26.2], [-21.9, 64.1], [10.7, 59.9],
];
export const GlobeNight: React.FC<{lon?: number; light?: number; callout?: number; tick?: number}> = ({lon = -35, light = 1, callout = 1, tick = 1}) => {
  const lat = 24, R = 470, cx = 960, cy = 560;
  return (
    <AbsoluteFill style={{background: C.deepInk}}>
      <Globe lon={lon} lat={lat} R={R} cx={cx} cy={cy} clouds={0.3}
        overlay={(at) => {
          const pts = CITIES.map((c) => at(c)).filter((p): p is [number, number] => p !== null);
          const lk = (i: number) => (light >= 1 ? 1 : Math.max(0, Math.min(1, light * pts.length * 1.25 - i)));
          return (
            <g>
              {/* night side */}
              <circle cx={cx} cy={cy} r={R} fill={C.deepInk} opacity={0.62} />
              <circle cx={cx - R * 0.35} cy={cy - R * 0.3} r={R * 0.9} fill="none" stroke="#9FD8FF" strokeWidth={6} opacity={0.15} style={{filter: 'blur(8px)'}} />
              {/* the links */}
              <g stroke={GLOW} strokeLinecap="round" fill="none">
                {pts.flatMap((a, i) => pts.slice(i + 1).map((b, j) => [b, i + 1 + j] as const).filter(([b]) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 260).map(([b, bj], j) => {
                  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - Math.hypot(a[0] - b[0], a[1] - b[1]) * 0.22;
                  const k = Math.min(lk(i), lk(bj));
                  return k > 0 ? <path key={`${i}-${j}`} d={`M ${a[0]} ${a[1]} Q ${mx} ${my} ${b[0]} ${b[1]}`} strokeWidth={2.4} opacity={0.55 * k} /> : null;
                }))}
              </g>
              {/* every computer: a lit screen with its own copy */}
              {pts.map(([x, y], i) => lk(i) <= 0 ? null : (
                <g key={i} transform={lk(i) < 1 ? `translate(${x} ${y}) scale(${lk(i)}) translate(${-x} ${-y})` : undefined}>
                  <circle cx={x} cy={y} r={20} fill={GLOW} opacity={0.35} style={{filter: 'blur(8px)'}} />
                  <rect x={x - 10} y={y - 8} width={20} height={14} rx={2} fill={mix(GLOW, C.snow, 0.4)} stroke={C.deepInk} strokeWidth={2} />
                  <rect x={x - 3} y={y + 6} width={6} height={4} fill={C.slate} />
                </g>
              ))}
            </g>
          );
        }}
      />
      {/* a caption-safe callout: one computer, magnified, with its copy of the notebook */}
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
        <InkDefs rim={GLOW} />
        {callout > 0 && <g transform={`translate(1530 300)${callout < 1 ? ` scale(${callout})` : ''}`}>
          <circle r={170} fill={mix(C.deepInk, C.inkNavy, 0.5)} stroke={GLOW} strokeWidth={6} />
          <g filter={`url(#${INK.L})`}>
            <rect x={-110} y={-80} width={220} height={140} rx={12} fill={mix(C.slate, C.deepInk, 0.4)} />
          </g>
          <rect x={-98} y={-68} width={196} height={116} rx={6} fill={mix(GLOW, C.deepInk, 0.75)} />
          <rect x={-70} y={-54} width={140} height={86} rx={4} fill={C.snow} />
          <line x1={0} y1={-54} x2={0} y2={32} stroke={C.slate} strokeWidth={2} opacity={0.5} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-60} y={-40 + i * 18} width={46} height={6} rx={3} fill={C.slate} opacity={0.5} />)}
          {[0, 1, 2, 3].map((i) => <rect key={i} x={12} y={-40 + i * 18} width={46} height={6} rx={3} fill={C.slate} opacity={0.5} />)}
          {tick > 0 && <path d="M 40 -10 l 12 12 l 22 -26" stroke={C.insightTeal} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={tick < 1 ? 1 : undefined} strokeDasharray={tick < 1 ? `${tick} 1` : undefined} />}
          <rect x={-30} y={60} width={60} height={14} fill={C.slate} />
          <rect x={-60} y={74} width={120} height={10} rx={5} fill={C.slate} />
        </g>}
        {callout > 0 && <path d="M 1380 360 L 1180 470" stroke={GLOW} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" opacity={callout < 1 ? callout : undefined} />}
      </svg>
    </AbsoluteFill>
  );
};

// =================================================================================================================
// LD-49 C3-14…16 (199.39–208.26) payments fly into a page that closes into a block; each block carries a
// fingerprint of the one before; chain links join them.
// LD-51 C3-19 (216.73) the same chain, long, glowing: BLOCKCHAIN reads one letter per block.
// =================================================================================================================
export const FPS_COL = [C.signalCoral, C.insightTeal, C.logicAmber, mix(C.signalCoral, C.insightTeal, 0.5), C.slate, mix(C.logicAmber, C.signalCoral, 0.5)];
type ChainSetProps = {bg?: string; children?: React.ReactNode; bad?: number[]; letters?: boolean; glow?: number; count?: number; cam?: Cam;
  /** animation (opt-in), by block index (0 = the nearest, page 44) */
  fpK?: (i: number) => number; prevK?: (i: number) => number; arcK?: (i: number) => number; badK?: (i: number) => number; lift?: (i: number) => number; under?: React.ReactNode};
/** The row of blocks receding to the upper left (world units; the nearest block is at the right). */
export const blockAt = (i: number, count: number) => {
  const t = i / Math.max(1, count - 1);
  return {x: 1560 - t * 1480, y: 760 - t * 420, s: 1.15 - t * 0.62};
};
export const ChainSet: React.FC<ChainSetProps> = ({children, bad = [], letters = false, glow = 0, count = 5, cam = WIDE, fpK, prevK, arcK, badK, lift, under}) => {
  const word = 'BLOCKCHAIN';
  const blocks = Array.from({length: count}, (_, i) => {
    const b = blockAt(i, count);
    return {...b, y: lift ? b.y - lift(i) : b.y, n: 44 - i};
  });
  const isBad = (i: number) => (badK ? badK(i) > 0.5 : bad.includes(i));
  return (
    <AbsoluteFill style={{background: mix(C.inkNavy, C.insightTeal, 0.25)}}>
      <InkDefs rim={GLOW} />
      <Plane cam={cam} depth={0.5} blur={3}>
        <rect x={-400} y={-300} width={2720} height={1700} fill={mix(C.inkNavy, C.insightTeal, 0.25)} />
        <ellipse cx={1200} cy={500} rx={1100} ry={600} fill={mix(C.insightTeal, C.snow, 0.15)} opacity={0.25} style={{filter: 'blur(60px)'}} />
        {Array.from({length: 40}, (_, i) => {
          const r = rng(49 + i);
          return <rect key={i} x={r() * 1920} y={r() * 1080} width={18} height={4} rx={2} fill={C.snow} opacity={0.12} />;
        })}
      </Plane>
      <Plane cam={cam} depth={1}>
        {/* the floor of light the chain rests on */}
        <path d="M -200 980 L 2120 860 L 2120 1300 L -200 1300 Z" fill={mix(C.inkNavy, C.deepInk, 0.4)} opacity={0.6} />
        {under}
        {blocks.slice(0, -1).map((b, i) => {
          const a = blocks[i + 1];
          return <Chain key={i} x1={b.x - 120 * b.s} y1={b.y - 20 * b.s} x2={a.x + 150 * a.s} y2={a.y - 40 * a.s} s={0.8 * (a.s + b.s) / 2} glow={glow} />;
        })}
        {!letters && blocks.slice(0, -1).map((b, i) => {
          const a = blocks[i + 1];
          const fx = a.x + 58 * a.s, fy = a.y + 18 * a.s;
          const tx = b.x - 64 * b.s, ty = b.y + 40 * b.s;
          return <path key={`cp${i}`} d={`M ${fx} ${fy - 44 * a.s} Q ${(fx + tx) / 2} ${Math.min(fy, ty) - 170 * b.s} ${tx} ${ty - 28 * b.s}`} fill="none" stroke={C.snow} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" opacity={0.7 * (arcK ? arcK(i) : 1)} />;
        })}
        {[...blocks].reverse().map((b) => {
          const i = 44 - b.n;
          return (
            <Block key={b.n} x={b.x} y={b.y} s={b.s} n={b.n} fp={isBad(i) ? C.signalCoral : FPS_COL[i % FPS_COL.length]} prev={i < count - 1 ? FPS_COL[(i + 1) % FPS_COL.length] : undefined}
              letter={letters ? word[count - 1 - i] : undefined} bad={badK ? badK(i) : bad.includes(i) ? 1 : 0} glow={glow} fpK={fpK ? fpK(i) : 1} prevK={prevK ? prevK(i) : 1} />
          );
        })}
        {children}
      </Plane>
      <Finish vignette={0.35} />
    </AbsoluteFill>
  );
};
export const Blocks: React.FC = () => {
  const r = rng(491);
  const slips: [string, string][] = [['MIA → SAM', '2'], ['TOM → ANA', '5'], ['BOB → MIA', '1'], ['ANA → YOU', '3'], ['SAM → BOB', '4']];
  return (
    <ChainSet count={5}>
      {/* the newest page, open, still filling with slips (front right, out past the first block) */}
      <OpenPage x={1520} y={370} rot={-6} />
      {slips.map(([t, a], i) => (
        <Slip key={i} x={760 + i * 150 + r() * 40} y={130 + (i % 2) * 90 - i * 10} w={190} rot={-20 + r() * 40} text={t} amt={a} />
      ))}
      {slips.map((_, i) => <path key={i} d={`M ${760 + i * 150} ${200 + (i % 2) * 90} Q ${1100 + i * 40} ${300} ${1400 + i * 20} ${360}`} stroke={C.snow} strokeWidth={3} strokeDasharray="2 12" strokeLinecap="round" opacity={0.4} fill="none" />)}
      {/* "a short code made from everything on it": the fingerprint, magnified */}
      <FpCallout x={300} y={860} />
    </ChainSet>
  );
};
/** The newest page, open (PAGE 45). `rows` slips written in so far; `close` 0 → 1 folds it shut (opt-in). */
export const OpenPage: React.FC<{x: number; y: number; rot?: number; rows?: number; fp?: number; close?: number}> = ({x, y, rot = 0, rows = 3, fp = 1, close = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})${close > 0 ? ` scale(${1 - close * 0.6} ${1 - close * 0.2})` : ''}`}>
    <g filter={`url(#${INK.L})`}>
      <path d="M -300 -130 Q -150 -150 0 -132 Q 150 -150 300 -130 L 300 130 Q 150 112 0 130 Q -150 112 -300 130 Z" fill={C.insightTeal} />
      <path d="M -290 -122 Q -150 -140 -4 -124 L -4 122 Q -150 104 -290 122 Z" fill={C.snow} />
      {close < 0.5 && <path d="M 4 -124 Q 150 -140 290 -122 L 290 122 Q 150 104 4 122 Z" fill={C.snow} transform={close > 0 ? `scale(${1 - close * 2} 1)` : undefined} />}
    </g>
    <rect x={-270} y={-112} width={92} height={24} rx={6} fill={C.inkNavy} />
    <Txt x={-224} y={-94} size={16} fill={C.snow}>PAGE 45</Txt>
    {[0, 1, 2].filter((i) => rows > i).map((i) => <rect key={i} x={-260} y={-50 + i * 40} width={200 * Math.min(1, rows - i)} height={10} rx={5} fill={C.slate} opacity={0.4} />)}
    {fp > 0 && <Fingerprint x={-60} y={70} r={26 * fp} c={FPS_COL[0]} o={0.85} />}
  </g>
);
/** "A short code made from everything on it": the fingerprint, magnified, with its code. */
export const FpCallout: React.FC<{x: number; y: number; code?: string; s?: number}> = ({x, y, code = '7f3a…9c', s = 1}) => (
  <g transform={`translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}`}>
    <circle r={110} fill={C.snow} opacity={0.95} />
    <Fingerprint x={0} y={-22} r={64} c={C.insightTeal} />
    <Txt x={0} y={66} size={28} fill={C.inkNavy}>{code}</Txt>
  </g>
);
export const ChainLong: React.FC<{glow?: number; b?: number; c?: number; cam?: Cam; lift?: (i: number) => number; children?: React.ReactNode}> = ({glow = 1, b = 1, c = 1, cam, lift, children}) => (
  <ChainSet count={5} glow={glow} cam={cam} lift={lift}>
    <g filter={`url(#${INK.L})`}>
      {b > 0 && <g transform={popT(b, 640, 150)}><Txt x={960} y={200} size={150} anchor="end" fill={C.snow} spacing={4}>BLOCK</Txt></g>}
      {c > 0 && <g transform={popT(c, 1250, 150)}><Txt x={960} y={200} size={150} anchor="start" fill={C.logicAmber} spacing={4}>CHAIN</Txt></g>}
    </g>
    {children}
  </ChainSet>
);

// =================================================================================================================
// LD-50 C3-17/18 (208.54–216.31) Sam, in sunglasses, tiptoes back along the chain with an eraser and rubs out an old
// page; every fingerprint after it turns red, one by one; a spotlight finds him.
// =================================================================================================================
export const Busted: React.FC = () => {
  const count = 5;
  const old = blockAt(3, count);
  const sx = old.x + 40, sfeet = old.y - 95 * old.s, ss = 0.62;
  const head = kidHead(sx, sfeet, ss);
  const er = kidHand(sx, sfeet, ss, 'R', KACT.sneak.armR, SAM, 10);
  return (
    <ChainSet count={count} bad={[0, 1, 2]}>
      {/* the rubbed-out page: smudge on its fingerprint */}
      <ellipse cx={old.x + 64 * old.s} cy={old.y + 20 * old.s} rx={52 * old.s} ry={40 * old.s} fill={mix(C.signalCoral, C.snow, 0.6)} opacity={0.8} style={{filter: 'blur(4px)'}} />
      {/* alarm lights */}
      {[[260, 130], [1700, 120]].map(([x, y], i) => <Alarm key={i} x={x} y={y} />)}
      {/* the spotlight on Sam */}
      <path d={`M ${sx - 60} -100 L ${sx + 60} -100 L ${sx + 240} ${sfeet + 40} L ${sx - 240} ${sfeet + 40} Z`} fill="#FFF6D8" opacity={0.26} style={{filter: 'blur(12px)'}} />
      <ellipse cx={sx} cy={sfeet + 20} rx={230} ry={40} fill="#FFF6D8" opacity={0.3} style={{filter: 'blur(10px)'}} />
      <Person look={SAM} state={st(KACT.sneak, 'awkward')} x={sx} feet={sfeet} scale={ss} />
      <Shades x={head.x + 6 * ss} y={head.y + 4 * ss} s={ss * 0.9} rot={-10} />
      {/* the giant eraser */}
      <Eraser x={er.x} y={er.y - 30 * ss} rot={-24} />
      {/* "next page stops matching": red stripes run down the chain */}
      {[0, 1, 2].map((i) => {
        const b = blockAt(i, count);
        return <Txt key={i} x={b.x + 40 * b.s} y={b.y - 150 * b.s} size={46 * b.s} fill={C.signalCoral}>✗</Txt>;
      })}
    </ChainSet>
  );
};

/** An alarm light; `on` 0..1 brightens the lens and the halo (default: the still's look). */
export const Alarm: React.FC<{x: number; y: number; on?: number}> = ({x, y, on}) => (
  <g>
    <g filter={`url(#${INK.L}-thin)`}>
      <path d={`M ${x - 40} ${y + 30} Q ${x - 40} ${y - 40} ${x} ${y - 40} Q ${x + 40} ${y - 40} ${x + 40} ${y + 30} Z`} fill={on === undefined ? C.signalCoral : mix(mix(C.signalCoral, C.inkNavy, 0.4), mix(C.signalCoral, C.snow, 0.35), on)} />
      <rect x={x - 54} y={y + 28} width={108} height={22} rx={5} fill={C.slate} />
    </g>
    <circle cx={x} cy={y - 4} r={on === undefined ? 70 : 70 + 60 * on} fill={C.signalCoral} opacity={on === undefined ? 0.25 : 0.45 * on} style={{filter: 'blur(14px)'}} />
  </g>
);
export const Eraser: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = -24}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} filter={`url(#${INK.L}-thin)`}>
    <rect x={-70} y={-34} width={140} height={68} rx={14} fill={mix(C.signalCoral, C.snow, 0.55)} />
    <rect x={-70} y={-34} width={52} height={68} rx={14} fill={mix(C.insightTeal, C.snow, 0.3)} />
  </g>
);

// =================================================================================================================
// LD-52 C3-20/21 (221.55–229.17) crypto wallets hold no coins: Sam opens his: a glowing key. The coins sit far away
// in the shared Notebook; a line of light joins key to coins.
// =================================================================================================================
type WalletProps = {cam?: Cam; open?: number; keyK?: number; nb?: number; line?: number; dim?: number; sam?: HostState; kid?: (i: number, row: number) => HostState; nbBlur?: number; children?: React.ReactNode};
export const WK = {x: 620, feet: 1150, s: 1.25};
export const walletAt = () => {
  const hold = kidHand(WK.x, WK.feet, WK.s, 'R', KACT.showWallet.armR, SAM);
  return {x: hold.x - 26, y: hold.y - 70};
};
export const WalletKey: React.FC<WalletProps> = ({cam = {z: 1, fx: 960, fy: 540}, open = 1, keyK = 1, nb = 1, line = 1, dim = 0.3, sam, kid, nbBlur = 0, children}) => {
  const sx = WK.x, sfeet = WK.feet, ss = WK.s;
  const {x: wx, y: wy} = walletAt();
  return (
    <ClassFull cam={cam} teacher={false} dim={dim} front={false} kid={kid}>
      {/* the shared Notebook, far away over the class, coins on its page */}
      {nb > 0 && <g transform={`translate(1380 300) scale(${0.62 * (nb < 1 ? 0.8 + 0.2 * nb : 1)})`} opacity={nb < 1 ? nb : undefined} style={nbBlur > 0 ? {filter: `blur(${nbBlur}px)`} : undefined}>
        <ellipse cx={0} cy={0} rx={560} ry={330} fill={GLOW} opacity={0.18} style={{filter: 'blur(40px)'}} />
        <g filter={`url(#${INK.L})`}>
          <path d="M -320 -190 Q -160 -214 0 -194 Q 160 -214 320 -190 L 320 200 Q 160 180 0 200 Q -160 180 -320 200 Z" fill={C.insightTeal} />
          <path d="M -306 -180 Q -150 -200 -6 -182 L -6 186 Q -150 166 -306 186 Z" fill={C.snow} />
          <path d="M 6 -182 Q 150 -200 306 -180 L 306 186 Q 150 166 6 186 Z" fill={C.snow} />
        </g>
        {Array.from({length: 6}, (_, i) => <rect key={i} x={-270} y={-120 + i * 46} width={200} height={10} rx={5} fill={C.slate} opacity={0.35} />)}
        {[[90, -80], [150, -40], [210, -90], [120, 20], [200, 40], [260, -10]].map(([x, y], i) => <GoldCoin key={i} x={x} y={y} r={34} tilt={0.85} />)}
        <circle cx={170} cy={-20} r={170} fill="none" stroke={GLOW} strokeWidth={8} strokeDasharray="6 14" />
      </g>}
      {/* the line of light from the key to the coins */}
      {line >= 1 && <path d={`M ${wx + 40} ${wy - 70} C ${wx + 300} ${wy - 420} ${1100} ${520} ${1450} ${300}`} fill="none" stroke={GLOW} strokeWidth={8} strokeLinecap="round" strokeDasharray="2 18" />}
      {line > 0 && <path d={`M ${wx + 40} ${wy - 70} C ${wx + 300} ${wy - 420} ${1100} ${520} ${1450} ${300}`} fill="none" stroke={GLOW} strokeWidth={line < 1 ? 12 : 20} opacity={line < 1 ? 0.7 : 0.2} style={{filter: 'blur(8px)'}} pathLength={line < 1 ? 1 : undefined} strokeDasharray={line < 1 ? `${line} 1` : undefined} />}
      {/* Sam, close, holding his wallet open toward us */}
      <Person look={SAM} state={sam ?? st({...KACT.showWallet, lookX: 0.2, lookY: 0.5}, 'curious')} x={sx} feet={sfeet} scale={ss} />
      <Wallet x={wx} y={wy} w={300} open={open} coin={false} />
      {/* the key inside, glowing */}
      {keyK > 0 && <g transform={`translate(${wx + 10} ${wy - 64 - (keyK < 1 ? (1 - keyK) * -40 : 0)}) rotate(-28)${keyK < 1 ? ` scale(${keyK})` : ''}`}>
        <circle r={90} fill={GLOW} opacity={0.35} style={{filter: 'blur(18px)'}} />
        <g filter={`url(#${INK.L}-thin)`}>
          <circle cx={-46} cy={0} r={28} fill={C.logicAmber} />
          <rect x={-22} y={-9} width={110} height={18} rx={6} fill={C.logicAmber} />
          <rect x={60} y={8} width={14} height={22} fill={C.logicAmber} />
          <rect x={80} y={8} width={12} height={16} fill={C.logicAmber} />
        </g>
        <circle cx={-46} cy={0} r={11} fill={mix(C.inkNavy, C.slate, 0.4)} />
        <Glint x={-60} y={-24} s={0.6} />
      </g>}
      {children}
    </ClassFull>
  );
};

// =================================================================================================================
// LD-53 C3-23/24 (229.40–236.89) anyone can read the notebook: codes, no names. "So it's private… ish."
// =================================================================================================================
export const CODES: [string, string, string][] = [
  ['1A9f…k2', '3kQ7…pX', '2'], ['bc1q…7d', '1A9f…k2', '5'], ['3kQ7…pX', '9Lm2…aT', '1'], ['1A9f…k2', 'bc1q…7d', '3'], ['9Lm2…aT', '4rT8…eE', '4'], ['4rT8…eE', '1A9f…k2', '2'],
];
/** The same payments with names (before "just codes"). */
export const NAMED: [string, string][] = [['SAM', 'MIA'], ['TOM', 'SAM'], ['MIA', 'ANA'], ['SAM', 'TOM'], ['ANA', 'BOB'], ['BOB', 'SAM']];
export const CodePage: React.FC<{x: number; y: number; w: number; hi?: string; rot?: number; n?: number; flip?: (i: number) => number; hiK?: number}> = ({x, y, w, hi, rot = 0, n = 41, flip, hiK = 1}) => {
  const k = w / 900;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <g filter={`url(#${INK.L})`}>
        <path d="M -450 -330 Q 0 -360 450 -330 L 450 330 Q 0 300 -450 330 Z" fill={C.snow} />
      </g>
      <rect x={-410} y={-300} width={130} height={34} rx={8} fill={C.inkNavy} />
      <Txt x={-345} y={-275} size={22} fill={C.snow}>{`PAGE ${n}`}</Txt>
      {CODES.map(([a, b, amt], i) => (
        <g key={i}>
          <line x1={-410} x2={410} y1={-200 + i * 86 + 26} y2={-200 + i * 86 + 26} stroke={C.slate} strokeWidth={3} opacity={0.2} />
          {hi && a === hi && hiK > 0 && <rect x={-416} y={-200 + i * 86 - 36} width={280} height={52} rx={10} fill={GLOW} opacity={0.35 * hiK} />}
          {hi && b === hi && hiK > 0 && <rect x={-56} y={-200 + i * 86 - 36} width={280} height={52} rx={10} fill={GLOW} opacity={0.35 * hiK} />}
          {(() => {
            const f = flip ? flip(i) : 1;
            if (f >= 1) return (
              <g>
                <text x={-400} y={-200 + i * 86} fontFamily="Menlo, Courier New, monospace" fontWeight={700} fontSize={40} fill={C.inkNavy}>{a}</text>
                <Txt x={-110} y={-200 + i * 86} size={40} fill={C.slate}>→</Txt>
                <text x={-46} y={-200 + i * 86} fontFamily="Menlo, Courier New, monospace" fontWeight={700} fontSize={40} fill={C.inkNavy}>{b}</text>
              </g>
            );
            const sy = Math.max(0.02, Math.abs(Math.cos(Math.PI * f))), ry = -200 + i * 86 - 14;
            return (
              <g transform={`translate(0 ${ry}) scale(1 ${sy}) translate(0 ${-ry})`}>
                {f < 0.5 ? (
                  <g>
                    <Txt x={-400} y={-200 + i * 86} size={44} anchor="start">{NAMED[i][0]}</Txt>
                    <Txt x={-110} y={-200 + i * 86} size={40} fill={C.slate}>→</Txt>
                    <Txt x={-46} y={-200 + i * 86} size={44} anchor="start">{NAMED[i][1]}</Txt>
                  </g>
                ) : (
                  <g>
                    <text x={-400} y={-200 + i * 86} fontFamily="Menlo, Courier New, monospace" fontWeight={700} fontSize={40} fill={C.inkNavy}>{a}</text>
                    <Txt x={-110} y={-200 + i * 86} size={40} fill={C.slate}>→</Txt>
                    <text x={-46} y={-200 + i * 86} fontFamily="Menlo, Courier New, monospace" fontWeight={700} fontSize={40} fill={C.inkNavy}>{b}</text>
                  </g>
                )}
              </g>
            );
          })()}
          <Txt x={390} y={-200 + i * 86} size={44} anchor="end" fill={mix(C.logicAmber, C.inkNavy, 0.25)}>{amt}</Txt>
        </g>
      ))}
    </g>
  );
};
export const CodesIsh: React.FC<{cam?: Cam; stamp?: number; ish?: number; ishRot?: number; flip?: (i: number) => number}> = ({cam = WIDE, stamp = 1, ish = 1, ishRot = 14, flip}) => (
  <AbsoluteFill style={{background: mix(C.logicAmber, C.paperCream, 0.25)}}>
    <InkDefs rim="#FFE9C2" />
    <Plane cam={cam} depth={0.6} blur={4}>
      <rect x={-300} y={-300} width={2520} height={1680} fill={mix(C.logicAmber, C.paperCream, 0.25)} />
      {[0, 1, 2].map((i) => <rect key={i} x={1500 + i * 60} y={120 + i * 40} width={500} height={360} rx={10} fill={C.snow} opacity={0.5} transform={`rotate(${8 + i * 4} 1700 300)`} />)}
    </Plane>
    <Plane cam={cam} depth={1}>
      <Contact cx={900} cy={940} rx={600} ry={40} o={0.25} />
      <CodePage x={860} y={620} w={1100} rot={-2} flip={flip} />
      {/* PRIVATE, stamped */}
      {stamp > 0 && <g transform={`translate(1180 150) rotate(6)${stamp !== 1 ? ` scale(${stamp})` : ''}`}>
        <rect x={-190} y={-52} width={380} height={104} rx={12} fill="none" stroke={C.insightTeal} strokeWidth={10} />
        <Txt x={0} y={26} size={72} fill={C.insightTeal} spacing={4}>PRIVATE</Txt>
      </g>}
      {/* …ish: a little wooden sign on a stick, wobbling onto the word */}
      {ish > 0 && <g transform={`translate(1600 ${260 - (1 - ish) * 700}) rotate(${ishRot})`}>
        <rect x={-8} y={0} width={16} height={260} fill={WOOD} filter={`url(#${INK.L}-thin)`} />
        <g filter={`url(#${INK.L})`}>
          <rect x={-110} y={-70} width={220} height={100} rx={12} fill={WOOD_LT} />
        </g>
        <Txt x={0} y={4} size={64} fill={C.inkNavy}>…ish</Txt>
        <path d="M -130 -90 q -14 10 -8 24 M 130 -90 q 14 10 8 24" stroke={C.inkNavy} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>}
    </Plane>
    <Finish vignette={0.3} />
  </AbsoluteFill>
);

// =================================================================================================================
// LD-54 C3-25 (237.36–240.59) link one code to you, and a magnifier follows its trail back through the pages.
// =================================================================================================================
export const TraceBack: React.FC<{cam?: Cam; note?: number; hi?: number; trail?: number; mag?: {x: number; y: number}}> = ({cam = WIDE, note = 1, hi: hiK = 1, trail = 1, mag = {x: 470, y: 300}}) => {
  const hi = '1A9f…k2';
  const pages = [{x: 1380, y: 640, rot: 4, w: 860, n: 43}, {x: 820, y: 500, rot: -3, w: 760, n: 42}, {x: 330, y: 380, rot: 5, w: 640, n: 41}];
  return (
    <AbsoluteFill style={{background: mix(C.inkNavy, C.slate, 0.3)}}>
      <InkDefs rim={GLOW} />
      <Plane cam={cam} depth={1}>
        <rect x={-200} y={-200} width={2320} height={1480} fill={mix(C.inkNavy, C.slate, 0.3)} />
        {[...pages].reverse().map((p, i) => <CodePage key={i} x={p.x} y={p.y} w={p.w} rot={p.rot} hi={hi} n={p.n} hiK={hiK} />)}
        {/* the glowing trail back through the pages */}
        {trail > 0 && <path d="M 1150 470 C 1000 380 900 420 760 340 C 620 260 520 300 380 250" fill="none" stroke={GLOW} strokeWidth={10} strokeLinecap="round" pathLength={trail < 1 ? 1 : undefined} strokeDasharray={trail < 1 ? `${trail} 1` : undefined} />}
        {trail > 0 && <path d="M 1150 470 C 1000 380 900 420 760 340 C 620 260 520 300 380 250" fill="none" stroke={GLOW} strokeWidth={30} opacity={0.25} style={{filter: 'blur(10px)'}} pathLength={trail < 1 ? 1 : undefined} strokeDasharray={trail < 1 ? `${trail} 1` : undefined} />}
        {/* the sticky note that links the code to Sam */}
        {note > 0 && <g transform={`translate(1600 300) rotate(-8)${note !== 1 ? ` scale(${note})` : ''}`}>
          <g filter={`url(#${INK.L}-thin)`}>
            <rect x={-120} y={-80} width={240} height={160} fill={C.logicAmber} />
          </g>
          <text x={0} y={-16} textAnchor="middle" fontFamily="Menlo, monospace" fontWeight={700} fontSize={30} fill={C.inkNavy}>1A9f…k2</text>
          <Txt x={0} y={42} size={40} fill={C.inkNavy}>= SAM</Txt>
        </g>}
        {note >= 1 && <path d="M 1490 340 L 1260 450" stroke={C.logicAmber} strokeWidth={5} strokeDasharray="3 12" strokeLinecap="round" />}
        {/* the magnifier, on the oldest page */}
        <g transform={`translate(${mag.x} ${mag.y})`}>
          <circle r={150} fill={C.snow} opacity={0.96} />
          <rect x={-130} y={-28} width={260} height={64} rx={12} fill={GLOW} opacity={0.4} />
          <circle r={150} fill="none" stroke={mix(C.slate, C.inkNavy, 0.4)} strokeWidth={22} />
          <circle r={150} fill="none" stroke={C.snow} strokeWidth={5} opacity={0.6} />
          <rect x={98} y={98} width={46} height={200} rx={20} fill={mix(C.signalCoral, C.inkNavy, 0.3)} transform="rotate(-45 120 120)" filter={`url(#${INK.L}-thin)`} />
          <text x={0} y={20} textAnchor="middle" fontFamily="Menlo, monospace" fontWeight={700} fontSize={54} fill={C.inkNavy}>1A9f…k2</text>
          <path d="M -90 -80 Q -40 -120 30 -110" stroke={C.snow} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.7} />
        </g>
      </Plane>
      <Finish vignette={0.35} />
    </AbsoluteFill>
  );
};

// =================================================================================================================
// LD-55 C3-26 (240.94–244.24) less invisibility cloak, more mask: Sam in a little mask in the market square; the
// neighbours from chapter 1 still wave. LD-55b: the cloak version (half see-through).
// =================================================================================================================
type HoodProps = {cloak?: boolean; cloakK?: number; maskK?: number; bubbles?: number; t?: number; cam?: Cam; sam?: HostState; wave?: (i: number) => number};
export const Neighborhood: React.FC<HoodProps> = ({cloak, cloakK = 1, maskK = 1, bubbles = 1, t = 0, cam = {z: 1.18, fx: 960, fy: 600}, sam, wave}) => {
  const sx = 960, sfeet = 1080, ss = 1.12;
  const head = kidHead(sx, sfeet, ss);
  return (
    <MarketSet cam={cam} backBlur={0.6} goatX={1330} t={t}>
      <Plane cam={cam} depth={0.85} blur={1.2}>
        <Person look={SHOEMAKER} state={st({...POSES.wave, lookX: 0.6, wave: POSES.wave.wave + (wave ? wave(0) : 0)}, 'happy')} x={420} feet={930} scale={0.62} />
        <Person look={BARBERS[0]} state={st({...POSES.wave, lookX: 0.4, wave: POSES.wave.wave + (wave ? wave(1) : 0)}, 'happy')} x={640} feet={910} scale={0.58} />
        <Person look={FISHER} state={st({...POSES.wave, lookX: -0.5, wave: POSES.wave.wave + (wave ? wave(2) : 0)}, 'happy')} x={1380} feet={920} scale={0.6} flip />
        <Person look={BARBERS[2]} state={st({...POSES.wave, lookX: -0.6, wave: POSES.wave.wave + (wave ? wave(3) : 0)}, 'happy')} x={1600} feet={940} scale={0.62} flip />
        {[[400, 410], [1520, 400]].map(([x, y], i) => (
          bubbles <= 0 ? null : <g key={i} transform={`translate(${x} ${y})${bubbles < 1 ? ` scale(${bubbles})` : ''}`}>
            <g filter={`url(#${INK.L}-thin)`}>
              <path d="M -110 -46 Q -110 -66 -90 -66 L 90 -66 Q 110 -66 110 -46 L 110 20 Q 110 40 90 40 L 20 40 L -10 74 L -6 40 L -90 40 Q -110 40 -110 20 Z" fill={C.snow} />
            </g>
            <Txt x={0} y={-2} size={38}>Hi Sam!</Txt>
          </g>
        ))}
      </Plane>
      <Plane cam={cam} depth={1}>
        {cloak ? (
          <g>
            <g opacity={1 - 0.55 * cloakK}>
              <Person look={SAM} state={sam ?? st({...ACT.idle, armL: {upper: 30, fore: -60, hand: 'fist'}, armR: {upper: 30, fore: -60, hand: 'fist'}, lookX: 0.2}, 'smug')} x={sx} feet={sfeet} scale={ss} />
            </g>
            <path d={`M ${sx - 30} ${head.y - 120 * ss} Q ${sx - 260 * ss} ${head.y + 60} ${sx - 230 * ss} ${sfeet - 40} L ${sx + 240 * ss} ${sfeet - 40} Q ${sx + 260 * ss} ${head.y + 60} ${sx + 30} ${head.y - 120 * ss} Z`} fill={mix(C.insightTeal, C.snow, 0.55)} opacity={0.32 * cloakK} stroke={C.snow} strokeWidth={4} />
            {cloakK > 0.5 && Array.from({length: 9}, (_, i) => <Glint key={i} x={sx - 200 + (i * 53) % 420} y={head.y + (i * 97) % 520} s={0.35} />)}
          </g>
        ) : (
          <g>
            <Person look={SAM} state={sam ?? st({...ACT.idle, armL: {upper: 30, fore: -60, hand: 'fist'}, armR: {upper: 30, fore: -60, hand: 'fist'}, headTilt: -6, lookX: 0.3}, 'smug')} x={sx} feet={sfeet} scale={ss} />
            {maskK > 0 && <EyeMask x={head.x + 4 * ss} y={head.y + 2 * ss} s={ss * 0.82 * maskK} rot={-6} />}
          </g>
        )}
      </Plane>
    </MarketSet>
  );
};
export const MaskNeighborhood: React.FC = () => <Neighborhood />;
export const CloakNeighborhood: React.FC = () => <Neighborhood cloak />;
