// Look-dev stills for chapter 2, "Who Needs a Bank?" (93.99–153.25 s), 2026-12-05.
// Shot list: channels/the-logic-behind/videos/cryptocurrency/STORYBOARD.md, rows C2-01…C2-31.
// Built with the approved kit only (look.tsx ink + light filters, the host rig, Plane parallax) so it
// reads as the same hand as the opening and chapter 1.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {skinTones} from '../brand/palette';
import {HostLook} from '../character/Host';
import {OUTFITS} from '../character/outfits';
import {POSES, Pose} from '../character/poses';
import {ACT, HOST, st} from './cast';
import {Cam, Plane} from './Classroom';
import {C, Contact, Finish, INK, InkDefs, mix, rng, TLB_FONT} from './look';
import {Glint} from './Props';
import {Person} from './Yap';

// ---- new cast ----------------------------------------------------------------------------------------
/** The Banker: "whoever keeps the notebook". Recurring (c2-8 plant → c6-9 payoff): always this look. */
export const BANKER: HostLook = {
  body: 'broad', head: 'square', skin: 'light', hair: 'sidePart', hairColor: 'gray', facialHair: 'none',
  glasses: 'none', outfit: 'suit', outfitColor: mix(C.inkNavy, C.slate, 0.35),
};
/** The corner-shop keeper (C2-01…03, C2-23…26). */
export const SHOPKEEPER: HostLook = {
  body: 'regular', head: 'round', skin: 'brown', hair: 'curly', hairColor: 'black', facialHair: 'beard',
  glasses: 'round', outfit: 'apron', outfitColor: mix(C.insightTeal, C.paperCream, 0.35),
};

export const BACT: Record<string, Pose> = {
  // the Banker, all teeth: both hands spread, presenting himself
  beam: {...POSES.present, headTilt: -3, lookX: 0.1, lookY: -0.1},
  // hugging the Notebook to his chest (forearms across the body)
  hug: {armL: {upper: -10, fore: -104, hand: 'fist'}, armR: {upper: -10, fore: -104, hand: 'fist'}, headTilt: 6, shoulderLift: 6, lean: -2, lookX: -0.4, lookY: 0, wave: 0},
  // both fists together in front of the belly, holding something up from below (wallet, slate)
  hold: {armL: {upper: 30, fore: -104, hand: 'fist'}, armR: {upper: 30, fore: -104, hand: 'fist'}, headTilt: 2, shoulderLift: 0, lean: 0, lookX: 0, lookY: 0, wave: 0},
};
/** Where `BACT.hold` puts the fists (world): 302 rig units above the feet for adults, 174 for kids. */
export const holdAt = (x: number, feet: number, s: number, kid = false) => ({x, y: feet - (kid ? 174 : 302) * s});

// ---- small shared bits ----------------------------------------------------------------------------------
export const WOOD = mix(C.logicAmber, C.inkNavy, 0.42);
export const WOOD_LT = mix(WOOD, C.paperCream, 0.35);
export const SHOP_WALL = mix(C.paperCream, C.logicAmber, 0.16);
export const CANDY = [C.signalCoral, C.insightTeal, C.logicAmber, mix(C.signalCoral, C.snow, 0.4), mix(C.insightTeal, C.snow, 0.35)];

export const Txt: React.FC<{x: number; y: number; size: number; fill?: string; children: React.ReactNode; anchor?: 'start' | 'middle' | 'end'; weight?: number; spacing?: number; o?: number}> = ({x, y, size, fill = C.inkNavy, children, anchor = 'middle', weight = 800, spacing = 0, o = 1}) => (
  <text x={x} y={y} fontFamily={TLB_FONT} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} letterSpacing={spacing} opacity={o}>{children}</text>
);

