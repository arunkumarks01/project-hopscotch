// Look-dev stills for chapter 2, part 2 (LD-32…LD-40), 2026-12-05. The new sets after the corner shop:
// the money jar, the vault, the Banker's desk and hall, the 2008 city, Satoshi's room, the rooftop map,
// the copy keys, the candy pile and the "everybody" reveal. Shot list: STORYBOARD.md, rows C2-06…C2-31.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HostLook} from '../character/Host';
import {ACT, HOST, MIA, SAM, st} from './cast';
import {BACT, BANKER, CANDY, Counter, GoldCoin, holdAt, NotebookClosed, SHOP_WALL, ShopBack, SHOPKEEPER, Silhouette, Txt, WOOD, WOOD_LT} from './Chapter2';
import {Cam, Plane} from './Classroom';
import {C, Contact, Finish, INK, InkDefs, mix, rng, TLB_FONT} from './look';
import {BARBERS, FISHER, SHOEMAKER, YOU} from './Market';
import {Glint} from './Props';
import {DAD, ELDER, ELDER2, KID, MUM, NEIGHBOR, Person} from './Yap';

/** World → screen transform for a camera (same maths as Plane at depth 1). */
export const camG = (cam?: Cam) => (cam ? `translate(960 540) scale(${cam.z}) translate(${-cam.fx} ${-cam.fy})` : undefined);

export const GLOW = '#7FF3E6'; // the digital teal used on screens (the till, the hook's hologram)
export const STEEL = mix(C.slate, C.snow, 0.18);
export const STEEL_DK = mix(C.slate, C.deepInk, 0.45);
export const MARBLE = mix(C.paperCream, C.snow, 0.5);

/** Customers in the bank queue (new, background only). */
export const CUSTOMERS: HostLook[] = [
  {body: 'regular', head: 'oval', skin: 'tan', hair: 'long', hairColor: 'auburn', facialHair: 'none', glasses: 'none', outfit: 'sweater', outfitColor: mix(C.signalCoral, C.paperCream, 0.35)},
  {body: 'broad', head: 'round', skin: 'deep', hair: 'short', hairColor: 'black', facialHair: 'beard', glasses: 'square', outfit: 'tshirt', outfitColor: mix(C.insightTeal, C.inkNavy, 0.25)},
  {body: 'slim', head: 'oval', skin: 'porcelain', hair: 'bun', hairColor: 'blonde', facialHair: 'none', glasses: 'round', outfit: 'hoodie', outfitColor: mix(C.logicAmber, C.paperCream, 0.3)},
  {body: 'regular', head: 'square', skin: 'brown', hair: 'bald', hairColor: 'black', facialHair: 'mustache', glasses: 'none', outfit: 'suit', outfitColor: mix(C.slate, C.paperCream, 0.3)},
];

// ---- LD-32 the money jar (C2-06/07, 102–106.7 s) -----------------------------------------------------------
/** A tall glass jar of "ALL THE MONEY" standing on the UK. Notes and coins fill only the bottom 3%; glowing
 *  digits fill the rest from the bottom up (`fill` = how far, 0..1). Deep space behind, as on every globe shot. */
export const MoneyJar: React.FC<{fill?: number; layer?: number; label?: number; rise?: number; cam?: Cam; children?: React.ReactNode}> = ({fill = 0.66, layer: pour = 1, label = 1, rise = 1, cam, children}) => {
  const JX = 960, TOP = 150, BOT = 985, W = 620;
  const L = JX - W / 2, R = JX + W / 2;
  const IN = {l: L + 26, r: R - 26, top: TOP + 96, bot: BOT - 26};
  const H = IN.bot - IN.top;
  const layer = H * 0.03;
  const dTop = IN.bot - layer - (H - layer) * fill;
  const r = rng(32);
  const cols = 15, rowH = 42;
  const rows = fill <= 0 ? 0 : Math.ceil((IN.bot - layer - dTop) / rowH);
  const jar = `M ${L + 40} ${TOP + 70} Q ${L} ${TOP + 90} ${L} ${TOP + 160} L ${L} ${BOT - 50} Q ${L} ${BOT} ${L + 50} ${BOT} L ${R - 50} ${BOT} Q ${R} ${BOT} ${R} ${BOT - 50} L ${R} ${TOP + 160} Q ${R} ${TOP + 90} ${R - 40} ${TOP + 70} Z`;
  return (
    <AbsoluteFill style={{background: C.deepInk}}>
      <InkDefs rim="#BFF7EF" />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={camG(cam)}>
        {/* stars */}
        {Array.from({length: 90}, (_, i) => <circle key={i} cx={r() * 1920} cy={r() * 760} r={0.8 + r() * 1.8} fill={C.snow} opacity={0.25 + r() * 0.5} />)}
        {/* the top of the globe: the UK under the jar (we dived in at the pin) */}
        <circle cx={960} cy={3300} r={2420} fill={mix(C.insightTeal, C.inkNavy, 0.35)} />
        <circle cx={960} cy={3300} r={2420} fill="none" stroke="#9FE7F5" strokeWidth={26} opacity={0.18} style={{filter: 'blur(14px)'}} />
        <path d="M 640 930 Q 700 880 790 890 Q 860 870 960 892 Q 1080 876 1180 896 Q 1270 900 1310 940 L 1330 1080 L 600 1080 Z" fill={mix('#8DBF7A', C.paperCream, 0.15)} />
        <path d="M 1420 960 Q 1480 930 1560 950 Q 1600 990 1560 1080 L 1400 1080 Z" fill={mix('#8DBF7A', C.paperCream, 0.15)} opacity={0.9} />
        {/* the jar's glow on the ground */}
        <ellipse cx={JX} cy={BOT + 6} rx={420} ry={44} fill={GLOW} opacity={0.18} style={{filter: 'blur(20px)'}} />
        <Contact cx={JX} cy={BOT + 4} rx={340} o={0.45} />
        {/* the 97%: glowing digits, rows from the bottom up, the top row ragged */}
        <g filter="url(#tlb-glow)">
          {Array.from({length: rows}, (_, row) =>
            Array.from({length: cols}, (_, c) => {
              const y = IN.bot - layer - 30 - row * rowH;
              const top = row === rows - 1;
              if (top && r() < 0.45) return null;
              const x = IN.l + 24 + c * ((IN.r - IN.l - 48) / (cols - 1)) + (r() - 0.5) * 8;
              return <text key={`${row}-${c}`} x={x} y={y} fontFamily="Menlo, monospace" fontWeight={700} fontSize={34} textAnchor="middle" fill={GLOW} opacity={0.55 + r() * 0.45}>{Math.floor(r() * 10)}</text>;
            }),
          )}
        </g>
        {/* a few digits still rising toward the lid */}
        {rise > 0 && [[0.2, 50, 0.8], [0.45, 120, 0.6], [0.7, 80, 0.7], [0.85, 170, 0.45], [0.33, 210, 0.35]].map(([fx, dy, o], i) => (
          <text key={i} x={IN.l + fx * (IN.r - IN.l)} y={dTop - dy} fontFamily="Menlo, monospace" fontWeight={700} fontSize={34} textAnchor="middle" fill={GLOW} opacity={o * rise} filter="url(#tlb-glow)">{(i * 7 + 3) % 10}</text>
        ))}
        {/* the 3%: banknotes and coins in one thin layer */}
        {[0, 1].map((pass) => Array.from({length: 22}, (_, i) => {
          const x = IN.l + 14 + i * ((IN.r - IN.l - 28) / 21);
          const note = i % 3 !== 1;
          if (note !== (pass === 0) || (i + 0.5) / 22 > pour) return null;
          return note ? (
            <rect key={i} x={x - 26} y={IN.bot - layer - 4 + (i % 2) * 6} width={56} height={layer + 2} rx={3} fill={mix('#8FC79A', C.paperCream, 0.25)} stroke={mix('#5E9C6B', C.inkNavy, 0.2)} strokeWidth={2} transform={`rotate(${(i % 5) * 4 - 8} ${x} ${IN.bot - layer / 2})`} />
          ) : (
            <circle key={i} cx={x} cy={IN.bot - layer * 0.55} r={layer * 0.62} fill={C.logicAmber} stroke={mix(C.logicAmber, C.inkNavy, 0.35)} strokeWidth={2} />
          );
        }))}
        {/* glass: faint body, rim light on the left, a long highlight */}
        <path d={jar} fill={C.snow} opacity={0.06} />
        <path d={jar} fill="none" stroke={mix(C.snow, GLOW, 0.3)} strokeWidth={7} opacity={0.75} />
        <rect x={L + 34} y={TOP + 190} width={18} height={BOT - TOP - 300} rx={9} fill={C.snow} opacity={0.35} />
        <rect x={R - 70} y={TOP + 230} width={8} height={BOT - TOP - 420} rx={4} fill={C.snow} opacity={0.2} />
        {/* lid */}
        <g filter={`url(#${INK.L})`}>
          <rect x={L + 30} y={TOP} width={W - 60} height={76} rx={16} fill={mix(C.logicAmber, C.signalCoral, 0.25)} />
        </g>
        {Array.from({length: 13}, (_, i) => <line key={i} x1={L + 70 + i * 40} x2={L + 70 + i * 40} y1={TOP + 10} y2={TOP + 66} stroke={mix(C.logicAmber, C.inkNavy, 0.35)} strokeWidth={4} opacity={0.5} />)}
        {/* the label hanging from the lid */}
        <path d={`M ${R - 70} ${TOP + 70} Q ${R + 10} ${TOP + 150} ${R + 60} ${TOP + 190}`} stroke={C.paperCream} strokeWidth={4} fill="none" />
        <g transform={`translate(${R + 140} ${TOP + 250}) rotate(8)`}>
          <g filter={`url(#${INK.L})`}>
            <path d="M -140 -70 L 120 -70 L 160 0 L 120 70 L -140 70 Z" fill={C.paperCream} />
          </g>
          <circle cx={128} cy={0} r={9} fill={C.deepInk} />
          <Txt x={-10} y={-8} size={44}>ALL THE</Txt>
          <Txt x={-10} y={42} size={44}>MONEY</Txt>
        </g>
        {/* the etched 3% line and its call-out */}
        <g opacity={label}>
        <line x1={IN.l} x2={IN.r} y1={IN.bot - layer - 8} y2={IN.bot - layer - 8} stroke={C.snow} strokeWidth={4} strokeDasharray="14 10" opacity={0.9} />
        <path d={`M ${R + 8} ${IN.bot - layer - 8} L ${R + 90} ${IN.bot - layer - 8}`} stroke={C.snow} strokeWidth={5} strokeLinecap="round" />
        <Txt x={R + 104} y={IN.bot - layer + 18} size={84} anchor="start" fill={C.logicAmber}>3%</Txt>
        <Txt x={R + 108} y={IN.bot - layer + 62} size={30} anchor="start" weight={600} fill={C.paperCream}>notes + coins</Txt>
        </g>
        {/* the pin it replaced, small, at the jar's foot */}
        <g transform={`translate(${L - 110} ${BOT - 8})`}>
          <path d="M 0 0 C -24 -40 -30 -56 -30 -72 A 30 30 0 1 1 30 -72 C 30 -56 24 -40 0 0 Z" fill={C.signalCoral} stroke={C.inkNavy} strokeWidth={5} />
          <circle cx={0} cy={-72} r={11} fill={C.snow} />
          <Txt x={0} y={44} size={34} fill={C.paperCream}>UK</Txt>
        </g>
        {children}
        </g>
      </svg>
      <Finish vignette={0.4} />
    </AbsoluteFill>
  );
};

