// THE LOGIC BEHIND · Cryptocurrency · CHAPTER 3 (153.25–245.34 s): "A notebook everyone checks". Animated
// 2026-12-05 from the approved chapter 3 stills (lookdev/Chapter3.tsx, LD-41…LD-55b) and the approved voice.
// Every shot follows the chapter 3 rows of STORYBOARD.md (by time); T below is episode time, so the numbers match
// the shot list and timeline.json word times exactly.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {HostState} from '../../character/Host';
import {blendPose, Pose} from '../../character/poses';
import {ACT, MIA, SAM, st} from '../../lookdev/cast';
import {GoldCoin, Txt} from '../../lookdev/Chapter2';
import {GLOW} from '../../lookdev/Chapter2Sets';
import {
  Alarm, Block, blockAt, Ch3Card, Chain, ChainLong, ChainSet, CLASSMATES, ClassFull, CodesIsh, Eraser, Fingerprint, FlatBook, FpCallout, FPS_COL, FRONT_Y, FrontKid,
  JarStool, KACT, KidBook as NotebookAt, kidHand, kidHead, MIA_X, Neighborhood, OpenPage, Overhead, Rejected, ROWS3, RubberStamp, RulesPoster, SAM_X, seatOf, Shades, Slip, TraceBack, UNI, Universe,
  walletAt, WalletKey, GlobeNight,
} from '../../lookdev/Chapter3';
import {Cam} from '../../lookdev/Classroom';
import {Chapter3Sound} from './Chapter3Sound';
import {C, INK, InkDefs, mix} from '../../lookdev/look';
import {Glint} from '../../lookdev/Props';
import {Person} from '../../lookdev/Yap';
import {
  blinkAt, breathAt, bump, camAt, CamKey, ease, easeIn, easeOut, easeOutBack, FPS, lerp, lin, PoseKey, poseAt, seg, tri, vis, wobble,
} from './anim';

export const CH3_START_FRAME = Math.round(153.25 * FPS); // = chapter 2's last frame + 1
export const CH3_FRAMES = Math.round(245.34 * FPS) - CH3_START_FRAME;
const T0 = CH3_START_FRAME / FPS;

// ---- small shared pieces ---------------------------------------------------------------------------------
const life = (t: number, o: number, extra: Partial<HostState> = {}): Partial<HostState> => ({blink: blinkAt(t, 3.2 + (o % 3) * 0.5, o), breath: breathAt(t, o), ...extra});
const toScreen = (cam: Cam, x: number, y: number) => ({x: 960 + (x - cam.fx) * cam.z, y: 540 + (y - cam.fy) * cam.z});
const whipStyle = (amount: number): React.CSSProperties => (amount > 0.5 ? {filter: 'url(#c3-whip)'} : {});
const pop = (k: number, cx: number, cy: number) => `translate(${cx} ${cy}) scale(${Math.max(0, k)}) translate(${-cx} ${-cy})`;
/** A screen-space svg overlay (for rings and marks that sit over a set drawn by a still component). */
const Screen: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{overflow: 'hidden'}}>
      <InkDefs />
      {children}
    </svg>
  </AbsoluteFill>
);
/** A pulse ring (screen space). */
const Ring: React.FC<{x: number; y: number; p: number; r: number; c?: string}> = ({x, y, p, r, c = C.signalCoral}) =>
  p <= 0 || p >= 1 ? null : <circle cx={x} cy={y} r={r * (0.6 + 0.8 * p)} fill="none" stroke={c} strokeWidth={10 * (1 - p)} opacity={1 - p} />;
/** Chalk lines on the class board that write themselves in (per line 0 → 1); same layout as the still's Chalk. */
const ChalkIn: React.FC<{lines: string[]; k: number[]; size?: number; id: string}> = ({lines, k, size = 58, id}) => {
  const y0 = 330 - (lines.length - 1) * size * 0.6;
  return (
    <g>
      <defs>
        {lines.map((_, i) => (
          <clipPath key={i} id={`${id}-${i}`}>
            <rect x={900} y={y0 + i * size * 1.2 - size} width={660 * Math.max(0, Math.min(1, k[i] ?? 1))} height={size * 1.4} />
          </clipPath>
        ))}
      </defs>
      {lines.map((l, i) => (k[i] ?? 1) > 0 && (
        <text key={i} x={1230} y={y0 + i * size * 1.2} textAnchor="middle" fontFamily="Chalkboard SE, Comic Sans MS, Avenir Next" fontWeight={700} fontSize={size} fill="#F2F0E6" opacity={0.86} clipPath={`url(#${id}-${i})`}>{l}</text>
      ))}
    </g>
  );
};
/** Sam's little "SAM 100" card (as in LD-44). */
const Card100: React.FC<{x: number; y: number; rot?: number; s?: number; q?: number}> = ({x, y, rot = -14, s = 1, q = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <g filter={`url(#${INK.L}-thin)`}>
      <rect x={-70} y={-50} width={140} height={100} rx={8} fill={C.snow} />
    </g>
    <Txt x={0} y={-8} size={26}>SAM</Txt>
    <Txt x={0} y={36} size={40} fill={C.signalCoral}>100</Txt>
    {q > 0 && <g transform={pop(q, 82, -52)}><Txt x={82} y={-36} size={52} fill={C.signalCoral}>?</Txt></g>}
  </g>
);

// ======================================================================================================
// 153.25–157.45 the chapter card: a page turns to "3 · A NOTEBOOK EVERYONE CHECKS" (LD-41)
// ======================================================================================================
const CardScene: React.FC<{T: number}> = ({T}) => {
  const turn = ease(seg(T, 154.0, 154.85));
  const cam = camAt([
    {t: 153.25, z: 1.0, fx: 960, fy: 540},
    {t: 154.0, z: 1.02, fx: 980, fy: 540, e: lin},
    {t: 157.45, z: 1.14, fx: 1180, fy: 500, e: easeOut}, // dolly in on the title
  ], T);
  // Sam's fingertip rides the page's outer corner while it turns, then leaves
  const corner = {x: 960 + Math.cos(Math.PI * turn) * 700, y: 190 - Math.sin(Math.PI * turn) * 130};
  const rot = lerp(-20, 34, turn);
  const tip = {x: -Math.sin((rot * Math.PI) / 180) * 94.5, y: Math.cos((rot * Math.PI) / 180) * 94.5};
  const inK = easeOut(seg(T, 153.3, 153.95));
  const out = easeIn(seg(T, 154.95, 155.45));
  const hand = {x: corner.x - tip.x + (1 - inK) * 260 + out * 200, y: corner.y - tip.y - (1 - inK) * 420 - out * 620, rot};
  return (
    <Ch3Card turn={turn} cam={cam} badge={easeOutBack(seg(T, 154.7, 155.05))} stamp={easeOutBack(seg(T, 156.34, 156.62))} hand={hand} />
  );
};

// ======================================================================================================
// 157.45–165.26 Sam's class; the snack fund; no treasurer; every kid lifts their own copy (LD-42)
// ======================================================================================================
const CLASS_CAM: CamKey[] = [
  {t: 157.45, z: 1.22, fx: 520, fy: 600},
  {t: 159.6, z: 1.1, fx: 820, fy: 580, e: lin}, // glide across the desks
  {t: 160.4, z: 1.32, fx: 975, fy: 650}, // the jar
  {t: 162.3, z: 1.38, fx: 985, fy: 640, e: lin},
  {t: 162.95, z: 1.02, fx: 700, fy: 560}, // pull back: every kid
  {t: 165.26, z: 1.12, fx: 860, fy: 600, e: lin}, // drift in toward Sam's raised copy
];
const liftAt = (T: number, ri: number, i: number) => easeOutBack(seg(T, 162.7 + ri * 0.32 + i * 0.07, 163.0 + ri * 0.32 + i * 0.07));
const IDLE_SIT: Pose = {...ACT.idle};
const ClassScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(CLASS_CAM, T);
  const samUp = easeOutBack(seg(T, 163.46, 163.76));
  const miaUp = easeOutBack(seg(T, 163.6, 163.9));
  const sp = seatOf(SAM_X, FRONT_Y, 1), mp = seatOf(MIA_X, FRONT_Y, 1);
  const samPose = blendPose({...IDLE_SIT, lookX: 0.5, lookY: 0.1}, {...KACT.lift, lookX: 0.4}, Math.min(1, samUp));
  const miaPose = blendPose({...IDLE_SIT, lookX: -0.5, lookY: 0.1}, {...KACT.lift, lookX: -0.3}, Math.min(1, miaUp));
  const sh = kidHand(sp.x, sp.feet, sp.s, 'R', samPose.armR, SAM);
  const mh = kidHand(mp.x, mp.feet, mp.s, 'R', miaPose.armR, MIA);
  const board = <ChalkIn id="c3b1" lines={['SNACK FUND', 'no treasurer!']} k={[seg(T, 160.04, 160.7), seg(T, 161.46, 162.1)]} />;
  return (
    <ClassFull
      cam={cam}
      board={board}
      teacher={false}
      holding={() => 'book'}
      bookK={(i, ri) => liftAt(T, ri, i)}
      kid={(i, ri) => {
        const up = liftAt(T, ri, i);
        const x = ROWS3[ri].xs[i];
        const look = T < 162.6 ? {lookX: (970 - x) / 1100, lookY: 0.1} : {lookX: (960 - x) / 1600, lookY: -0.1};
        return st(blendPose({...IDLE_SIT, ...look}, {...KACT.lift, ...look}, Math.min(1, up)), up > 0.5 ? 'proud' : i % 3 ? 'happy' : 'curious', life(T, i * 0.7 + ri * 1.3));
      }}
    >
      <JarStool x={970} y={760} s={0.9} cross={ease(seg(T, 161.46, 161.8))} swing={10 * wobble(T, 161.06, 3.5, 11)} />
      <FrontKid look={SAM} state={st(samPose, samUp > 0.5 ? 'proud' : 'happy', life(T, 0.4))} x={SAM_X} deskY={FRONT_Y}
        over={samUp > 0 ? <g transform={pop(Math.min(1.15, samUp), sh.x + 6, sh.y - 36)}><NotebookAt x={sh.x + 6} y={sh.y - 36} w={86} rot={-6} /></g> : null} />
      <FrontKid look={MIA} state={st(miaPose, 'happy', life(T, 1.9))} x={MIA_X} deskY={FRONT_Y}
        over={miaUp > 0 ? <g transform={pop(Math.min(1.15, miaUp), mh.x + 6, mh.y - 36)}><NotebookAt x={mh.x + 6} y={mh.y - 36} w={86} rot={4} /></g> : null} />
      {T > 164.4 && <g transform={pop(bump(T, 164.45, 0.7), sh.x + 40, sh.y - 90)}><Glint x={sh.x + 40} y={sh.y - 90} s={0.6} /></g>}
    </ClassFull>
  );
};

