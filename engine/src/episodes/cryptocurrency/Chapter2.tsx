// THE LOGIC BEHIND · Cryptocurrency · CHAPTER 2 (93.99–153.25 s): "Who Needs a Bank?" Animated 2026-12-05
// from the approved chapter 2 stills (lookdev/Chapter2.tsx, lookdev/Chapter2Sets.tsx) and the approved voice.
// Every shot follows the C2-01…C2-31 rows of STORYBOARD.md (Look / Change / Next); T below is episode time,
// so the numbers match the shot list and timeline.json word times exactly.
import {geoInterpolate} from 'd3-geo';
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {HostState} from '../../character/Host';
import {OUTFITS} from '../../character/outfits';
import {Pose} from '../../character/poses';
import {skinTones} from '../../brand/palette';
import {ACT, HOST, MIA, SAM, st} from '../../lookdev/cast';
import {StoneOutline} from '../../lookdev/Chapter1';
import {
  BACT, BANKER, BankCard, Counter, GoldCoin, HandDown, holdAt, Moth, NotebookClosed, SHOP_WALL, ShopBack, SHOPKEEPER, Silhouette, Txt, Wallet, WOOD, WOOD_LT,
} from '../../lookdev/Chapter2';
import {
  Bar, camG, City2008, CopyPaste, CUSTOMERS, Desk, EarPen, GLOW, HallBack, Ledger, mapAt, MARBLE, MoneyJar, QueueRope, ROWS, SatoshiRoom, Slate, StraightToAnyone, Vault,
} from '../../lookdev/Chapter2Sets';
import {Cam, Plane} from '../../lookdev/Classroom';
import {Globe} from '../../lookdev/Globe';
import {C, Contact, INK, InkDefs, mix, rng} from '../../lookdev/look';
import {Glint} from '../../lookdev/Props';
import {Person, ShoreScene} from '../../lookdev/Yap';
import {
  blinkAt, bounce, breathAt, bump, camAt, CamKey, ease, easeIn, easeOut, easeOutBack, FPS, lerp, lin, PoseKey, poseAt, seg, tri, vis, wobble,
} from './anim';
import {Chapter2Sound} from './Chapter2Sound';

export const CH2_START_FRAME = Math.round(93.99 * FPS); // = chapter 1's last frame + 1
export const CH2_FRAMES = Math.round(153.25 * FPS) - CH2_START_FRAME;
const T0 = CH2_START_FRAME / FPS;

// ---- small shared pieces ---------------------------------------------------------------------------------
const life = (t: number, o: number, extra: Partial<HostState> = {}): Partial<HostState> => ({blink: blinkAt(t, 3.2 + (o % 3) * 0.5, o), breath: breathAt(t, o), ...extra});
/** A full-frame svg in world units under a camera (a depth-1 overlay). */
const Over: React.FC<{cam?: Cam; children: React.ReactNode; style?: React.CSSProperties}> = ({cam, children, style}) => (
  <AbsoluteFill style={style}>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{overflow: 'hidden'}}>
      <g transform={camG(cam)}>{children}</g>
    </svg>
  </AbsoluteFill>
);
const toScreen = (cam: Cam, x: number, y: number) => ({x: 960 + (x - cam.fx) * cam.z, y: 540 + (y - cam.fy) * cam.z});
const whipStyle = (amount: number): React.CSSProperties => (amount > 0.5 ? {filter: 'url(#c2-whip)'} : {});
/** The coin with its ₿ (the digital coin from C2-19 on). `ghost` = a glitchy copy (coral/teal fringes). */
const BCoin: React.FC<{x: number; y: number; r: number; sx?: number; ghost?: number; ring?: number}> = ({x, y, r, sx = 1, ghost = 0, ring = 0}) => (
  <g>
    {ghost > 0 && (
      <g opacity={0.55 * ghost}>
        <circle cx={x - 6 * ghost} cy={y} r={r} fill={C.signalCoral} />
        <circle cx={x + 6 * ghost} cy={y} r={r} fill={GLOW} />
      </g>
    )}
    <g transform={`translate(${x} ${y}) scale(${sx} 1) translate(${-x} ${-y})`}>
      <GoldCoin x={x} y={y} r={r} />
      {Math.abs(sx) > 0.3 && <Txt x={x} y={y + r * 0.36} size={r} fill={mix(C.logicAmber, C.inkNavy, 0.45)}>₿</Txt>}
    </g>
    {ring > 0 && <circle cx={x} cy={y} r={r * 1.14} fill="none" stroke={C.signalCoral} strokeWidth={r * 0.12} strokeDasharray={`${ring * 7.2 * r} 999`} transform={`rotate(-90 ${x} ${y})`} />}
  </g>
);
/** Sparkle that fizzles out and drops (the shell's sparkle in chapter 1, reused for the copied coin). */
const Fizzle: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => (
  <g opacity={1 - p}>
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} transform={`translate(${x + (i - 2) * 22 * p} ${y + p * p * 120 + i * 4}) scale(${(1 - p) * 0.6})`} d="M 0 -20 L 5 -5 L 20 0 L 5 5 L 0 20 L -5 5 L -20 0 L -5 -5 Z" fill="#FFF4CF" />
    ))}
  </g>
);

// ======================================================================================================
// C2-01 (93.99–94.5) the glowing ring from chapter 1 shrinks into a gold coin and drops out of the sunset sky.
// ======================================================================================================
const RingDrop: React.FC<{T: number}> = ({T}) => {
  const fall = easeIn(seg(T, 94.12, 94.5));
  const coinY = 210 + fall * 520;
  const cam = {z: 1, fx: 960, fy: 470 + fall * 300};
  const shrink = ease(seg(T, 93.99, 94.18));
  return (
    <ShoreScene sunset={1} t={T} cam={{...cam, fy: cam.fy + Math.sin(T * 2.2) * 4}} kidState={st({...ACT.emptyHand, lookX: 0.3, lookY: -0.6}, 'proud', life(T, 1.1))}>
      {shrink < 1 && (
        <g opacity={1 - shrink}>
          <g style={{filter: 'blur(14px)'}}><StoneOutline x={960} y={210} r={lerp(120, 40, shrink)} w={34} o={0.8} /></g>
          <StoneOutline x={960} y={210} r={lerp(120, 40, shrink)} w={10} />
        </g>
      )}
      {shrink > 0.3 && <GoldCoin x={960} y={coinY} r={lerp(20, 44, shrink)} tilt={0.35 + 0.65 * Math.abs(Math.cos(T * 9))} />}
    </ShoreScene>
  );
};