/** A gold coin seen face-on (the same coin language as the hook's hologram, but real metal). */
export const GoldCoin: React.FC<{x: number; y: number; r: number; tilt?: number; ink?: string}> = ({x, y, r, tilt = 1, ink = INK.L}) => (
  <g transform={`translate(${x} ${y}) scale(${tilt} 1)`}>
    <g filter={`url(#${ink})`}>
      <circle r={r} fill={C.logicAmber} />
    </g>
    <circle r={r * 0.74} fill="none" stroke={mix(C.logicAmber, C.inkNavy, 0.25)} strokeWidth={r * 0.08} />
    <path d={`M ${-r * 0.5} ${-r * 0.55} A ${r * 0.75} ${r * 0.75} 0 0 1 ${r * 0.45} ${-r * 0.6}`} stroke="#FFF4CF" strokeWidth={r * 0.12} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/** A glass sweet jar with a lid. */
const Jar: React.FC<{x: number; y: number; w: number; h: number; seed: number}> = ({x, y, w, h, seed}) => {
  const r = rng(seed);
  const n = Math.round((w * h) / 520);
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const cx = x - w / 2 + 10 + r() * (w - 20);
        const cy = y - 8 - r() * (h * 0.62);
        return <circle key={i} cx={cx} cy={cy} r={6 + r() * 5} fill={CANDY[Math.floor(r() * CANDY.length)]} />;
      })}
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={14} fill="#E9F6F4" opacity={0.35} stroke={mix(C.inkNavy, C.snow, 0.35)} strokeWidth={3} />
      <rect x={x - w / 2 + 8} y={y - h + 14} width={8} height={h - 34} rx={4} fill={C.snow} opacity={0.7} />
      <rect x={x - w / 2 - 4} y={y - h - 16} width={w + 8} height={18} rx={5} fill={mix(C.signalCoral, C.inkNavy, 0.2)} />
    </g>
  );
};

// ---- the corner shop (C2-01…03, C2-23…26) ------------------------------------------------------------
/** Back of the shop: shelves of sweet jars, the window with the street in daylight (key light, left). */
export const ShopBack: React.FC = () => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1500} fill={SHOP_WALL} />
    <rect x={-400} y={-300} width={2720} height={360} fill={mix(SHOP_WALL, C.inkNavy, 0.07)} />
    {/* window, left: the street outside, bright */}
    <g filter={`url(#${INK.L})`}>
      <rect x={-120} y={150} width={420} height={470} fill={mix('#CDEBE2', '#FFF1CC', 0.45)} />
    </g>
    <rect x={-120} y={460} width={420} height={160} fill={mix('#9FC9B8', C.paperCream, 0.4)} />
    <path d="M -120 300 L 300 300 L 300 380 Q 250 400 200 380 Q 150 400 100 380 Q 50 400 0 380 Q -50 400 -120 380 Z" fill={C.signalCoral} opacity={0.85} />
    {[-80, 20, 120, 220].map((sx) => <rect key={sx} x={sx} y={300} width={50} height={80} fill={C.snow} opacity={0.75} />)}
    <rect x={-120} y={150} width={420} height={470} fill="none" stroke={C.snow} strokeWidth={18} />
    <line x1={90} x2={90} y1={150} y2={620} stroke={C.snow} strokeWidth={12} />
    {/* daylight from the window spilling across the wall */}
    <path d="M 300 150 L 980 60 L 1260 700 L 300 620 Z" fill="#FFF3D6" opacity={0.22} />
    {/* shelves of jars */}
    {[300, 470].map((sy, row) => (
      <g key={sy}>
        <rect x={420} y={sy} width={1240} height={18} rx={4} fill={WOOD_LT} filter={`url(#${INK.L}-thin)`} />
        {Array.from({length: 9}, (_, i) => {
          const w = 92 + ((i * 37 + row * 13) % 40);
          return <Jar key={i} x={480 + i * 135 + row * 30} y={sy} w={w} h={110 + ((i * 29 + row * 17) % 40)} seed={i + row * 20 + 3} />;
        })}
      </g>
    ))}
    {/* a hanging shop sign */}
    <g filter={`url(#${INK.L})`}>
      <rect x={1700} y={120} width={300} height={110} rx={14} fill={C.insightTeal} />
    </g>
    <line x1={1760} x2={1760} y1={60} y2={120} stroke={C.inkNavy} strokeWidth={4} />
    <line x1={1940} x2={1940} y1={60} y2={120} stroke={C.inkNavy} strokeWidth={4} />
    <Txt x={1850} y={192} size={46} fill={C.snow}>SWEETS</Txt>
  </g>
);