// ======================================================================================================
// 165.26–172.25 Mia pays Sam two coins, out loud; everyone writes it down; "Simple. Until Sam has an idea." (LD-43)
// ======================================================================================================
const PAY_CAM: CamKey[] = [
  {t: 165.26, z: 1.42, fx: 970, fy: 640},
  {t: 167.5, z: 1.5, fx: 975, fy: 650, e: lin},
  {t: 168.85, z: 1.5, fx: 1060, fy: 600, e: lin}, // drifts to Mia as she says it
  {t: 169.55, z: 1.0, fx: 960, fy: 560}, // everyone writes it down
  {t: 170.69, z: 1.02, fx: 900, fy: 570, e: lin},
  {t: 172.25, z: 2.05, fx: SAM_X + 10, fy: 750, e: ease}, // slow dolly in: Sam has an idea
];
const GIVE_REST: Pose = {...ACT.idle, lookX: -0.6, lookY: 0.2};
const MIA_PAY: PoseKey[] = [
  {t: 165.26, pose: GIVE_REST},
  {t: 165.55, pose: {...KACT.give}, d: 0.3},
  {t: 166.95, pose: {...ACT.idle, lookX: -0.4, lookY: 0.1, headTilt: 4}, d: 0.35},
  {t: 168.88, pose: {...KACT.write, lookX: 0.1, lookY: 0.9}, d: 0.3},
  {t: 169.98, pose: {...ACT.idle, lookX: 0, lookY: 0, headTilt: 3}, d: 0.3},
  {t: 171.0, pose: {...ACT.idle, lookX: -0.7, lookY: 0.1, headTilt: 5}, d: 0.4}, // eyes on Sam
];
const SAM_PAY: PoseKey[] = [
  {t: 165.26, pose: {...ACT.idle, lookX: 0.7, lookY: 0.2}},
  {t: 165.95, pose: {...KACT.take}, d: 0.3},
  {t: 167.25, pose: {...KACT.take, armR: {...KACT.take.armR, hand: 'fist'}}, d: 0.12},
  {t: 167.45, pose: {...ACT.idle, lookX: 0.6, lookY: 0.1, headTilt: -3}, d: 0.35},
  {t: 168.88, pose: {...KACT.write, lookX: 0.1, lookY: 0.9}, d: 0.3},
  {t: 169.98, pose: {...ACT.idle, lookX: 0.1, lookY: 0, headTilt: -2}, d: 0.3},
  {t: 170.75, pose: {...ACT.idle, lookX: -0.8, lookY: -0.2, headTilt: -8}, d: 0.6}, // sideways look: the idea
];
const PayScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(PAY_CAM, T);
  const sp = seatOf(SAM_X, FRONT_Y, 1), mp = seatOf(MIA_X, FRONT_Y, 1);
  const miaPose = poseAt(MIA_PAY, T), samPose = poseAt(SAM_PAY, T);
  const give = kidHand(mp.x, mp.feet, mp.s, 'L', KACT.give.armL, MIA);
  const take = kidHand(sp.x, sp.feet, sp.s, 'R', KACT.take.armR, SAM);
  const writing = T >= 168.88 && T < 169.98;
  const coin = (t0: number, i: number) => {
    const p = easeOut(seg(T, t0, t0 + 0.5));
    if (T < 165.85 || T > 167.3) return null;
    const x = lerp(give.x - 10, take.x + 10 + i * 14, p);
    const y = lerp(give.y - 30, take.y - 34 - i * 10, p) - Math.sin(p * Math.PI) * 140;
    return <GoldCoin key={i} x={x} y={y} r={30} tilt={0.5 + 0.45 * Math.abs(Math.cos(T * 10 + i))} />;
  };
  const bubble = easeOutBack(seg(T, 167.56, 167.82)) * (1 - seg(T, 169.4, 169.7));
  const my = mp.feet - 374.4 * mp.s;
  const pencil = (x: number, y: number, o: number) => writing ? <rect x={x - 3} y={y - 44} width={7} height={48} rx={3} fill={C.logicAmber} transform={`rotate(${24 + Math.sin(T * 17 + o) * 18} ${x} ${y})`} /> : null;
  const sh = kidHand(sp.x, sp.feet, sp.s, 'R', samPose.armR, SAM), mh = kidHand(mp.x, mp.feet, mp.s, 'R', miaPose.armR, MIA);
  const idea = T >= 170.69;
  return (
    <ClassFull cam={cam} board={<ChalkIn id="c3b2" lines={['SNACK FUND']} k={[1]} />} holding={() => 'write'} t={writing ? T : undefined}
      dim={0.26 * ease(seg(T, 170.95, 171.7))}
      kid={(i, ri) => {
        const x = ROWS3[ri].xs[i];
        const watch = {lookX: (970 - x) / 1000, lookY: 0.15};
        const p = writing ? {...KACT.write, lookX: 0.1, lookY: 0.9, headTilt: 6 + Math.sin(T * 9 + i) * 3} : T >= 169.98 ? {...ACT.idle, lookX: idea ? (SAM_X - x) / 1400 : 0, lookY: 0} : {...ACT.idle, ...watch};
        return st(p, writing ? 'neutral' : T >= 169.98 ? 'happy' : 'curious', life(T, i * 0.7 + ri * 1.3));
      }}>
      <FrontKid look={SAM} state={st(samPose, idea ? 'smug' : T > 166.6 ? 'happy' : 'curious', life(T, 0.4, idea ? {blink: 0.45 + 0.1 * Math.sin(T * 3)} : {}))} x={SAM_X} deskY={FRONT_Y}
        over={<g><FlatBook x={SAM_X - 60} y={FRONT_Y - 8} w={150} marks={T > 169.2 ? 4 : 3} />{pencil(sh.x, sh.y, 1)}</g>} />
      <FrontKid look={MIA} state={st(miaPose, 'neutral', life(T, 1.9, {mouthOpen: T > 167.5 && T < 168.8 ? 0.25 + 0.25 * Math.abs(Math.sin(T * 11)) : 0}))} x={MIA_X} deskY={FRONT_Y}
        over={<g><FlatBook x={MIA_X + 60} y={FRONT_Y - 8} w={150} marks={T > 169.3 ? 4 : 3} />{pencil(mh.x, mh.y, 2)}</g>} />
      {coin(166.26, 0)}
      {coin(166.6, 1)}
      {T >= 166.75 && T < 167.3 && <GoldCoin x={take.x + 10} y={take.y - 34} r={30} tilt={0.9} />}
      {bubble > 0 && (
        <g transform={`translate(${MIA_X + 60} ${my - 150}) scale(${bubble})`}>
          <g filter={`url(#${INK.L}-thin)`}>
            <path d="M -150 -56 Q -150 -80 -126 -80 L 126 -80 Q 150 -80 150 -56 L 150 30 Q 150 54 126 54 L -60 54 L -110 96 L -96 54 L -126 54 Q -150 54 -150 30 Z" fill={C.snow} />
          </g>
          <Txt x={0} y={-18} size={34}>MIA → SAM</Txt>
          <Txt x={0} y={30} size={40} fill={mix(C.logicAmber, C.inkNavy, 0.25)}>2 coins</Txt>
        </g>
      )}
      {/* the idea: a little glint in Sam's eye */}
      {T > 171.55 && <g transform={pop(bump(T, 171.6, 0.55) * 1.2, SAM_X + 30, 742)}><Glint x={SAM_X + 30} y={742} s={0.4} /></g>}
    </ClassFull>
  );
};

