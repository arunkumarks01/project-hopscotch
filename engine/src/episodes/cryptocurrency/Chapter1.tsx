// THE LOGIC BEHIND · Cryptocurrency · CHAPTER 1 (31.53–93.99 s): barter → Yap. Animated 2026-12-04 from
// the approved chapter 1 stills (lookdev/Market.tsx, lookdev/Chapter1.tsx) and the approved voice. Every
// shot follows the C1-01…C1-38 rows of STORYBOARD.md (Look / Change / Next); T below is episode time, so
// the numbers match the shot list and timeline.json word times exactly.
import {geoInterpolate} from 'd3-geo';
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {FOOT_Y, HostLook, HostState} from '../../character/Host';
import {OUTFITS} from '../../character/outfits';
import {Pose} from '../../character/poses';
import {ACT, HOST, st} from '../../lookdev/cast';
import {Cam, Classroom, Plane} from '../../lookdev/Classroom';
import {Globe, YAP} from '../../lookdev/Globe';
import {C, Contact, INK, InkDefs, mix, rng} from '../../lookdev/look';
import {Fei, Glint} from '../../lookdev/Props';
import {
  Apple, AppleCrate, BarberStreet, BARBERS, CardWheel, Comb, CopperRings, Cowrie, FISHER, HandWithApple, headAt, M, MACT,
  MarketSet, PepperSack, Scissors, SHOEMAKER, ShopFront, ThoughtBubble, YOU,
} from '../../lookdev/Market';
import {
  CanoeIcon, CanoeVoyage, Dot, Isles, LivingRoom, MapLabel, Memory, PALAU_LAND, PALAU_REEF, Raft, Receipt, StoneOutline, TapeMeasure, YAP_LAND,
} from '../../lookdev/Chapter1';
import {UnderStone} from '../../lookdev/Underwater';
import {DAD, ELDER, KID, MUM, NEIGHBOR, Person, ShoreScene, VillageSet} from '../../lookdev/Yap';
import {
  blinkAt, bounce, breathAt, bump, camAt, CamKey, clamp01, ease, easeIn, easeOut, easeOutBack, FPS, lerp, lin, PoseKey, poseAt, seg, tri, vis, wobble,
} from './anim';
import {Chapter1Sound} from './Chapter1Sound';

export const CH1_START_FRAME = 946; // = the opening's last frame (31.53 s)
export const CH1_FRAMES = Math.round(93.99 * FPS) - CH1_START_FRAME;
const T0 = CH1_START_FRAME / FPS;

// ---- small shared pieces ---------------------------------------------------------------------------------
/** Screen position of a world point under a camera, for a plane at depth 1. */
const toScreen = (cam: Cam, x: number, y: number) => ({x: 960 + (x - cam.fx) * cam.z, y: 540 + (y - cam.fy) * cam.z});
const camG = (cam: Cam) => `translate(960 540) scale(${cam.z}) translate(${-cam.fx} ${-cam.fy})`;
/** A full-frame svg in world units under a camera (a depth-1 overlay). */
const Over: React.FC<{cam: Cam; children: React.ReactNode; style?: React.CSSProperties}> = ({cam, children, style}) => (
  <AbsoluteFill style={style}>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{overflow: 'hidden'}}>
      <g transform={camG(cam)}>{children}</g>
    </svg>
  </AbsoluteFill>
);
/** Walking: body bob for a step cycle. */
const bob = (step: number | undefined, s: number) => (step === undefined ? 0 : Math.abs(Math.sin(step * Math.PI * 2)) * 7 * s);
const life = (t: number, o: number, extra: Partial<HostState> = {}): Partial<HostState> => ({blink: blinkAt(t, 3.2 + (o % 3) * 0.5, o), breath: breathAt(t, o), ...extra});

const SittingGull: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.inkNavy} strokeWidth={4} strokeLinejoin="round">
    <line x1={-6} y1={0} x2={-8} y2={-14} />
    <line x1={6} y1={0} x2={8} y2={-14} />
    <ellipse cx={0} cy={-30} rx={30} ry={18} fill={C.snow} />
    <path d="M -10 -36 Q 20 -44 34 -26 Q 10 -22 -10 -30 Z" fill={mix(C.slate, C.snow, 0.4)} />
    <circle cx={-22} cy={-52} r={13} fill={C.snow} />
    <path d="M -34 -52 L -50 -48 L -34 -46 Z" fill={C.logicAmber} />
    <circle cx={-25} cy={-55} r={2.6} fill={C.inkNavy} stroke="none" />
  </g>
);
const FlyingGull: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => (
  <path transform={`translate(${x} ${y}) scale(${s} ${s * (0.55 + 0.45 * Math.sin(t * 24))})`} d="M -40 0 Q -20 -22 0 0 Q 20 -22 40 0 Q 20 -10 0 6 Q -20 -10 -40 0 Z" fill={C.snow} stroke={C.inkNavy} strokeWidth={3} strokeLinejoin="round" />
);
/** The surf line when the sea rises over (or drops off) the lens. */
const Foam: React.FC<{y: number; t: number}> = ({y, t}) => (
  <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    <path
      d={`M -40 ${y} ${Array.from({length: 26}, (_, i) => `Q ${-40 + i * 80 + 40} ${y + (i % 2 ? 22 : -22) + Math.sin(t * 6 + i) * 6} ${-40 + (i + 1) * 80} ${y}`).join(' ')}`}
      stroke="#F2FFFB" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.92}
    />
    <path d={`M -40 ${y + 16} L 2000 ${y + 16}`} stroke={mix(C.insightTeal, '#BFF4EA', 0.5)} strokeWidth={12} opacity={0.7} />
  </svg>
);
/** Horizontal motion blur for whip pans (amount in px). */
const whipStyle = (amount: number): React.CSSProperties => (amount > 0.5 ? {filter: 'url(#c1-whip)'} : {});
/** A plain wooden crate (no apples) to sit on, or a doorstep. */
const Box: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = M.timber}) => (
  <g filter={`url(#${INK.R})`}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill={c} />
    {[0.25, 0.6].map((k) => <rect key={k} x={x - w / 2 + 8} y={y - h / 2 + h * k} width={w - 16} height={h * 0.12} rx={3} fill={mix(c, C.inkNavy, 0.18)} />)}
  </g>
);
/** Someone sitting on a crate, seen from the front: crate behind, body clipped at the seat, short shins and shoes in front. */
const Seated: React.FC<{look: HostLook; state: HostState; x: number; seat: number; ground: number; s: number; flip?: boolean; drop?: number; crate?: string; crateW?: number; spread?: number; id: string}> = ({look, state, x, seat, ground, s, flip, drop = 0, crate, crateW = 250, spread = 30, id}) => {
  const o = OUTFITS[look.outfit];
  const lw = 40 * s, hip = seat - drop;
  return (
    <g>
      <Contact cx={x} cy={ground + 4} rx={crateW * 0.62} o={0.3} />
      <Box x={x} y={(seat + ground) / 2} w={crateW} h={ground - seat} c={crate} />
      <defs><clipPath id={id}><rect x={x - 400} y={hip - 900} width={800} height={900 + 4 * s} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <Person look={look} state={state} x={x} feet={hip + 190 * s} scale={s} flip={flip} />
      </g>
      <g filter={`url(#${INK.R}-thin)`}>
        {[-1, 1].map((k) => (
          <g key={k}>
            <ellipse cx={x + k * spread * s} cy={hip + 6 * s} rx={lw * 0.7} ry={lw * 0.5} fill={o.pants} />
            <rect x={x + k * spread * s - lw / 2} y={hip} width={lw} height={ground - hip - 6} rx={lw / 2} fill={o.pants} />
            <ellipse cx={x + k * (spread * s + 6 * s)} cy={ground - 6} rx={lw * 0.95} ry={11 * s} fill={o.shoes} />
          </g>
        ))}
      </g>
    </g>
  );
};
/** A fly, buzzing in circles. */
const Fly: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const fx = x + Math.cos(t * 6) * 60, fy = y + Math.sin(t * 6) * 20;
  return (
    <g>
      <path d={`M ${x + Math.cos(t * 6 - 1) * 60} ${y + Math.sin(t * 6 - 1) * 20} Q ${x + Math.cos(t * 6 - 0.5) * 66} ${y + Math.sin(t * 6 - 0.5) * 24} ${fx} ${fy}`} stroke={C.inkNavy} strokeWidth={2} strokeDasharray="4 6" fill="none" opacity={0.6} />
      <ellipse cx={fx - 5} cy={fy - 7} rx={7} ry={4 * Math.abs(Math.sin(t * 60))} fill="#E8F4FF" opacity={0.8} />
      <ellipse cx={fx + 5} cy={fy - 7} rx={7} ry={4 * Math.abs(Math.cos(t * 60))} fill="#E8F4FF" opacity={0.8} />
      <circle cx={fx} cy={fy} r={5} fill={C.deepInk} />
    </g>
  );
};
const ZZZ: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g fontFamily="Georgia, serif" fontWeight={700} fill={C.inkNavy}>
    {[0, 1, 2].map((i) => {
      const p = ((t * 0.6 + i / 3) % 1);
      return <text key={i} x={x + p * 40} y={y - p * 90} fontSize={18 + p * 18} opacity={Math.sin(p * Math.PI)}>z</text>;
    })}
  </g>
);