/** The counter seen from the customer's side: top surface + front with a glass sweet display. */
export const Counter: React.FC<{top: number; x0?: number; x1?: number; depth?: number}> = ({top, x0 = 700, x1 = 2200, depth = 34}) => {
  const front = top + depth;
  return (
    <g>
      <g filter={`url(#${INK.L})`}>
        <rect x={x0} y={top} width={x1 - x0} height={depth + 4} fill={WOOD_LT} />
        <rect x={x0} y={front} width={x1 - x0} height={1400} fill={WOOD} />
      </g>
      {/* glass display in the front, candy bars inside */}
      <rect x={x0 + 90} y={front + 40} width={Math.min(760, x1 - x0 - 180)} height={210} rx={10} fill={mix(WOOD, C.inkNavy, 0.35)} />
      {Array.from({length: 9}, (_, i) => (
        <g key={i} transform={`translate(${x0 + 150 + i * 78} ${front + 200}) rotate(${(i % 3) * 6 - 6})`}>
          <rect x={-26} y={-110} width={52} height={120} rx={6} fill={CANDY[i % CANDY.length]} />
          <rect x={-26} y={-70} width={52} height={36} fill={C.snow} opacity={0.6} />
        </g>
      ))}
      <rect x={x0 + 90} y={front + 40} width={Math.min(760, x1 - x0 - 180)} height={210} rx={10} fill="#E9F6F4" opacity={0.22} stroke={C.snow} strokeWidth={5} />
      <rect x={x0} y={front + 290} width={x1 - x0} height={12} fill={mix(WOOD, C.inkNavy, 0.3)} />
    </g>
  );
};

/** A brown leather wallet, open, seen from the front (the host holds it out to us). */
export const Wallet: React.FC<{x: number; y: number; w: number; open?: number; coin?: boolean; rot?: number}> = ({x, y, w, open = 1, coin = true, rot = 0}) => {
  const k = w / 400;
  const leather = mix('#8A5A36', C.inkNavy, 0.08);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <g filter={`url(#${INK.L})`}>
        {/* back flap (inside, lighter), then the front pocket */}
        <path d={`M -200 ${-150 * open} Q 0 ${-170 * open} 200 ${-150 * open} L 200 40 L -200 40 Z`} fill={mix(leather, C.paperCream, 0.25)} />
        <path d="M -200 -20 L 200 -20 L 200 130 Q 0 150 -200 130 Z" fill={leather} />
      </g>
      {/* empty card slots */}
      {[-110, -70].map((sy) => <path key={sy} d={`M -170 ${sy * open} L 170 ${sy * open}`} stroke={mix(leather, C.inkNavy, 0.3)} strokeWidth={5} opacity={0.6} />)}
      <path d="M -186 0 L 186 0" stroke={mix(leather, C.paperCream, 0.4)} strokeWidth={4} strokeDasharray="10 8" />
      <path d="M -186 116 Q 0 134 186 116" stroke={mix(leather, C.paperCream, 0.4)} strokeWidth={4} strokeDasharray="10 8" fill="none" />
      {coin && <GoldCoin x={60} y={-8} r={24} tilt={0.9} />}
    </g>
  );
};

/** A clothes moth seen from above: dusty brown-grey, swept-back triangular wings, feathery antennae.
 *  `flap` 0 = wings folded back into a dart, 1 = spread. */