// ======================================================================================================
// 172.25–176.34 "I'm writing down that I have a hundred coins." "From who?" "From… the universe." (LD-44)
// ======================================================================================================
const UNI_CAM: CamKey[] = [
  {t: 172.25, z: 1.25, fx: 820, fy: 600},
  {t: 174.3, z: 1.18, fx: 860, fy: 560, e: lin},
  {t: 174.5, z: 1.55, fx: 1420, fy: 760, e: easeOut}, // Mia: "From who?"
  {t: 174.95, z: 1.58, fx: 1425, fy: 765, e: lin},
  {t: 175.4, z: 1.06, fx: 900, fy: 470, e: easeOut}, // back and up to the ceiling
  {t: 176.34, z: 1.1, fx: 900, fy: 500, e: lin}, // settles on the approved LD-44 framing
];
const SAM_UNI: PoseKey[] = [
  {t: 172.25, pose: {armL: {upper: 40, fore: -110, hand: 'fist'}, armR: {upper: 34, fore: -96, hand: 'point'}, headTilt: 6, shoulderLift: 0, lean: 2, lookX: 0.1, lookY: 0.6, wave: 0}}, // writing on his card
  {t: 173.3, pose: {...KACT.universe, armR: {upper: 10, fore: -20, hand: 'fist'}, lookX: 0.3, lookY: -0.2, headTilt: -4}, d: 0.25}, // flings the card up: "hundred"
  {t: 174.4, pose: {...KACT.universe, armR: {upper: 10, fore: -20, hand: 'fist'}, lookX: 0.8, lookY: 0.1, headTilt: 4}, d: 0.2}, // looks at Mia
  {t: 175.0, pose: {...KACT.universe}, d: 0.32}, // the other arm to the ceiling
];
const UniverseScene: React.FC<{T: number; F: number}> = ({T, F}) => {
  const cam = camAt(UNI_CAM, T);
  const cosmos = easeOutBack(seg(T, 175.3, 175.75));
  const samPose = poseAt(SAM_UNI, T);
  const nb = kidHand(UNI.x, UNI.feet, UNI.s, 'L', samPose.armL, SAM);
  return (
    <Universe cam={cam} cosmos={Math.min(1, cosmos)} dim={lerp(0.26, 0.16, seg(T, 175.3, 175.8))} card={T < 173.3 ? 0.85 : 1 + 0.15 * bump(T, 173.35, 0.4)}
      sam={st(samPose, T < 173.3 ? 'smug' : 'proud', life(T, 0.4, {viseme: vis('sam', F)}))}
      mia={st({...ACT.crossed, lookX: -0.9, lookY: -0.4, headTilt: T > 174.3 ? 9 : 6}, 'deadpan', life(T, 1.9, {viseme: vis('mia', F)}))}
      kid={(i, ri) => {
        const x = ROWS3[ri].xs[i];
        const up = T > 175.4;
        return st({...ACT.idle, lookX: up ? (820 - x) / 1400 : (760 - x) / 900, lookY: up ? -0.9 : -0.4, headTilt: (i % 3) * 4 - 4}, up ? 'surprised' : i % 2 ? 'surprised' : 'curious', life(T, i * 0.6 + ri));
      }}>
      {/* the stars twinkle once the ceiling opens */}
      {cosmos > 0.5 && [[300, 80], [1320, 40], [700, -10], [1040, 140]].map(([x, y], i) => (
        <g key={i} transform={pop(tri(((T * 0.9 + i * 0.27) % 1), 0, 0.5, 1) * 0.9, x, y)}><Glint x={x} y={y} s={0.8} /></g>
      ))}
      {/* writing on the card: the pencil moves while he says it */}
      {T < 173.3 && <rect x={nb.x + 30} y={nb.y - 60} width={8} height={54} rx={3} fill={C.logicAmber} transform={`rotate(${30 + Math.sin(T * 16) * 14} ${nb.x + 34} ${nb.y - 10})`} />}
    </Universe>
  );
};