// ---- LD-33 the vault (C2-08, 106.7–108.8 s) -----------------------------------------------------------------
/** Through the open round door into an enormous, empty vault: one small laptop on a stool under one light.
 *  The digits stream in past the door. */
export const Vault: React.FC<{door?: number; stream?: number; cam?: Cam}> = ({door = 1, stream = 1, cam}) => {
  const cx = 900, cy = 560, R = 430;
  const VP = {x: cx, y: 590};
  const back = {l: 790, r: 1010, t: 470, b: 640};
  const boxes = (side: -1 | 1) => {
    // deposit-box grid on a side wall, converging to the vanishing point
    const x0 = side < 0 ? cx - R - 40 : cx + R + 40;
    const x1 = side < 0 ? back.l : back.r;
    const lines = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const ty = (y: number) => y + (VP.y - y) * 0;
      const yA = 60 + t * (1000 - 60), yB = back.t + t * (back.b - back.t);
      lines.push(<line key={`h${i}`} x1={x0} y1={ty(yA)} x2={x1} y2={yB} />);
    }
    for (let j = 0; j <= 6; j++) {
      const t = Math.pow(j / 6, 1.7);
      const x = x0 + (x1 - x0) * t;
      const yT = 60 + (back.t - 60) * t, yBm = 1000 + (back.b - 1000) * t;
      lines.push(<line key={`v${j}`} x1={x} y1={yT} x2={x} y2={yBm} />);
    }
    return <g stroke={mix(STEEL, C.inkNavy, 0.3)} strokeWidth={3} opacity={0.5}>{lines}</g>;
  };
  return (
    <AbsoluteFill style={{background: C.deepInk}}>
      <InkDefs rim="#DDEBF2" />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={camG(cam)}>
        <defs>
          <clipPath id="vault-hole"><circle cx={cx} cy={cy} r={R} /></clipPath>
          <radialGradient id="vault-pool" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#FFF1CF" stopOpacity={0.55} />
            <stop offset="1" stopColor="#FFF1CF" stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* inside: ceiling, side walls, floor, the far wall */}
        <g clipPath="url(#vault-hole)">
          <rect x={0} y={0} width={1920} height={1080} fill={mix(STEEL, C.deepInk, 0.25)} />
          <path d={`M 0 1080 L ${back.l} ${back.b} L ${back.r} ${back.b} L 1920 1080 Z`} fill={mix(STEEL, C.paperCream, 0.15)} />
          <path d={`M 0 0 L ${back.l} ${back.t} L ${back.r} ${back.t} L 1920 0 Z`} fill={mix(STEEL, C.deepInk, 0.45)} />
          {boxes(-1)}
          {boxes(1)}
          <rect x={back.l} y={back.t} width={back.r - back.l} height={back.b - back.t} fill={mix(STEEL, C.deepInk, 0.15)} />
          {/* floor tiles converging */}
          <g stroke={mix(STEEL, C.inkNavy, 0.25)} strokeWidth={3} opacity={0.35}>
            {[-3, -2, -1, 0, 1, 2, 3].map((k) => <line key={k} x1={VP.x + k * 400} y1={1080} x2={back.l + (back.r - back.l) * (0.5 + k / 8)} y2={back.b} />)}
            {[0.15, 0.35, 0.6].map((t) => <line key={t} x1={0} x2={1920} y1={back.b + (1080 - back.b) * t} y2={back.b + (1080 - back.b) * t} />)}
          </g>
          {/* one light from the ceiling: a cone and a pool on the floor */}
          <path d={`M ${VP.x - 18} ${back.t + 6} L ${VP.x - 120} 700 L ${VP.x + 120} 700 L ${VP.x + 18} ${back.t + 6} Z`} fill="#FFF1CF" opacity={0.12} />
          <ellipse cx={VP.x} cy={690} rx={170} ry={34} fill="url(#vault-pool)" />
          {/* the stool and the laptop: tiny */}
          <g transform={`translate(${VP.x} 686)`}>
            <Contact cx={0} cy={2} rx={34} o={0.4} />
            <g stroke={mix(WOOD, C.inkNavy, 0.2)} strokeWidth={5} strokeLinecap="round">
              <line x1={-18} y1={0} x2={-12} y2={-44} />
              <line x1={18} y1={0} x2={12} y2={-44} />
              <line x1={-14} y1={-18} x2={14} y2={-18} strokeWidth={3} />
            </g>
            <rect x={-24} y={-52} width={48} height={9} rx={4} fill={WOOD_LT} stroke={C.inkNavy} strokeWidth={2} />
            <path d="M -20 -54 L 20 -54 L 16 -58 L -16 -58 Z" fill={STEEL} stroke={C.inkNavy} strokeWidth={2} />
            <rect x={-15} y={-84} width={30} height={26} rx={3} fill={C.deepInk} stroke={C.inkNavy} strokeWidth={2} />
            <rect x={-12} y={-81} width={24} height={20} rx={2} fill={GLOW} opacity={0.85} />
            <ellipse cx={0} cy={-70} rx={40} ry={26} fill={GLOW} opacity={0.18} style={{filter: 'blur(6px)'}} />
          </g>
        </g>
        {/* the vault wall around the hole: thick steel ring with bolts */}
        <path d={`M 0 0 L 1920 0 L 1920 1080 L 0 1080 Z M ${cx - R} ${cy} A ${R} ${R} 0 1 0 ${cx + R} ${cy} A ${R} ${R} 0 1 0 ${cx - R} ${cy} Z`} fill={mix(STEEL, C.paperCream, 0.12)} fillRule="evenodd" />
        <circle cx={cx} cy={cy} r={R + 46} fill="none" stroke={mix(STEEL, C.snow, 0.3)} strokeWidth={60} filter={`url(#${INK.L})`} />
        <circle cx={cx} cy={cy} r={R + 4} fill="none" stroke={STEEL_DK} strokeWidth={10} />
        {Array.from({length: 24}, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <circle key={i} cx={cx + Math.cos(a) * (R + 46)} cy={cy + Math.sin(a) * (R + 46)} r={9} fill={STEEL_DK} />;
        })}
        {/* the door, swung open toward us on the right: a thick disc seen nearly edge-on */}
        <g transform={`translate(${cx + (R + 250) * door} ${cy}) scale(${(R + 40) / 150 + (1 - (R + 40) / 150) * door} 1)`}>
          <ellipse cx={-46} cy={0} rx={150} ry={R + 40} fill={STEEL_DK} />
          <g filter={`url(#${INK.R})`}>
            <ellipse cx={0} cy={0} rx={150} ry={R + 40} fill={mix(STEEL, C.snow, 0.22)} />
          </g>
          <ellipse cx={8} cy={0} rx={110} ry={R - 30} fill="none" stroke={mix(STEEL, C.inkNavy, 0.25)} strokeWidth={10} />
          {/* the spoked wheel */}
          <g stroke={mix(C.logicAmber, C.inkNavy, 0.2)} strokeWidth={14} strokeLinecap="round">
            {[0, 60, 120].map((a) => {
              const rad = (a * Math.PI) / 180;
              return <line key={a} x1={-Math.cos(rad) * 42} y1={-Math.sin(rad) * 150} x2={Math.cos(rad) * 42} y2={Math.sin(rad) * 150} />;
            })}
          </g>
          <ellipse cx={0} cy={0} rx={22} ry={60} fill={C.logicAmber} stroke={C.inkNavy} strokeWidth={4} />
          {/* locking bolts sticking out of the door's edge */}
          {[-0.75, -0.4, 0, 0.4, 0.75].map((t) => <rect key={t} x={-176} y={t * (R + 20) - 14} width={50} height={28} rx={8} fill={mix(STEEL, C.snow, 0.35)} stroke={C.inkNavy} strokeWidth={3} />)}
        </g>
        {/* the digits streaming in past the door, toward the laptop */}
        <g filter="url(#tlb-glow)">
          {Array.from({length: 26}, (_, i) => {
            const t = i / 25;
            if (t > stream) return null;
            const x = 80 + t * (cx - 60) + Math.sin(t * 9) * 16;
            const y = 210 + Math.pow(t, 1.4) * (600 - 210) - Math.sin(t * Math.PI) * 120;
            const size = 62 - t * 44;
            return <text key={i} x={x} y={y} fontFamily="Menlo, monospace" fontWeight={700} fontSize={size} textAnchor="middle" fill={GLOW} opacity={0.95 - t * 0.5}>{(i * 7 + 1) % 10}</text>;
          })}
        </g>
        </g>
      </svg>
      <Finish vignette={0.45} />
    </AbsoluteFill>
  );
};