// ======================================================================================================
// C1-01/02 (31.53–35.1) the chapter card rolls into the classroom, then rolls back and peels it away.
// ======================================================================================================
const CARD_CAM: CamKey[] = [
  {t: 31.53, z: 1.7, fx: 990, fy: 640},
  {t: 33.0, z: 1.42, fx: 1000, fy: 730, e: easeOut}, // dolly out as it settles
  {t: 33.58, z: 1.42, fx: 1000, fy: 730, e: lin},
  {t: 35.1, z: 1.42, fx: 240, fy: 730}, // tracking left with the wheel
];
const WHEEL = {rest: 1010, y: 1068, d: 360};
const wheelX = (T: number) => (T < 33.58 ? lerp(2400, WHEEL.rest, easeOut(seg(T, 31.62, 32.55))) : lerp(WHEEL.rest, -900, ease(seg(T, 33.58, 35.05))));
const SAM_CARD: PoseKey[] = [
  {t: 31.53, pose: ACT.braggart},
  {t: 32.1, pose: {...ACT.idle, armL: {upper: 40, fore: 40, hand: 'open'}, armR: {upper: 40, fore: 40, hand: 'open'}, lean: 7, lookX: 0.6, lookY: 0.5, shoulderLift: 8}, d: 0.16}, // hops back
  {t: 32.5, pose: {...ACT.idle, armL: {upper: 30, fore: 30, hand: 'open'}, armR: {upper: 30, fore: 30, hand: 'open'}, lean: 4, lookX: 0.5, lookY: 0.5}, d: 0.3},
  {t: 33.6, pose: {...ACT.idle, lean: 2, lookX: -0.8, lookY: 0.3}, d: 0.3}, // watches it roll away
];
const CardScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(CARD_CAM, T);
  const wx = wheelX(T);
  const wob = wobble(T, 32.55, 3.2, 17);
  const turn = 0.96 - Math.abs(wob) * 0.42;
  const hop = T < 32.55 ? 0 : Math.abs(wob) * 14;
  const spin = ((wx - WHEEL.rest) / (WHEEL.d / 2)) * (180 / Math.PI);
  const look = (x: number) => clamp01((wx - x) / 600) * 2 - 1;
  return (
    <AbsoluteFill>
      <Classroom
        cam={{...cam, blurBoost: 1}}
        sam={st(poseAt(SAM_CARD, T), T < 32.1 ? 'proud' : 'surprised', life(T, 0.2))}
        mia={st({...ACT.crossed, lookX: T < 32.3 ? 0 : Math.max(-1, look(1250)), lookY: T < 32.3 ? 0 : 0.25, headTilt: T < 32.3 ? 5 : 7}, 'deadpan', life(T, 1.7))}
        kids={[0, 1, 2].map((i) => st({...ACT.idle, lookX: look([300, 520, 1580][i]), lookY: 0.2}, i === 1 ? 'surprised' : 'curious', life(T, i * 1.3)))}
        miaBook={false}
      />
      <Over cam={cam}>
        <g transform={`translate(0 ${-hop})`}>
          <CardWheel x={wx} y={WHEEL.y} d={WHEEL.d} turn={turn} spin={spin} />
        </g>
      </Over>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C1-03…05 (33.58–38.95) the market square: crane down, You walks in with apples, the flapping sole.
// ======================================================================================================
const SQUARE_CAM: CamKey[] = [
  {t: 33.58, z: 1.35, fx: 1350, fy: 240},
  {t: 35.0, z: 1.35, fx: 1060, fy: 240, e: lin}, // tracking left with the wheel
  {t: 36.55, z: 1.04, fx: 960, fy: 560}, // crane down from the awnings
  {t: 36.75, z: 1.04, fx: 950, fy: 560, e: lin},
  {t: 37.7, z: 1.16, fx: 760, fy: 610}, // tracking with You
  {t: 38.09, z: 1.17, fx: 760, fy: 612, e: lin},
  {t: 38.42, z: 2.1, fx: 800, fy: 935}, // tilt down to the feet
  {t: 38.75, z: 2.05, fx: 980, fy: 930, e: lin}, // tracking the flapping shoe
  {t: 38.95, z: 1.7, fx: 1650, fy: 640, e: easeIn}, // whip toward the shop
];
const youX1 = (T: number) => (T < 37.65 ? lerp(-160, 640, ease(seg(T, 36.3, 37.65))) : lerp(640, 1060, seg(T, 38.05, 38.95)));
const youWalking1 = (T: number) => (T > 36.3 && T < 37.6) || T > 38.05;
const SquareScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(SQUARE_CAM, T);
  const s = 0.62, feet = 1000;
  const x = youX1(T);
  const step = youWalking1(T) ? T * 1.7 : undefined;
  const by = bob(step, s);
  const ap = seg(T, 37.15, 37.65);
  const crateY = feet - by - (FOOT_Y - 500) * s;
  // the flapping sole: under the right shoe (viewer's right), opening as that foot lifts
  const liftR = step === undefined ? 0 : Math.max(0, Math.sin((step + 0.5) * 2 * Math.PI));
  const footX = x + 26, footY = feet - by - liftR * 230 * 0.11 * s;
  const flap = liftR * 32 + (step === undefined ? 0 : 6);
  return (
    <MarketSet cam={cam} t={T} trade={ease(seg(T, 35.6, 36.4))} goatX={1030 - 60 * seg(T, 34, 38.9)}>
      <Plane cam={cam} depth={1}>
        <Person look={YOU} state={st({...MACT.carry, lookX: ap > 0 && ap < 1 ? 0.3 : 0.5, lookY: ap > 0 && ap < 1 ? -0.7 : -0.2}, T > 37.6 && T < 38.1 ? 'proud' : 'happy', life(T, 0.6, {step}))} x={x} feet={feet - by} scale={s} />
        <AppleCrate x={x} y={crateY} w={160} />
        {/* one apple pops off the heap and drops back (caught without looking) */}
        <Apple x={x + 40} y={feet - by - (FOOT_Y - 330) * s - Math.sin(ap * Math.PI) * 170} r={14} rot={30 + ap * 360} />
        {/* the sole flaps open under the right shoe; toes wiggle out */}
        {T > 38.0 && (
          <g transform={`translate(${footX} ${footY})`}>
            <g transform={`rotate(${flap} -16 6)`}>
              <rect x={-16} y={4} width={34} height={6} rx={3} fill={mix(M.timberDk, C.deepInk, 0.3)} />
            </g>
            {liftR > 0.15 && [0, 1, 2].map((i) => <circle key={i} cx={6 + i * 6} cy={9 + Math.sin(T * 30 + i) * 1.2} r={3.2} fill="#D49A6A" stroke={C.inkNavy} strokeWidth={1.2} />)}
          </g>
        )}
      </Plane>
    </MarketSet>
  );
};