// ======================================================================================================
// C2-01…04 (94.5–100.37) the corner shop: the coin drops into the host's wallet, the card flips out, the moth.
// ======================================================================================================
const SH = {x: 640, feet: 1330, s: 1.42}; // the host, as approved in LD-31
const WW = 165;
const SHOP_CAM: CamKey[] = [
  {t: 94.5, z: 1.0, fx: 960, fy: 250},
  {t: 94.95, z: 1.0, fx: 960, fy: 540, e: easeOut}, // tracking down with the falling coin
  {t: 96.0, z: 1.03, fx: 930, fy: 545, e: lin},
  {t: 96.95, z: 1.08, fx: 880, fy: 520, e: lin},
];
const SHOP_CAM_B: CamKey[] = [
  {t: 97.84, z: 1.06, fx: 900, fy: 560},
  {t: 98.6, z: 1.1, fx: 860, fy: 560, e: lin},
  {t: 98.9, z: 1.75, fx: 400, fy: 260, e: easeOut}, // punch-in on the moth
  {t: 99.34, z: 1.8, fx: 395, fy: 250, e: lin},
];
const NEWS_CAM: CamKey[] = [
  {t: 99.34, z: 2.5, fx: 640, fy: 545},
  {t: 100.37, z: 2.62, fx: 640, fy: 540, e: lin},
];
const HOST_SHOP: PoseKey[] = [
  {t: 94.5, pose: {...BACT.hold, lookY: 0.7, lookX: 0.1}},
  {t: 95.0, pose: {...BACT.hold, lookX: 0.2, lookY: -0.05, headTilt: -2}, d: 0.25},
  {t: 95.29, pose: {...BACT.hold, lookX: 0.25, lookY: -0.1, headTilt: -7}, d: 0.15}, // eyebrow up: "right?"
  {t: 96.01, pose: {...BACT.hold, lookX: 0.1, lookY: -0.7, headTilt: 2}, d: 0.15}, // the card flips out
  {t: 96.55, pose: {...BACT.hold, armR: {upper: 38, fore: -64, hand: 'point'}, lookX: 0, lookY: -0.05, headTilt: -4, lean: 2}, d: 0.12}, // points at the lens: "your"
  {t: 97.84, pose: {...BACT.hold, lookX: 0.2, lookY: 0.2, headTilt: 3}, d: 0.2},
  {t: 98.58, pose: {...BACT.hold, lookX: -0.8, lookY: -0.8, headTilt: -6, shoulderLift: 6}, d: 0.2}, // the moth
  {t: 99.34, pose: {...BACT.hold, lookX: 0, lookY: -0.05, headTilt: -4, lean: -3}}, // close: leans in
];
const hostExpr = (T: number): HostState['expression'] => (T < 95.25 ? 'happy' : T < 95.9 ? 'curious' : T < 97.84 ? 'happy' : T < 98.55 ? 'smug' : T < 99.34 ? 'awkward' : 'curious');
const ShopSet: React.FC<{cam: Cam; T: number; F: number; children?: React.ReactNode; dim?: number}> = ({cam, T, F, children, dim = 0}) => {
  const w = holdAt(SH.x, SH.feet, SH.s);
  const wy = w.y - 6 * SH.s - 0.325 * WW;
  // the coin falls in (C2-01), the wallet dips on the catch
  const fall = seg(T, 94.5, 94.9);
  const dip = 10 * wobble(T, 94.9, 7, 30);
  const k = WW / 400;
  const roll = T > 97.9 ? Math.sin((T - 97.9) * 6) * 90 * k * Math.exp(-(T - 97.9) * 0.6) : 0;
  const tiltIn = ease(seg(T, 97.84, 98.2)) * (1 - ease(seg(T, 99.3, 99.34)));
  const mouth = {x: w.x - 24, y: wy - 0.4 * WW};
  // the card flips out of the wallet (C2-02) and spins up past the lens
  const cardP = seg(T, 96.01, 96.6);
  // the moth (C2-03): out of the wallet on "wallet", then hovering for the beat
  const mp = easeOut(seg(T, 98.58, 98.95));
  const moth = {x: lerp(mouth.x, mouth.x - 270, mp) + (T > 98.95 ? Math.sin(T * 7) * 10 : 0), y: lerp(mouth.y, mouth.y - 460, mp) + (T > 98.95 ? Math.cos(T * 9) * 8 : 0)};
  return (
    <AbsoluteFill style={{background: SHOP_WALL}}>
      <InkDefs rim="#FFE9C2" />
      <Plane cam={cam} depth={0.7} blur={2.6}>
        <ShopBack />
        <Person look={SHOPKEEPER} state={st({...ACT.idle, lookX: -0.8, lookY: 0.2, headTilt: 6}, T > 98.6 && T < 99.34 ? 'surprised' : 'curious', life(T, 2.1))} x={1480} feet={820} scale={0.78} flip />
        <Counter top={668} x0={900} />
        <g filter={`url(#${INK.L})`}>
          <path d="M 1660 668 L 1680 560 L 1900 560 L 1920 668 Z" fill={mix(C.slate, C.snow, 0.25)} />
          <rect x={1700} y={520} width={180} height={50} rx={8} fill={mix(C.slate, C.inkNavy, 0.2)} />
        </g>
        <Txt x={1790} y={556} size={30} fill="#7FF3E6">0.00</Txt>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Person look={HOST} state={st(poseAt(HOST_SHOP, T), hostExpr(T), life(T, 0.4, {viseme: vis('host', F)}))} x={SH.x} feet={SH.feet} scale={SH.s} />
        <g transform={`translate(${w.x} ${wy + dip}) scale(${1 + 0.16 * tiltIn}) rotate(${-4 * tiltIn}) translate(${-w.x} ${-wy})`}>
          <Wallet x={w.x} y={wy} w={WW} open={1} coin={false} />
          {T >= 94.9 && <GoldCoin x={w.x + 60 * k + roll} y={wy - 8 * k} r={24 * k} tilt={0.9} />}
        </g>
        {fall > 0 && fall < 1 && <GoldCoin x={w.x + 60 * k} y={lerp(-120, wy - 8 * k, easeIn(fall))} r={lerp(30, 24 * k, fall)} tilt={0.3 + 0.7 * Math.abs(Math.cos(T * 14))} />}
        {cardP > 0 && cardP < 1 && (
          <g transform={`translate(${lerp(w.x, w.x + 260, cardP)} ${lerp(wy - 30, -260, easeIn(cardP))}) rotate(${cardP * 540}) scale(${lerp(0.12, 0.7, cardP) * Math.cos(cardP * Math.PI * 3)} ${lerp(0.12, 0.7, cardP)})`}>
            <BankCard x={0} y={0} w={400} />
          </g>
        )}
      </Plane>
      {T >= 98.58 && T < 99.34 && (
        <Plane cam={cam} depth={1.08} blur={0.4}>
          <path d={`M ${mouth.x} ${mouth.y} C ${mouth.x - 120} ${mouth.y - 40} ${mouth.x - 200} ${mouth.y - 200} ${moth.x + 20} ${moth.y + 80}`} stroke={C.inkNavy} strokeWidth={4} strokeDasharray="3 16" strokeLinecap="round" fill="none" opacity={0.45 * mp} />
          {[[-14, -6, 7], [12, -16, 5], [30, -4, 6], [2, -28, 4]].map(([dx, dy, r], i) => <circle key={i} cx={mouth.x + dx} cy={mouth.y + dy - mp * 30} r={r * (1 + mp)} fill={mix(C.slate, C.paperCream, 0.45)} opacity={0.75 * (1 - mp * 0.8)} />)}
          <Moth x={moth.x} y={moth.y} s={0.85} flap={0.5 + 0.5 * Math.sin(T * 60)} rot={-14 + Math.sin(T * 5) * 8} />
        </Plane>
      )}
      {children}
      {/* C2-04: the shop light dims to a spotlight on the host */}
      {dim > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 46%, rgba(0,0,0,0) 26%, rgba(11,19,36,${(0.82 * dim).toFixed(2)}) 52%)`}} />}
    </AbsoluteFill>
  );
};

// C2-02 (96.95–97.84) the insert: the card slaps down on the counter; the host's finger taps it.
const CardInsert: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([{t: 96.95, z: 1.0, fx: 960, fy: 560}, {t: 97.84, z: 1.12, fx: 990, fy: 590, e: lin}], T);
  const drop = easeIn(seg(T, 96.95, 97.12));
  const squash = 1 - 0.08 * wobble(T, 97.12, 8, 40);
  const tap = bump(T, 97.4, 0.22);
  const skin = skinTones[HOST.skin];
  const sleeve = OUTFITS[HOST.outfit].sleeve;
  return (
    <AbsoluteFill style={{background: SHOP_WALL}}>
      <InkDefs rim="#FFE9C2" />
      <Plane cam={cam} depth={0.6} blur={5}>
        <g transform="translate(0 -260)"><ShopBack /></g>
        <Person look={SHOPKEEPER} state={st({...ACT.idle, lookY: 0.6}, 'curious', life(T, 2.1))} x={1460} feet={560} scale={0.9} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <g filter={`url(#${INK.L})`}>
          <path d="M -200 250 L 2120 250 L 2120 1200 L -200 1200 Z" fill={WOOD_LT} />
        </g>
        <g stroke={mix(WOOD_LT, WOOD, 0.6)} strokeWidth={4} opacity={0.5} fill="none">
          {[330, 470, 640, 850, 1090].map((gy, i) => <path key={gy} d={`M -200 ${gy} Q 700 ${gy - 20 + i * 6} 2120 ${gy + 10}`} />)}
        </g>
        <path d="M -200 250 L 600 250 L 1300 1200 L -200 1200 Z" fill="#FFF3D6" opacity={0.2} />
        <Contact cx={340} cy={800} rx={250} o={0.3} />
        <g transform="translate(330 700) scale(1 0.82) rotate(-12)"><Wallet x={0} y={0} w={420} /></g>
        <Contact cx={1580} cy={880} rx={60} o={0.3} />
        <GoldCoin x={1580} y={860} r={46} tilt={1} />
        <ellipse cx={1010} cy={720} rx={470 * drop} ry={70 * drop} fill={C.deepInk} opacity={0.16} style={{filter: 'blur(18px)'}} />
        <g transform={`translate(990 ${lerp(-500, 620, drop)}) rotate(${(1 - drop) * 50}) scale(${(1 + (1 - drop) * 0.5) * (2 - squash)} ${0.9 * (1 + (1 - drop) * 0.5) * squash}) skewX(-4)`}>
          <BankCard x={0} y={0} w={820} rot={-4} />
        </g>
        {/* dust puffs on the slap */}
        {T > 97.12 && [[-460, 0], [460, 20], [-300, 90], [320, 100]].map(([dx, dy], i) => {
          const p = seg(T, 97.12, 97.6);
          return <circle key={i} cx={1000 + dx * (1 + p * 0.3)} cy={720 + dy - p * 40} r={18 + p * 30} fill={C.snow} opacity={0.5 * (1 - p)} />;
        })}
        <Glint x={1330} y={420} s={0.9} o={tri(T, 97.2, 97.4, 97.84)} />
      </Plane>
      <Plane cam={cam} depth={1.2} blur={1.5}>
        <HandDown x={1260} y={lerp(-200, 250, easeOut(seg(T, 97.15, 97.38))) - 40 + tap * 40} s={0.95} skin={skin} sleeve={sleeve} rot={-16} />
      </Plane>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C2-05 (100.37–102.45) through the glasses lens to the globe: it turns to Europe, the pin drops on the UK.
// ======================================================================================================
const UK: [number, number] = [-1.6, 53.0];
const GlobeUK: React.FC<{T: number; lens: {x: number; y: number; r: number}}> = ({T, lens}) => {
  const turn = ease(seg(T, 100.37, 101.4));
  const dive = easeIn(seg(T, 102.0, 102.45));
  // the whole planet sits inside the glasses lens first, then grows to fill the frame
  const open = ease(seg(T, 100.37, 100.9));
  const R = lerp(lens.r * 0.8, 560, open) * lerp(1, 1500 / 560, ease(seg(T, 100.9, 101.7))) * Math.pow(5, dive);
  const cx = lerp(lens.x, 960, open), cy = lerp(lens.y, 560, open);
  const ip = geoInterpolate([40, 10], [UK[0], UK[1] - 4]);
  const c = ip(turn);
  const lon = c[0] + (UK[0] - c[0]) * dive, lat = c[1] + (UK[1] - c[1]) * dive;
  const pin = T >= 100.59 ? {at: UK, drop: 1 - bounce(seg(T, 100.59, 101.0)), ring: T > 101.0 ? ((T - 101.0) % 0.8) / 0.8 : 0, label: 'UK', labelOpacity: seg(T, 100.9, 101.15) * (1 - dive)} : null;
  return (
    <AbsoluteFill>
      <Globe lon={lon} lat={lat} R={R} cx={cx} cy={cy} clouds={0.35} stars={R < 1400} cloudDrift={T * 3} pin={pin} frontClouds={seg(T, 102.1, 102.45)} frontZoom={1 + 1.2 * seg(T, 102.1, 102.45)} />
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C2-06/07 (102.33–106.73) the jar of all the money: a thin 3% of notes and coins, the rest is numbers.
// ======================================================================================================
const JAR_CAM: CamKey[] = [
  {t: 102.33, z: 1.7, fx: 960, fy: 260},
  {t: 103.5, z: 1.85, fx: 1060, fy: 880}, // crane down the tall empty jar to the thin layer
  {t: 105.32, z: 1.9, fx: 1080, fy: 890, e: lin},
  {t: 106.25, z: 1.0, fx: 960, fy: 540}, // pull back: the whole jar
  {t: 106.73, z: 0.98, fx: 960, fy: 540, e: lin},
];
const JarScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(JAR_CAM, T);
  const pour = seg(T, 102.4, 103.45);
  const r = rng(206);
  return (
    <MoneyJar cam={cam} fill={ease(seg(T, 105.45, 106.6))} layer={pour} label={easeOut(seg(T, 103.7, 104.0))} rise={seg(T, 105.5, 106.6)}>
      {/* notes and coins tumbling down inside the jar */}
      {T < 103.6 && Array.from({length: 14}, (_, i) => {
        const t0 = 102.33 + i * 0.07, p = seg(T, t0, t0 + 0.5);
        if (p <= 0 || p >= 1) return null;
        const x = 700 + r() * 520, y = lerp(220, 930, easeIn(p));
        return i % 3 === 1 ? <GoldCoin key={i} x={x} y={y} r={16} tilt={Math.abs(Math.cos(T * 12 + i))} /> : (
          <rect key={i} x={x - 26} y={y - 12} width={52} height={24} rx={3} fill={mix('#8FC79A', C.paperCream, 0.25)} stroke={mix('#5E9C6B', C.inkNavy, 0.2)} strokeWidth={2} transform={`rotate(${T * 300 + i * 40} ${x} ${y})`} />
        );
      })}
    </MoneyJar>
  );
};

// ======================================================================================================
// C2-08 (106.73–108.81) the digits stream into a huge vault; it swings open: one small laptop on a stool.
// ======================================================================================================
const VAULT_CAM: CamKey[] = [
  {t: 106.73, z: 1.0, fx: 960, fy: 540},
  {t: 107.3, z: 1.02, fx: 950, fy: 545, e: lin},
  {t: 108.09, z: 2.7, fx: 900, fy: 650}, // push in through the door
  {t: 108.81, z: 2.7, fx: 900, fy: 650, e: lin}, // locked off: the stillness is the joke
];
const VaultScene: React.FC<{T: number}> = ({T}) => <Vault cam={camAt(VAULT_CAM, T)} door={easeOutBack(seg(T, 107.13, 107.6))} stream={seg(T, 106.73, 107.9)} />;

// ======================================================================================================
// C2-09 (108.81–112.24) into the laptop screen: the Notebook of who owns what; one amount ticks over.
// ======================================================================================================
const LedgerScene: React.FC<{T: number}> = ({T}) => {
  const p = seg(T, 108.81, 109.15);
  if (p < 1) {
    // diving at the laptop's screen (it sits at 900, 616 in the vault)
    const z = 2.7 * Math.pow(18, easeIn(p));
    return (
      <AbsoluteFill>
        <Vault cam={{z, fx: 900, fy: lerp(650, 616, p)}} />
        <AbsoluteFill style={{background: GLOW, opacity: easeIn(seg(p, 0.6, 1))}} />
      </AbsoluteFill>
    );
  }
  const tick = T >= 111.13;
  const flash = tri(T, 111.13, 111.2, 111.7);
  const cam = camAt([{t: 109.15, z: 1.12, fx: 960, fy: 560}, {t: 112.24, z: 1.0, fx: 960, fy: 540, e: lin}], T);
  const all: [string, string][] = [['SAM', '12'], ['MIA', tick ? '31' : '30'], ['YOU', '5'], ['TOM', '24'], ['BOB', '61'], ['ANA', '18']];
  const rows = all.slice(0, 1 + Math.floor(seg(T, 109.35, 110.47) * 5.999)); // written in, one name at a time
  return (
    <AbsoluteFill style={{background: WOOD_LT}}>
      <InkDefs />
      <Over cam={cam}>
        <rect x={-200} y={-200} width={2320} height={1480} fill={WOOD_LT} />
        <g stroke={mix(WOOD_LT, WOOD, 0.5)} strokeWidth={5} opacity={0.4} fill="none">
          {[120, 300, 520, 760, 980].map((gy, i) => <path key={gy} d={`M -200 ${gy} Q 900 ${gy - 24 + i * 9} 2120 ${gy + 14}`} />)}
        </g>
        <Ledger x={960} y={560} w={1500} rows={rows} tick={tick ? 1 : -1} />
        {flash > 0 && <circle cx={790} cy={695} r={90 * (1 + flash)} fill={C.signalCoral} opacity={0.25 * flash} />}
      </Over>
      <AbsoluteFill style={{background: GLOW, opacity: 1 - seg(T, 109.15, 109.4)}} />
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C2-10…12, C2-27/28 (112.24–117.49, 146.11–149.43) the Banker at his desk.
// ======================================================================================================
const BX = 1210, BF = 1120, BS = 1.16;
const LEDGER_AT = {x: BX - 330, y: 640, w: 500};
const BANK_CAM_A: CamKey[] = [
  {t: 112.24, z: 2.2, fx: LEDGER_AT.x, fy: 620},
  {t: 112.95, z: 1.0, fx: 960, fy: 540}, // dolly out: the Notebook is the Banker's
  {t: 113.65, z: 1.0, fx: 960, fy: 540, e: lin},
  {t: 116.1, z: 1.24, fx: 1140, fy: 470, e: lin}, // slow push on the Banker
  {t: 116.45, z: 1.3, fx: 1400, fy: 400}, // C2-12: toward the calendar
  {t: 117.49, z: 1.36, fx: 1480, fy: 380, e: lin},
];
const BANK_CAM_B: CamKey[] = [
  {t: 146.11, z: 1.0, fx: 960, fy: 540},
  {t: 148.55, z: 1.22, fx: 1000, fy: 520, e: lin}, // dolly in
  {t: 149.43, z: 1.22, fx: 1000, fy: 520, e: lin}, // locked off for the puff
];
const BANKER_POSES: PoseKey[] = [
  {t: 112.24, pose: {...ACT.idle, lookX: -0.4, lookY: 0.2}},
  {t: 112.6, pose: BACT.beam, d: 0.15}, // "fine": all teeth
  {t: 114.1, pose: {...BACT.beam, armR: {upper: -18, fore: -150, hand: 'fist'}, headTilt: -4, shoulderLift: 6}, d: 0.12}, // straightens his tie: "trust"
  {t: 114.5, pose: BACT.beam, d: 0.15},
  {t: 114.67, pose: BACT.hug, d: 0.15}, // "keeps": hugs the Notebook
  {t: 146.11, pose: {...ACT.idle, lookX: -0.5, lookY: -0.3}},
  {t: 146.8, pose: {...ACT.idle, armL: {upper: 64, fore: -40, hand: 'point'}, lookX: -0.8, lookY: 0.5, headTilt: 4}, d: 0.2}, // checks the Notebook
  {t: 147.7, pose: {...ACT.idle, armL: {upper: 30, fore: -10, hand: 'point'}, lookX: -0.5, lookY: -0.3, headTilt: -5}, d: 0.2},
];
const BankerScene: React.FC<{T: number; F: number}> = ({T}) => {
  const B = T >= 146;
  const cam = B ? camAt(BANK_CAM_B, T) : camAt(BANK_CAM_A, T);
  // rack focus to the calendar (C2-12)
  const rack = !B ? ease(seg(T, 116.1, 116.4)) : 0;
  // calendar pages flip and land on 2008 (C2-12)
  const flipP = seg(T, 115.75, 116.21);
  const year = 2004 + Math.min(4, Math.floor(flipP * 4.999));
  const pageTurn = flipP < 1 ? (flipP * 5) % 1 : 0;
  const tear = seg(T, 117.25, 117.49);
  // the hug (C2-11): the open Notebook snaps shut into his arms
  const hug = !B && T >= 114.67 ? ease(seg(T, 114.67, 114.85)) : 0;
  // C2-27/28: the copied coin floats up, he checks the Notebook, the copy fizzles; then the puff
  const coinIn = easeOut(seg(T, 146.2, 146.9));
  const fizz = seg(T, 147.75, 148.35);
  const scan = seg(T, 147.01, 147.6);
  const gone = B && T >= 148.7;
  const puff = seg(T, 148.55, 149.2);
  const drop = bounce(seg(T, 148.72, 149.05));
  const e: HostState['expression'] = B ? (T > 147.6 ? 'smug' : 'curious') : T < 112.6 ? 'happy' : T < 114.67 ? 'happy' : 'smug';
  const grin = !B && T > 114.23 && T < 114.67 ? 'E' : !B && T > 112.6 ? 'E' : undefined;
  return (
    <AbsoluteFill style={{background: MARBLE}}>
      <InkDefs rim="#E9F2FF" />
      <Plane cam={cam} depth={0.6} blur={lerp(3, 0, rack)}>
        <HallBack calendar={String(year)} />
        {flipP > 0 && flipP < 1 && (
          <g transform={`translate(1470 224) scale(1 ${Math.cos(pageTurn * Math.PI)}) translate(-1470 -224)`}>
            <rect x={1470} y={150 + 74} width={260} height={226} fill={mix(C.snow, C.slate, pageTurn * 0.3)} />
            {pageTurn < 0.5 && <Txt x={1600} y={370} size={86}>{String(year + 1)}</Txt>}
          </g>
        )}
        {!B && tear > 0 && (
          <g transform={`translate(${1600 + tear * 300} ${300 - tear * 260}) rotate(${tear * 40}) scale(${1 + tear * 1.5})`}>
            <rect x={-130} y={-76} width={260} height={226} fill={C.snow} stroke={C.inkNavy} strokeWidth={3} />
            <Txt x={0} y={70} size={86}>2008</Txt>
          </g>
        )}
      </Plane>
      <Plane cam={cam} depth={0.85} blur={lerp(1.4, 3, rack)}>
        {!B && <QueueRope x0={-40} x1={640} y={930} n={4} />}
        {!B && CUSTOMERS.map((look, i) => (
          <Person key={i} look={look} state={st({...ACT.idle, lookX: 0.8, lookY: T > 114.6 ? -0.1 : 0, headTilt: (i % 2 ? 4 : -3) + (T > 114.67 && i === 2 ? 6 : 0)}, T > 114.67 ? (i % 2 ? 'concerned' : 'deadpan') : i === 1 ? 'concerned' : 'curious', life(T, i * 0.7))} x={40 + i * 170} feet={950 - i * 4} scale={0.72} />
        ))}
      </Plane>
      <Plane cam={cam} depth={1} blur={rack * 2.5}>
        {/* the chair (seen when he's gone) */}
        <g filter={`url(#${INK.L})`}>
          <rect x={BX - 140} y={560} width={220} height={300} rx={44} fill={mix(C.signalCoral, C.inkNavy, 0.45)} />
        </g>
        {!gone && (
          <g opacity={1 - seg(T, 148.6, 148.72)}>
            <Person look={BANKER} state={st(poseAt(BANKER_POSES, T), e, life(T, 0.3, {viseme: grin}))} x={BX} feet={BF} scale={BS} />
            <EarPen x={BX + 86 * BS} y={BF - 575 * BS} s={0.7} />
            {hug > 0 && <NotebookClosed x={BX - 6} y={BF - 330 * BS} w={lerp(60, 170, hug)} rot={-6} />}
          </g>
        )}
        <Desk x={BX - 60} top={850} w={980} />
        <g filter={`url(#${INK.L}-thin)`}>
          <path d={`M ${BX - 460} 856 L ${BX - 420} 760 L ${BX - 140} 760 L ${BX - 100} 856 Z`} fill={mix(WOOD, C.inkNavy, 0.3)} />
        </g>
        {!B && hug < 1 && (
          <g transform={`translate(${lerp(LEDGER_AT.x, BX, hug)} ${lerp(LEDGER_AT.y, BF - 330 * BS, hug)}) scale(${1 - hug} 1) translate(${-LEDGER_AT.x} ${-LEDGER_AT.y})`}>
            <Ledger x={LEDGER_AT.x} y={LEDGER_AT.y} w={LEDGER_AT.w} rows={[['SAM', '12'], ['MIA', '31'], ['YOU', '5'], ['TOM', '24'], ['BOB', '61'], ['ANA', '18']]} tick={1} rot={-3} />
          </g>
        )}
        {B && (
          <g transform={T >= 148.72 ? `translate(${LEDGER_AT.x} ${lerp(LEDGER_AT.y, 822, drop)}) scale(1 ${lerp(1, 0.3, drop)}) translate(${-LEDGER_AT.x} ${-LEDGER_AT.y})` : undefined}>
            <Ledger x={LEDGER_AT.x} y={LEDGER_AT.y} w={LEDGER_AT.w} rows={[['SAM', '12'], ['MIA', '31'], ['YOU', '5'], ['TOM', '24'], ['BOB', '61'], ['ANA', '18']]} tick={scan >= 1 ? 0 : -1} rot={-3} />
            {/* his finger runs down the page */}
            {scan > 0 && scan < 1 && T < 148.6 && <rect x={LEDGER_AT.x - 230} y={LEDGER_AT.y - 70 + scan * 190} width={210} height={10} rx={5} fill={C.signalCoral} opacity={0.7} />}
            {scan >= 1 && T < 148.6 && (
              <g transform={`translate(${LEDGER_AT.x - 120} ${LEDGER_AT.y - 40}) rotate(-12) scale(${easeOutBack(seg(T, 147.6, 147.85))})`}>
                <rect x={-80} y={-26} width={160} height={52} rx={8} fill="none" stroke={C.signalCoral} strokeWidth={6} />
                <Txt x={0} y={14} size={36} fill={C.signalCoral}>SPENT</Txt>
              </g>
            )}
          </g>
        )}
        {!B && hug === 0 && <Glint x={BX - 120} y={460} s={0.7} o={tri(T, 112.73, 112.9, 113.3)} />}
        {/* Sam's copied coin floats up to him… and fizzles */}
        {B && T < 148.4 && fizz < 1 && (
          <g opacity={1 - fizz}>
            <BCoin x={lerp(300, 760, coinIn)} y={lerp(1100, 380, coinIn) + Math.sin(T * 4) * 8} r={56 * (1 - fizz * 0.7)} ghost={1} />
          </g>
        )}
        {B && fizz > 0 && fizz < 1 && <Fizzle x={760} y={380} p={fizz} />}
        {/* the puff of smoke */}
        {puff > 0 && puff < 1 && [[0, -560, 120], [-90, -480, 90], [100, -470, 100], [-40, -380, 110], [60, -300, 90], [0, -640, 80]].map(([dx, dy, r], i) => (
          <circle key={i} cx={BX + dx * (1 + puff * 0.6)} cy={BF + dy * BS - puff * 60} r={r * BS * easeOut(Math.min(1, puff * 3)) * (1 + puff * 0.3)} fill={mix(C.snow, C.slate, 0.15)} opacity={1 - easeIn(puff)} />
        ))}
      </Plane>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C2-13/14 (117.49–121.72) 2008: the banks wobble, one buckles; the government throws a life ring.
// ======================================================================================================
const CityScene: React.FC<{T: number}> = ({T}) => {
  const shake = 10 * wobble(T, 118.77, 4, 36);
  const fx = T < 119.95 ? lerp(860, 960, seg(T, 117.49, 119.83)) : lerp(820, 1180, ease(seg(T, 120.0, 120.8)));
  const cam = {z: T < 119.83 ? lerp(1.0, 1.06, seg(T, 117.49, 119.83)) : 1.1, fx: fx + shake, fy: 540 + shake * 0.5};
  const jelly = (k: number, ph: number) => Math.sin(T * 9 + ph) * k;
  const landed = seg(T, 120.55, 120.71);
  const calm = 1 - ease(seg(T, 120.71, 121.2));
  const amp = lerp(0.4, 1, seg(T, 117.6, 118.6));
  const wob: [number, number, number] = [jelly(5 * amp, 0), jelly(9 * amp, 1.3) * (T > 120.71 ? calm : 1) + (T > 120.71 ? 3 * wobble(T, 120.71, 4, 14) : 0), jelly(7 * amp, 2.4)];
  const fly = seg(T, 120.0, 120.55);
  const ring = T >= 120.0 ? {x: lerp(470, 1230, fly), y: lerp(640, 300, fly) - Math.sin(fly * Math.PI) * 220, r: lerp(40, 120, fly), rot: -20 + fly * 300, land: landed} : null;
  const pg = seg(T, 117.49, 118.9);
  const page = pg < 1 ? {x: lerp(-200, 1700, pg), y: 200 + Math.sin(pg * 6) * 60 - pg * 120, rot: pg * 360, s: lerp(1.6, 0.8, pg)} : null;
  return (
    <City2008
      cam={cam}
      wob={wob}
      buckle={easeOutBack(seg(T, 118.77, 119.1)) * (1 - 0.6 * ease(seg(T, 120.71, 121.3)))}
      papers={easeOut(seg(T, 118.8, 119.6))}
      litter={seg(T, 119.0, 119.8)}
      lines={T < 120.71 ? amp : calm}
      ring={ring}
      rope={T >= 120.0 ? 1 - seg(T, 120.9, 121.3) : 0}
      throwArm={easeOutBack(seg(T, 119.85, 120.05))}
      page={page}
    />
  );
};

// ======================================================================================================
// C2-15 (121.72–124.57) one lit window in a dark apartment block: someone typing; the name on the screen.
// ======================================================================================================
const NIGHT = mix(C.inkNavy, C.deepInk, 0.4);
const WIN = {x: 1040, y: 360, w: 240, h: 270};
const Apartment: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([
    {t: 121.72, z: 1.0, fx: 960, fy: 1200},
    {t: 122.9, z: 1.0, fx: 1000, fy: 520}, // crane up to the window
    {t: 123.45, z: 3.4, fx: WIN.x + WIN.w / 2, fy: WIN.y + WIN.h / 2 + 10, e: ease}, // and in
    {t: 124.57, z: 3.6, fx: WIN.x + WIN.w / 2, fy: WIN.y + WIN.h / 2 + 10, e: lin},
  ], T);
  const r = rng(215);
  const typed = seg(T, 123.53, 124.2);
  const typing = Math.sin(T * 30) > 0 ? 2 : 0;
  return (
    <AbsoluteFill style={{background: NIGHT}}>
      <InkDefs rim={GLOW} shadow={C.deepInk} />
      <Over cam={cam}>
        <rect x={-600} y={-1200} width={3200} height={3200} fill={mix(C.deepInk, '#2A3A6A', 0.35)} />
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={r() * 1920} cy={-900 + r() * 1100} r={1 + r() * 1.5} fill={C.snow} opacity={0.5} />)}
        <circle cx={1600} cy={-60} r={50} fill={C.paperCream} opacity={0.9} />
        {/* neighbours, dark */}
        <rect x={-300} y={200} width={560} height={1600} fill={mix(C.deepInk, C.inkNavy, 0.3)} />
        <rect x={1700} y={120} width={600} height={1700} fill={mix(C.deepInk, C.inkNavy, 0.3)} />
        {/* the block */}
        <g filter={`url(#${INK.L})`}>
          <rect x={360} y={-80} width={1300} height={1800} fill={mix(C.slate, C.deepInk, 0.55)} />
        </g>
        {Array.from({length: 6}, (_, row) => Array.from({length: 5}, (_, col) => {
          const x = 420 + col * 260, y = -40 + row * 360;
          if (x === WIN.x && y === WIN.y) return null;
          const warm = r() < 0.12;
          return <rect key={`${row}-${col}`} x={x} y={y} width={WIN.w} height={WIN.h} fill={warm ? '#5A4A3A' : mix(C.deepInk, C.inkNavy, 0.25)} stroke={mix(C.slate, C.deepInk, 0.3)} strokeWidth={10} />;
        }))}
        {/* the one lit window: the screen, the back of someone typing */}
        <g>
          <defs><clipPath id="c2-win"><rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} /></clipPath></defs>
          <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill={mix(NIGHT, C.slate, 0.2)} />
          <g clipPath="url(#c2-win)">
            <ellipse cx={WIN.x + 150} cy={WIN.y + 120} rx={200} ry={150} fill={GLOW} opacity={0.18} style={{filter: 'blur(14px)'}} />
            <rect x={WIN.x + 70} y={WIN.y + 50} width={160} height={110} rx={8} fill={mix(C.slate, C.deepInk, 0.4)} />
            <rect x={WIN.x + 76} y={WIN.y + 56} width={148} height={98} rx={4} fill={mix(GLOW, C.deepInk, 0.8)} />
            <rect x={WIN.x + 100} y={WIN.y + 60} width={100} height={92} fill={C.snow} />
            <text x={WIN.x + 150} y={WIN.y + 74} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={7.5} fill={C.inkNavy}>Bitcoin: A Peer-to-Peer</text>
            <text x={WIN.x + 150} y={WIN.y + 83} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={7.5} fill={C.inkNavy}>Electronic Cash System</text>
            <text x={WIN.x + 150} y={WIN.y + 96} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={8} fill={C.slate}>{'Satoshi Nakamoto'.slice(0, Math.round(16 * typed))}{typed > 0 && typed < 1 ? '|' : ''}</text>
            {Array.from({length: 5}, (_, i) => <rect key={i} x={WIN.x + 108} y={WIN.y + 104 + i * 8} width={i % 3 === 2 ? 50 : 84} height={3} fill={C.slate} opacity={0.35} />)}
            <rect x={WIN.x + 40} y={WIN.y + 186} width={220} height={14} fill={mix(WOOD, C.inkNavy, 0.4)} />
            <g transform={`translate(0 ${typing})`}>
              <Silhouette x={WIN.x + 120} y={WIN.y + 210} s={0.42} rim={GLOW} face={false} />
            </g>
          </g>
          <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="none" stroke={mix(C.slate, C.deepInk, 0.2)} strokeWidth={10} />
          <line x1={WIN.x + WIN.w / 2} x2={WIN.x + WIN.w / 2} y1={WIN.y} y2={WIN.y + WIN.h} stroke={mix(C.slate, C.deepInk, 0.2)} strokeWidth={6} />
        </g>
        {/* the street */}
        <rect x={-600} y={1700} width={3200} height={600} fill={mix(C.deepInk, C.slate, 0.25)} />
        {[700, 1400].map((x) => (
          <g key={x}>
            <rect x={x - 6} y={1460} width={12} height={240} fill={C.deepInk} />
            <circle cx={x} cy={1456} r={16} fill="#FFE3A3" />
            <circle cx={x} cy={1456} r={60} fill="#FFE3A3" opacity={0.2} style={{filter: 'blur(10px)'}} />
          </g>
        ))}
      </Over>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C2-16…18 (124.57–129.84) the paper: nine pages, paper planes out of the window; the chair turns: "?".
// ======================================================================================================
const ROOM_CAM: CamKey[] = [
  {t: 124.57, z: 1.9, fx: 1120, fy: 630},
  {t: 125.9, z: 2.05, fx: 1080, fy: 620, e: lin}, // push in on the screen
  {t: 126.6, z: 1.0, fx: 960, fy: 540}, // the planes fly past the lens; pull back to the room
  {t: 129.38, z: 1.02, fx: 1000, fy: 540, e: lin},
  {t: 129.46, z: 1.16, fx: 1380, fy: 500, e: easeOut}, // tiny punch-in on "Still."
  {t: 129.84, z: 1.17, fx: 1385, fy: 500, e: lin},
];
const RoomScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(ROOM_CAM, T);
  const fan = easeOut(seg(T, 125.25, 125.85));
  const fold = ease(seg(T, 126.09, 126.7));
  const shrug = bump(T, 128.16, 0.8) + 0.55 * bump(T, 129.4, 0.42);
  const lens = seg(T, 126.2, 126.62);
  return (
    <AbsoluteFill>
      <SatoshiRoom
        cam={cam}
        page={Math.max(1, Math.min(9, 1 + Math.floor(seg(T, 125.25, 125.9) * 8.999)))}
        fan={fan}
        pages={1 - seg(T, 126.09, 126.3)}
        fold={T >= 126.09 ? fold : 0}
        swivel={ease(seg(T, 126.82, 127.3))}
        shrug={shrug}
        q={T > 128.16 ? (T - 128.16) * 1.6 : 0.1}
      />
      {/* one plane flies past the lens */}
      {lens > 0 && lens < 1 && (
        <Over>
          <g transform={`translate(${lerp(1100, -300, lens)} ${lerp(560, 300, lens)}) rotate(-14) scale(${lerp(1.2, 6, easeIn(lens))})`}>
            <path d="M -50 0 L 50 -16 L -20 20 Z" fill={C.snow} />
            <path d="M -50 0 L 50 -16 L -10 6 Z" fill={mix(C.snow, C.slate, 0.25)} />
          </g>
        </Over>
      )}
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C2-19…21 (129.84–135.82) straight to anyone, no bank in the middle… and straight into a problem.
// ======================================================================================================
const coinTAt = (T: number) => (T < 131.37 ? 0 : T < 132.91 ? lerp(0, 0.4, easeOut(seg(T, 131.37, 131.75))) : lerp(0.4, 1, easeIn(seg(T, 133.0, 133.4))));
const MapScene: React.FC<{T: number}> = ({T}) => {
  if (T >= 134.29) return <BarrierScene T={T} />;
  const ct = coinTAt(T);
  const c = mapAt(ct);
  const follow = T >= 131.37 && T < 133.5;
  const cam = camAt([
    {t: 129.84, z: 1.0, fx: 960, fy: 540},
    {t: 131.3, z: 1.06, fx: 900, fy: 545, e: lin},
    {t: 131.75, z: 1.35, fx: mapAt(0.4).x + 120, fy: 560}, // whip with the coin
    {t: 132.5, z: 1.3, fx: mapAt(0.45).x, fy: 600, e: lin},
    {t: 132.9, z: 1.35, fx: mapAt(0.48).x, fy: 640, e: lin},
    {t: 133.5, z: 1.15, fx: 1250, fy: 560}, // tracking with the coin to Mia
    {t: 134.29, z: 1.08, fx: 1160, fy: 545, e: lin},
  ], T);
  const aside = easeOutBack(seg(T, 132.91, 133.2));
  const lift = T >= 131.13 ? easeOutBack(seg(T, 131.13, 131.3)) : 0;
  return (
    <StraightToAnyone
      cam={cam}
      coinT={null}
      trail={follow || T >= 133.5 ? 1 : 0}
      lit={seg(T, 131.85, 132.35)}
      aside={aside}
      step={T >= 132.91 && T < 133.3 ? Math.sin((T - 132.91) * 30) : 1}
      puff={tri(T, 132.95, 133.05, 133.6)}
      sent={T >= 131.4}
      got={T >= 133.42}
    >
      {T >= 131.37 && ct > 0 && ct < 1 && <line x1={mapAt(0).x} y1={mapAt(0).y} x2={c.x} y2={c.y} stroke={C.snow} strokeWidth={7} strokeLinecap="round" />}
      <g transform={`translate(${c.x} ${c.y}) scale(${1 + 0.25 * lift - 0.25 * seg(T, 131.3, 131.37) + (T >= 133.42 ? -0.4 * ease(seg(T, 133.42, 133.6)) : 0)}) translate(${-c.x} ${-c.y})`}>
        <circle cx={c.x} cy={c.y} r={110} fill={GLOW} opacity={0.22} style={{filter: 'blur(16px)'}} />
        <BCoin x={c.x} y={c.y} r={74} sx={T > 132.5 && T < 132.91 ? 0.8 + 0.2 * Math.cos(T * 18) : 1} />
      </g>
      {/* motion streaks while it zips */}
      {((T > 131.37 && T < 131.75) || (T > 133.0 && T < 133.4)) && [0, 1, 2].map((i) => <line key={i} x1={c.x - 120 - i * 40} x2={c.x - 260 - i * 50} y1={c.y - 30 + i * 30} y2={c.y - 26 + i * 30} stroke={C.snow} strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
      {T >= 133.42 && <circle cx={mapAt(1).x} cy={mapAt(1).y} r={200 * easeOut(seg(T, 133.42, 133.9))} fill="none" stroke={GLOW} strokeWidth={10} opacity={1 - seg(T, 133.42, 133.9)} />}
    </StraightToAnyone>
  );
};
/** C2-21: the coin zips again and smacks into a striped barrier on "problem"; it wobbles flat. */
const BarrierScene: React.FC<{T: number}> = ({T}) => {
  const hit = 135.42;
  const shake = 12 * wobble(T, hit, 6, 40);
  const cam = {z: 1.35, fx: 980 + shake, fy: 560 + shake * 0.4};
  const bx = mapAt(0.62);
  const up = easeOutBack(seg(T, 134.6, 134.9));
  const go = easeIn(seg(T, 134.95, hit));
  const after = T >= hit;
  const p = after ? mapAt(0.62 - 0.08 * easeOut(seg(T, hit, hit + 0.25))) : mapAt(lerp(0.3, 0.6, go));
  const settle = seg(T, hit + 0.15, hit + 0.4);
  const spin = after ? Math.cos((T - hit - 0.15) * 26) * Math.exp(-Math.max(0, T - hit - 0.15) * 3.5) : 1;
  return (
    <StraightToAnyone cam={cam} coinT={null} trail={0} lit={1} aside={1} puff={0}>
      {/* the barrier: two posts and a striped boom across the line */}
      <g transform={`translate(${bx.x + 60} ${bx.y}) rotate(-88) scale(${up} 1)`}>
        <rect x={-190} y={-22} width={380} height={44} rx={10} fill={C.snow} stroke={C.inkNavy} strokeWidth={5} />
        {[-150, -70, 10, 90].map((sx) => <rect key={sx} x={sx} y={-20} width={40} height={40} fill={C.signalCoral} />)}
      </g>
      {[-1, 1].map((k) => <circle key={k} cx={bx.x + 60} cy={bx.y + k * 200 * up} r={22} fill={mix(C.slate, C.inkNavy, 0.3)} stroke={C.inkNavy} strokeWidth={4} />)}
      {T > 134.95 && !after && [0, 1, 2].map((i) => <line key={i} x1={p.x - 120 - i * 40} x2={p.x - 260 - i * 50} y1={p.y - 30 + i * 30} y2={p.y - 26 + i * 30} stroke={C.snow} strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
      {T > 134.29 && (
        <g transform={`translate(${p.x} ${p.y}) scale(${after ? lerp(0.7, 1, settle) : 1} ${after ? lerp(1.1, 1, settle) : 1}) translate(${-p.x} ${-p.y})`}>
          <BCoin x={p.x} y={p.y} r={74} sx={after ? spin : 1} />
        </g>
      )}
      {after && T < hit + 0.5 && [0, 1, 2, 3].map((i) => {
        const a = (-60 + i * 40) * (Math.PI / 180);
        const q = seg(T, hit, hit + 0.4);
        return <line key={i} x1={bx.x + 30 + Math.cos(a + Math.PI) * 90} y1={bx.y + Math.sin(a + Math.PI) * 90} x2={bx.x + 30 + Math.cos(a + Math.PI) * (130 + q * 50)} y2={bx.y + Math.sin(a + Math.PI) * (130 + q * 50)} stroke={C.inkNavy} strokeWidth={7} strokeLinecap="round" opacity={1 - q} />;
      })}
    </StraightToAnyone>
  );
};

// ======================================================================================================
// C2-22 (135.82–137.65) Ctrl+C, Ctrl+V: the coin's exact copy pops out.
// ======================================================================================================
const KeysScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([
    {t: 135.82, z: 1.45, fx: 560, fy: 760},
    {t: 136.7, z: 1.5, fx: 600, fy: 750, e: lin},
    {t: 136.84, z: 1.35, fx: 1400, fy: 330, e: easeOut}, // snap to the screen
    {t: 137.65, z: 1.38, fx: 1410, fy: 330, e: lin},
  ], T);
  const ctrl = Math.max(tri(T, 135.9, 135.98, 136.4), tri(T, 136.32, 136.4, 136.8));
  return (
    <CopyPaste
      cam={cam}
      ctrl={ctrl > 0 ? 1 : 0}
      c={T > 136.0 && T < 136.32 ? 1 : 0}
      v={T > 136.45 && T < 136.75 ? 1 : 0}
      vLit={T > 136.45 ? 1 : 0}
      copy={T >= 137.0 ? easeOutBack(seg(T, 137.0, 137.25)) : 0}
      capC={seg(T, 136.0, 136.15)}
      capV={seg(T, 136.45, 136.6)}
    />
  );
};

// ======================================================================================================
// C2-23…26 (137.65–146.11) Sam at the corner shop: buy candy, copy the coin, buy more candy. Double spending.
// ======================================================================================================
const PILE = (() => {
  const r = rng(39);
  const out: {x: number; y: number; rot: number; c: string; row: number}[] = [];
  const CANDY = [C.signalCoral, C.insightTeal, C.logicAmber, mix(C.signalCoral, C.snow, 0.4), mix(C.insightTeal, C.snow, 0.35)];
  for (let row = 0; row < 26; row++) {
    const y = 680 - row * 40;
    const half = 360 - row * 6;
    for (let i = 0; i < 7; i++) {
      const x = 1480 + (i - 3) * (half / 3.2) + (r() - 0.5) * 40;
      out.push({x, y: y + (r() - 0.5) * 20, rot: (r() - 0.5) * 70, c: CANDY[Math.floor(r() * CANDY.length)], row});
    }
  }
  return out;
})();
const SAM_SHOP: PoseKey[] = [
  {t: 137.65, pose: {...BACT.hold, lookX: 0.6, lookY: -0.2, headTilt: -4}},
  {t: 139.0, pose: {...ACT.idle, armR: {upper: 120, fore: 40, hand: 'open'}, lookX: 0.9, lookY: 0, headTilt: -6}, d: 0.12}, // slaps the coin down
  {t: 139.5, pose: {...ACT.braggart, armR: {upper: 30, fore: -120, hand: 'fist'}, lookX: 0.6, lookY: 0}, d: 0.2},
  {t: 140.45, pose: {...ACT.braggart, armR: {upper: 30, fore: -128, hand: 'fist'}, lookX: 0.3, lookY: 0.5, headTilt: 6}, d: 0.12}, // taps the phone
  {t: 141.4, pose: {...ACT.braggart, armR: {upper: 30, fore: -120, hand: 'fist'}, lookX: 0.8, lookY: -0.3}, d: 0.2},
  {t: 144.17, pose: {...ACT.braggart, armR: {upper: 30, fore: -120, hand: 'fist'}, lookX: 0.6, lookY: -0.6, headTilt: -5}, d: 0.3},
];
const MIA_SHOP: PoseKey[] = [
  {t: 137.65, pose: {...ACT.crossed, lookX: 0.6, headTilt: 5}},
  {t: 142.9, pose: {...BACT.hold, lookX: 0.2, headTilt: 5}, d: 0.25}, // lifts the slate
];
const COIN1 = {x: 1000, y: 650}, COIN2 = {x: 1160, y: 650};
const AIR1 = {x: 1000, y: 290}, AIR2 = {x: 1220, y: 250};
const CandyScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([
    {t: 137.65, z: 1.12, fx: 700, fy: 600},
    {t: 139.0, z: 1.16, fx: 720, fy: 600, e: lin},
    {t: 139.11, z: 1.45, fx: 1000, fy: 640, e: lin}, // quick cut: the counter
    {t: 140.45, z: 1.5, fx: 1010, fy: 640, e: lin},
    {t: 140.51, z: 1.7, fx: 960, fy: 700, e: lin}, // quick cut: the phone and the coins
    {t: 141.45, z: 1.75, fx: 960, fy: 700, e: lin},
    {t: 141.49, z: 1.0, fx: 1060, fy: 620, e: lin}, // quick cut: wide…
    {t: 142.4, z: 1.06, fx: 1100, fy: 470}, // …tilt up the pile
    {t: 142.56, z: 1.0, fx: 960, fy: 540},
    {t: 144.17, z: 1.12, fx: 900, fy: 500, e: lin}, // push in
    {t: 146.11, z: 1.07, fx: 960, fy: 520, e: lin}, // slow drift
  ], T);
  const rub = T < 139.0 ? Math.sin(T * 22) * 6 : 0;
  const samPose = poseAt(SAM_SHOP, T);
  const sp: Pose = T < 139.0 ? {...samPose, armL: {...samPose.armL, fore: samPose.armL.fore + rub}, armR: {...samPose.armR, fore: samPose.armR.fore - rub}} : samPose;
  const slap = T >= 139.11;
  const copied = T >= 140.79;
  const pileK = easeOut(seg(T, 141.49, 142.1));
  const freeze = T >= 142.56 ? ease(seg(T, 142.56, 142.9)) : 0;
  const outline = seg(T, 142.7, 143.0);
  const dots = seg(T, 142.95, 143.2);
  const slate = easeOutBack(seg(T, 142.95, 143.25));
  const wobblePile = 4 * wobble(T, 145.51, 3, 12);
  const hand = easeOutBack(seg(T, 145.5, 145.75));
  const extra = seg(T, 144.17, 145.6);
  const c1 = {x: lerp(COIN1.x, AIR1.x, freeze), y: lerp(COIN1.y, AIR1.y, freeze)};
  const c2 = {x: lerp(COIN2.x, AIR2.x, freeze), y: lerp(COIN2.y, AIR2.y, freeze)};
  const m = holdAt(330, 1150, 1.42, true);
  const gray = T >= 142.56 && T < 144.17 ? 0.35 : 0;
  return (
    <AbsoluteFill style={{background: SHOP_WALL}}>
      <InkDefs rim="#FFE9C2" />
      <Plane cam={cam} depth={0.7} blur={2} filter={gray ? `grayscale(${gray})` : ''}>
        <ShopBack />
        {/* the shopkeeper hands over one bar, then vanishes under the pile */}
        {pileK < 0.6 && <Person look={SHOPKEEPER} state={st({...ACT.idle, armR: {upper: T > 139.3 && T < 140.3 ? 60 : 6, fore: -10, hand: 'open'}, lookX: -0.6, lookY: 0.3}, T > 140.8 ? 'surprised' : 'happy', life(T, 2.1))} x={1480} feet={820} scale={0.78} flip />}
        <Counter top={668} x0={900} />
      </Plane>
      <Plane cam={cam} depth={0.78} blur={1} filter={gray ? `grayscale(${gray})` : ''}>
        <g transform={`translate(1480 700) rotate(${wobblePile}) translate(-1480 -700)`}>
          {PILE.map((b, i) => {
            const show = b.row / 26 < pileK;
            return show ? <Bar key={i} x={b.x} y={b.y + (1 - pileK) * 200} rot={b.rot} c={b.c} /> : null;
          })}
          {/* the one bar Sam got for his coin */}
          {slap && pileK < 0.2 && <Bar x={lerp(1300, 1080, easeOut(seg(T, 139.4, 139.8)))} y={640} rot={-8} c={C.signalCoral} />}
          {hand > 0 && (
            <g transform={`translate(1390 ${lerp(560, 470, hand)}) rotate(${-18 + Math.sin(T * 14) * 14})`} filter={`url(#${INK.L})`}>
              <rect x={-30} y={0} width={60} height={150} rx={20} fill={mix(SHOPKEEPER.outfitColor ?? C.insightTeal, C.inkNavy, 0.1)} />
              <ellipse cx={0} cy={-10} rx={40} ry={44} fill={mix('#8A5A3C', C.paperCream, 0.1)} />
              {[-30, -10, 10, 30].map((fx, i) => <rect key={fx} x={fx - 8} y={-84} width={16} height={58} rx={8} fill={mix('#8A5A3C', C.paperCream, 0.1)} transform={`rotate(${(i - 1.5) * 12} ${fx} -24)`} />)}
              <rect x={30} y={-26} width={16} height={46} rx={8} fill={mix('#8A5A3C', C.paperCream, 0.1)} transform="rotate(-60 38 -4)" />
            </g>
          )}
        </g>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Person look={SAM} state={st(sp, T < 139.0 ? 'smug' : T < 142.56 ? 'proud' : 'happy', life(T, 0.5, {viseme: T > 138.0 ? 'E' : undefined}))} x={820} feet={1150} scale={1.42} />
        {T >= 139.4 && (
          <g transform={`translate(842 828) rotate(-10)`} filter={`url(#${INK.L}-thin)`}>
            <rect x={-30} y={-54} width={60} height={108} rx={12} fill={C.deepInk} />
            <rect x={-22} y={-44} width={44} height={86} rx={7} fill={GLOW} opacity={0.85 + 0.15 * tri(T, 140.6, 140.79, 141.0)} />
          </g>
        )}
        <Person look={MIA} state={st(poseAt(MIA_SHOP, T), 'deadpan', life(T, 1.7))} x={330} feet={1150} scale={1.42} />
        {slate > 0 && <g transform={`translate(330 ${m.y + 4}) scale(${slate}) translate(-330 ${-(m.y + 4)})`}><Slate x={330} y={m.y + 4} w={300} lines={['DOUBLE', 'SPENDING']} rot={-3} /></g>}
        {/* the coins: slapped down, copied with a flash, then frozen in the air with red outlines */}
        {slap && <BCoin x={c1.x} y={c1.y - (1 - easeOut(seg(T, 139.11, 139.25))) * 120} r={lerp(46, 66, freeze)} ring={outline} />}
        {copied && <BCoin x={c2.x} y={c2.y} r={lerp(46, 66, freeze) * easeOutBack(seg(T, 140.79, 140.98))} ring={outline} ghost={T > 144.17 ? 0.6 + 0.4 * Math.sin(T * 40) : 0} />}
        {copied && <circle cx={COIN2.x} cy={COIN2.y} r={160 * easeOut(seg(T, 140.79, 141.1))} fill="#FFF8DC" opacity={0.7 * (1 - seg(T, 140.79, 141.1))} />}
        {dots > 0 && <path d={`M ${c1.x + 80} ${c1.y - 8} L ${lerp(c1.x + 80, c2.x - 80, dots)} ${lerp(c1.y - 8, c2.y + 8, dots)}`} stroke={C.signalCoral} strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" />}
        {/* C2-26: more copies, glitching */}
        {extra > 0 && [[1420, 210], [860, 180], [1330, 360], [1120, 120]].map(([x, y], i) => {
          const k = easeOutBack(seg(T, 144.17 + i * 0.3, 144.4 + i * 0.3));
          return k > 0 ? <BCoin key={i} x={x + Math.sin(T * 50 + i) * 4} y={y} r={44 * k} ghost={0.8} /> : null;
        })}
      </Plane>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C2-29…31 (149.43–153.25) the empty hall; Satoshi's answer: everybody.
// ======================================================================================================
const HALL_CAM: CamKey[] = [
  {t: 149.43, z: 1.55, fx: 960, fy: 620},
  {t: 151.88, z: 1.15, fx: 900, fy: 590, e: lin}, // pull back slowly: huge and empty
  {t: 153.25, z: 1.0, fx: 960, fy: 540, e: easeOut}, // the big reveal
];
const EverybodyScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(HALL_CAM, T);
  const sil = easeOut(seg(T, 150.44, 150.85));
  const finger = easeOutBack(seg(T, 151.0, 151.25));
  const coinFade = 1 - seg(T, 151.9, 152.3);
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
            const t0 = 151.88 + ri * 0.14 + Math.abs(x - 960) / 960 * 0.22;
            const up = easeOutBack(seg(T, t0, t0 + 0.32));
            if (up <= 0) return null;
            const h = holdAt(x, row.feet, row.s, w.kid);
            const nb = 150 * row.s;
            return (
              <g key={i} transform={`translate(0 ${(1 - up) * 700 * row.s})`}>
                <Person look={w.look} state={st({...BACT.hold, lookX: (960 - x) / 1400, headTilt: (i % 3) * 3 - 3}, i % 4 === 1 ? 'proud' : 'happy', life(T, i * 0.6 + ri))} x={x} feet={row.feet} scale={row.s} />
                <NotebookClosed x={h.x} y={h.y - 4 * row.s - nb * 0.6} w={nb} rot={(i % 3) * 4 - 4} />
              </g>
            );
          })}
        </Plane>
      ))}
      <Plane cam={cam} depth={1}>
        {/* the empty chair, turning slowly */}
        <g transform={`translate(960 720) scale(${0.55 + 0.45 * Math.abs(Math.cos((T - 149.43) * 0.9))} 1) translate(-960 -720)`} filter={`url(#${INK.L})`}>
          <rect x={860} y={600} width={200} height={240} rx={40} fill={mix(C.signalCoral, C.inkNavy, 0.45)} />
        </g>
        <Desk x={960} top={830} w={820} />
        <g transform="translate(960 826) scale(1 0.32)">
          <Ledger x={0} y={-180} w={420} />
        </g>
        <Contact cx={960} cy={830} rx={220} o={0.2} />
        {/* Sam's copied coin hovers over the empty desk, turning left and right: who checks? */}
        {coinFade > 0 && (
          <g opacity={coinFade}>
            <BCoin x={960 + Math.sin((T - 149.43) * 2.4) * 40} y={640 + Math.sin(T * 3) * 10} r={52} sx={Math.cos((T - 149.43) * 3.2)} ghost={0.5} />
          </g>
        )}
      </Plane>
      {sil > 0 && (
        <Plane cam={{z: 1, fx: 960, fy: 540}} depth={1} blur={T > 151.88 ? 1.6 * seg(T, 151.88, 152.3) : 0}>
          <Silhouette x={lerp(-260, 40, sil)} y={720} s={1.2} finger={finger} rim={mix(C.logicAmber, C.snow, 0.4)} />
        </Plane>
      )}
    </AbsoluteFill>
  );
};

// ======================================================================================================
// THE CHAPTER
// ======================================================================================================
const WHIPS: [number, number, number][] = [
  // [cut time, out-lead, in-tail]
  [129.84, 0.16, 0.16],
  [137.65, 0.16, 0.16],
];
/** `voice: false` (via --props) mutes the narration so the sound pass can be measured on its own. */
export const Chapter2: React.FC<{voice?: boolean}> = ({voice = true}) => {
  const f = useCurrentFrame();
  const F = CH2_START_FRAME + f;
  const T = T0 + f / FPS;
  const whip = Math.max(0, ...WHIPS.map(([c, a, b]) => (T < c ? tri(T, c - a, c, c) : tri(T, c, c, c + b)) * 42));

  // C2-04 → C2-05: the globe opens through the host's glasses lens
  const ncam = camAt(NEWS_CAM, T);
  const lens = toScreen(ncam, LENS.x, LENS.y);
  const iris = T < 100.37 ? 0 : lerp(LENS.r * ncam.z, 1300, easeIn(seg(T, 100.45, 100.9)));

  return (
    <AbsoluteFill style={{background: C.deepInk}}>
      <InkDefs />
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id="c2-whip" x="-10%" y="0" width="120%" height="100%">
          <feGaussianBlur stdDeviation={`${whip.toFixed(1)} 0`} />
        </filter>
      </svg>

      {T < 94.5 && <RingDrop T={T} />}
      {T >= 94.5 && T < 96.95 && <ShopSet cam={camAt(SHOP_CAM, T)} T={T} F={F} />}
      {T >= 96.95 && T < 97.84 && <CardInsert T={T} />}
      {T >= 97.84 && T < 99.34 && <ShopSet cam={camAt(SHOP_CAM_B, T)} T={T} F={F} />}
      {T >= 99.34 && T < 100.9 && <ShopSet cam={ncam} T={T} F={F} dim={ease(seg(T, 99.45, 99.85))} />}
      {T >= 100.37 && T < 102.45 && (
        <AbsoluteFill style={{clipPath: T < 100.9 ? `circle(${iris.toFixed(1)}px at ${lens.x.toFixed(1)}px ${lens.y.toFixed(1)}px)` : undefined}}>
          <GlobeUK T={T} lens={{x: lens.x, y: lens.y, r: LENS.r * ncam.z}} />
        </AbsoluteFill>
      )}
      {T >= 102.33 && T < 106.73 && <AbsoluteFill style={{opacity: seg(T, 102.33, 102.45)}}><JarScene T={T} /></AbsoluteFill>}
      {T >= 106.73 && T < 108.81 && <VaultScene T={T} />}
      {T >= 108.81 && T < 112.24 && <LedgerScene T={T} />}
      {T >= 112.24 && T < 117.49 && <BankerScene T={T} F={F} />}
      {T >= 117.49 && T < 121.72 && <CityScene T={T} />}
      {T >= 121.72 && T < 124.57 && <Apartment T={T} />}
      {T >= 124.57 && T < 129.84 && <AbsoluteFill style={whipStyle(whip)}><RoomScene T={T} /></AbsoluteFill>}
      {T >= 129.84 && T < 135.82 && <AbsoluteFill style={whipStyle(whip)}><MapScene T={T} /></AbsoluteFill>}
      {T >= 135.82 && T < 137.65 && <AbsoluteFill style={whipStyle(whip)}><KeysScene T={T} /></AbsoluteFill>}
      {T >= 137.65 && T < 146.11 && <AbsoluteFill style={whipStyle(whip)}><CandyScene T={T} /></AbsoluteFill>}
      {T >= 146.11 && T < 149.43 && <BankerScene T={T} F={F} />}
      {T >= 149.43 && <EverybodyScene T={T} />}

      {voice && <Audio src={staticFile('audio/tlb-crypto/episode.wav')} trimBefore={CH2_START_FRAME} />}
      <Chapter2Sound />
    </AbsoluteFill>
  );
};
/** The host's viewer-left glasses lens in world units (LD-31 framing), for the iris into the globe. */
const LENS = {x: 585, y: 532, r: 50};