// ---- the bank hall + the Banker's desk (C2-10…12, C2-27…29, C2-31) --------------------------------------------
/** Back of the bank hall: marble wall, pilasters, tall arched windows (cool daylight from the left). */
export const HallBack: React.FC<{calendar?: string | null}> = ({calendar = '2008'}) => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1800} fill={MARBLE} />
    <rect x={-400} y={760} width={2720} height={700} fill={mix(MARBLE, C.slate, 0.22)} />
    {/* floor tiles */}
    <g stroke={mix(MARBLE, C.slate, 0.4)} strokeWidth={3} opacity={0.5}>
      {[800, 860, 940, 1040].map((y) => <line key={y} x1={-400} x2={2320} y1={y} y2={y} />)}
      {Array.from({length: 13}, (_, i) => <line key={i} x1={-200 + i * 200} y1={760} x2={-500 + i * 250} y2={1100} />)}
    </g>
    {/* arched windows and pilasters */}
    {[-60, 520, 1100, 1680].map((x, i) => (
      <g key={x}>
        <g filter={`url(#${INK.L}-thin)`}>
          <path d={`M ${x} 640 L ${x} 220 A 120 120 0 0 1 ${x + 240} 220 L ${x + 240} 640 Z`} fill={mix('#CFE6F0', C.snow, 0.35)} />
        </g>
        <path d={`M ${x + 120} 100 L ${x + 120} 640 M ${x} 360 L ${x + 240} 360`} stroke={C.snow} strokeWidth={10} />
        {i < 3 && (
          <g filter={`url(#${INK.L}-thin)`}>
            <rect x={x + 300} y={60} width={80} height={700} fill={mix(MARBLE, C.logicAmber, 0.08)} />
            <rect x={x + 284} y={40} width={112} height={36} fill={mix(MARBLE, C.logicAmber, 0.12)} />
            <rect x={x + 284} y={736} width={112} height={30} fill={mix(MARBLE, C.logicAmber, 0.12)} />
          </g>
        )}
      </g>
    ))}
    {/* daylight shafts from the windows */}
    <path d="M 60 220 L 420 220 L 900 900 L 300 900 Z" fill="#FFF6DD" opacity={0.18} />
    <path d="M 640 220 L 1000 220 L 1480 900 L 880 900 Z" fill="#FFF6DD" opacity={0.12} />
    {/* the wall calendar (C2-12) */}
    {calendar && (
      <g transform="translate(1470 150)">
        <g filter={`url(#${INK.L})`}>
          <rect x={0} y={0} width={260} height={300} rx={10} fill={C.snow} />
          <rect x={0} y={0} width={260} height={74} rx={10} fill={C.signalCoral} />
        </g>
        <circle cx={70} cy={10} r={9} fill={C.inkNavy} />
        <circle cx={190} cy={10} r={9} fill={C.inkNavy} />
        <Txt x={130} y={56} size={36} fill={C.snow}>YEAR</Txt>
        <Txt x={130} y={220} size={86} fill={C.inkNavy}>{calendar}</Txt>
        {/* torn-off stubs of the earlier pages */}
        <path d="M 6 74 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8" stroke={mix(C.snow, C.slate, 0.3)} strokeWidth={3} fill="none" />
      </g>
    )}
  </g>
);

/** The bank's notebook, open: the signature Notebook's cover and pages, but a plain ledger of names and
 *  amounts (no fingerprints or chain yet: those arrive in chapter 3). */
export const Ledger: React.FC<{x: number; y: number; w: number; rows?: [string, string][]; tick?: number; rot?: number}> = ({x, y, w, rows = [['SAM', '12'], ['MIA', '30'], ['YOU', '5'], ['TOM', '24'], ['BOB', '61'], ['ANA', '18']], tick = -1, rot = 0}) => {
  const k = w / 600;
  const page = (side: -1 | 1) => {
    const px = side < 0 ? -290 : 10;
    const mine = side < 0 ? rows.slice(0, 3) : rows.slice(3, 6);
    return (
      <g>
        <path d={side < 0 ? 'M -290 -170 Q -150 -196 -6 -176 L -6 196 Q -150 176 -290 196 Z' : 'M 6 -176 Q 150 -196 290 -170 L 290 196 Q 150 176 6 196 Z'} fill={C.snow} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={px + 24} x2={px + 256} y1={-58 + i * 92} y2={-58 + i * 92} stroke={C.slate} strokeWidth={3} opacity={0.3} />)}
        {mine.map(([name, amt], i) => {
          const row = side < 0 ? i : i + 3;
          return (
            <g key={name}>
              <text x={px + 30} y={-82 + i * 92 + 60} fontFamily={TLB_FONT} fontWeight={800} fontSize={44} fill={C.inkNavy}>{name}</text>
              <text x={px + 252} y={-82 + i * 92 + 60} fontFamily={TLB_FONT} fontWeight={800} fontSize={44} fill={row === tick ? C.signalCoral : mix(C.logicAmber, C.inkNavy, 0.25)} textAnchor="end">{amt}</text>
            </g>
          );
        })}
        <rect x={px + 30} y={-160} width={110} height={26} rx={7} fill={C.inkNavy} />
        <text x={px + 85} y={-141} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={800} fontSize={18} fill={C.snow}>{side < 0 ? 'WHO' : 'OWNS'}</text>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <g filter={`url(#${INK.L})`}>
        <path d="M -306 -176 Q -150 -204 0 -184 Q 150 -204 306 -176 L 306 212 Q 150 192 0 212 Q -150 192 -306 212 Z" fill={C.insightTeal} />
        <path d="M -298 -172 L -298 204 Q -150 186 0 204 Q 150 186 298 204 L 298 -172 Z" fill={mix(C.paperCream, C.logicAmber, 0.2)} />
        {page(-1)}
        {page(1)}
      </g>
      <rect x={-14} y={-180} width={28} height={378} fill={C.inkNavy} opacity={0.12} style={{filter: 'blur(5px)'}} />
    </g>
  );
};

/** The Banker's big desk (front panel toward us). */
export const Desk: React.FC<{x: number; top: number; w: number}> = ({x, top, w}) => (
  <g>
    <g filter={`url(#${INK.L})`}>
      <rect x={x - w / 2 - 20} y={top} width={w + 40} height={34} rx={8} fill={mix(WOOD, C.signalCoral, 0.12)} />
      <rect x={x - w / 2} y={top + 30} width={w} height={600} fill={mix(WOOD, C.inkNavy, 0.12)} />
    </g>
    {[-1, 0, 1].map((i) => <rect key={i} x={x + i * (w / 3) - w / 6 + 24} y={top + 70} width={w / 3 - 48} height={200} rx={10} fill="none" stroke={mix(WOOD, C.inkNavy, 0.4)} strokeWidth={6} />)}
    {/* the brass name plate */}
    <rect x={x - 150} y={top + 120} width={300} height={70} rx={8} fill={C.logicAmber} stroke={mix(C.logicAmber, C.inkNavy, 0.4)} strokeWidth={4} />
    <Txt x={x} y={top + 170} size={40} fill={mix(C.logicAmber, C.inkNavy, 0.7)} spacing={4}>THE BANK</Txt>
  </g>
);

/** Brass queue posts with a velvet rope. */
export const QueueRope: React.FC<{x0: number; x1: number; y: number; n: number}> = ({x0, x1, y, n}) => {
  const xs = Array.from({length: n}, (_, i) => x0 + (i * (x1 - x0)) / (n - 1));
  return (
    <g>
      {xs.slice(0, -1).map((x, i) => <path key={i} d={`M ${x} ${y - 150} Q ${(x + xs[i + 1]) / 2} ${y - 90} ${xs[i + 1]} ${y - 150}`} stroke={mix(C.signalCoral, C.inkNavy, 0.3)} strokeWidth={14} fill="none" />)}
      {xs.map((x) => (
        <g key={x} filter={`url(#${INK.L}-thin)`}>
          <rect x={x - 8} y={y - 160} width={16} height={160} fill={C.logicAmber} />
          <circle cx={x} cy={y - 166} r={14} fill={C.logicAmber} />
          <ellipse cx={x} cy={y} rx={34} ry={10} fill={mix(C.logicAmber, C.inkNavy, 0.3)} />
        </g>
      ))}
    </g>
  );
};