// ======================================================================================================
// 176.34–183.92 nobody has to argue: every kid just checks the rules (LD-45)
// ======================================================================================================
const RulesScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([
    {t: 176.34, z: 1.45, fx: 960, fy: 300},
    {t: 177.1, z: 1.0, fx: 960, fy: 560, e: easeOut}, // out from THE RULES to the whole poster
    {t: 183.92, z: 1.14, fx: 960, fy: 500, e: lin}, // push on the poster
  ], T);
  const handIn = easeOut(seg(T, 177.89, 178.3));
  const toR2 = ease(seg(T, 181.76, 182.1));
  const tap = 10 * (bump(T, 179.52, 0.25) + bump(T, 182.4, 0.25));
  const hand = {x: 500 + (1 - handIn) * 120, y: lerp(500, 740, toR2) + (1 - handIn) * 640 + tap, rot: 200};
  return (
    <AbsoluteFill>
      <RulesPoster cam={cam} r1={easeOut(seg(T, 179.52, 179.9))} r2={easeOut(seg(T, 181.76, 182.15))} coins={3 * seg(T, 180.64, 181.3)}
        slip={easeOutBack(seg(T, 182.84, 183.1))} sig={seg(T, 183.2, 183.7)} hand={hand} />
      <Screen>
        {/* "argue": a little glint on the title */}
        <g transform={pop(bump(T, 177.0, 0.6), 1240, 150)}><Glint x={1240} y={150} s={0.9} /></g>
      </Screen>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// 183.92–188.18 Sam's coins came from nowhere, so every single notebook says no: REJECTED (LD-46)
// ======================================================================================================
// a seated kid's shoulder is about level with the desk top, so the stamp (drawn at the hand) must stay at or above it:
// rest hovers just above the desk, up is high, down lands on the desk top (checked with kidHand)
const STAMP_REST: Pose = {...KACT.stamp, armR: {upper: 112, fore: -28, hand: 'fist'}, lookY: 0.2};
const STAMP_UP: Pose = {...KACT.stamp, armR: {upper: 160, fore: -10, hand: 'fist'}, lookY: 0.4};
const STAMP_DOWN: Pose = {...KACT.stamp, armR: {upper: 108, fore: -32, hand: 'fist'}, lookY: 0.8, headTilt: 4};
const stampPose = (u: number): Pose => (u < 0.5 ? blendPose(STAMP_REST, STAMP_UP, ease(u * 2)) : blendPose(STAMP_UP, STAMP_DOWN, (u - 0.5) * 2));
const SLAM = 187.38;
const stampU = (T: number, d: number) => (T < SLAM ? 0.5 * ease(seg(T, 185.93 + d, 186.35 + d)) : 0.5 + 0.5 * easeIn(seg(T, SLAM, SLAM + 0.08)));
const RejectScene: React.FC<{T: number}> = ({T}) => {
  const shake = T > SLAM ? 14 * wobble(T, SLAM + 0.06, 6, 40) : 0;
  const base = camAt([
    {t: 183.92, z: 1.12, fx: 930, fy: 610},
    {t: 186.25, z: 1.16, fx: 920, fy: 610, e: lin},
    {t: 187.3, z: 1.32, fx: 860, fy: 650, e: ease}, // punch-in
    {t: 188.18, z: 1.3, fx: 860, fy: 650, e: lin},
  ], T);
  const cam = {...base, fx: base.fx + shake, fy: base.fy + shake * 0.6};
  const done = T >= SLAM + 0.05;
  const jump = 46 * bump(T, SLAM + 0.05, 0.32) + 6 * wobble(T, SLAM + 0.37, 8, 30);
  const samX = SAM_X + 120;
  const sp = seatOf(samX, FRONT_Y, 1);
  const samPose: Pose = done ? {...ACT.idle, armL: {upper: 40, fore: -30, hand: 'open'}, armR: {upper: 40, fore: -30, hand: 'open'}, shoulderLift: 12, lookY: -0.2} : {...KACT.lift, lookX: 0.2, lookY: -0.1};
  const sh = kidHand(sp.x, sp.feet, sp.s, 'R', KACT.lift.armR, SAM);
  return (
    <ClassFull cam={cam} board={<ChalkIn id="c3b3" lines={['SNACK FUND']} k={[1]} />} holding={() => 'stamp'} rejected={done}
      kid={(i, ri) => {
        const x = ROWS3[ri].xs[i];
        const d = ri * 0.22 + Math.abs(x - 960) / 960 * 0.25;
        return st({...stampPose(stampU(T, d)), lookX: (820 - x) / 1400}, done ? (i % 2 ? 'deadpan' : 'smug') : 'deadpan', life(T, i * 0.6 + ri));
      }}>
      {[380, 1260].map((x, i) => {
        const look = CLASSMATES[i === 0 ? 2 : 6];
        const p = seatOf(x, FRONT_Y, 1);
        const pose = {...stampPose(stampU(T, 0.45)), lookX: i === 0 ? 0.6 : -0.6};
        const hand = kidHand(p.x, p.feet, p.s, 'R', pose.armR, look);
        return (
          <FrontKid key={x} look={look} state={st(pose, 'deadpan', life(T, 2.3 + i))} x={x} deskY={FRONT_Y}
            over={<g><FlatBook x={x - 10} y={FRONT_Y - 6} w={150} rejected={done} /><RubberStamp x={hand.x} y={hand.y + 40} s={0.6} rot={-8} /></g>} />
        );
      })}
      <FrontKid look={SAM} state={st(samPose, done ? 'surprised' : T > 185.03 ? 'awkward' : 'proud', life(T, 0.4))} x={samX} deskY={FRONT_Y}
        deskLift={jump} deskRot={-4 * seg(T, SLAM, SLAM + 0.1)}
        over={<g><FlatBook x={samX - 10} y={FRONT_Y - 10} w={150} />{done && <Rejected x={samX + 30} y={FRONT_Y - 30} s={0.3} rot={-12} />}</g>} />
      {!done && <Card100 x={sh.x - 6} y={sh.y - 60} rot={-8} s={0.9} q={easeOutBack(seg(T, 185.03, 185.3))} />}
      {done && [-120, -40, 60, 140].map((dx, i) => <line key={i} x1={samX + dx} y1={FRONT_Y + 250} x2={samX + dx * 1.2} y2={FRONT_Y + 300} stroke={C.inkNavy} strokeWidth={6} strokeLinecap="round" opacity={0.5 * (1 - seg(T, SLAM + 0.3, SLAM + 0.7))} />)}
      {done && <g transform={pop(easeOutBack(seg(T, SLAM + 0.1, SLAM + 0.3)), 560, 330)}><Rejected x={560} y={330} s={1.1} rot={-14} /></g>}
      {done && <g transform={pop(easeOutBack(seg(T, SLAM + 0.22, SLAM + 0.42)), 1400, 500)}><Rejected x={1400} y={500} s={0.75} rot={8} /></g>}
    </ClassFull>
  );
};

// ======================================================================================================
// 188.18–194.20 no boss, no treasurer, everybody checking everything: decentralized (LD-47)
// ======================================================================================================
const OVER_CAM: CamKey[] = [
  {t: 188.18, z: 1.55, fx: 1700, fy: 360},
  {t: 189.0, z: 1.6, fx: 1690, fy: 340, e: lin},
  {t: 189.9, z: 1.62, fx: 1680, fy: 330, e: lin},
  {t: 190.9, z: 1.0, fx: 960, fy: 540}, // crane up: the whole class
  {t: 192.2, z: 1.04, fx: 960, fy: 520, e: lin},
  {t: 192.8, z: 1.3, fx: 960, fy: 280}, // tilt to the board
  {t: 194.2, z: 1.34, fx: 960, fy: 270, e: lin},
];
const OverheadScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(OVER_CAM, T);
  const chair = toScreen(cam, 1760, 420), jar = toScreen(cam, 1700, 300);
  return (
    <AbsoluteFill>
      <Overhead cam={cam} web={seg(T, 190.11, 191.9)} chalk={seg(T, 192.57, 193.3)} t={T} />
      <Screen>
        <Ring x={chair.x} y={chair.y} p={seg(T, 188.3, 189.0)} r={60 * cam.z} />
        <Ring x={jar.x} y={jar.y} p={seg(T, 189.2, 189.9)} r={60 * cam.z} />
      </Screen>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// 194.20–199.39 Bitcoin does this with computers worldwide; each keeps a copy; each one checks (LD-48)
// ======================================================================================================
const GlobeScene: React.FC<{T: number}> = ({T}) => {
  const z = lerp(1.0, 1.06, seg(T, 194.2, 199.39));
  return (
    <AbsoluteFill style={{transform: `scale(${z})`}}>
      <GlobeNight lon={lerp(-58, -33, seg(T, 194.2, 199.39))} light={seg(T, 195.1, 196.4)} callout={easeOutBack(seg(T, 196.95, 197.3))} tick={seg(T, 198.64, 198.95)} />
    </AbsoluteFill>
  );
};

// ======================================================================================================
// 199.39–208.54 payments bundled into pages (blocks); each page carries a fingerprint of the page before (LD-49)
// ======================================================================================================
const SLIPS: [string, string][] = [['MIA → SAM', '2'], ['TOM → ANA', '5'], ['BOB → MIA', '1'], ['ANA → YOU', '3'], ['SAM → BOB', '4']];
const SLIP_AT = SLIPS.map((_, i) => ({x: 760 + i * 150 + [24, 31, 6, 17, 28][i], y: 130 + (i % 2) * 90 - i * 10, rot: [-12, 8, -2, 14, -6][i]}));
const PAGE = {x: 1520, y: 370};
const B45 = blockAt(-1.25, 5); // the new block lands in front of page 44, with room for its chain
/** The chain set's floor ends at world x 2120; this carries it on for wider frames. */
const FLOOR_EXT = <path d="M 2120 860 L 2900 820 L 2900 1400 L 2120 1400 Z M -200 980 L -800 1010 L -800 1400 L -200 1400 Z" fill={mix(C.inkNavy, C.deepInk, 0.4)} opacity={0.6} />;
const BLOCK_CAM: CamKey[] = [
  {t: 199.39, z: 1.5, fx: 1250, fy: 300},
  {t: 201.7, z: 1.56, fx: 1330, fy: 330, e: lin},
  {t: 203.1, z: 0.9, fx: 1260, fy: 600}, // pull back: the page joins the chain
  {t: 203.4, z: 0.92, fx: 1240, fy: 600, e: lin},
  {t: 206.1, z: 1.08, fx: 760, fy: 560, e: ease}, // truck along the pages
  {t: 208.54, z: 1.14, fx: 640, fy: 640, e: lin},
];
// fingerprints stamp in from the oldest page (4) to the newest (0), then 45
const fpT = (i: number) => 204.4 + (4 - i) * 0.16;
const arcT = (i: number) => 205.15 + (3 - i) * 0.16;
const BlocksScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(BLOCK_CAM, T);
  const close = ease(seg(T, 201.85, 202.3));
  const fly = easeIn(seg(T, 202.1, 202.45));
  const landed = T >= 202.45;
  const callout = easeOutBack(seg(T, 206.24, 206.55));
  const code = '7f3a…9c'.slice(0, Math.round(7 * seg(T, 206.56, 207.42)));
  const b44 = blockAt(0, 5);
  return (
    <ChainSet count={5} cam={cam} under={FLOOR_EXT}
      fpK={(i) => easeOutBack(seg(T, fpT(i), fpT(i) + 0.22))}
      prevK={(i) => easeOutBack(seg(T, arcT(i) + 0.2, arcT(i) + 0.42))}
      arcK={(i) => seg(T, arcT(i), arcT(i) + 0.25)}>
      {/* the new page closes, drops into place in front of page 44 and is chained on */}
      {landed && (
        <g>
          <Chain x1={B45.x - 120 * B45.s} y1={B45.y - 20 * B45.s} x2={b44.x + 150 * b44.s} y2={b44.y - 40 * b44.s} s={0.8 * (B45.s + b44.s) / 2} />
          <g transform={`translate(0 ${-14 * wobble(T, 202.45, 6, 22)})`}>
            <Block x={B45.x} y={B45.y} s={B45.s} n={45} fp={FPS_COL[5]} prev={FPS_COL[0]} fpK={easeOutBack(seg(T, fpT(-1), fpT(-1) + 0.22))} prevK={easeOutBack(seg(T, arcT(-1) + 0.2, arcT(-1) + 0.42))} />
          </g>
        </g>
      )}
      {landed && (
        <path d={`M ${b44.x + 58 * b44.s} ${b44.y + 18 * b44.s - 44 * b44.s} Q ${(b44.x + B45.x) / 2} ${b44.y - 170 * B45.s} ${B45.x - 64 * B45.s} ${B45.y + 40 * B45.s - 28 * B45.s}`} fill="none" stroke={C.snow} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" opacity={0.7 * seg(T, arcT(-1), arcT(-1) + 0.25)} />
      )}
      {!landed && (
        <g transform={`translate(${lerp(0, B45.x - PAGE.x, fly)} ${lerp(0, B45.y - PAGE.y, fly)})`}>
          <OpenPage x={PAGE.x} y={PAGE.y} rot={-6} rows={3 * seg(T, 200.3, 201.5)} fp={0} close={close} />
        </g>
      )}
      {/* the payment slips pop in, then fly into the page */}
      {SLIPS.map(([t, a], i) => {
        const inK = easeOutBack(seg(T, 199.45 + i * 0.12, 199.7 + i * 0.12));
        const f = easeIn(seg(T, 199.88 + i * 0.2, 200.42 + i * 0.2));
        if (inK <= 0 || f >= 1) return null;
        const p = SLIP_AT[i];
        const x = lerp(p.x, PAGE.x - 120, f), y = lerp(p.y, PAGE.y - 40 + i * 14, f) - Math.sin(f * Math.PI) * 60;
        return <g key={i} transform={`translate(${x} ${y}) scale(${inK * (1 - 0.6 * f)}) translate(${-x} ${-y})`}><Slip x={x} y={y} w={190} rot={lerp(p.rot, -6, f)} text={t} amt={a} /></g>;
      })}
      {/* "a short code made from everything on it" */}
      {callout > 0 && (
        <g>
          <path d={`M ${300 + 100} ${860 - 60} L ${blockAt(2, 5).x + 58 * blockAt(2, 5).s} ${blockAt(2, 5).y + 30}`} stroke={C.snow} strokeWidth={4} strokeDasharray="3 12" strokeLinecap="round" opacity={0.6 * callout} />
          <FpCallout x={300} y={860} s={callout} code={code || ' '} />
        </g>
      )}
    </ChainSet>
  );
};

// ======================================================================================================
// 208.54–216.73 Sam sneaks back and changes an old page; the next page stops matching… Busted (LD-50)
// ======================================================================================================
const OLD = 3;
const samOn = (i: number) => {
  const b = blockAt(i, 5);
  return {x: b.x + 40, feet: b.y - 95 * b.s, s: 0.62 * b.s / blockAt(OLD, 5).s};
};
const HOPS: [number, number][] = [[209.1, 1], [209.6, 2], [210.1, 3]]; // [time, block] tiptoe hops back along the chain
const badT = (i: number) => (i === 2 ? 213.83 : i === 1 ? 215.13 : 215.55);
const BustedScene: React.FC<{T: number}> = ({T}) => {
  // where Sam stands: hop from block to block
  let from = 0, to = 0, p = 1;
  for (const [t, b] of HOPS) {
    if (T >= t) { from = to; to = b; p = ease(seg(T, t, t + 0.38)); }
  }
  const a = samOn(from), b = samOn(to);
  const hop = Math.sin(Math.min(1, p) * Math.PI) * 70 * (from !== to ? 1 : 0);
  const sam = {x: lerp(a.x, b.x, p), feet: lerp(a.feet, b.feet, p) - hop, s: lerp(a.s, b.s, p)};
  const busted = T >= 216.03;
  const old = blockAt(OLD, 5);
  const rub = T >= 210.35 && T < 211.4;
  const head = kidHead(sam.x, sam.feet, sam.s);
  const pose: Pose = busted ? {...KACT.sneak, armL: {upper: 60, fore: -20, hand: 'open'}, lookX: -0.3, lookY: -0.6, headTilt: 6} : rub ? {...KACT.sneak, lookX: 0.6, lookY: 0.9} : KACT.sneak;
  const hand = kidHand(sam.x, sam.feet, sam.s, 'R', pose.armR, SAM, 10);
  const fpPos = {x: old.x + 64 * old.s, y: old.y + 20 * old.s};
  const er = rub ? {x: fpPos.x + Math.sin(T * 26) * 26, y: fpPos.y - 34 + Math.cos(T * 19) * 8} : {x: hand.x, y: hand.y - 30 * sam.s};
  const cam = camAt([
    {t: 208.54, z: 1.2, fx: 1420, fy: 560},
    {t: 210.3, z: 1.32, fx: 620, fy: 400}, // follow Sam back
    {t: 211.6, z: 1.38, fx: 600, fy: 420, e: lin},
    {t: 211.95, z: 1.6, fx: 560, fy: 450, e: easeOut}, // the fingerprint changes
    {t: 213.0, z: 1.62, fx: 560, fy: 450, e: lin},
    {t: 214.2, z: 1.4, fx: 820, fy: 440, e: ease}, // along to the first red page
    {t: 215.85, z: 1.12, fx: 1300, fy: 640, e: ease}, // fast truck along the red
    {t: 216.35, z: 1.0, fx: 960, fy: 540, e: easeOut}, // Busted: pull back
    {t: 216.73, z: 1.0, fx: 960, fy: 540, e: lin},
  ], T);
  const alarm = busted ? 0.5 + 0.5 * Math.sin((T - 216.03) * 18) : 0;
  const spot = ease(seg(T, 216.03, 216.2));
  const newFp = easeOutBack(seg(T, 211.79, 212.05));
  return (
    <ChainSet count={5} cam={cam} under={FLOOR_EXT} badK={(i) => (i < OLD ? easeOut(seg(T, badT(i), badT(i) + 0.25)) : 0)}>
      {/* the rubbed-out page */}
      <ellipse cx={fpPos.x} cy={fpPos.y} rx={52 * old.s} ry={40 * old.s} fill={mix(C.signalCoral, C.snow, 0.6)} opacity={0.85 * seg(T, 210.4, 211.2)} style={{filter: 'blur(4px)'}} />
      {newFp > 0 && <Fingerprint x={fpPos.x} y={fpPos.y} r={30 * old.s * newFp} c={mix(C.slate, C.inkNavy, 0.2)} rot={80} />}
      {[[260, 130], [1700, 120]].map(([x, y], i) => <Alarm key={i} x={x} y={y} on={alarm} />)}
      {/* the spotlight finds him */}
      {spot > 0 && (
        <g opacity={spot}>
          <path d={`M ${sam.x - 60} -100 L ${sam.x + 60} -100 L ${sam.x + 240} ${sam.feet + 40} L ${sam.x - 240} ${sam.feet + 40} Z`} fill="#FFF6D8" opacity={0.26} style={{filter: 'blur(12px)'}} />
          <ellipse cx={sam.x} cy={sam.feet + 20} rx={230} ry={40} fill="#FFF6D8" opacity={0.3} style={{filter: 'blur(10px)'}} />
        </g>
      )}
      <Person look={SAM} state={st(pose, busted ? 'surprised' : rub ? 'smug' : 'awkward', life(T, 0.4))} x={sam.x} feet={sam.feet} scale={sam.s} />
      <Shades x={head.x + 6 * sam.s} y={head.y + 4 * sam.s - (busted ? 26 * sam.s * easeOut(seg(T, 216.05, 216.2)) : 0)} s={sam.s * 0.9} rot={-10} />
      <Eraser x={er.x} y={er.y} rot={rub ? -10 : -24} />
      {rub && [0, 1, 2].map((k) => <circle key={k} cx={fpPos.x - 40 + k * 40 + Math.sin(T * 30 + k) * 10} cy={fpPos.y + 50 + ((T * 3 + k * 0.3) % 1) * 40} r={6} fill={mix(C.signalCoral, C.snow, 0.5)} />)}
      {/* ✗ marks drop onto each page that stops matching */}
      {[0, 1, 2].map((i) => {
        const k = easeOutBack(seg(T, badT(i), badT(i) + 0.25));
        if (k <= 0) return null;
        const bb = blockAt(i, 5);
        return <g key={i} transform={pop(k, bb.x + 40 * bb.s, bb.y - 160 * bb.s)}><Txt x={bb.x + 40 * bb.s} y={bb.y - 150 * bb.s} size={46 * bb.s} fill={C.signalCoral}>✗</Txt></g>;
      })}
      {busted && (
        <g transform={pop(easeOutBack(seg(T, 216.1, 216.32)), 1200, 300)}>
          <g transform="translate(1200 300) rotate(-8)">
            <rect x={-210} y={-62} width={420} height={124} rx={14} fill="none" stroke={C.signalCoral} strokeWidth={12} />
            <text x={0} y={30} textAnchor="middle" fontFamily="Avenir Next, Arial" fontWeight={900} fontSize={92} fill={C.signalCoral} letterSpacing={4}>BUSTED!</text>
          </g>
        </g>
      )}
    </ChainSet>
  );
};

// ======================================================================================================
// 216.73–221.55 that's a blockchain: pages chained together, so nobody can quietly swap one out (LD-51)
// ======================================================================================================
const ChainScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([
    {t: 216.73, z: 1.22, fx: 1300, fy: 640},
    {t: 217.6, z: 1.0, fx: 960, fy: 540}, // pull back: the whole chain
    {t: 219.3, z: 1.03, fx: 940, fy: 540, e: lin},
    {t: 219.95, z: 1.25, fx: 860, fy: 470}, // the hand comes for page 42
    {t: 220.9, z: 1.27, fx: 860, fy: 470, e: lin},
    {t: 221.55, z: 1.08, fx: 920, fy: 520},
  ], T);
  const b2 = blockAt(2, 5);
  const grab = easeOut(seg(T, 219.45, 219.95)) * (1 - easeIn(seg(T, 220.85, 221.35)));
  const tug = 70 * tri(T, 220.05, 220.3, 220.55) + 18 * wobble(T, 220.55, 6, 26);
  const lift = (i: number) => (i === 2 ? -tug : 0); // a hand from below tries to pull page 42 out; the chain yanks it back
  // a pulse of light runs down the chain on "chained together"
  const pulse = seg(T, 218.0, 218.95);
  const pIdx = 4 - pulse * 4;
  const pa = blockAt(Math.floor(pIdx), 5), pb = blockAt(Math.min(4, Math.ceil(pIdx)), 5);
  const pf = pIdx - Math.floor(pIdx);
  const px = lerp(pa.x, pb.x, pf), py = lerp(pa.y, pb.y, pf) - 20;
  return (
    <ChainLong glow={ease(seg(T, 216.8, 217.3))} b={easeOutBack(seg(T, 217.05, 217.3))} c={easeOutBack(seg(T, 217.35, 217.6))} cam={cam} lift={lift}>
      {pulse > 0 && pulse < 1 && <circle cx={px} cy={py} r={70} fill={GLOW} opacity={0.6} style={{filter: 'blur(16px)'}} />}
      {/* the chain snaps taut when someone tries to pull a page out */}
      {tug > 4 && <circle cx={b2.x} cy={b2.y + tug} r={160} fill="none" stroke={C.signalCoral} strokeWidth={6} opacity={0.5 * Math.min(1, tug / 40)} />}
      {grab > 0 && (() => {
        const gy = b2.y + 95 * b2.s + tug + (1 - grab) * 700; // fingertips on the block's bottom edge
        const skin = mix('#8A5A3C', C.paperCream, 0.2);
        return (
          <g>
            <rect x={b2.x - 30} y={gy + 40} width={60} height={700} rx={26} fill={mix(C.slate, C.inkNavy, 0.3)} filter={`url(#${INK.L})`} />
            <g filter={`url(#${INK.L})`}>
              <ellipse cx={b2.x} cy={gy + 46} rx={48} ry={40} fill={skin} />
              {[-30, -10, 10, 30].map((fx) => <rect key={fx} x={b2.x + fx - 9} y={gy - 4} width={18} height={44} rx={9} fill={skin} />)}
            </g>
          </g>
        );
      })()}
    </ChainLong>
  );
};