// ======================================================================================================
// C1-06…09 (38.95–45.04) the shoe shop: over You's shoulder, the apple, the reverse, the haircut gag.
// ======================================================================================================
const OTS_CAM: CamKey[] = [
  {t: 38.95, z: 1.22, fx: 1060, fy: 600},
  {t: 42.17, z: 1.42, fx: 1100, fy: 585, e: lin}, // slow dolly in
];
const REV_CAM: CamKey[] = [
  {t: 42.17, z: 1.5, fx: 1100, fy: 560},
  {t: 43.8, z: 1.56, fx: 1110, fy: 550, e: lin},
  {t: 44.0, z: 1.72, fx: 1150, fy: 380, e: easeOut}, // punch-in on the spring
  {t: 45.04, z: 1.78, fx: 1150, fy: 380, e: lin},
];
const SHOE_POSES: PoseKey[] = [
  {t: 38.95, pose: {...MACT.folded, lookX: -0.5, lookY: 0.3}},
  {t: 41.0, pose: {...MACT.folded, lookX: -0.75, lookY: -0.05}, d: 0.2}, // eyes to the apple…
  {t: 41.6, pose: {...MACT.folded, lookX: -0.5, lookY: 0.3}, d: 0.25}, // …back to You, unmoved
  {t: 42.3, pose: {...MACT.folded, armR: {upper: 78, fore: 2, hand: 'point'}, lookX: -0.6, lookY: 0.2, headTilt: -2}, d: 0.2}, // one finger pushes it away
  {t: 42.85, pose: {...MACT.folded, lookX: -0.4, lookY: 0.2}, d: 0.35},
  {t: 43.6, pose: MACT.capLift, d: 0.22},
];
const ShopScene: React.FC<{T: number; F: number}> = ({T, F}) => {
  const rev = T >= 42.17;
  const cam = rev ? camAt(REV_CAM, T) : camAt(OTS_CAM, T);
  const shake = 10 * wobble(T, 43.85, 6, 42);
  const camS = {...cam, fx: cam.fx + shake, fy: cam.fy + shake * 0.6};
  const s = 1.08, hd = headAt(1180, 1090, s);
  const hatLift = ease(seg(T, 43.62, 43.86));
  const pop = T < 43.8 ? 0.12 : 0.12 + 1.0 * easeOutBack(seg(T, 43.8, 44.15));
  const bubble = easeOutBack(seg(T, 44.25, 44.6));
  // the apple, held up (OTS), then pushed away and lowered (reverse)
  const rise = easeOut(seg(T, 40.6, 41.0));
  const push = ease(seg(T, 42.45, 42.75)), drop = easeIn(seg(T, 42.9, 43.3));
  const hand = rev ? {x: lerp(860, 640, push), y: lerp(640, 720, push) + drop * 700, rot: -push * 14} : {x: 800, y: lerp(1200, 560, rise), rot: 0};
  const glintX = lerp(760, 830, seg(T, 41.2, 41.55));
  const wave = T > 38.95 && T < 39.8 ? bump(T, 38.95, 0.85) : 0;
  return (
    <MarketSet cam={camS} backBlur={rev ? 2 : 1.5} layout="shop" front={false} t={T}>
      <Plane cam={camS} depth={1}>
        <ShopFront swing={-4 + 16 * wobble(T, 38.95, 2.4, 7)}>
          <Person look={SHOEMAKER} state={st(poseAt(SHOE_POSES, T), T < 43.8 ? 'deadpan' : 'awkward', life(T, 0.9, {hatLift, hairPop: pop, viseme: vis('shoemaker', F)}))} x={1180} feet={1090} scale={s} flip />
          {pop > 0.55 && <Comb x={hd.x - 70} y={hd.y - 150 * Math.min(1, pop)} s={1.1} rot={22 + 8 * wobble(T, 43.9, 5, 18)} />}
        </ShopFront>
        {bubble > 0.01 && (
          <g transform={`translate(${hd.x - 330} ${hd.y - 230}) scale(${bubble}) translate(${-(hd.x - 330)} ${-(hd.y - 230)})`}>
            <ThoughtBubble x={hd.x - 330} y={hd.y - 230} r={110} fx={hd.x - 120} fy={hd.y - 120}>
              <Scissors x={hd.x - 345} y={hd.y - 230} s={1} open={0.45 + 0.4 * Math.abs(Math.sin(T * 9))} />
            </ThoughtBubble>
          </g>
        )}
      </Plane>
      {!rev && (
        <Plane cam={camS} depth={1.3} blur={8}>
          {/* You, out of focus: back of the head, shoulder, crate; a wave on "Hi!" */}
          <path d="M 140 1200 Q 170 800 520 770 Q 780 780 840 1200 Z" fill={YOU.outfitColor} />
          <rect x={420} y={700} width={110} height={110} rx={40} fill={mix('#D49A6A', C.inkNavy, 0.15)} />
          <ellipse cx={470} cy={600 + Math.sin(T * 1.7) * 3} rx={150} ry={168} fill="#5A3A22" />
          <ellipse cx={612} cy={640} rx={24} ry={38} fill="#D49A6A" />
          <path d="M 700 1200 L 740 1000 L 1100 1000 L 1140 1200 Z" fill={M.timber} />
          {[780, 870, 960, 1050].map((ax, i) => <circle key={i} cx={ax} cy={990 - (i % 2) * 22} r={50} fill={M.apple} />)}
          {wave > 0 && (
            <g transform={`translate(260 ${lerp(1100, 560, wave)}) rotate(${Math.sin(T * 16) * 16})`} fill="#D49A6A">
              <rect x={-60} y={-40} width={120} height={130} rx={50} />
              {[-48, -18, 12, 42].map((fx) => <rect key={fx} x={fx} y={-110} width={26} height={90} rx={13} />)}
              <rect x={-30} y={80} width={70} height={300} rx={30} />
            </g>
          )}
        </Plane>
      )}
      {(T > 40.55 && T < 43.4) && (
        <Plane cam={camS} depth={1.12} blur={rev ? 2.5 : 1.2}>
          <g transform={`rotate(${hand.rot} ${hand.x} ${hand.y})`}>
            <HandWithApple x={hand.x} y={hand.y} r={56} skin="#D49A6A" sleeve={YOU.outfitColor!} />
          </g>
          {!rev && <Glint x={glintX} y={525} s={0.9} o={tri(T, 41.15, 41.35, 41.7)} />}
        </Plane>
      )}
    </MarketSet>
  );
};

// ======================================================================================================
// C1-10/11 (45.04–48.02) the street of barbers: a domino of no's, the pear.
// ======================================================================================================
const STREET_CAM: CamKey[] = [
  {t: 45.04, z: 1.0, fx: 900, fy: 560},
  {t: 47.9, z: 1.14, fx: 1250, fy: 600}, // parallax truck, slowing on the pear barber
];
const shakeAt = (T: number, t0: number) => {
  const p = seg(T, t0, t0 + 0.55);
  return p <= 0 || p >= 1 ? null : 0.9 * Math.sin(p * Math.PI * 3);
};
const StreetScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(STREET_CAM, T);
  const walking = T < 47.35;
  return (
    <BarberStreet
      t={T}
      cam={cam}
      youX={lerp(300, 800, ease(seg(T, 45.04, 47.4)))}
      youStep={walking ? T * 1.7 : undefined}
      youOffer={T > 46.35 ? 1 : 0}
      // far → near: barber k (6 = farthest … 1 = nearest door) shakes in turn; the pear barber last
      shake={(k) => (k === 0 ? shakeAt(T, 47.3) : k >= 10 ? shakeAt(T, 46.55 + (k - 10) * 0.2) : shakeAt(T, 46.48 + (6 - k) * 0.13))}
      bite={bump(T, 47.45, 0.25) + bump(T, 47.75, 0.25)}
    />
  );
};

// ======================================================================================================
// C1-12/13 (48.02–50.95) "That's barter": You slumps on the crate; everyone is worn out.
// ======================================================================================================
const SLUMP_CAM: CamKey[] = [
  {t: 48.02, z: 2.0, fx: 960, fy: 790},
  {t: 48.98, z: 2.06, fx: 960, fy: 792, e: lin},
  {t: 50.7, z: 1.0, fx: 960, fy: 520}, // dolly out, high and wide
];
const SlumpScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(SLUMP_CAM, T);
  // You plops down onto the crate: hips drop, squash, settle
  const drop = 46 * (1 - bounce(seg(T, 48.04, 48.4)));
  const s = 0.7, seat = 950, ground = 1050, hd = headAt(960, seat - drop + 190 * s, s);
  const sad: Pose = {...MACT.slump};
  return (
    <MarketSet cam={cam} t={T} tired={1} goatX={980}>
      <Plane cam={cam} depth={0.92} blur={1.2 * seg(T, 49.4, 50.5)}>
        {/* the rest of the market, flagging */}
        <Person look={BARBERS[1]} state={st({...sad, armR: {upper: 30, fore: 90, hand: 'fist'}}, 'concerned', life(T, 0.4))} x={330} feet={965} scale={0.55} />
        <g filter={`url(#${INK.R})`} transform="translate(372 812) rotate(-10) scale(0.5)">
          <path d="M 0 -40 C 24 -40 22 -10 30 10 C 40 40 20 56 0 56 C -20 56 -40 40 -30 10 C -22 -10 -24 -40 0 -40 Z" fill="#B9C95A" />
        </g>
        <Seated id="seat-shoe" look={SHOEMAKER} state={st(sad, 'concerned', life(T, 1.1, {hairPop: 0.12}))} x={1540} seat={918} ground={1005} s={0.56} flip crate={mix(M.cobbleDk, C.slate, 0.3)} crateW={200} spread={36} />
        <Seated id="seat-fish" look={FISHER} state={st({...sad, headTilt: 18}, 'neutral', {blink: 1, breath: breathAt(T, 3) * 1.6})} x={1790} seat={925} ground={1012} s={0.54} flip crate={mix(M.wall, M.timber, 0.3)} crateW={170} />
        <ZZZ x={1780} y={735} t={T} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Seated id="seat-you" look={YOU} state={st(sad, 'concerned', life(T, 0.6))} x={960} seat={seat} ground={ground} s={s} drop={drop} />
        <Apple x={1120} y={1040} r={16} rot={20} />
        <Fly x={hd.x} y={hd.y - 130} t={T} />
      </Plane>
    </MarketSet>
  );
};