/** The pen tucked behind the Banker's ear. */
export const EarPen: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) rotate(-62) scale(${s})`}>
    <rect x={-70} y={-8} width={140} height={16} rx={8} fill={mix(C.inkNavy, C.slate, 0.2)} stroke={C.inkNavy} strokeWidth={3} />
    <path d="M 70 -8 L 96 0 L 70 8 Z" fill={C.logicAmber} stroke={C.inkNavy} strokeWidth={3} />
  </g>
);

/** LD-34: the Banker at his desk, the Notebook of who owns what, a queue watching, the calendar on "2008". */
export const BankerDesk: React.FC = () => {
  const cam: Cam = {z: 1, fx: 960, fy: 540};
  const BX = 1210, BF = 1120, BS = 1.16;
  return (
    <AbsoluteFill style={{background: MARBLE}}>
      <InkDefs rim="#E9F2FF" />
      <Plane cam={cam} depth={0.6} blur={3}>
        <HallBack />
      </Plane>
      <Plane cam={cam} depth={0.85} blur={1.4}>
        <QueueRope x0={-40} x1={640} y={930} n={4} />
        {CUSTOMERS.map((look, i) => (
          <Person key={i} look={look} state={st({...ACT.idle, lookX: 0.8, headTilt: i % 2 ? 4 : -3}, i === 1 ? 'concerned' : 'curious')} x={40 + i * 170} feet={950 - i * 4} scale={0.72} />
        ))}
      </Plane>
      <Plane cam={cam} depth={1}>
        <Person look={BANKER} state={st(BACT.beam, 'happy', {viseme: 'E'})} x={BX} feet={BF} scale={BS} />
        <EarPen x={BX + 86 * BS} y={BF - 575 * BS} s={0.7} />
        <Desk x={BX - 60} top={850} w={980} />
        {/* the Notebook, open on a book stand on the desk, facing us */}
        <g filter={`url(#${INK.L}-thin)`}>
          <path d={`M ${BX - 460} 856 L ${BX - 420} 760 L ${BX - 140} 760 L ${BX - 100} 856 Z`} fill={mix(WOOD, C.inkNavy, 0.3)} />
        </g>
        <Ledger x={BX - 330} y={640} w={500} tick={1} rot={-3} />
        <Glint x={BX - 120} y={460} s={0.7} o={0.85} />
      </Plane>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};

// ---- LD-35 the 2008 city at dusk (C2-13/14) ---------------------------------------------------------------
/** A classical bank: steps, columns, a pediment with BANK on the frieze. `wobble` skews it like jelly;
 *  `buckle` bends the columns. */
export const BankBuilding: React.FC<{x: number; base: number; w: number; h: number; wobble?: number; buckle?: number; tone?: string; papers?: number}> = ({x, base, w, h, wobble = 0, buckle = 0, tone = MARBLE, papers = 0}) => {
  const n = 5;
  const top = base - h;
  const colTop = top + 70, colBot = base - 54;
  const cols = Array.from({length: n}, (_, i) => x - w / 2 + 40 + (i * (w - 80)) / (n - 1));
  return (
    <g transform={`translate(${x} ${base}) skewX(${wobble}) translate(${-x} ${-base})`}>
      <g filter={`url(#${INK.L})`}>
        <path d={`M ${x - w / 2 - 20} ${top + 2} L ${x} ${top - h * 0.24} L ${x + w / 2 + 20} ${top + 2} Z`} fill={mix(tone, C.slate, 0.12)} />
        <rect x={x - w / 2 - 20} y={top} width={w + 40} height={70} fill={tone} />
        <rect x={x - w / 2} y={colTop} width={w} height={colBot - colTop} fill={mix(tone, C.inkNavy, 0.42)} />
        {[0, 1, 2].map((i) => <rect key={i} x={x - w / 2 - 20 - i * 18} y={base - 54 + i * 18} width={w + 40 + i * 36} height={18} fill={mix(tone, C.slate, 0.08 + i * 0.06)} />)}
      </g>
      <Txt x={x} y={top + 50} size={40} fill={mix(tone, C.inkNavy, 0.75)} spacing={6}>BANK</Txt>
      {/* lit doorway */}
      <path d={`M ${x - 34} ${colBot} L ${x - 34} ${colBot - 110} A 34 34 0 0 1 ${x + 34} ${colBot - 110} L ${x + 34} ${colBot} Z`} fill="#FFD98A" opacity={0.85} />
      {cols.map((cx, i) => {
        const bend = buckle * (i % 2 ? -1 : 1) * (26 + i * 4);
        return <path key={cx} d={`M ${cx} ${colTop} Q ${cx + bend} ${(colTop + colBot) / 2} ${cx} ${colBot}`} stroke={tone} strokeWidth={30} fill="none" strokeLinecap="butt" filter={`url(#${INK.L}-thin)`} />;
      })}
      {papers > 0 && [[-0.3, -0.1, 30], [0.25, -0.25, -20], [0.1, 0.1, 50], [-0.15, -0.4, -40], [0.4, -0.5, 15]].map(([dx, dy, rr], i) => (
        <g key={i} transform={`translate(${x + dx * w * 1.4 * papers} ${top + 120 + (dy * h - 120) * papers}) rotate(${rr * papers})`} filter={`url(#${INK.L}-thin)`}>
          <rect x={-22} y={-28} width={44} height={56} fill={C.snow} />
        </g>
      ))}
    </g>
  );
};

/** The life ring (coral and white segments) with its rope. */
export const LifeRing: React.FC<{x: number; y: number; r: number; rot?: number; ky?: number; half?: 'back' | 'front'; id?: string}> = ({x, y, r, rot = 0, ky = 1, half, id = 'ring-half'}) => {
  const c = 2 * Math.PI * r;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${ky})`} clipPath={half ? `url(#${id}-${half})` : undefined}>
      {half && (
        <defs>
          <clipPath id={`${id}-${half}`}><rect x={-r * 2} y={half === 'back' ? -r * 2 : 0} width={r * 4} height={r * 2} /></clipPath>
        </defs>
      )}
      <g filter={`url(#${INK.L})`}>
        <circle r={r} fill="none" stroke={C.snow} strokeWidth={r * 0.5} />
      </g>
      <circle r={r} fill="none" stroke={C.signalCoral} strokeWidth={r * 0.5} strokeDasharray={`${c / 8} ${c / 8}`} />
      <circle r={r} fill="none" stroke={mix(C.paperCream, C.slate, 0.3)} strokeWidth={6} strokeDasharray="18 14" opacity={0.8} />
    </g>
  );
};