// ======================================================================================================
// 221.55–229.40 crypto wallets hold no coins; the coins live in the shared notebook; your wallet holds the key (LD-52)
// ======================================================================================================
const WALLET_CAM: CamKey[] = [
  {t: 221.55, z: 1.45, fx: 640, fy: 780},
  {t: 222.5, z: 1.48, fx: 642, fy: 784, e: lin},
  {t: 223.0, z: 1.6, fx: 650, fy: 800, e: easeOut}, // "wallets": push in on it
  {t: 224.9, z: 1.62, fx: 652, fy: 800, e: lin},
  {t: 225.8, z: 1.3, fx: 1300, fy: 360}, // rack to the shared notebook
  {t: 226.9, z: 1.34, fx: 1310, fy: 350, e: lin},
  {t: 227.6, z: 1.5, fx: 650, fy: 760}, // back to the wallet: the key
  {t: 228.3, z: 1.52, fx: 650, fy: 760, e: lin},
  {t: 229.0, z: 1.0, fx: 960, fy: 540}, // the line from key to coins
  {t: 229.4, z: 1.02, fx: 960, fy: 540, e: lin},
];
const SAM_WALLET: PoseKey[] = [
  {t: 221.55, pose: {...KACT.showWallet, lookX: 0.2, lookY: 0.5}},
  {t: 222.6, pose: {...KACT.showWallet, lookX: 0, lookY: 0.2, headTilt: -4, shoulderLift: 6}, d: 0.2}, // "wallets": proud lift
  {t: 223.95, pose: {...KACT.showWallet, lookX: 0.1, lookY: 0.8, headTilt: 8}, d: 0.25}, // peers in: empty
  {t: 225.1, pose: {...KACT.showWallet, lookX: 0.9, lookY: -0.6, headTilt: -6}, d: 0.3}, // looks to the notebook
  {t: 227.5, pose: {...KACT.showWallet, lookX: 0.1, lookY: 0.6, headTilt: 4}, d: 0.3},
];
const WalletScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt(WALLET_CAM, T);
  const w = walletAt();
  const open = easeOutBack(seg(T, 223.65, 223.95));
  const echo = seg(T, 224.05, 225.0);
  const expr = T < 223.9 ? 'proud' : T < 225.0 ? 'awkward' : T < 227.5 ? 'curious' : 'happy';
  return (
    <WalletKey cam={cam} open={open} keyK={easeOutBack(seg(T, 227.6, 228.07))} nb={easeOut(seg(T, 225.1, 225.6))} line={seg(T, 228.41, 229.0)} dim={0.3}
      sam={st(poseAt(SAM_WALLET, T), expr, life(T, 0.4))}
      kid={(i, ri) => st({...ACT.idle, lookX: (620 - ROWS3[ri].xs[i]) / 1500, lookY: 0.1}, 'neutral', life(T, i * 0.7 + ri))}>
      {/* "crypto wallets": a glint on the clasp */}
      {T > 222.6 && T < 223.5 && <g transform={pop(bump(T, 222.63, 0.7) * 1.3, w.x + 70, w.y - 60)}><Glint x={w.x + 70} y={w.y - 60} s={0.9} /></g>}
      {/* the empty wallet's echo */}
      {echo > 0 && echo < 1 && [0, 1, 2].map((k) => {
        const p = (echo * 1.6 - k * 0.3);
        return p > 0 && p < 1 ? <path key={k} d={`M ${w.x - 80 - p * 80} ${w.y - 90 - p * 40} Q ${w.x} ${w.y - 150 - p * 90} ${w.x + 80 + p * 80} ${w.y - 90 - p * 40}`} fill="none" stroke={C.snow} strokeWidth={6} strokeLinecap="round" opacity={0.7 * (1 - p)} /> : null;
      })}
    </WalletKey>
  );
};