// ======================================================================================================
// C1-14…20 (50.95–61.75) the table: shells, peppercorns, shiny metal; nods; push through a copper ring.
// ======================================================================================================
const TABLE_CAM: CamKey[] = [
  {t: 50.95, z: 1.0, fx: 960, fy: 330},
  {t: 51.9, z: 1.12, fx: 960, fy: 640}, // crane down to table height
  {t: 52.95, z: 1.12, fx: 960, fy: 645, e: lin},
  {t: 53.25, z: 1.7, fx: 430, fy: 770}, // dolly along the table, a small push on each
  {t: 53.9, z: 1.74, fx: 440, fy: 772, e: lin},
  {t: 54.2, z: 1.7, fx: 960, fy: 780},
  {t: 55.1, z: 1.74, fx: 970, fy: 782, e: lin},
  {t: 55.4, z: 1.7, fx: 1500, fy: 770},
  {t: 56.5, z: 1.76, fx: 1500, fy: 772, e: lin},
  {t: 56.8, z: 5.4, fx: 125, fy: 866, e: easeOut}, // macro on one shell
  {t: 57.95, z: 5.6, fx: 125, fy: 866, e: lin},
  {t: 58.45, z: 1.4, fx: 520, fy: 610}, // the row of faces
  {t: 59.95, z: 1.45, fx: 1380, fy: 615, e: lin}, // parallax truck along the nods
  {t: 60.75, z: 1.6, fx: 1500, fy: 800},
  {t: 61.75, z: 46, fx: 1500, fy: 810, e: easeIn}, // through the ring
];
const RING = {x: 1500, y: 810};
const SHELLS = (() => {
  const r = rng(19);
  return Array.from({length: 12}, (_, i) => ({x: 370 + r() * 300, y: 790 + r() * 60, s: 1.4 + r() * 0.4, rot: r() * 80 - 40, d: i * 0.025}));
})();
const TableScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(TABLE_CAM, T);
  const nod = bump(T, 59.15, 0.55);
  const faces = {...ACT.idle, lookY: 0.15 + nod * 0.7, headTilt: nod * 6};
  const sharp = seg(T, 57.95, 58.35);
  // jumble swept off the table by a hand (52.0–52.55)
  const handX = lerp(2100, -300, seg(T, 52.0, 52.55));
  const goods: {x: number; y: number; kind: string}[] = [{x: 460, y: 700, kind: 'apple'}, {x: 760, y: 704, kind: 'fish'}, {x: 1100, y: 690, kind: 'pot'}, {x: 1420, y: 700, kind: 'shoe'}];
  const sack = easeOut(seg(T, 54.0, 54.22));
  const squash = 1 - 0.16 * bump(T, 54.2, 0.22);
  const rings = bounce(seg(T, 55.25, 55.75));
  return (
    <MarketSet cam={cam} backBlur={2.6} front={false} t={T} tired={0}>
      <Plane cam={cam} depth={0.9} blur={1.4 * (1 - sharp)}>
        <Person look={SHOEMAKER} state={st(faces, 'neutral', life(T, 0.2, {hairPop: 0.12}))} x={420} feet={1000} scale={0.7} />
        <Person look={BARBERS[0]} state={st(faces, 'neutral', life(T, 1.0))} x={760} feet={995} scale={0.68} />
        <Person look={FISHER} state={st(faces, 'happy', life(T, 1.9))} x={1160} feet={995} scale={0.68} flip />
        <Person look={YOU} state={st(faces, 'happy', life(T, 2.6))} x={1500} feet={1000} scale={0.7} flip />
      </Plane>
      <Plane cam={cam} depth={1}>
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
        {/* the jumble (until swept off) */}
        {goods.map((g, i) => {
          const gone = clamp01((g.x + 120 - handX) / 400);
          if (T > 52.9) return null;
          const gx = g.x - gone * gone * 1400, gy = g.y - Math.sin(gone * Math.PI) * 120 + gone * 80, rot = -gone * 420;
          return (
            <g key={i} transform={`rotate(${rot} ${gx} ${gy})`} filter={`url(#${INK.R}-thin)`}>
              {g.kind === 'apple' && <Apple x={gx} y={gy} r={34} />}
              {g.kind === 'fish' && <g><ellipse cx={gx} cy={gy} rx={80} ry={28} fill={mix(C.slate, C.snow, 0.3)} /><path d={`M ${gx + 70} ${gy} l 50 -30 l 0 60 Z`} fill={mix(C.slate, C.snow, 0.2)} /><circle cx={gx - 50} cy={gy - 6} r={6} fill={C.inkNavy} /></g>}
              {g.kind === 'pot' && <path d={`M ${gx - 60} ${gy + 30} q -20 -80 20 -96 h 80 q 40 16 20 96 Z`} fill={M.roof} />}
              {g.kind === 'shoe' && <path d={`M ${gx - 50} ${gy + 20} l 0 -60 q 14 -16 40 -12 l 10 30 q 56 4 64 42 Z`} fill={C.signalCoral} />}
            </g>
          );
        })}
        {/* the sweeping arm */}
        {T > 51.95 && T < 52.6 && (
          <g filter={`url(#${INK.R})`}>
            <rect x={handX} y={640} width={900} height={90} rx={45} fill={mix(C.insightTeal, C.inkNavy, 0.3)} />
            <ellipse cx={handX} cy={690} rx={70} ry={52} fill="#D49A6A" />
          </g>
        )}
        {/* C1-15 shells: a scoop lands, one rocks and settles */}
        {T > 53.05 && SHELLS.map((c, i) => {
          const p = bounce(seg(T, 53.08 + c.d, 53.5 + c.d));
          return <Cowrie key={i} x={c.x} y={lerp(-260, c.y, p)} s={c.s} rot={c.rot + (i === 3 ? 18 * wobble(T, 53.5, 3, 16) : 0)} />;
        })}
        {T > 53.05 && <Contact cx={510} cy={830} rx={230} o={0.3 * seg(T, 53.2, 53.5)} />}
        {/* C1-18 the hero shell (front edge) and its fizzled sparkle */}
        <Contact cx={124} cy={884} rx={52} o={0.35} />
        <Cowrie x={120} y={872} s={1.6} rot={-12} />
        {T > 57.3 && T < 58.1 && (
          <g>
            <g transform={`translate(${134 - 4 * seg(T, 57.6, 57.95)} ${854 + 18 * easeIn(seg(T, 57.6, 57.95))}) rotate(${seg(T, 57.6, 57.95) * 40})`}>
              <Glint x={0} y={0} s={0.3 * tri(T, 57.35, 57.52, 57.95)} />
            </g>
            <circle cx={138} cy={874} r={4 + 8 * seg(T, 57.75, 58.05)} fill={C.slate} opacity={0.35 * tri(T, 57.75, 57.85, 58.05)} style={{filter: 'blur(2px)'}} />
          </g>
        )}
        {/* C1-16 peppercorns: the sack slumps down, a few roll toward the lens */}
        {T > 53.98 && (
          <g transform={`translate(920 845) scale(1 ${squash}) translate(-920 -845) translate(0 ${lerp(-900, 0, sack)})`}>
            <Contact cx={960} cy={840} rx={150} o={0.3} />
            <PepperSack x={920} y={845} s={1.5} />
          </g>
        )}
        {T > 54.2 && [0, 1, 2, 3].map((i) => {
          const p = seg(T, 54.25 + i * 0.08, 55.2);
          return <circle key={i} cx={1060 + i * 30 + p * (60 + i * 40)} cy={850 + p * (120 + i * 25)} r={9 * (1 + p * 1.2)} fill="#2E211A" />;
        })}
        {/* C1-17 shiny metal: the rings clink down, a glint runs along them */}
        {T > 55.2 && (
          <g transform={`translate(0 ${lerp(-700, 0, rings)})`}>
            <Contact cx={1500} cy={832} rx={240} o={0.25} />
            <CopperRings x={1500} y={832} s={1.55} glint={0} />
          </g>
        )}
        {T > 55.6 && <Glint x={lerp(1340, 1660, seg(T, 55.6, 56.1))} y={770} s={0.8} o={tri(T, 55.6, 55.8, 56.2)} />}
      </Plane>
    </MarketSet>
  );
};