export type CityProps = {
  cam?: Cam; tilt?: number; wob?: [number, number, number]; buckle?: number; papers?: number; litter?: number; lines?: number;
  ring?: {x: number; y: number; r: number; rot: number; land: number} | null; rope?: number; throwArm?: number;
  page?: {x: number; y: number; rot: number; s: number} | null;
};
/** Where the ring sits once it has landed around the middle bank. */
export const RING_LANDED = {x: 1230, y: 600, r: 250, ky: 0.28};
export const City2008: React.FC<CityProps> = ({cam, tilt = -4, wob = [-5, 9, -7], buckle = 1, papers = 1, litter = 1, lines = 1, ring = {x: 1010, y: 380, r: 88, rot: -20, land: 0}, rope = 1, throwArm = 1, page = {x: 1540, y: 190, rot: 18, s: 1}}) => {
  const r = rng(35);
  const L = ring ? ring.land : 0;
  const rg = ring && {x: ring.x + (RING_LANDED.x - ring.x) * L, y: ring.y + (RING_LANDED.y - ring.y) * L, r: ring.r + (RING_LANDED.r - ring.r) * L, rot: ring.rot * (1 - L), ky: 1 + (RING_LANDED.ky - 1) * L};
  return (
    <AbsoluteFill style={{background: '#2A2348'}}>
      <InkDefs rim="#FFC98A" shadow={C.deepInk} />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <defs>
          <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2A2348" />
            <stop offset="0.5" stopColor="#8A4A6A" />
            <stop offset="0.8" stopColor={mix(C.signalCoral, C.logicAmber, 0.5)} />
            <stop offset="1" stopColor={mix(C.logicAmber, C.paperCream, 0.3)} />
          </linearGradient>
        </defs>
        {/* Dutch tilt: the world leans */}
        <g transform={camG(cam)}>
        <g transform={`rotate(${tilt} 960 540) translate(960 400) scale(1.2) translate(-960 -400)`}>
          <rect x={-300} y={-300} width={2520} height={1200} fill="url(#dusk)" />
          {Array.from({length: 40}, (_, i) => <circle key={i} cx={r() * 1920} cy={r() * 300 - 100} r={1 + r() * 1.4} fill={C.snow} opacity={0.5} />)}
          {/* far skyline with lit windows */}
          {Array.from({length: 16}, (_, i) => {
            const w = 90 + r() * 70, h = 160 + r() * 260, x = -200 + i * 150;
            return (
              <g key={i}>
                <rect x={x} y={760 - h} width={w} height={h + 60} fill={mix('#3A2E55', C.deepInk, 0.2)} />
                {Array.from({length: 6}, (_, j) => r() < 0.5 && <rect key={j} x={x + 14 + (j % 3) * 26} y={760 - h + 24 + Math.floor(j / 3) * 40} width={12} height={18} fill="#FFD98A" opacity={0.7} />)}
              </g>
            );
          })}
          {/* street */}
          <rect x={-300} y={800} width={2520} height={500} fill={mix('#4A3C5E', C.slate, 0.3)} />
          <rect x={-300} y={800} width={2520} height={20} fill={mix('#6A5A7A', C.paperCream, 0.2)} />
          {/* the government building with its dome, helpers on the steps */}
          <g filter={`url(#${INK.L})`}>
            <path d="M 60 470 A 190 150 0 0 1 440 470 Z" fill={mix(C.insightTeal, C.paperCream, 0.25)} />
            <rect x={240} y={270} width={20} height={60} fill={C.paperCream} />
            <rect x={0} y={470} width={500} height={300} fill={mix(MARBLE, '#B9A8C9', 0.35)} />
            {[0, 1, 2].map((i) => <rect key={i} x={-20 - i * 24} y={770 + i * 16} width={540 + i * 48} height={16} fill={mix(MARBLE, '#B9A8C9', 0.3 + i * 0.08)} />)}
          </g>
          {[60, 140, 220, 280, 360, 440].map((x) => <rect key={x} x={x - 12} y={500} width={24} height={270} fill={mix(MARBLE, '#B9A8C9', 0.15)} />)}
          {/* the helpers, one mid-throw */}
          <Person look={NEIGHBOR} state={st({...ACT.idle, armR: {upper: 10 + 140 * throwArm, fore: 20 * throwArm, hand: 'open'}, lookX: 1, lookY: -0.6}, 'surprised')} x={460} feet={818} scale={0.3} />
          <Person look={ELDER2} state={st({...ACT.idle, lookX: 1, lookY: -0.4}, 'concerned')} x={400} feet={830} scale={0.28} />
          {/* the banks: the middle one buckling */}
          <BankBuilding x={760} base={810} w={360} h={330} wobble={wob[0]} tone={mix(MARBLE, '#C9B8D6', 0.3)} />
          {rg && L > 0.5 && <LifeRing x={rg.x} y={rg.y} r={rg.r} rot={rg.rot} ky={rg.ky} half="back" id="city-ring" />}
          <BankBuilding x={1230} base={812} w={420} h={400} wobble={wob[1]} buckle={buckle} papers={papers} tone={mix(MARBLE, '#D8C3C9', 0.25)} />
          {rg && L > 0.5 && <LifeRing x={rg.x} y={rg.y} r={rg.r} rot={rg.rot} ky={rg.ky} half="front" id="city-ring" />}
          <BankBuilding x={1700} base={808} w={340} h={320} wobble={wob[2]} tone={mix(MARBLE, '#C9B8D6', 0.3)} />
          {/* wobble lines */}
          <g stroke={C.paperCream} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7 * lines}>
            <path d="M 990 520 q 16 20 0 40 q -16 20 0 40" />
            <path d="M 1475 500 q 16 20 0 40 q -16 20 0 40" />
          </g>
          {/* the life ring in flight, rope trailing back to the thrower */}
          {rg && rope > 0 && <path d={`M 470 640 Q ${(470 + rg.x) / 2 - 40} ${Math.min(640, rg.y) - 80} ${rg.x - rg.r * 0.57} ${rg.y - rg.r * 0.23 * rg.ky}`} stroke={mix(C.paperCream, C.logicAmber, 0.2)} strokeWidth={6} fill="none" opacity={rope} />}
          {rg && L <= 0.5 && <LifeRing x={rg.x} y={rg.y} r={rg.r} rot={rg.rot} ky={rg.ky} />}
          {rg && L === 0 && <path transform={`translate(${rg.x - 1010} ${rg.y - 380})`} d="M 860 420 l -60 18 M 870 460 l -64 4 M 880 500 l -58 -12" stroke={C.paperCream} strokeWidth={5} strokeLinecap="round" opacity={0.6} />}
          {/* the torn-off 2008 page blowing across the sky */}
          {page && (
            <g transform={`translate(${page.x} ${page.y}) rotate(${page.rot}) scale(${page.s})`}>
              <g filter={`url(#${INK.L})`}>
                <rect x={-80} y={-90} width={160} height={180} rx={6} fill={C.snow} />
              </g>
              <rect x={-80} y={-90} width={160} height={42} rx={6} fill={C.signalCoral} />
              <Txt x={0} y={44} size={58}>2008</Txt>
            </g>
          )}
          {/* the wet street: lamp and window reflections, litter from the bank */}
          {[560, 1000, 1460, 1900].map((x) => <rect key={x} x={x - 6} y={830} width={12} height={110} fill="#FFE3A3" opacity={0.18} style={{filter: 'blur(4px)'}} />)}
          {[[1120, 870, 14], [1300, 900, -22], [1380, 850, 40], [980, 920, -8]].slice(0, Math.round(4 * litter)).map(([x, y, rr], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rr}) scale(1 0.5)`} filter={`url(#${INK.L}-thin)`}>
              <rect x={-24} y={-30} width={48} height={60} fill={mix(C.snow, '#C9B8D6', 0.2)} />
            </g>
          ))}
          {/* street lamps */}
          {[560, 1000, 1460, 1900].map((x) => (
            <g key={x}>
              <rect x={x - 5} y={640} width={10} height={170} fill={C.deepInk} />
              <circle cx={x} cy={636} r={14} fill="#FFE3A3" />
              <circle cx={x} cy={636} r={44} fill="#FFE3A3" opacity={0.25} style={{filter: 'blur(8px)'}} />
            </g>
          ))}
        </g>
        </g>
      </svg>
      <Finish vignette={0.42} />
    </AbsoluteFill>
  );
};

// ---- LD-36 Satoshi's room (C2-15…18) ----------------------------------------------------------------------
/** The night room behind the one lit window: the screen shows the paper (page 9 of 9, the author's name),
 *  pages fanning out and folding into paper planes that leave through the window; the chair has swivelled
 *  round to a "?" for a face. */