export const Moth: React.FC<{x: number; y: number; s: number; flap?: number; rot?: number}> = ({x, y, s, flap = 0.6, rot = -18}) => {
  const wing = mix('#9A8670', C.slate, 0.25);
  const wingDk = mix(wing, C.inkNavy, 0.3);
  const spread = 4 + 30 * flap; // degrees each wing pair swings out from the folded dart
  const W = (sd: number) => (
    <g transform={`rotate(${sd * spread})`}>
      {/* hindwing (paler, rounded) under the forewing */}
      <path d={`M 0 8 C ${sd * 60} 20 ${sd * 84} 70 ${sd * 50} 96 C ${sd * 30} 106 ${sd * 8} 90 0 60 Z`} fill={mix(wing, C.paperCream, 0.3)} />
      {/* forewing: a broad triangle, leading edge straight, trailing edge swept back */}
      <path d={`M 0 -14 L ${sd * 118} 52 Q ${sd * 112} 78 ${sd * 86} 84 L ${sd * 4} 46 Z`} fill={wing} />
      <path d={`M ${sd * 10} 8 L ${sd * 92} 62`} stroke={wingDk} strokeWidth={5} opacity={0.45} strokeLinecap="round" />
      <circle cx={sd * 58} cy={40} r={7} fill={wingDk} opacity={0.6} />
      <path d={`M ${sd * 104} 58 L ${sd * 84} 76`} stroke={wingDk} strokeWidth={4} opacity={0.5} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g filter={`url(#${INK.L}-thin)`}>
        {W(-1)}
        {W(1)}
        <ellipse cx={0} cy={30} rx={11} ry={44} fill={mix(wing, C.inkNavy, 0.4)} />
        <circle cx={0} cy={-18} r={11} fill={mix(wing, C.inkNavy, 0.5)} />
      </g>
      {/* feathery antennae */}
      {[-1, 1].map((sd) => (
        <g key={sd} stroke={C.inkNavy} strokeLinecap="round" fill="none">
          <path d={`M ${sd * 4} -26 Q ${sd * 16} -60 ${sd * 34} -78`} strokeWidth={3.5} />
          {[0.3, 0.5, 0.7, 0.9].map((t) => {
            const px = sd * (4 + 30 * t), py = -26 - 52 * t;
            return <path key={t} d={`M ${px} ${py} l ${sd * 9} 3 M ${px} ${py} l ${sd * -4} -8`} strokeWidth={2} opacity={0.8} />;
          })}
        </g>
      ))}
    </g>
  );
};