// ======================================================================================================
// C1-20…22 (60.9–65.35) the globe: through the ring, YAP, the Pacific; then a dive through the clouds.
// ======================================================================================================
const GlobeScene: React.FC<{T: number}> = ({T}) => {
  const turn = ease(seg(T, 60.9, 62.5));
  let R = Math.exp(lerp(Math.log(560), Math.log(2400), ease(seg(T, 61.1, 62.6))));
  R *= lerp(1, 0.9, ease(seg(T, 63.6, 64.9))); // gentle dolly out
  const dive = easeIn(seg(T, 64.95, 65.35));
  R *= Math.pow(6, dive);
  const lon = lerp(62, 133, turn) + (YAP[0] - 133) * dive, lat = lerp(4, 12, turn) + (YAP[1] - 12) * dive;
  const chars = Math.ceil(seg(T, 62.96, 63.22) * 3);
  const pin = T >= 62.58 ? {at: YAP, drop: 1 - bounce(seg(T, 62.58, 63.0)), ring: T > 62.95 ? ((T - 62.95) % 0.8) / 0.8 : 0, label: 'YAP'.slice(0, chars) || undefined, labelOpacity: 1} : null;
  const lab = (i: number) => seg(T, 63.74 + i * 0.14, 63.98 + i * 0.14) * (1 - dive);
  const pac = seg(T, 64.32, 64.55) * (1 - dive);
  return (
    <AbsoluteFill>
      <Globe
        lon={lon} lat={lat} R={R} cx={960} cy={560} clouds={0.35} stars={R < 1400} cloudDrift={T * 3}
        frontClouds={seg(T, 64.95, 65.3)} frontZoom={1 + 1.6 * seg(T, 65.0, 65.4)}
        pin={pin}
        overlay={(at) => {
          const ph = at([122.6, 12.2]), gu = at([144.8, 13.45]), pa = at([134.58, 7.5]);
          return (
            <g>
              <g opacity={lab(0)}><Dot p={ph} />{ph && <MapLabel x={ph[0] - 10} y={ph[1] + 62} t="Philippines" size={34} />}</g>
              <g opacity={lab(1)}><Dot p={gu} />{gu && <MapLabel x={gu[0] + 22} y={gu[1] - 18} t="Guam" size={34} anchor="start" />}</g>
              <g opacity={lab(2)}><Dot p={pa} />{pa && <MapLabel x={pa[0] - 24} y={pa[1] + 14} t="Palau" size={34} anchor="end" />}</g>
              {pac > 0 && <MapLabel x={1330} y={300} t="PACIFIC OCEAN" size={92 * lerp(0.9, 1, easeOut(seg(T, 64.32, 64.9)))} spacing={lerp(-4, 14, easeOut(seg(T, 64.32, 64.9)))} o={pac} />}
            </g>
          );
        }}
      />
      {/* through the clouds: white-out */}
      <AbsoluteFill style={{background: '#FFF9EE', opacity: tri(T, 65.05, 65.3, 65.55)}} />
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C1-23 (65.3–67.62) the twelve-foot stone: the host walks in and looks up… and up. The tape snaps up.
// ======================================================================================================
const TWELVE_CAM: CamKey[] = [
  {t: 65.3, z: 1.55, fx: 900, fy: 250},
  {t: 66.05, z: 1.08, fx: 900, fy: 560, e: easeOut}, // crane down through the clouds
  {t: 66.64, z: 1.13, fx: 880, fy: 625}, // settle low on "wide"
  {t: 67.62, z: 1.15, fx: 875, fy: 628, e: lin},
];
const TwelveScene: React.FC<{T: number; F: number}> = ({T, F}) => {
  const cam = {...camAt(TWELVE_CAM, T), blurBoost: 1};
  const D = 760;
  const walking = T < 66.0;
  const step = walking ? T * 1.8 : undefined;
  const x = lerp(140, 520, ease(seg(T, 65.35, 66.0)));
  const up = ease(seg(T, 66.0, 66.6));
  return (
    <VillageSet cam={cam} t={T} backBlur={1.8}>
      <Plane cam={cam} depth={1}>
        <Fei x={1150} y={990} d={D} turn={0.9} ink={INK.R} seed={12} glint={tri(T, 66.9, 67.1, 67.5)} />
        <TapeMeasure x={760} y={992} h={Math.max(8, D * easeOutBack(seg(T, 66.12, 66.42)))} tagScale={easeOutBack(seg(T, 66.38, 66.6))} />
        <Person look={HOST} state={st({...ACT.idle, lookX: 0.7, lookY: lerp(0, -1, up), headTilt: lerp(0, -10, up), lean: -2 * up}, T < 66.45 ? 'curious' : 'surprised', life(T, 2, {step, viseme: vis('host', F)}))} x={x} feet={995 - bob(step, 0.57)} scale={0.57} />
      </Plane>
      <AbsoluteFill style={{background: '#FFF9EE', opacity: 1 - seg(T, 65.3, 65.6)}} />
    </VillageSet>
  );
};

// ======================================================================================================
// C1-24 (67.62–69.12) the living room: the stone rolls in and bonks the ceiling.
// ======================================================================================================
const RoomScene: React.FC<{T: number}> = ({T}) => {
  const BONK = 68.48;
  const roll = Math.pow(seg(T, 67.62, BONK), 1.25);
  const x = lerp(-520, 560, roll);
  const dt = T - BONK;
  const shake = 14 * wobble(T, BONK, 6, 48);
  const punch = easeOut(seg(T, BONK, BONK + 0.15));
  const cam = {z: lerp(1.04, 1.2, punch), fx: lerp(900, 780, punch) + shake, fy: lerp(520, 430, punch) + shake * 0.5};
  return (
    <LivingRoom
      cam={cam}
      stoneX={x}
      spin={((x - 560) / 370) * 57.3}
      scrape={seg(T, 67.95, 68.1)}
      hit={dt < 0 ? 0 : Math.min(0.995, dt / 0.5)}
      dust={dt < 0 ? -1 : dt}
      swing={dt < 0 ? 0 : -22 * Math.exp(-dt * 1.2) * Math.cos(dt * 5)}
      pic={dt < 0 ? 0 : 9 * (1 - Math.exp(-dt * 9)) + 3 * wobble(T, BONK, 5, 20)}
      catEye={seg(T, 68.72, 68.82)}
    />
  );
};

// ======================================================================================================
// C1-25 (69.12–71.65) the route from Palau's Rock Islands to Yap; a tiny canoe draws it.
// ======================================================================================================
const QUARRY: [number, number] = [134.38, 7.2];
const RouteScene: React.FC<{T: number}> = ({T}) => {
  const draw = ease(seg(T, 69.3, 71.15));
  const lerpGeo = geoInterpolate(QUARRY, YAP);
  const follow = lerpGeo(lerp(0.2, 0.75, draw)) as [number, number];
  const push = easeIn(seg(T, 71.2, 71.65));
  const head = lerpGeo(draw) as [number, number];
  const centre: [number, number] = [lerp(follow[0], head[0], push), lerp(follow[1], head[1], push)];
  const R = 12500 * Math.pow(5, push);
  return (
    <AbsoluteFill>
      <Globe
        lon={centre[0]} lat={centre[1]} R={R} cx={960} cy={560} clouds={0.2} stars={false} cloudDrift={T * 2}
        pin={{at: YAP, drop: 0, ring: ((T - 69) % 0.9) / 0.9}}
        overlay={(at) => {
          const N = 30;
          const dots = Array.from({length: N + 1}, (_, i) => i / N).filter((k) => k <= draw).map((k) => at(lerpGeo(k) as [number, number]));
          const h = at(head), q = at(QUARRY), pa = at([134.58, 7.5]), yp = at(YAP);
          const r = rng(8);
          return (
            <g>
              <g stroke="#E8FFF9" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.28}>
                {Array.from({length: 22}, (_, i) => {
                  const x = r() * 1920 + Math.sin(T + i) * 6, y = r() * 1080;
                  return <path key={i} d={`M ${x} ${y} q 14 -10 28 0 q 14 10 28 0`} />;
                })}
              </g>
              <Isles at={at} land={PALAU_LAND} reef={PALAU_REEF} />
              <Isles at={at} land={YAP_LAND} />
              {dots.map((p, i) => p && <circle key={i} cx={p[0]} cy={p[1]} r={9} fill={C.snow} stroke={C.inkNavy} strokeWidth={4} />)}
              {q && <Fei x={q[0] - 30} y={q[1] + 40} d={84} turn={0.9} ink={INK.R} seed={31} />}
              {pa && <MapLabel x={pa[0] - 90} y={pa[1] - 40} t="PALAU" size={52} anchor="end" o={1 - push} />}
              {yp && <MapLabel x={yp[0] + 50} y={yp[1] + 20} t="YAP" size={64} anchor="start" o={1 - push} />}
              {h && (
                <g>
                  <circle cx={h[0]} cy={h[1]} r={30} fill={C.logicAmber} opacity={0.35} style={{filter: 'blur(6px)'}} />
                  <g transform={`rotate(${Math.sin(T * 5) * 6} ${h[0]} ${h[1]})`}><CanoeIcon x={h[0]} y={h[1] + 6} s={0.42 * Math.pow(5, push)} /></g>
                </g>
              )}
            </g>
          );
        }}
      />
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C1-26 (71.45–73.6) the voyage: dolly down to wave level, rolling with the sea.
// ======================================================================================================
const CANOE_CAM: CamKey[] = [
  {t: 71.45, z: 1.55, fx: 1180, fy: 400},
  {t: 72.6, z: 1.14, fx: 960, fy: 560, e: easeOut},
  {t: 73.6, z: 1.12, fx: 990, fy: 575, e: lin},
];
const CanoeScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(CANOE_CAM, T);
  return (
    <AbsoluteFill style={{transform: `rotate(${Math.sin(T * 1.6) * 1.3}deg) scale(1.05)`}}>
      <CanoeVoyage t={T - 71.0} cam={{...cam, fy: cam.fy + Math.sin(T * 2.1) * 8}} lean={8 + Math.sin(T * 2.3) * 7} />
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C1-27 (73.53–75.69) the raft grounds on Yap; a warm glint on "precious".
// ======================================================================================================
const BeachScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([{t: 73.53, z: 1.32, fx: 760, fy: 700}, {t: 75.69, z: 1.42, fx: 1060, fy: 690, e: lin}], T);
  const land = easeOut(seg(T, 73.53, 74.35));
  const rx = lerp(-380, 640, land);
  const gl = seg(T, 74.9, 75.35);
  return (
    <ShoreScene t={T} cam={{...cam, fy: cam.fy + Math.sin(T * 2.2) * 5}} nod={bump(T, 74.25, 0.6)}>
      <Raft x={rx} y={866 + (1 - land) * Math.sin(T * 3) * 6} rot={(1 - land) * Math.sin(T * 2.4) * 5} s={0.9} />
      {gl > 0 && gl < 1 && <Glint x={rx + lerp(-105, 135, gl)} y={809 - Math.sin(gl * Math.PI) * 14} s={0.75} o={Math.sin(gl * Math.PI)} />}
    </ShoreScene>
  );
};

// ======================================================================================================
// C1-28 (75.69–77.93) too heavy to move.
// ======================================================================================================
const PUSH: Pose = {armL: {upper: -62, fore: -18, hand: 'open'}, armR: {upper: 84, fore: 4, hand: 'open'}, headTilt: 6, shoulderLift: 6, lean: 12, lookX: 0.8, lookY: 0.1, wave: 0};
const PushScene: React.FC<{T: number}> = ({T}) => {
  const cam = {...camAt([{t: 75.69, z: 1.3, fx: 960, fy: 650}, {t: 77.93, z: 1.46, fx: 980, fy: 662, e: lin}], T), blurBoost: 1};
  const strain = (o: number) => Math.abs(Math.sin(T * 9 + o)) * 7;
  const wipe = T > 77.1;
  const dad = poseAt([{t: 75.69, pose: PUSH}, {t: 77.1, pose: {...ACT.idle, armR: {upper: 150, fore: 70, hand: 'open'}, headTilt: -4, lookX: 0.2, lookY: -0.2, lean: 0}, d: 0.3}], T);
  return (
    <VillageSet cam={cam} t={T} backBlur={2}>
      <Plane cam={cam} depth={1}>
        <Fei x={1180} y={1000} d={540} turn={0.72} ink={INK.R} seed={22} />
        <Person look={NEIGHBOR} state={st(PUSH, 'concerned', life(T, 1.4))} x={868 - strain(1)} feet={968} scale={0.55} />
        <Person look={DAD} state={st(dad, wipe ? 'awkward' : 'concerned', life(T, 0.3))} x={(wipe ? 780 : 800) - (wipe ? 0 : strain(0))} feet={1005} scale={0.62} />
        {/* dust kicked up by sliding feet */}
        {!wipe && [0, 1].map((i) => <ellipse key={i} cx={760 + i * 70 - strain(i) * 4} cy={1000 - i * 30} rx={24 + strain(i) * 2} ry={8} fill={mix(C.paperCream, C.logicAmber, 0.3)} opacity={0.5} style={{filter: 'blur(3px)'}} />)}
        {wipe && <path d={`M 840 ${650 - 10 * seg(T, 77.2, 77.6)} q 6 12 0 20 q -6 -8 0 -20 Z`} fill="#BFE9FF" stroke={C.inkNavy} strokeWidth={2} opacity={tri(T, 77.2, 77.35, 77.9)} transform={`translate(0 ${seg(T, 77.3, 77.9) * 60})`} />}
      </Plane>
    </VillageSet>
  );
};

// ======================================================================================================
// C1-29…32 (77.93–82.44) the sale: handshake, the stone stays put, no receipt, no paperwork.
// ======================================================================================================
const PAGES = Array.from({length: 9}, (_, i) => ({a: (i / 9) * Math.PI * 2 + 0.3, k: 0.7 + (i % 3) * 0.2, rot: (i * 47) % 90 - 45}));
const SaleScene: React.FC<{T: number}> = ({T}) => {
  const locked = T >= 79.24;
  const cam: Cam = {
    ...(locked
      ? camAt([{t: 79.24, z: 1.12, fx: 1080, fy: 640}, {t: 80.55, z: 1.12, fx: 1080, fy: 640, e: lin}, {t: 81.45, z: 1.12, fx: 1130, fy: 630}, {t: 82.44, z: 1.15, fx: 1130, fy: 620, e: lin}], T)
      : camAt([{t: 77.93, z: 1.3, fx: 1040, fy: 660}, {t: 79.24, z: 1.34, fx: 1055, fy: 660, e: lin}], T)),
    blurBoost: 1,
  };
  const S = 0.62;
  const shake = T > 78.25 && T < 78.9 ? Math.sin(T * 16) * 7 : 0;
  const pat = T > 78.4 && T < 79.15 ? Math.abs(Math.sin(T * 10)) * 14 : 0;
  const waveR = (a: number, b: number) => (T > a && T < b ? {upper: 120, fore: 30 + Math.sin(T * 18) * 25, hand: 'open' as const} : null);
  const elderArmR = waveR(80.9, 81.35) ?? waveR(81.75, 82.15) ?? {upper: 70 + shake, fore: 20, hand: 'open' as const};
  const elder = poseAt([
    {t: 77.93, pose: {...ACT.idle, lookX: 0.6}},
    {t: 77.95, pose: {...ACT.idle, armR: {upper: 70, fore: 20, hand: 'open'}, armL: {upper: 64, fore: 18, hand: 'open'}, lookX: 0.6, headTilt: -4}, d: 0.3},
    {t: 79.3, pose: {...ACT.idle, lookX: 0.8, lookY: -0.1, headTilt: -4}, d: 0.3},
  ], T);
  // the buyer: shake, walk off, beckon the stone, then watch the paper fly
  const bx = lerp(1302, 1720, ease(seg(T, 79.35, 79.95)));
  const walking = T > 79.35 && T < 79.95;
  const beck = T > 80.0 && T < 80.55;
  const buyerArmR = beck ? {upper: 100, fore: 40 + 30 * Math.sin(T * 16), hand: 'open' as const} : waveR(81.75, 82.15) ?? (T < 79.3 ? {upper: 70 - shake, fore: 20, hand: 'fist' as const} : {upper: 6, fore: -10, hand: 'fist' as const});
  const buyer: Pose = {...ACT.idle, armR: buyerArmR, lookX: 0.6, headTilt: beck ? -6 : 3};
  // the gull lands on the stone; the receipt flutters in and off; the paperwork swoops in and scatters
  const gp = seg(T, 80.05, 80.45);
  const rin = easeOut(seg(T, 80.5, 80.95)), rout = easeIn(seg(T, 81.0, 81.5));
  const rcpt = {x: lerp(lerp(2050, 1250, rin), 300, rout), y: lerp(lerp(240, 430, rin), -260, rout), rot: Math.sin(T * 9) * 22};
  const stack = easeOut(seg(T, 81.45, 81.72));
  const scatter = seg(T, 82.0, 82.44);
  return (
    <VillageSet cam={cam} t={T} backBlur={2}>
      <Plane cam={cam} depth={1}>
        <Fei x={640} y={1004} d={600} turn={0.8} ink={INK.R} seed={33} glint={0.3} />
        {gp >= 1 && <SittingGull x={680} y={410} s={0.8} />}
        {gp > 0 && gp < 1 && <FlyingGull x={lerp(1950, 680, easeOut(gp))} y={lerp(120, 370, easeOut(gp))} s={0.8} t={T} />}
        <Person look={ELDER} state={st({...elder, armR: elderArmR, armL: T < 79.3 ? {upper: 64, fore: 18 + pat, hand: 'open'} : elder.armL}, T > 80.9 ? 'deadpan' : 'happy', life(T, 0.5))} x={980} feet={1000} scale={S} />
        <Person look={NEIGHBOR} state={st(buyer, beck ? 'happy' : T > 80.55 ? 'deadpan' : 'happy', life(T, 1.5, {step: walking ? T * 1.8 : undefined}))} x={bx} feet={1002 - bob(walking ? T * 1.8 : undefined, S)} scale={S} flip />
        {/* paperwork: a stack and a quill swoop in between them */}
        {T > 81.45 && scatter < 0.02 && (
          <g transform={`translate(0 ${lerp(-700, 0, stack)})`} filter={`url(#${INK.R})`}>
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1120 - (i % 2) * 6} y={560 - i * 16} width={150} height={20} rx={3} fill={i % 2 ? '#FFFDF4' : '#F3EBD8'} />)}
            <path d="M 1260 470 Q 1330 380 1350 330 Q 1300 400 1250 476 Z" fill={C.snow} />
          </g>
        )}
      </Plane>
      {/* the receipt, fluttering past (and off), and the pages scattering past the lens like gulls */}
      {T > 80.5 && T < 81.5 && (
        <Plane cam={cam} depth={1.12} blur={0.8}>
          <Receipt x={rcpt.x} y={rcpt.y} s={1.0} rot={rcpt.rot - 18} />
        </Plane>
      )}
      {scatter > 0 && (
        <Plane cam={cam} depth={1.2}>
          {PAGES.map((p, i) => {
            const k = easeIn(scatter) * p.k;
            const x = 1190 + Math.cos(p.a) * k * 1100, y = 500 + Math.sin(p.a) * k * 700 - k * 200;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${p.rot + k * 120}) scale(${1 + k * 3} ${(1 + k * 3) * (0.3 + 0.7 * Math.abs(Math.cos(T * 14 + i)))})`} style={{filter: `blur(${(k * 9).toFixed(1)}px)`}}>
                <rect x={-50} y={-34} width={100} height={68} rx={4} fill="#FFFDF4" stroke={C.inkNavy} strokeWidth={3} />
                {[-16, 0, 16].map((ly) => <line key={ly} x1={-34} x2={34} y1={ly} y2={ly} stroke={C.slate} strokeWidth={3} />)}
              </g>
            );
          })}
        </Plane>
      )}
    </VillageSet>
  );
};

// ======================================================================================================
// C1-33 (82.44–84.45) the whole island remembered: a crane up, thought bubbles pop over every house.
// ======================================================================================================
const BUBBLES: [number, number, number, number, number, number][] = [
  // x, y, r, from-x, from-y, pop time
  [430, 220, 132, 430, 370, 82.55],
  [1270, 440, 82, 1250, 560, 82.8],
  [1560, 270, 120, 1560, 440, 83.05],
  [700, 450, 78, 690, 560, 83.35],
];
const RememberScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([{t: 82.44, z: 1.0, fx: 960, fy: 560}, {t: 84.4, z: 1.06, fx: 960, fy: 380, e: easeIn}], T);
  return (
    <VillageSet cam={cam} t={T} farHouses={[[690, 650, 190], [1250, 652, 200]]}>
      <Plane cam={cam} depth={0.6}>
        {BUBBLES.map(([x, y, rr, fx, fy, at], i) => {
          const k = easeOutBack(seg(T, at, at + 0.35));
          if (k <= 0.01) return null;
          const bobY = Math.sin(T * 2 + i) * 4;
          return (
            <g key={i} transform={`translate(${fx} ${fy}) scale(${k}) translate(${-fx} ${-fy}) translate(0 ${bobY})`}>
              <ThoughtBubble x={x} y={y} r={rr} fx={fx} fy={fy}>
                <Memory x={x} y={y - rr * 0.18} k={rr / 120} />
              </ThoughtBubble>
            </g>
          );
        })}
      </Plane>
    </VillageSet>
  );
};

// ======================================================================================================
// C1-34…36 (84.0–88.95) under the sea: the crab waves, a bubble of the family, the gold glint, polishing.
// ======================================================================================================
const UnderScene: React.FC<{T: number}> = ({T}) => {
  const sink = ease(seg(T, 84.4, 85.4));
  const tilt = ease(seg(T, 86.55, 87.4)) - ease(seg(T, 87.55, 88.15));
  const claw = T > 85.55 && T < 86.4 ? 34 * Math.sin((T - 85.55) * 13) * bump(T, 85.55, 0.85) : T > 87.7 && T < 88.6 ? 22 + 16 * Math.sin(T * 22) : 0;
  const bp = seg(T, 86.55, 87.5);
  const by = lerp(700, 150, easeOut(bp));
  const gold = tri(T, 87.6, 87.9, 88.6);
  return (
    <AbsoluteFill style={{transformOrigin: '50% 0%', transform: `scale(${(1 + 0.32 * (1 - sink) + 0.24 * tilt) * (1 + 0.06 * seg(T, 87.6, 88.6))})`}}>
      <UnderStone t={T - 84} blink={0.3 + 0.7 * tri(T, 86.0, 86.1, 86.28)} claw={claw} stoneGlint={gold}>
        {/* the gold glint runs across the stone */}
        {gold > 0 && <ellipse cx={lerp(780, 1060, seg(T, 87.6, 88.3))} cy={640} rx={120} ry={300} fill="#FFD98A" opacity={0.35 * gold} style={{filter: 'blur(30px)', mixBlendMode: 'screen'}} />}
        {/* the island's memory: a bubble rises with the hook family inside */}
        {bp > 0 && bp < 1 && (
          <g opacity={Math.sin(bp * Math.PI) * 1.4 > 1 ? 1 : Math.sin(bp * Math.PI) * 1.4}>
            <defs>
              <clipPath id="fam-bubble"><circle cx={930} cy={by} r={120} /></clipPath>
            </defs>
            <circle cx={930} cy={by} r={127} fill="#DFFFF7" opacity={0.25} stroke="#F4FFFB" strokeWidth={6} />
            <g clipPath="url(#fam-bubble)">
              <Person look={DAD} state={st(ACT.idle, 'happy')} x={878} feet={by + 74} scale={0.22} />
              <Person look={KID} state={st(ACT.idle, 'happy')} x={930} feet={by + 74} scale={0.22} />
              <Person look={MUM} state={st(ACT.idle, 'happy')} x={982} feet={by + 74} scale={0.215} flip />
            </g>
            <path d={`M ${930 - 74} ${by - 70} A 98 98 0 0 1 ${930 - 14} ${by - 108}`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
          </g>
        )}
      </UnderStone>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// C1-37/38 (88.5–93.99) the beach at sunset: the kid's empty hand; memories gather into one glowing ring.
// ======================================================================================================
const PEOPLE: [number, number, number, number, number][] = [
  [300, 806, 0.5, 430, 400], [520, 810, 0.52, 610, 300], [690, 816, 0.52, 812, 250],
  [1230, 810, 0.5, 1110, 262], [1420, 808, 0.52, 1320, 320], [1610, 806, 0.48, 1500, 410],
];
const SunsetScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([{t: 88.5, z: 1.18, fx: 960, fy: 700}, {t: 89.5, z: 1.0, fx: 960, fy: 560, e: easeOut}, {t: 93.99, z: 1.0, fx: 960, fy: 470, e: lin}], T);
  const kid = poseAt([{t: 88.5, pose: {...ACT.idle, lookY: 0.1}}, {t: 89.85, pose: {...ACT.emptyHand, lookX: 0.3, lookY: -0.2}, d: 0.3}], T);
  const ring = {x: 960, y: 210};
  const rise = (i: number) => easeOutBack(seg(T, 90.9 + i * 0.12, 91.6 + i * 0.12));
  const gather = ease(seg(T, 92.39, 93.3));
  const glow = ease(seg(T, 92.6, 93.4));
  return (
    <ShoreScene sunset={1} t={T} cam={{...cam, fy: cam.fy + Math.sin(T * 2.2) * 4}} kidState={st(kid, T > 89.9 ? 'proud' : 'happy', life(T, 1.1))}>
      {PEOPLE.map(([x, f, s, bx, by], i) => {
        const h = headAt(x, f, s);
        const k = rise(i);
        if (k <= 0.01) return null;
        const px = lerp(lerp(h.x, bx, k), ring.x, gather), py = lerp(lerp(h.y - 70, by, k), ring.y, gather) + Math.sin(T * 2 + i) * 6 * (1 - gather);
        const sz = (1 - gather * 0.7);
        return (
          <g key={i} opacity={1 - seg(gather, 0.75, 1)}>
            <circle cx={px} cy={py} r={46 * sz * Math.min(1, k)} fill="#FFF4D8" opacity={0.28} stroke="#FFF4D8" strokeWidth={3} />
            <StoneOutline x={px} y={py} r={26 * sz * Math.min(1, k)} w={5} />
          </g>
        );
      })}
      {glow > 0 && (
        <g transform={`translate(${ring.x} ${ring.y}) scale(${lerp(0.5, 1, glow)}) translate(${-ring.x} ${-ring.y})`} opacity={glow}>
          <g style={{filter: 'blur(14px)'}}><StoneOutline x={ring.x} y={ring.y} r={120} w={34} o={0.8} /></g>
          <StoneOutline x={ring.x} y={ring.y} r={120} w={10} />
          <Glint x={ring.x - 70} y={ring.y - 94} s={0.5} o={tri(T, 93.1, 93.4, 93.99)} />
        </g>
      )}
    </ShoreScene>
  );
};

// ======================================================================================================
// THE CHAPTER
// ======================================================================================================
const WHIPS: [number, number, number][] = [
  // [cut time, out-lead, in-tail] whip pans (horizontal motion blur either side of the cut)
  [38.95, 0.2, 0.17],
  [45.04, 0.16, 0.16],
  [69.12, 0.14, 0.14],
  [73.53, 0.14, 0.15],
];
/** `voice: false` (via --props) mutes the narration so the sound pass can be measured on its own. */
export const Chapter1: React.FC<{voice?: boolean}> = ({voice = true}) => {
  const f = useCurrentFrame();
  const F = CH1_START_FRAME + f;
  const T = T0 + f / FPS;
  const whip = Math.max(0, ...WHIPS.map(([c, a, b]) => (T < c ? tri(T, c - a, c, c) : tri(T, c, c, c + b)) * 42));

  // the classroom → market peel (C1-02): the market shows to the right of the wheel's centre
  const cardCam = camAt(CARD_CAM, T);
  const wheelScreen = toScreen(cardCam, wheelX(T), WHEEL.y - WHEEL.d / 2).x;

  // the push through the ring (C1-20): the globe shows through the ring's hole
  const tcam = camAt(TABLE_CAM, T);
  const hole = toScreen(tcam, RING.x, RING.y);
  const holeR = 32 * tcam.z;

  // the sea rising over the lens (C1-34) and dropping away (C1-37)
  const wipeUp = lerp(1180, -140, easeIn(seg(T, 84.0, 84.4)));
  const wipeDown = lerp(-140, 1180, ease(seg(T, 88.5, 88.95)));

  return (
    <AbsoluteFill style={{background: C.deepInk}}>
      <InkDefs />
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id="c1-whip" x="-10%" y="0" width="120%" height="100%">
          <feGaussianBlur stdDeviation={`${whip.toFixed(1)} 0`} />
        </filter>
      </svg>

      {T < 35.1 && <CardScene T={T} />}
      {T >= 33.58 && T < 38.95 && (
        <AbsoluteFill style={{clipPath: T < 35.05 ? `inset(0 0 0 ${Math.max(0, wheelScreen).toFixed(1)}px)` : undefined, ...whipStyle(whip)}}>
          <SquareScene T={T} />
        </AbsoluteFill>
      )}
      {/* the wheel rides on top of both while it peels the classroom away */}
      {T >= 33.58 && T < 35.1 && (
        <Over cam={cardCam}>
          <CardWheel x={wheelX(T)} y={WHEEL.y} d={WHEEL.d} spin={((wheelX(T) - WHEEL.rest) / (WHEEL.d / 2)) * (180 / Math.PI)} />
        </Over>
      )}
      {T >= 38.95 && T < 45.04 && <AbsoluteFill style={whipStyle(whip)}><ShopScene T={T} F={F} /></AbsoluteFill>}
      {T >= 45.04 && T < 48.02 && <AbsoluteFill style={whipStyle(whip)}><StreetScene T={T} /></AbsoluteFill>}
      {T >= 48.02 && T < 50.95 && <SlumpScene T={T} />}
      {T >= 50.95 && T < 61.75 && <TableScene T={T} />}
      {T >= 60.85 && T < 65.6 && (
        <AbsoluteFill style={{clipPath: T < 61.75 ? `circle(${holeR.toFixed(1)}px at ${hole.x.toFixed(1)}px ${hole.y.toFixed(1)}px)` : undefined}}>
          <GlobeScene T={T} />
        </AbsoluteFill>
      )}
      {T >= 65.3 && T < 67.62 && <TwelveScene T={T} F={F} />}
      {T >= 67.62 && T < 69.12 && <AbsoluteFill style={whipStyle(whip)}><RoomScene T={T} /></AbsoluteFill>}
      {T >= 69.12 && T < 71.65 && <AbsoluteFill style={whipStyle(whip)}><RouteScene T={T} /></AbsoluteFill>}
      {T >= 71.45 && T < 73.53 && (
        <AbsoluteFill style={{opacity: seg(T, 71.45, 71.65), ...whipStyle(whip)}}>
          <CanoeScene T={T} />
        </AbsoluteFill>
      )}
      {T >= 73.53 && T < 75.69 && <AbsoluteFill style={whipStyle(whip)}><BeachScene T={T} /></AbsoluteFill>}
      {T >= 75.69 && T < 77.93 && <PushScene T={T} />}
      {T >= 77.93 && T < 82.44 && <SaleScene T={T} />}
      {T >= 82.44 && T < 84.45 && <RememberScene T={T} />}
      {T >= 84.0 && T < 88.95 && (
        <AbsoluteFill
          style={{
            clipPath: T < 84.45 ? `inset(${Math.max(0, wipeUp).toFixed(1)}px 0 0 0)` : T >= 88.5 ? `inset(${Math.max(0, wipeDown).toFixed(1)}px 0 0 0)` : undefined,
            background: mix(mix(C.insightTeal, C.inkNavy, 0.35), mix(C.insightTeal, '#9FEDE2', 0.35), 0.25),
          }}
        >
          <UnderScene T={T} />
        </AbsoluteFill>
      )}
      {T >= 88.5 && (
        <AbsoluteFill style={{clipPath: T < 88.95 ? `inset(0 0 ${Math.max(0, 1080 - wipeDown).toFixed(1)}px 0)` : undefined}}>
          <SunsetScene T={T} />
        </AbsoluteFill>
      )}
      {T >= 84.0 && T < 84.45 && <Foam y={wipeUp} t={T} />}
      {T >= 88.5 && T < 88.95 && <Foam y={wipeDown} t={T} />}

      {voice && <Audio src={staticFile('audio/tlb-crypto/episode.wav')} trimBefore={CH1_START_FRAME} />}
      <Chapter1Sound />
    </AbsoluteFill>
  );
};