export type RoomProps = {cam?: Cam; page?: number; fan?: number; fold?: number; swivel?: number; shrug?: number; q?: number; finger?: number; typed?: number; pages?: number};
export const SatoshiRoom: React.FC<RoomProps> = ({cam, page = 9, fan = 1, fold = 1, swivel = 1, shrug = 0, q = 0.1, finger = 0, typed = 1, pages = 1}) => {
  const sw = Math.cos(Math.PI * (1 - swivel));
  const NIGHT = mix(C.inkNavy, C.deepInk, 0.4);
  const r = rng(36);
  const mon = {x: 860, y: 470, w: 520, h: 330};
  return (
    <AbsoluteFill style={{background: NIGHT}}>
      <InkDefs rim={GLOW} shadow={C.deepInk} />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={camG(cam)}>
        {/* room wall and the window on the left with the city at night */}
        <rect x={0} y={0} width={1920} height={1080} fill={mix(NIGHT, C.slate, 0.12)} />
        <g>
          <rect x={90} y={150} width={420} height={520} fill={mix(C.deepInk, '#2A3A6A', 0.4)} />
          {Array.from({length: 9}, (_, i) => {
            const w = 50 + r() * 40, h = 120 + r() * 220, x = 90 + i * 48;
            return (
              <g key={i}>
                <rect x={x} y={670 - h} width={w} height={h} fill={mix(C.deepInk, C.inkNavy, 0.4)} />
                {Array.from({length: 5}, (_, j) => r() < 0.45 && <rect key={j} x={x + 8 + (j % 2) * 20} y={670 - h + 16 + Math.floor(j / 2) * 34} width={9} height={14} fill="#FFD98A" opacity={0.75} />)}
              </g>
            );
          })}
          <circle cx={420} cy={240} r={34} fill={C.paperCream} opacity={0.9} />
          <rect x={90} y={150} width={420} height={520} fill="none" stroke={mix(NIGHT, C.slate, 0.4)} strokeWidth={22} />
          <line x1={300} x2={300} y1={150} y2={670} stroke={mix(NIGHT, C.slate, 0.4)} strokeWidth={14} />
          {/* the window is open: paper planes heading out over the city */}
          {fold > 0 && [[230, 330, 0.9, -14], [380, 250, 0.7, -22], [150, 220, 0.55, -8]].map(([x, y, s, rr], i) => (
            <g key={i} transform={`translate(${710 + (x - 710) * Math.min(1, fold)} ${440 + (y - 440) * Math.min(1, fold)}) rotate(${rr}) scale(${s * (1.5 - 0.5 * Math.min(1, fold))})`}>
              <path d="M -50 0 L 50 -16 L -20 20 Z" fill={C.snow} />
              <path d="M -50 0 L 50 -16 L -10 6 Z" fill={mix(C.snow, C.slate, 0.25)} />
            </g>
          ))}
          <path d="M 640 360 Q 480 300 400 260" stroke={C.snow} strokeWidth={3} strokeDasharray="3 14" fill="none" opacity={0.5 * Math.min(1, fold)} />
        </g>
        {/* screen light washing the wall */}
        <ellipse cx={mon.x + mon.w / 2} cy={mon.y + mon.h / 2} rx={620} ry={420} fill={GLOW} opacity={0.08} style={{filter: 'blur(40px)'}} />
        {/* the desk */}
        <g filter={`url(#${INK.L})`}>
          <rect x={560} y={850} width={1400} height={40} rx={8} fill={mix(WOOD, C.inkNavy, 0.35)} />
          <rect x={600} y={886} width={30} height={220} fill={mix(WOOD, C.inkNavy, 0.55)} />
          <rect x={1880} y={886} width={30} height={220} fill={mix(WOOD, C.inkNavy, 0.55)} />
        </g>
        {/* the monitor and the paper on it */}
        <g filter={`url(#${INK.L})`}>
          <rect x={mon.x + mon.w / 2 - 30} y={mon.y + mon.h} width={60} height={60} fill={C.slate} />
          <rect x={mon.x + mon.w / 2 - 120} y={840} width={240} height={14} rx={6} fill={C.slate} />
          <rect x={mon.x} y={mon.y} width={mon.w} height={mon.h} rx={18} fill={mix(C.slate, C.deepInk, 0.5)} />
        </g>
        <rect x={mon.x + 16} y={mon.y + 16} width={mon.w - 32} height={mon.h - 32} rx={8} fill={mix(GLOW, C.deepInk, 0.82)} />
        {/* the paper, page 1 */}
        <g transform={`translate(${mon.x + 70} ${mon.y + 34})`}>
          <rect x={0} y={0} width={250} height={262} fill={C.snow} />
          <text x={125} y={36} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={17} fill={C.inkNavy}>Bitcoin: A Peer-to-Peer</text>
          <text x={125} y={57} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={17} fill={C.inkNavy}>Electronic Cash System</text>
          <text x={125} y={86} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={15} fill={C.slate}>{'Satoshi Nakamoto'.slice(0, Math.round(16 * typed))}</text>
          {Array.from({length: 11}, (_, i) => <rect key={i} x={24} y={108 + i * 13} width={i % 4 === 3 ? 120 : 202} height={5} rx={2} fill={C.slate} opacity={0.35} />)}
        </g>
        {/* the page counter */}
        <rect x={mon.x + 44} y={mon.y + 250} width={130} height={46} rx={23} fill={C.inkNavy} stroke={GLOW} strokeWidth={3} />
        <Txt x={mon.x + 109} y={mon.y + 284} size={30} fill={GLOW}>{`${page} / 9`}</Txt>
        {/* pages fanning out of the screen toward the window */}
        {fan > 0 && pages > 0 && Array.from({length: 6}, (_, i) => {
          const t = (i / 5) * fan;
          return (
            <g key={i} transform={`translate(${mon.x + 20 - t * 170} ${mon.y + 40 - t * 70}) rotate(${-10 - t * 30})`} opacity={(1 - t * 0.35) * pages}>
              <rect x={-60} y={-80} width={120} height={160} fill={C.snow} stroke={mix(C.snow, C.slate, 0.4)} strokeWidth={2} />
              {Array.from({length: 6}, (_, j) => <rect key={j} x={-44} y={-60 + j * 18} width={j % 3 === 2 ? 50 : 88} height={5} rx={2} fill={C.slate} opacity={0.3} />)}
            </g>
          );
        })}
        {/* the chair swivelled round: the "?" */}
        <g filter={`url(#${INK.R})`}>
          <rect x={1380} y={430} width={340} height={420} rx={60} fill={mix(C.slate, C.deepInk, 0.55)} />
        </g>
        <g transform={`translate(1550 0) scale(${Math.max(0.12, Math.abs(sw))} 1) translate(-1550 0)`}>
          <Silhouette x={1550} y={540} s={0.95} rim={GLOW} q={q} shrug={shrug} finger={finger} face={sw > 0} />
        </g>
        <g filter={`url(#${INK.R})`}>
          <rect x={1530} y={840} width={40} height={140} fill={mix(C.slate, C.deepInk, 0.4)} />
        </g>
        <path d="M 1410 1000 L 1690 1000 M 1550 980 L 1550 1010" stroke={mix(C.slate, C.deepInk, 0.3)} strokeWidth={16} strokeLinecap="round" />
        {/* the screen's rim on the near edge of the desk */}
        <rect x={560} y={850} width={1400} height={6} fill={GLOW} opacity={0.35} />
        </g>
      </svg>
      <Finish vignette={0.5} />
    </AbsoluteFill>
  );
};

// ---- LD-37 straight to anyone (C2-19/20) --------------------------------------------------------------------
/** A phone lying on the map, screen up (same body as the Price-Check phone). */
export const MapPhone: React.FC<{x: number; y: number; h: number; rot?: number; mode: 'send' | 'get'; name: string; status?: boolean}> = ({x, y, h, rot = 0, mode, name, status = true}) => {
  const k = h / 520;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-118} y={-244} width={260} height={520} rx={38} fill={C.deepInk} opacity={0.25} style={{filter: 'blur(10px)'}} />
      <g filter={`url(#${INK.L})`}>
        <rect x={-130} y={-260} width={260} height={520} rx={38} fill={mix(C.inkNavy, C.slate, 0.25)} />
        <rect x={-114} y={-238} width={228} height={476} rx={26} fill={C.deepInk} />
      </g>
      <rect x={-114} y={-238} width={228} height={476} rx={26} fill={GLOW} opacity={0.12} />
      <rect x={-38} y={-232} width={76} height={14} rx={7} fill="#000" opacity={0.6} />
      <text x={0} y={-160} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={40} fill={C.snow}>{name}</text>
      <circle cx={0} cy={-10} r={80} fill="none" stroke={GLOW} strokeWidth={6} strokeDasharray={mode === 'send' ? '0' : '14 12'} opacity={0.8} />
      {mode === 'get' && <path d="M 0 -60 L 0 30 M -36 -6 L 0 30 L 36 -6" stroke={GLOW} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {status && <rect x={-80} y={130} width={160} height={58} rx={29} fill={mode === 'send' ? C.insightTeal : mix(C.slate, C.deepInk, 0.3)} />}
      {status && <text x={0} y={170} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={30} fill={C.snow}>{mode === 'send' ? 'SENT' : 'GOT IT'}</text>}
    </g>
  );
};

/** The little bank that used to stand in the middle: it steps aside, offended, its awning drooping. */
export const LittleBank: React.FC<{x: number; y: number; s: number; step?: number}> = ({x, y, s, step = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Contact cx={0} cy={6} rx={120} o={0.35} />
    {/* legs mid-step */}
    <g stroke={C.inkNavy} strokeWidth={14} strokeLinecap="round" fill="none">
      <path d={`M -40 -20 L ${-60 - step * 20} 0`} />
      <path d={`M 40 -20 L ${50 + step * 26} -6`} />
    </g>
    <g transform={`rotate(${step * 8} 0 -20)`}>
      <g filter={`url(#${INK.L})`}>
        <path d="M -110 -200 L 0 -262 L 110 -200 Z" fill={mix(MARBLE, C.slate, 0.12)} />
        <rect x={-110} y={-204} width={220} height={40} fill={MARBLE} />
        <rect x={-96} y={-166} width={192} height={150} fill={mix(MARBLE, C.inkNavy, 0.35)} />
        <rect x={-114} y={-24} width={228} height={18} fill={mix(MARBLE, C.slate, 0.15)} />
      </g>
      <Txt x={0} y={-174} size={30} fill={mix(MARBLE, C.inkNavy, 0.75)} spacing={4}>BANK</Txt>
      {/* columns */}
      {[-76, -26, 26, 76].map((cx) => <rect key={cx} x={cx - 10} y={-166} width={20} height={150} fill={MARBLE} />)}
      {/* an offended face: narrowed eyes and brows between the columns, the awning drooping like a frown */}
      {[-50, 50].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-110} rx={17} ry={13} fill={C.snow} />
          <circle cx={ex - 6} cy={-104} r={7} fill={C.inkNavy} />
          <path d={`M ${ex - 22} ${ex < 0 ? -136 : -128} L ${ex + 22} ${ex < 0 ? -128 : -136}`} stroke={C.inkNavy} strokeWidth={7} strokeLinecap="round" />
        </g>
      ))}
      <path d="M -70 -46 Q 0 -86 70 -46 L 70 -30 Q 0 -70 -70 -30 Z" fill={C.signalCoral} stroke={C.inkNavy} strokeWidth={4} />
    </g>
  </g>
);