/** The bank card: the chapter-2 card, title embossed. Drawn flat; callers add the perspective. */
export const BankCard: React.FC<{x: number; y: number; w: number; rot?: number}> = ({x, y, w, rot = 0}) => {
  const k = w / 860;
  const CARD = mix(C.insightTeal, C.inkNavy, 0.3);
  const emboss = (tx: number, ty: number, size: number, t: string, anchor: 'start' | 'middle' = 'start') => (
    <g>
      <Txt x={tx + 4} y={ty + 4} size={size} fill={mix(CARD, C.deepInk, 0.6)} anchor={anchor} spacing={3}>{t}</Txt>
      <Txt x={tx - 2} y={ty - 2} size={size} fill={C.snow} anchor={anchor} spacing={3}>{t}</Txt>
      <Txt x={tx} y={ty} size={size} fill={mix(C.paperCream, C.logicAmber, 0.12)} anchor={anchor} spacing={3}>{t}</Txt>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <g filter={`url(#${INK.L})`}>
        <rect x={-430} y={-270} width={860} height={540} rx={44} fill={CARD} />
      </g>
      {/* soft sheen + a darker band */}
      <path d="M -430 -60 Q 0 -150 430 -40 L 430 40 Q 0 -60 -430 30 Z" fill={C.snow} opacity={0.08} />
      {/* chip */}
      <rect x={-350} y={-150} width={130} height={100} rx={16} fill={C.logicAmber} stroke={mix(C.logicAmber, C.inkNavy, 0.35)} strokeWidth={4} />
      <path d="M -350 -100 L -220 -100 M -285 -150 L -285 -50 M -320 -150 L -320 -125 M -250 -75 L -250 -50" stroke={mix(C.logicAmber, C.inkNavy, 0.35)} strokeWidth={4} />
      {/* contactless mark */}
      <g stroke={mix(C.insightTeal, C.snow, 0.55)} strokeWidth={8} fill="none" strokeLinecap="round">
        {[30, 54, 78].map((rr) => <path key={rr} d={`M ${-170 + rr * 0.2} ${-100 - rr * 0.7} A ${rr} ${rr} 0 0 1 ${-170 + rr * 0.2} ${-100 + rr * 0.7}`} />)}
      </g>
      {/* the title: chapter number + name */}
      {/* the chapter number gets its own corner, like a card's brand mark */}
      <circle cx={300} cy={-140} r={92} fill={mix(CARD, C.deepInk, 0.25)} />
      {emboss(300, -96, 130, '2', 'middle')}
      {emboss(-350, 90, 84, 'WHO NEEDS', 'start')}
      {emboss(-350, 200, 84, 'A BANK?', 'start')}
    </g>
  );
};

/** A hand from above the frame (fingers pointing down), for inserts. */
export const HandDown: React.FC<{x: number; y: number; s: number; skin: string; sleeve: string; rot?: number}> = ({x, y, s, skin, sleeve, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={`url(#${INK.L})`}>
    <path d="M -70 -520 L 70 -520 L 60 -120 L -60 -120 Z" fill={sleeve} />
    <path d="M -54 -130 Q -60 -40 -30 0 L 30 0 Q 60 -40 54 -130 Z" fill={skin} />
    {/* index finger extended down, the others curled */}
    <rect x={-14} y={-20} width={28} height={110} rx={14} fill={skin} />
    <ellipse cx={-30} cy={-6} rx={22} ry={26} fill={skin} />
    <ellipse cx={30} cy={-10} rx={22} ry={24} fill={skin} />
  </g>
);

// ---- LD-29 cast sheet ----------------------------------------------------------------------------------
/** Closed Notebook (the same cream book and teal spine as the signature prop) held at the chest. */
export const NotebookClosed: React.FC<{x: number; y: number; w: number; rot?: number}> = ({x, y, w, rot = 0}) => {
  const k = w / 300;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <g filter={`url(#${INK.L})`}>
        <rect x={-150} y={-190} width={300} height={380} rx={14} fill={C.snow} />
        <rect x={-150} y={-190} width={44} height={380} rx={10} fill={C.insightTeal} />
      </g>
      <rect x={-60} y={-110} width={170} height={60} rx={8} fill={mix(C.paperCream, C.logicAmber, 0.25)} />
      <path d="M -40 -80 L 90 -80" stroke={C.inkNavy} strokeWidth={6} opacity={0.5} />
      <circle cx={30} cy={60} r={30} fill="none" stroke={C.signalCoral} strokeWidth={8} />
      <path d="M 14 60 Q 30 40 46 60 Q 30 80 14 60" stroke={C.signalCoral} strokeWidth={5} fill="none" />
    </g>
  );
};