// ======================================================================================================
// 229.40–237.36 anyone can read the notebook: every payment, just codes, no names. So it's private… ish (LD-53)
// ======================================================================================================
const CodesScene: React.FC<{T: number}> = ({T}) => {
  const cam = camAt([
    {t: 229.4, z: 1.4, fx: 720, fy: 360},
    {t: 233.2, z: 1.3, fx: 760, fy: 760, e: lin}, // slow pan down the page
    {t: 233.9, z: 1.0, fx: 960, fy: 560}, // names become codes
    {t: 235.4, z: 1.03, fx: 960, fy: 540, e: lin},
    {t: 236.05, z: 1.15, fx: 1260, fy: 380}, // push to PRIVATE
    {t: 237.36, z: 1.18, fx: 1300, fy: 360, e: lin},
  ], T);
  const stamp = T < 236.0 ? 0 : lerp(1.7, 1, easeOut(seg(T, 236.0, 236.14)));
  // rows of the approved page sit at world y 364 + 106·i (x 340–1380)
  const sweep = seg(T, 231.3, 232.7);
  const row = 364 + 106 * 5 * ease(sweep);
  const a = toScreen(cam, 340, row - 50), b = toScreen(cam, 1390, row + 46);
  const read = sweep > 0 && sweep < 1 ? Math.min(1, sweep * 6, (1 - sweep) * 6) : 0;
  const pg = toScreen(cam, 420, 290);
  return (
    <AbsoluteFill>
    <CodesIsh cam={cam} stamp={stamp} ish={easeOutBack(seg(T, 236.39, 236.7))} ishRot={14 + 12 * wobble(T, 236.7, 3, 13)}
      flip={(i) => seg(T, 233.33 + i * 0.12, 233.63 + i * 0.12)} />
      <Screen>
        {read > 0 && <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} rx={12 * cam.z} fill={C.logicAmber} opacity={0.22 * read} style={{mixBlendMode: 'multiply'}} />}
        {T > 230.3 && T < 231.0 && <g transform={pop(bump(T, 230.4, 0.6) * 1.2, pg.x, pg.y)}><Glint x={pg.x} y={pg.y} s={0.9} /></g>}
      </Screen>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// 237.36–240.94 link a code to someone, and its whole history can be traced (LD-54)
// ======================================================================================================
const bez = (p0: number[], p1: number[], p2: number[], p3: number[], u: number) => {
  const v = 1 - u;
  return [0, 1].map((k) => v * v * v * p0[k] + 3 * v * v * u * p1[k] + 3 * v * u * u * p2[k] + u * u * u * p3[k]);
};
const trailAt = (t: number) => (t < 0.5 ? bez([1150, 470], [1000, 380], [900, 420], [760, 340], t * 2) : bez([760, 340], [620, 260], [520, 300], [380, 250], (t - 0.5) * 2));
const TraceScene: React.FC<{T: number}> = ({T}) => {
  const trail = ease(seg(T, 239.3, 240.45));
  const enter = easeOut(seg(T, 238.9, 239.3));
  const [tx, ty] = trailAt(trail);
  const mag = {x: tx + 90 * trail + (1 - enter) * 300, y: ty + 50 * trail + (1 - enter) * 700};
  const cam = camAt([
    {t: 237.36, z: 1.22, fx: 1420, fy: 470},
    {t: 238.9, z: 1.25, fx: 1380, fy: 470, e: lin},
    {t: 239.3, z: 1.18, fx: 1150, fy: 470},
    {t: 240.5, z: 1.12, fx: 620, fy: 400},
    {t: 240.94, z: 1.13, fx: 600, fy: 400, e: lin},
  ], T);
  return <TraceBack cam={cam} note={easeOutBack(seg(T, 237.75, 238.02))} hi={seg(T, 238.19, 238.5)} trail={trail} mag={mag} />;
};

// ======================================================================================================
// 240.94–245.34 less invisibility cloak, more mask in your own neighborhood (LD-55b → LD-55)
// ======================================================================================================
const HoodScene: React.FC<{T: number}> = ({T}) => {
  const masked = T >= 242.82;
  const cam = camAt([
    {t: 240.94, z: 1.3, fx: 960, fy: 640},
    {t: 242.8, z: 1.18, fx: 960, fy: 600, e: lin},
    {t: 243.25, z: 1.6, fx: 960, fy: 580, e: easeOut}, // punch in on the mask
    {t: 243.85, z: 1.6, fx: 960, fy: 580, e: lin},
    {t: 244.4, z: 1.12, fx: 960, fy: 600}, // the neighbours still wave
    {t: 245.34, z: 1.1, fx: 960, fy: 600, e: lin},
  ], T);
  const bubbles = masked ? easeOutBack(seg(T, 243.9, 244.15)) : easeOutBack(seg(T, 242.12, 242.38)) * (1 - seg(T, 242.7, 242.82));
  const smug: Pose = {...ACT.idle, armL: {upper: 30, fore: -60, hand: 'fist'}, armR: {upper: 30, fore: -60, hand: 'fist'}, headTilt: -6, lookX: 0.3};
  const caught: Pose = {...ACT.idle, armL: {upper: 20, fore: -20, hand: 'open'}, armR: {upper: 20, fore: -20, hand: 'open'}, headTilt: 6, lookX: -0.6, lookY: 0, shoulderLift: 10};
  const samPose = blendPose(smug, caught, ease(seg(T, 244.0, 244.3)));
  const poof = seg(T, 242.82, 243.2);
  const head = kidHead(960, 1080, 1.12);
  return (
    <AbsoluteFill>
      <Neighborhood cloak={!masked} cloakK={ease(seg(T, 241.2, 241.6))} maskK={masked ? easeOutBack(seg(T, 243.0, 243.25)) : 0} bubbles={bubbles} t={T} cam={cam}
        sam={st(masked ? samPose : smug, T > 244.0 ? 'awkward' : 'smug', life(T, 0.4))} wave={(i) => Math.sin(T * 9 + i * 1.4) * 14} />
      <Screen>
        {poof > 0 && poof < 1 && [0, 1, 2, 3, 4, 5].map((k) => {
          const a = (k / 6) * Math.PI * 2;
          const c = toScreen(cam, 960, head.y + 120);
          return <circle key={k} cx={c.x + Math.cos(a) * 220 * poof * cam.z} cy={c.y + Math.sin(a) * 160 * poof * cam.z} r={30 * (1 - poof) * cam.z} fill={C.snow} opacity={0.8 * (1 - poof)} />;
        })}
      </Screen>
    </AbsoluteFill>
  );
};

// ======================================================================================================
// THE CHAPTER
// ======================================================================================================
const WHIPS: [number, number, number][] = [
  // [cut time, out-lead, in-tail]
  [194.2, 0.16, 0.16],
];
/** `voice: false` (via --props) mutes the narration so the sound pass can be measured on its own. */
export const Chapter3: React.FC<{voice?: boolean}> = ({voice = true}) => {
  const f = useCurrentFrame();
  const F = CH3_START_FRAME + f;
  const T = T0 + f / FPS;
  const whip = Math.max(0, ...WHIPS.map(([c, a, b]) => (T < c ? tri(T, c - a, c, c) : tri(T, c, c, c + b)) * 42));
  return (
    <AbsoluteFill style={{background: C.deepInk}}>
      <InkDefs />
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id="c3-whip" x="-10%" y="0" width="120%" height="100%">
          <feGaussianBlur stdDeviation={`${whip.toFixed(1)} 0`} />
        </filter>
      </svg>

      {T < 157.45 && <CardScene T={T} />}
      {T >= 157.45 && T < 165.26 && <ClassScene T={T} />}
      {T >= 165.26 && T < 172.25 && <PayScene T={T} />}
      {T >= 172.25 && T < 176.34 && <UniverseScene T={T} F={F} />}
      {T >= 176.34 && T < 183.92 && <RulesScene T={T} />}
      {T >= 183.92 && T < 188.18 && <RejectScene T={T} />}
      {T >= 188.18 && T < 194.2 && <AbsoluteFill style={whipStyle(whip)}><OverheadScene T={T} /></AbsoluteFill>}
      {T >= 194.2 && T < 199.39 && <AbsoluteFill style={whipStyle(whip)}><GlobeScene T={T} /></AbsoluteFill>}
      {T >= 199.39 && T < 208.54 && <BlocksScene T={T} />}
      {T >= 208.54 && T < 216.73 && <BustedScene T={T} />}
      {T >= 216.73 && T < 221.55 && <ChainScene T={T} />}
      {T >= 221.55 && T < 229.4 && <WalletScene T={T} />}
      {T >= 229.4 && T < 237.36 && <CodesScene T={T} />}
      {T >= 237.36 && T < 240.94 && <TraceScene T={T} />}
      {T >= 240.94 && <HoodScene T={T} />}

      {voice && <Audio src={staticFile('audio/tlb-crypto/episode.wav')} trimBefore={CH3_START_FRAME} />}
      <Chapter3Sound />
    </AbsoluteFill>
  );
};