export type MapProps = {cam?: Cam; coinT?: number | null; trail?: number; lit?: number; aside?: number; step?: number; puff?: number; sent?: boolean; got?: boolean; children?: React.ReactNode};
/** The straight line from Sam's phone to Mia's, as a point at t (0..1). */
export const MAP_A = {x: 330, y: 560}, MAP_B = {x: 1610, y: 520};
export const mapAt = (t: number) => ({x: MAP_A.x + (MAP_B.x - MAP_A.x) * t, y: MAP_A.y + (MAP_B.y - MAP_A.y) * t});
export const StraightToAnyone: React.FC<MapProps> = ({cam, coinT = 0.62, trail = 1, lit = 1, aside = 1, step = 1, puff = 1, sent = true, got = true, children}) => {
  const r = rng(37);
  const ROAD = mix(C.paperCream, C.slate, 0.14);
  const ROOFS = [mix(C.signalCoral, ROAD, 0.55), mix(C.slate, ROAD, 0.5), mix(C.insightTeal, ROAD, 0.55), mix(C.logicAmber, ROAD, 0.5), mix(C.signalCoral, C.slate, 0.5)].map((c) => mix(c, ROAD, 0.1));
  const A = {x: 330, y: 560}, B = {x: 1610, y: 520};
  const at = (t: number) => ({x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t});
  const coin = at(coinT ?? 0);
  const phones = [0.18, 0.3, 0.44, 0.76, 0.88].map((t, i) => ({...at(t), dx: (i % 2 ? 1 : -1) * (120 + r() * 80), dy: (i % 2 ? 1 : -1) * (90 + r() * 120)}));
  return (
    <AbsoluteFill style={{background: ROAD}}>
      <InkDefs rim="#FFF1D6" />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={camG(cam)}>
        {/* city blocks seen from straight above: roofs with ridges and shadows, trees in between */}
        {Array.from({length: 7}, (_, bx) => Array.from({length: 5}, (_, by) => {
          const x0 = -60 + bx * 300, y0 = -60 + by * 250;
          return Array.from({length: 4}, (_, q) => {
            const w = 70 + r() * 70, h = 60 + r() * 50;
            const x = x0 + (q % 2) * 128 + 10 + r() * 20, y = y0 + Math.floor(q / 2) * 104 + 10 + r() * 16;
            const col = ROOFS[Math.floor(r() * ROOFS.length)];
            if (r() < 0.12) return <circle key={`${bx}-${by}-${q}`} cx={x + w / 2} cy={y + h / 2} r={40} fill={mix('#8DBF7A', C.inkNavy, 0.1)} />;
            return (
              <g key={`${bx}-${by}-${q}`}>
                <rect x={x + 12} y={y + 12} width={w} height={h} fill={C.deepInk} opacity={0.14} />
                <rect x={x} y={y} width={w} height={h} fill={col} />
                <rect x={x} y={y + h / 2} width={w} height={h / 2} fill={C.inkNavy} opacity={0.12} />
                <line x1={x} x2={x + w} y1={y + h / 2} y2={y + h / 2} stroke={mix(col, C.inkNavy, 0.4)} strokeWidth={4} />
              </g>
            );
          });
        }))}
        {/* the straight line, glowing, and the coin streaking along it */}
        <line x1={A.x} y1={A.y} x2={coin.x} y2={coin.y} stroke={GLOW} strokeWidth={22} strokeLinecap="round" opacity={0.35 * trail} style={{filter: 'blur(6px)'}} />
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={C.inkNavy} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={0.6} />
        <line x1={A.x} y1={A.y} x2={coin.x} y2={coin.y} stroke={C.snow} strokeWidth={7} strokeLinecap="round" opacity={trail} />
        {/* other phones lighting up along the way: anyone can join */}
        {phones.map((p, i) => {
          const k = Math.max(0, Math.min(1, (lit - i / 5) * 5));
          if (k <= 0) return null;
          return (
          <g key={i} transform={`translate(${p.x + p.dx} ${p.y + p.dy}) rotate(${(i * 23) % 40 - 20}) scale(${0.6 + 0.4 * k})`} opacity={k}>
            <rect x={-60} y={-60} width={120} height={120} rx={60} fill={GLOW} opacity={0.22} style={{filter: 'blur(12px)'}} />
            <rect x={-22} y={-38} width={44} height={76} rx={9} fill={C.deepInk} stroke={C.inkNavy} strokeWidth={4} />
            <rect x={-16} y={-30} width={32} height={60} rx={5} fill={GLOW} opacity={0.85} />
          </g>
          );
        })}
        <MapPhone x={A.x} y={A.y} h={420} rot={-10} mode="send" name="SAM" status={sent} />
        <MapPhone x={B.x} y={B.y} h={420} rot={8} mode="get" name="MIA" status={got} />
        {/* the little bank, stepped aside: a puff where it stood */}
        {puff > 0 && [[0, 0, 34], [-40, 10, 24], [36, 14, 26]].map(([dx, dy, rr], i) => <circle key={i} cx={at(0.5).x + dx} cy={at(0.5).y + 70 + dy - (1 - puff) * 20} r={rr * (0.6 + 0.4 * puff)} fill={C.snow} opacity={0.7 * puff} />)}
        <LittleBank x={at(0.5).x + 40 * aside} y={at(0.5).y + 110 + 220 * aside} s={0.95} step={step} />
        {aside > 0.9 && <path d={`M ${at(0.5).x - 120} ${at(0.5).y + 140} q 30 -20 60 0 M ${at(0.5).x - 130} ${at(0.5).y + 180} q 30 -20 60 0`} stroke={C.inkNavy} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5} />}
        {/* the coin */}
        {coinT !== null && (
          <g>
            <circle cx={coin.x} cy={coin.y} r={110} fill={GLOW} opacity={0.22} style={{filter: 'blur(16px)'}} />
            <GoldCoin x={coin.x} y={coin.y} r={74} />
            <Txt x={coin.x} y={coin.y + 26} size={74} fill={mix(C.logicAmber, C.inkNavy, 0.45)}>₿</Txt>
          </g>
        )}
        {children}
        </g>
      </svg>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};

// ---- LD-38 copy, paste (C2-22) -------------------------------------------------------------------------------
export const Key: React.FC<{x: number; y: number; w: number; label: string; down?: number; lit?: string; size?: number}> = ({x, y, w, label, down = 0, lit, size = 54}) => {
  const h = 130, skirt = 26 * (1 - down);
  const top = lit ? mix(C.snow, lit, 0.35) : mix(C.paperCream, C.slate, 0.12);
  return (
    <g transform={`translate(${x} ${y + 26 - skirt})`}>
      {lit && <rect x={-20} y={-20} width={w + 40} height={h + 60} rx={40} fill={lit} opacity={0.35} style={{filter: 'blur(14px)'}} />}
      <rect x={0} y={0} width={w} height={h + skirt} rx={22} fill={mix(top, C.inkNavy, 0.35)} />
      <rect x={6} y={0} width={w - 12} height={h - 6} rx={18} fill={top} stroke={C.inkNavy} strokeWidth={4} />
      <rect x={18} y={10} width={w - 36} height={12} rx={6} fill={C.snow} opacity={0.6} />
      <text x={w / 2} y={h / 2 + size * 0.34} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={size} fill={C.inkNavy}>{label}</text>
    </g>
  );
};

export type KeysProps = {cam?: Cam; ctrl?: number; c?: number; v?: number; vLit?: number; copy?: number; capC?: number; capV?: number};
export const CopyPaste: React.FC<KeysProps> = ({cam, ctrl = 1, c = 1, v = 0, vLit = 1, copy = 1, capC = 1, capV = 1}) => {
  const u = 150;
  const cp = Math.max(0, copy);
  return (
    <AbsoluteFill style={{background: mix(C.inkNavy, C.deepInk, 0.3)}}>
      <InkDefs rim={GLOW} shadow={C.deepInk} />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={camG(cam)}>
        {/* the screen, top right: the coin and its perfect copy popping out */}
        <g filter={`url(#${INK.L})`}>
          <rect x={980} y={70} width={860} height={520} rx={26} fill={mix(C.slate, C.deepInk, 0.5)} />
        </g>
        <rect x={1004} y={94} width={812} height={472} rx={14} fill={mix(GLOW, C.deepInk, 0.84)} />
        <ellipse cx={1410} cy={330} rx={520} ry={300} fill={GLOW} opacity={0.08} style={{filter: 'blur(30px)'}} />
        <GoldCoin x={1250} y={330} r={118} />
        <Txt x={1250} y={370} size={118} fill={mix(C.logicAmber, C.inkNavy, 0.45)}>₿</Txt>
        {cp > 0 && <g transform={`translate(1580 320) scale(${cp}) translate(-1580 -320)`}>
          <GoldCoin x={1580} y={320} r={118} />
          <Txt x={1580} y={360} size={118} fill={mix(C.logicAmber, C.inkNavy, 0.45)}>₿</Txt>
          {/* pop lines */}
          <g stroke={C.snow} strokeWidth={9} strokeLinecap="round">
            {[-60, -20, 20, 60, 160, 200].map((a) => {
              const rad = (a * Math.PI) / 180;
              return <line key={a} x1={1580 + Math.cos(rad) * 150} y1={320 + Math.sin(rad) * 150} x2={1580 + Math.cos(rad) * 190} y2={320 + Math.sin(rad) * 190} />;
            })}
          </g>
        </g>}
        <Glint x={1640} y={230} s={1.1} o={0.9 * Math.min(1, cp)} />
        <Txt x={1250} y={530} size={34} weight={700} fill={GLOW} o={Math.min(1, cp)}>coin</Txt>
        <Txt x={1580} y={530} size={34} weight={700} fill={GLOW} o={Math.min(1, cp)}>also coin</Txt>
        {/* the keyboard, bottom left, angled toward us */}
        <g transform="translate(40 560) rotate(-6) skewX(-8)">
          <rect x={-40} y={-40} width={1120} height={600} rx={40} fill={mix(C.slate, C.deepInk, 0.4)} />
          {['Z', 'X', 'C', 'V', 'B', 'N'].map((k, i) => (
            <Key key={k} x={60 + i * (u + 14)} y={10} w={u} label={k} down={k === 'C' ? c : k === 'V' ? v : 0} lit={k === 'C' && c > 0.3 ? C.logicAmber : k === 'V' && vLit > 0.3 ? GLOW : undefined} size={66} />
          ))}
          <Key x={0} y={10 + u + 24} w={u * 1.5} label="Ctrl" down={ctrl} lit={ctrl > 0.3 ? (v > 0.3 ? GLOW : C.logicAmber) : undefined} />
          <Key x={u * 1.5 + 14} y={10 + u + 24} w={u} label="Alt" />
          <Key x={u * 2.5 + 28} y={10 + u + 24} w={u * 4.2} label="" />
        </g>
        {/* little captions under the lit keys */}
        <Txt x={480} y={480} size={40} fill={C.logicAmber} o={capC}>Ctrl + C: copy</Txt>
        <Txt x={720} y={990} size={40} fill={GLOW} o={capV}>Ctrl + V: paste</Txt>
        </g>
      </svg>
      <Finish vignette={0.45} />
    </AbsoluteFill>
  );
};