/** The Satoshi silhouette: a neutral, ink-dark figure whose face is a big "?" (no age, gender or nationality cues). */
export const Silhouette: React.FC<{x: number; y: number; s: number; shrug?: number; q?: number; finger?: number; rim?: string; face?: boolean}> = ({x, y, s, shrug = 0, q = 0, finger = 0, rim = mix(C.insightTeal, C.snow, 0.4), face = true}) => {
  const body = mix(C.deepInk, C.inkNavy, 0.4);
  const sh = shrug * 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* shoulders + body (to the waist), head */}
      <path d={`M -170 300 Q -180 120 -120 ${70 - sh} Q -60 ${40 - sh * 0.6} 0 40 Q 60 ${40 - sh * 0.6} 120 ${70 - sh} Q 180 120 170 300 Z`} fill={body} />
      <rect x={-34} y={-10} width={68} height={70} rx={20} fill={body} />
      <ellipse cx={0} cy={-90} rx={96} ry={112} fill={body} />
      {/* rim light from the screen on one side */}
      <path d={`M 92 -120 Q 104 -60 84 -10`} stroke={rim} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
      <path d={`M 124 ${76 - sh} Q 166 120 168 250`} stroke={rim} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* the "?" face (hidden from behind) */}
      {face && <g transform={`translate(0 ${-24 + Math.sin(q * Math.PI * 2) * 8}) rotate(${Math.sin(q * Math.PI * 2) * 6} 0 -66)`}>
        <Txt x={4} y={6} size={190} fill={mix(C.inkNavy, C.deepInk, 0.5)} anchor="middle">?</Txt>
        <Txt x={0} y={0} size={190} fill={C.logicAmber} anchor="middle">?</Txt>
      </g>}
      {/* shrugging hands, or one raised finger */}
      {shrug > 0 && [-1, 1].map((sd) => {
        const shX = sd * 128, shY = 92 - sh;
        const elX = sd * 196, elY = 250;
        const hX = sd * (250 + shrug * 16), hY = 150 - shrug * 30;
        return (
          <g key={sd}>
            <path d={`M ${shX} ${shY} Q ${sd * 190} ${150} ${elX} ${elY} L ${hX} ${hY}`} stroke={body} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {/* open palm, facing up */}
            <ellipse cx={hX + sd * 14} cy={hY - 8} rx={40} ry={18} fill={body} transform={`rotate(${sd * -18} ${hX + sd * 14} ${hY - 8})`} />
            <path d={`M ${hX + sd * 30} ${hY - 22} Q ${hX + sd * 50} ${hY - 42} ${hX + sd * 44} ${hY - 56}`} stroke={body} strokeWidth={16} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      {finger > 0 && (
        <g transform="translate(150 60)">
          <path d="M -30 160 Q 10 80 10 0" stroke={body} strokeWidth={44} fill="none" strokeLinecap="round" />
          <ellipse cx={10} cy={-10} rx={28} ry={24} fill={body} />
          <rect x={0} y={-90} width={22} height={86} rx={11} fill={body} />
          <path d="M 24 -86 L 24 -20" stroke={rim} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        </g>
      )}
    </g>
  );
};

const Label: React.FC<{x: number; y: number; t: string; sub?: string}> = ({x, y, t, sub}) => (
  <g>
    <Txt x={x} y={y} size={34}>{t}</Txt>
    {sub && <Txt x={x} y={y + 34} size={22} weight={500} fill={mix(C.inkNavy, C.slate, 0.4)}>{sub}</Txt>}
  </g>
);

/** LD-29: the chapter-2 cast at true scale next to the host. */
export const Ch2CastSheet: React.FC = () => {
  const FLOOR = 860, S = 0.92;
  const hb = holdAt(1180, FLOOR, S);
  return (
    <AbsoluteFill style={{background: mix(C.paperCream, C.snow, 0.3)}}>
      <InkDefs />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Txt x={60} y={84} size={52} anchor="start">The Logic Behind · chapter 2 cast</Txt>
        <Txt x={60} y={126} size={26} weight={500} anchor="start" fill={mix(C.inkNavy, C.slate, 0.4)}>True scale on one floor line · same rig, ink and light as the approved cast</Txt>
        <line x1={60} x2={1860} y1={FLOOR + 10} y2={FLOOR + 10} stroke={mix(C.inkNavy, C.snow, 0.6)} strokeWidth={3} />
        <Person look={HOST} state={st(ACT.idle, 'happy')} x={220} feet={FLOOR} scale={S} />
        <Label x={220} y={FLOOR + 70} t="Host" sub="for scale" />
        <Person look={BANKER} state={st(BACT.beam, 'happy', {viseme: 'E'})} x={620} feet={FLOOR} scale={S} />
        <Label x={620} y={FLOOR + 70} t="The Banker" sub="“whoever keeps the notebook”" />
        <Person look={BANKER} state={st(BACT.hug, 'smug')} x={1000} feet={FLOOR} scale={S} />
        <NotebookClosed x={hb.x - 180} y={hb.y + 10} w={150} rot={-6} />
        <Label x={1000} y={FLOOR + 70} t="…keeps it close" sub="the chapter 6 payoff" />
        <Person look={SHOPKEEPER} state={st({...ACT.idle, headTilt: 4}, 'happy')} x={1360} feet={FLOOR} scale={S} />
        <Label x={1360} y={FLOOR + 70} t="Shopkeeper" sub="the corner shop" />
        {/* seen as in C2-17/18: a bust behind a desk */}
        <Silhouette x={1690} y={FLOOR - 440} s={0.68} shrug={1} />
        <Contact cx={1700} cy={FLOOR + 6} rx={200} o={0.25} />
        <g filter={`url(#${INK.L})`}>
          <rect x={1520} y={FLOOR - 250} width={360} height={30} rx={6} fill={WOOD_LT} />
          <rect x={1540} y={FLOOR - 222} width={22} height={226} fill={WOOD} />
          <rect x={1838} y={FLOOR - 222} width={22} height={226} fill={WOOD} />
        </g>
        <Label x={1700} y={FLOOR + 70} t="Satoshi" sub="nobody knows: a “?” for a face" />
      </svg>
      <Finish vignette={0.18} />
    </AbsoluteFill>
  );
};

// ---- LD-30 the chapter card (C2-02, 96.0 s) ---------------------------------------------------------
/** High-angle insert on the counter top: the bank card slapped down, the wallet beside it, the host's
 *  finger tapping in from above; the shop soft behind the counter's far edge. */
export const Ch2Card: React.FC = () => {
  const cam: Cam = {z: 1, fx: 960, fy: 540};
  const skin = skinTones[HOST.skin];
  const sleeve = OUTFITS[HOST.outfit].sleeve;
  return (
    <AbsoluteFill style={{background: SHOP_WALL}}>
      <InkDefs rim="#FFE9C2" />
      <Plane cam={cam} depth={0.6} blur={5}>
        <g transform="translate(0 -260)"><ShopBack /></g>
        <Person look={SHOPKEEPER} state={st({...ACT.idle, lookY: 0.6}, 'curious')} x={1460} feet={560} scale={0.9} />
      </Plane>
      <Plane cam={cam} depth={1}>
        {/* the counter top: wood, seen from above, far edge at y 250 */}
        <g filter={`url(#${INK.L})`}>
          <path d="M -200 250 L 2120 250 L 2120 1200 L -200 1200 Z" fill={WOOD_LT} />
        </g>
        <g stroke={mix(WOOD_LT, WOOD, 0.6)} strokeWidth={4} opacity={0.5} fill="none">
          {[330, 470, 640, 850, 1090].map((gy, i) => <path key={gy} d={`M -200 ${gy} Q 700 ${gy - 20 + i * 6} 2120 ${gy + 10}`} />)}
        </g>
        {/* window light across the counter */}
        <path d="M -200 250 L 600 250 L 1300 1200 L -200 1200 Z" fill="#FFF3D6" opacity={0.2} />
        {/* the wallet (open, left) and a stray coin */}
        <Contact cx={340} cy={800} rx={250} o={0.3} />
        <g transform="translate(330 700) scale(1 0.82) rotate(-12)">
          <Wallet x={0} y={0} w={420} />
        </g>
        <Contact cx={1580} cy={880} rx={60} o={0.3} />
        <GoldCoin x={1580} y={860} r={46} tilt={1} />
        {/* the card, flat on the counter (slight perspective), with its shadow */}
        <ellipse cx={1010} cy={720} rx={470} ry={70} fill={C.deepInk} opacity={0.16} style={{filter: 'blur(18px)'}} />
        <g transform="translate(990 620) scale(1 0.9) skewX(-4)">
          <BankCard x={0} y={0} w={820} rot={-4} />
        </g>
        <Glint x={1330} y={420} s={0.9} o={0.9} />
      </Plane>
      {/* the host's finger taps the card from above the frame (soft: close to the lens) */}
      <Plane cam={cam} depth={1.2} blur={1.5}>
        <HandDown x={1260} y={250} s={0.95} skin={skin} sleeve={sleeve} rot={-16} />
      </Plane>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};

// ---- LD-31 the wallet and the moth (C2-01/03, 94–99 s) -------------------------------------------------
export const ShopWallet: React.FC = () => {
  const cam: Cam = {z: 1, fx: 960, fy: 540};
  const S = 1.42, HX = 640, HF = 1330;
  const w = holdAt(HX, HF, S);
  const WW = 165; // wallet width: palm-sized next to the rig's hands
  const wy = w.y - 6 * S - 0.325 * WW; // its bottom edge tucks just behind the tops of the fists
  const mouth = {x: w.x - 24, y: wy - 0.4 * WW};
  return (
    <AbsoluteFill style={{background: SHOP_WALL}}>
      <InkDefs rim="#FFE9C2" />
      <Plane cam={cam} depth={0.7} blur={2.6}>
        <ShopBack />
        <Person look={SHOPKEEPER} state={st({...ACT.idle, lookX: -0.8, lookY: 0.2, headTilt: 6}, 'curious')} x={1480} feet={820} scale={0.78} flip />
        <Counter top={668} x0={900} />
        {/* the till on the counter */}
        <g filter={`url(#${INK.L})`}>
          <path d="M 1660 668 L 1680 560 L 1900 560 L 1920 668 Z" fill={mix(C.slate, C.snow, 0.25)} />
          <rect x={1700} y={520} width={180} height={50} rx={8} fill={mix(C.slate, C.inkNavy, 0.2)} />
        </g>
        <Txt x={1790} y={556} size={30} fill="#7FF3E6">0.00</Txt>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Person look={HOST} state={st({...BACT.hold, lookX: 0.3, lookY: -0.1, headTilt: -4}, 'smug', {viseme: 'E'})} x={HX} feet={HF} scale={S} />
        {/* the wallet held open toward us: one lonely coin */}
        <Wallet x={w.x} y={wy} w={WW} open={1} />
      </Plane>
      {/* the moth, out of the wallet and up past the host's face */}
      <Plane cam={cam} depth={1.08} blur={0.4}>
        <path d={`M ${mouth.x} ${mouth.y} C ${mouth.x - 120} ${mouth.y - 40} ${mouth.x - 200} ${mouth.y - 200} ${mouth.x - 250} ${mouth.y - 380}`} stroke={C.inkNavy} strokeWidth={4} strokeDasharray="3 16" strokeLinecap="round" fill="none" opacity={0.45} />
        {/* a puff of dust from the wallet */}
        {[[-14, -6, 7], [12, -16, 5], [30, -4, 6], [2, -28, 4]].map(([dx, dy, r], i) => <circle key={i} cx={mouth.x + dx} cy={mouth.y + dy} r={r} fill={mix(C.slate, C.paperCream, 0.45)} opacity={0.75} />)}
        <Moth x={mouth.x - 270} y={mouth.y - 460} s={0.85} flap={1} rot={-14} />
      </Plane>
      <Finish vignette={0.32} />
    </AbsoluteFill>
  );
};