// ---- LD-39 double spending (C2-23…26) -------------------------------------------------------------------------
/** Mia's chalk slate. */
export const Slate: React.FC<{x: number; y: number; w: number; lines: string[]; rot?: number}> = ({x, y, w, lines, rot = 0}) => {
  const h = w * 0.62;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <g filter={`url(#${INK.L})`}>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={12} fill={WOOD_LT} />
      </g>
      <rect x={-w / 2 + 16} y={-h + 16} width={w - 32} height={h - 32} rx={6} fill={mix(C.inkNavy, C.insightTeal, 0.2)} />
      {lines.map((t, i) => <Txt key={t} x={0} y={-h + 16 + ((h - 32) * (i + 1)) / (lines.length + 1) + w * 0.05} size={w * 0.14} fill={C.snow} weight={800}>{t}</Txt>)}
    </g>
  );
};

/** One candy bar (wrapper + label band). */
export const Bar: React.FC<{x: number; y: number; rot: number; c: string; s?: number}> = ({x, y, rot, c, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-58} y={-24} width={116} height={48} rx={8} fill={c} stroke={C.inkNavy} strokeWidth={4} />
    <rect x={-22} y={-24} width={44} height={48} fill={C.snow} opacity={0.65} />
    <path d="M -58 -24 l -12 8 l 12 8 M 58 -24 l 12 8 l -12 8" stroke={C.inkNavy} strokeWidth={3} fill={c} />
  </g>
);

export const DoubleSpend: React.FC = () => {
  const cam: Cam = {z: 1, fx: 960, fy: 540};
  const r = rng(39);
  // the pile: bars stacked in a mound from the counter to above the frame
  const pile: {x: number; y: number; rot: number; c: string}[] = [];
  for (let row = 0; row < 26; row++) {
    const y = 680 - row * 40;
    const half = 360 - row * 6;
    for (let i = 0; i < 7; i++) {
      const x = 1480 + (i - 3) * (half / 3.2) + (r() - 0.5) * 40;
      pile.push({x, y: y + (r() - 0.5) * 20, rot: (r() - 0.5) * 70, c: CANDY[Math.floor(r() * CANDY.length)]});
    }
  }
  const MX = 330, MF = 1150, MS = 1.42;
  const m = holdAt(MX, MF, MS, true);
  return (
    <AbsoluteFill style={{background: SHOP_WALL}}>
      <InkDefs rim="#FFE9C2" />
      <Plane cam={cam} depth={0.7} blur={2}>
        <ShopBack />
        <Counter top={668} x0={900} />
      </Plane>
      <Plane cam={cam} depth={0.78} blur={1}>
        {pile.map((b, i) => <Bar key={i} {...b} />)}
        {/* the shopkeeper's hand waving out of the pile */}
        <g transform="translate(1390 470) rotate(-18)" filter={`url(#${INK.L})`}>
          <rect x={-30} y={0} width={60} height={150} rx={20} fill={mix(SHOPKEEPER.outfitColor ?? C.insightTeal, C.inkNavy, 0.1)} />
          <ellipse cx={0} cy={-10} rx={40} ry={44} fill={mix('#8A5A3C', C.paperCream, 0.1)} />
          {[-30, -10, 10, 30].map((fx, i) => <rect key={fx} x={fx - 8} y={-84} width={16} height={58} rx={8} fill={mix('#8A5A3C', C.paperCream, 0.1)} transform={`rotate(${(i - 1.5) * 12} ${fx} -24)`} />)}
          <rect x={30} y={-26} width={16} height={46} rx={8} fill={mix('#8A5A3C', C.paperCream, 0.1)} transform="rotate(-60 38 -4)" />
        </g>
        <path d="M 1310 380 q -20 30 0 60 M 1470 380 q 20 30 0 60" stroke={C.inkNavy} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
      </Plane>
      <Plane cam={cam} depth={1}>
        {/* Sam, delighted, the phone in his hand */}
        <Person look={SAM} state={st({...ACT.braggart, armR: {upper: 30, fore: -120, hand: 'fist'}, lookX: 0.8, lookY: -0.3}, 'proud', {viseme: 'E'})} x={820} feet={1150} scale={1.42} />
        <g transform="translate(842 828) rotate(-10)" filter={`url(#${INK.L}-thin)`}>
          <rect x={-30} y={-54} width={60} height={108} rx={12} fill={C.deepInk} />
          <rect x={-22} y={-44} width={44} height={86} rx={7} fill={GLOW} opacity={0.85} />
        </g>
        {/* Mia, deadpan, with the slate */}
        <Person look={MIA} state={st({...BACT.hold, lookX: 0.2, headTilt: 5}, 'deadpan')} x={MX} feet={MF} scale={MS} />
        <Slate x={MX} y={m.y + 4} w={300} lines={['DOUBLE', 'SPENDING']} rot={-3} />
        {/* the two identical coins, frozen: red outlines, a dotted line joining them */}
        <path d="M 1000 290 L 1220 250" stroke={C.signalCoral} strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" />
        {[[1000, 290], [1220, 250]].map(([x, y]) => (
          <g key={x}>
            <GoldCoin x={x} y={y} r={66} />
            <Txt x={x} y={y + 24} size={66} fill={mix(C.logicAmber, C.inkNavy, 0.45)}>₿</Txt>
            <circle cx={x} cy={y} r={84} fill="none" stroke={C.signalCoral} strokeWidth={9} />
          </g>
        ))}
      </Plane>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};

// ---- LD-40 everybody (C2-29…31) ------------------------------------------------------------------------------
export type Who = {look: HostLook; kid?: boolean};
export const ROWS: {feet: number; s: number; xs: number[]; who: Who[]}[] = [
  {feet: 600, s: 0.44, xs: [180, 330, 480, 630, 780, 1140, 1290, 1440, 1590, 1740], who: [{look: ELDER}, {look: ELDER2}, {look: DAD}, {look: MUM}, {look: KID, kid: true}, {look: NEIGHBOR}, {look: BARBERS[0]}, {look: BARBERS[1]}, {look: CUSTOMERS[0]}, {look: CUSTOMERS[1]}]},
  {feet: 690, s: 0.56, xs: [110, 290, 470, 650, 830, 1090, 1270, 1450, 1630, 1810], who: [{look: BARBERS[2]}, {look: BARBERS[3]}, {look: FISHER}, {look: CUSTOMERS[2]}, {look: SHOEMAKER}, {look: YOU}, {look: CUSTOMERS[3]}, {look: ELDER}, {look: NEIGHBOR}, {look: MUM}]},
  {feet: 800, s: 0.7, xs: [140, 360, 580, 1340, 1560, 1780], who: [{look: SHOPKEEPER}, {look: HOST}, {look: SAM, kid: true}, {look: MIA, kid: true}, {look: CUSTOMERS[0]}, {look: DAD}]},
];

export const Everybody: React.FC = () => {
  const cam: Cam = {z: 1, fx: 960, fy: 540};
  return (
    <AbsoluteFill style={{background: MARBLE}}>
      <InkDefs rim="#E9F2FF" />
      <Plane cam={cam} depth={0.5} blur={2}>
        <g transform="translate(960 0) scale(0.7) translate(-960 0)"><HallBack calendar={null} /></g>
      </Plane>
      {ROWS.map((row, ri) => (
        <Plane key={ri} cam={cam} depth={0.7 + ri * 0.1} blur={(2 - ri) * 0.7}>
          {row.who.map((w, i) => {
            const x = row.xs[i];
            const h = holdAt(x, row.feet, row.s, w.kid);
            const nb = 150 * row.s;
            return (
              <g key={i}>
                <Person look={w.look} state={st({...BACT.hold, lookX: (960 - x) / 1400, headTilt: (i % 3) * 3 - 3}, i % 4 === 1 ? 'proud' : 'happy')} x={x} feet={row.feet} scale={row.s} />
                <NotebookClosed x={h.x} y={h.y - 4 * row.s - nb * 0.6} w={nb} rot={(i % 3) * 4 - 4} />
              </g>
            );
          })}
        </Plane>
      ))}
      <Plane cam={cam} depth={1}>
        {/* the empty chair, still turning, and the Banker's desk with the Notebook dropped on it */}
        <g filter={`url(#${INK.L})`}>
          <rect x={860} y={600} width={200} height={240} rx={40} fill={mix(C.signalCoral, C.inkNavy, 0.45)} />
        </g>
        <Desk x={960} top={830} w={820} />
        <g transform="translate(960 826) scale(1 0.32)">
          <Ledger x={0} y={-180} w={420} />
        </g>
        <Contact cx={960} cy={830} rx={220} o={0.2} />
      </Plane>
      {/* Satoshi's silhouette at the edge of frame, finger raised: "everybody" */}
      <Plane cam={cam} depth={1.25} blur={1.6}>
        <Silhouette x={40} y={720} s={1.2} finger={1} rim={mix(C.logicAmber, C.snow, 0.4)} />
      </Plane>
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};
