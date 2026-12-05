// THE LOGIC BEHIND · Cryptocurrency · the opening 31.5 s (first moving section, 2026-12-04).
// Built from the approved look-dev sets (src/lookdev/) and the approved voice (episode.wav +
// timeline.json word times). Follows STORYBOARD.md "hook" + "Globe moment A": one continuous camera
// from the classroom → space → the old-map globe → a dive onto Yap → the stone-money path → the family
// → under the sea → the shore → a match-cut back to Sam. Every shot answers Look / Change / Next.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import timeline from '../../../../channels/the-logic-behind/videos/cryptocurrency/voice/timeline.json';
import {HostState} from '../../character/Host';
import {blendPose, Pose} from '../../character/poses';
import {lineVisemes, visemeAt, VisSpan} from '../../character/visemes';
import {ACT, st} from '../../lookdev/cast';
import {Cam, Classroom} from '../../lookdev/Classroom';
import {Globe, YAP} from '../../lookdev/Globe';
import {C, InkDefs, mix} from '../../lookdev/look';
import {Fei, Glint, HoloCoin, PriceTag} from '../../lookdev/Props';
import {UnderDescent, UnderStone} from '../../lookdev/Underwater';
import {DAD, KID, MUM, Person, ShoreScene, VillageSet, YapAerial} from '../../lookdev/Yap';
import {OpeningSound} from './OpeningSound';

export const FPS = 30;
export const OPENING_FRAMES = Math.round(31.53 * FPS);

// ---- easing + keyframes ---------------------------------------------------------------------------
type Ease = (x: number) => number;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lin: Ease = (x) => clamp01(x);
const ease: Ease = (x) => {
  x = clamp01(x);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const easeOut: Ease = (x) => 1 - Math.pow(1 - clamp01(x), 3);
const easeIn: Ease = (x) => Math.pow(clamp01(x), 3);
const easeOutBack: Ease = (x) => {
  x = clamp01(x);
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const bounce: Ease = (x) => {
  x = clamp01(x);
  const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
  return n * (x -= 2.625 / d) * x + 0.984375;
};
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
/** 0 → 1 → 0 bump. */
const tri = (t: number, a: number, m: number, b: number) => (t < a || t > b ? 0 : t < m ? (t - a) / (m - a) : 1 - (t - m) / (b - m));
const bump = (t: number, at: number, len: number) => (t < at || t > at + len ? 0 : Math.sin(((t - at) / len) * Math.PI));

type CamKey = {t: number; z: number; fx: number; fy: number; e?: Ease};
/** Camera between keys: eased per segment, zoom interpolated in log space (constant-feeling speed). */
const camAt = (keys: CamKey[], t: number): Cam => {
  if (t <= keys[0].t) return {z: keys[0].z, fx: keys[0].fx, fy: keys[0].fy};
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) {
      const p = (b.e ?? ease)((t - a.t) / (b.t - a.t));
      return {z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), p)), fx: lerp(a.fx, b.fx, p), fy: lerp(a.fy, b.fy, p)};
    }
  }
  const l = keys[keys.length - 1];
  return {z: l.z, fx: l.fx, fy: l.fy};
};

type PoseKey = {t: number; pose: Pose; d?: number};
/** Pose = blend from the previous key's pose into this key's over d seconds (eased). */
const poseAt = (keys: PoseKey[], t: number): Pose => {
  let i = 0;
  while (i < keys.length - 1 && keys[i + 1].t <= t) i++;
  if (i === 0) return keys[0].pose;
  const k = keys[i];
  return blendPose(keys[i - 1].pose, k.pose, ease(seg(t, k.t, k.t + (k.d ?? 0.3))));
};
const pick = <T,>(keys: [number, T][], t: number): T => {
  let v = keys[0][1];
  for (const [kt, kv] of keys) if (t >= kt) v = kv;
  return v;
};

const blinkAt = (t: number, period: number, offset: number) => {
  const p = (((t + offset) % period) + period) % period;
  return p < 0.16 ? Math.sin((p / 0.16) * Math.PI) : 0;
};
const breathAt = (t: number, o: number) => Math.sin(((t + o) * 2 * Math.PI) / 3.6);

// ---- lip-sync from the approved timeline ------------------------------------------------------------
type Word = {word: string; start_ms: number; end_ms: number};
type Line = {id: string; speaker: string; start_ms: number; words: Word[]};
const LINES = (timeline as unknown as {lines: Line[]}).lines.filter((l) => l.start_ms < 32000);
const SPANS: Record<string, VisSpan[]> = {};
for (const l of LINES) (SPANS[l.speaker] ??= []).push(...lineVisemes(l.words, FPS));
const vis = (who: string, frame: number) => visemeAt(SPANS[who] ?? [], frame);

// ---- the classroom ---------------------------------------------------------------------------------
/** The hologram coin floats above Sam's palm; his grab ends with the fist inside it. */
const COIN = {x: 884, y: 578, r: 46};
/** Sam's ₿ badge (world units of the classroom subject plane): the match-cut target. */
const BADGE = {x: 774, y: 699};

const CLASS_CAM: CamKey[] = [
  {t: 0, z: 1, fx: 960, fy: 540},
  {t: 1.3, z: 1.08, fx: 920, fy: 560, e: lin}, // slow dolly in
  {t: 1.62, z: 2.2, fx: 770, fy: 610, e: easeOut}, // punch-in on "rich"
  {t: 3.2, z: 2.32, fx: 770, fy: 610, e: lin},
  {t: 3.48, z: 2.0, fx: 1250, fy: 720}, // whip pan to Mia
  {t: 4.5, z: 2.1, fx: 1250, fy: 720, e: lin},
  {t: 4.85, z: 1.75, fx: 1010, fy: 600}, // two-shot
  {t: 7.45, z: 1.95, fx: 950, fy: 610, e: lin}, // tiny dolly in on the hand
  {t: 8.6, z: 1.3, fx: 1420, fy: 560}, // parallax truck right to the door
  {t: 10.0, z: 1.36, fx: 1420, fy: 560, e: lin},
  {t: 10.85, z: 1.9, fx: 880, fy: 590}, // to the coin
  {t: 13.9, z: 2.15, fx: 884, fy: 590, e: lin}, // slow dolly in while the question hangs
  {t: 14.5, z: 1.5, fx: 884, fy: 580}, // the pull-back begins
];
const FINAL_CAM: CamKey[] = [
  {t: 29.3, z: 16, fx: BADGE.x, fy: BADGE.y},
  {t: 30.05, z: 1.6, fx: 990, fy: 640, e: easeOut}, // fast pull-out from the badge to the two-shot
  {t: 31.6, z: 1.7, fx: 990, fy: 640, e: lin},
];

const SAM_GRAB: Pose = {...ACT.emptyHand, armR: {upper: 96, fore: 76, hand: 'fist'}, lookX: 0.7, lookY: -0.6};
const SAM_POSES: PoseKey[] = [
  {t: 0, pose: ACT.braggart},
  {t: 1.34, pose: {...ACT.braggart, shoulderLift: 16, headTilt: -11}, d: 0.12}, // pops his collar on "rich"
  {t: 1.6, pose: ACT.braggart, d: 0.3},
  {t: 4.5, pose: ACT.emptyHand, d: 0.3},
  {t: 6.2, pose: {...ACT.emptyHand, headTilt: 4, lookX: -0.4}, d: 0.25},
  {t: 10.0, pose: {...ACT.emptyHand, lookX: 0.7, lookY: -0.6}, d: 0.4},
  {t: 11.12, pose: SAM_GRAB, d: 0.28}, // grabs…
  {t: 11.75, pose: {...ACT.emptyHand, lookX: 0.6, lookY: -0.4}, d: 0.35}, // …and opens an empty hand
  {t: 29.3, pose: ACT.braggart, d: 0.01},
  {t: 29.56, pose: {...ACT.braggart, shoulderLift: 16, headTilt: -11}, d: 0.12}, // collar pop
  {t: 29.8, pose: ACT.braggart, d: 0.3},
];
const SAM_EXPR: [number, HostState['expression']][] = [
  [0, 'happy'], [1.3, 'proud'], [4.6, 'smug'], [6.2, 'awkward'], [10.0, 'curious'], [11.3, 'surprised'], [12.9, 'concerned'], [29.3, 'proud'],
];
const MIA_POSES: PoseKey[] = [
  {t: 0, pose: ACT.reading},
  {t: 3.9, pose: {...ACT.reading, headTilt: 7, lookX: 0.4}, d: 0.2}, // turns a page, still not looking up
  {t: 4.2, pose: ACT.reading, d: 0.25},
  {t: 4.95, pose: {...ACT.reading, lookX: -1, lookY: -0.9, headTilt: -3}, d: 0.45}, // eyes slide up to the hand
  {t: 7.7, pose: {...ACT.reading, headTilt: 9, lookX: 0.5, lookY: 0}, d: 0.3},
  {t: 8.74, pose: {...ACT.reading, headTilt: 12, lookX: 0.5, lookY: 0.35}, d: 0.15}, // tiny smug nod
  {t: 9.0, pose: {...ACT.reading, headTilt: 9, lookX: 0.5, lookY: 0}, d: 0.2},
  {t: 10.1, pose: {...ACT.reading, lookX: -1, lookY: -0.9, headTilt: -3}, d: 0.4},
  {t: 29.3, pose: {...ACT.crossed, lookX: 0, lookY: 0, headTilt: 5}, d: 0.01}, // flat stare
];
const MIA_EXPR: [number, HostState['expression']][] = [[0, 'deadpan'], [8.7, 'smug'], [10.0, 'deadpan']];

const kidStates = (t: number): HostState[] => {
  const base = [
    {lookX: 0, lookY: 0},
    {lookX: 0, lookY: 0},
    {lookX: 0, lookY: 0},
  ];
  const ex: HostState['expression'][] = ['neutral', 'curious', 'neutral'];
  if (t >= 1.45 && t < 10.1) {
    base[0] = {lookX: 0.9, lookY: 0}; // turn round to Sam on "rich"
    base[1] = {lookX: 0.6, lookY: 0};
    base[2] = {lookX: -0.9, lookY: 0};
    ex[0] = 'surprised';
    ex[1] = 'surprised';
  }
  if (t >= 6.3 && t < 10.1) ex[1] = 'happy'; // a kid snorts
  if (t >= 10.1 && t < 29.3) {
    base[0] = {lookX: 0.8, lookY: -0.4};
    base[1] = {lookX: 0.6, lookY: -0.4};
    base[2] = {lookX: -0.9, lookY: -0.3};
    ex[0] = ex[1] = ex[2] = t >= 12.9 ? 'surprised' : 'curious'; // the class goes quiet
  }
  if (t >= 29.3) {
    base[0] = {lookX: 0.9, lookY: 0};
    base[1] = {lookX: 0.6, lookY: 0};
    base[2] = {lookX: -0.9, lookY: 0};
    ex[1] = 'happy';
  }
  return base.map((b, i) =>
    st({...ACT.idle, ...b, shoulderLift: i === 1 ? bump(t, 6.45, 0.35) * 8 : 0}, ex[i], {blink: blinkAt(t, 3.3 + i * 0.7, i * 1.3), breath: breathAt(t, i)}),
  );
};

const ClassroomShot: React.FC<{t: number; f: number}> = ({t, f}) => {
  const final = t >= 29.3;
  const cam = final ? camAt(FINAL_CAM, t) : camAt(CLASS_CAM, t);
  const coinOn = !final && t >= 10.02;
  const appear = easeOutBack(seg(t, 10.02, 10.45));
  const tagP = seg(t, 11.88, 12.35);
  const host: HostState | null = !final && t >= 7.5 && t < 10.9 ? st({...ACT.lean}, 'smug', {viseme: vis('host', f), blink: blinkAt(t, 3.6, 0.4), breath: breathAt(t, 2)}) : null;
  return (
    <Classroom
      cam={{...cam, blurBoost: 1}}
      sam={st(poseAt(SAM_POSES, t), pick(SAM_EXPR, t), {viseme: vis('sam', f), blink: blinkAt(t, 3.1, 0.2), breath: breathAt(t, 0)})}
      mia={st(poseAt(MIA_POSES, t), final ? 'deadpan' : pick(MIA_EXPR, t), {viseme: vis('mia', f), blink: blinkAt(t, 4.2, 1.7), breath: breathAt(t, 1.1)})}
      host={host}
      hostX={lerp(1990, 1765, easeOut(seg(t, 7.6, 8.2)))}
      kids={kidStates(t)}
      miaBook={!final}
      overlay={
        coinOn ? (
          <g opacity={0.82 + 0.18 * Math.sin(t * 37)}>
            <g transform={`translate(${COIN.x} ${COIN.y}) scale(${appear}) translate(${-COIN.x} ${-COIN.y})`}>
              <HoloCoin x={COIN.x} y={COIN.y + Math.sin(t * 2.2) * 4} r={COIN.r} spin={0.18 + 0.14 * Math.sin(t * 1.7)} beam={t < 11.1 || t > 11.8} />
            </g>
            {tagP > 0 && (
              <g transform={`translate(${COIN.x + COIN.r * 0.95} ${COIN.y - COIN.r * 0.85}) scale(${Math.max(0.05, Math.abs(Math.cos((1 - easeOut(tagP)) * Math.PI * 3)))} 1)`} opacity={clamp01(tagP * 3)}>
                <PriceTag x={0} y={0} s={0.42} />
              </g>
            )}
          </g>
        ) : null
      }
    />
  );
};

// ---- small helpers for the Yap shots ----------------------------------------------------------------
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
const Foam: React.FC<{y: number; t: number}> = ({y, t}) => (
  <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    <path
      d={`M -40 ${y} ${Array.from({length: 26}, (_, i) => `Q ${-40 + i * 80 + 40} ${y + (i % 2 ? 22 : -22) + Math.sin(t * 6 + i) * 6} ${-40 + (i + 1) * 80} ${y}`).join(' ')}`}
      stroke="#F2FFFB" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.92}
    />
    <path d={`M -40 ${y + 16} L 2000 ${y + 16}`} stroke={mix(C.insightTeal, '#BFF4EA', 0.5)} strokeWidth={12} opacity={0.7} />
  </svg>
);

// ---- the whole opening --------------------------------------------------------------------------------
export const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;

  // directional motion blur during whip pans (from the camera's horizontal speed)
  const classCam = (tt: number) => (tt >= 29.3 ? camAt(FINAL_CAM, tt) : camAt(CLASS_CAM, tt));
  const c0 = classCam(t - 1 / FPS), c1 = classCam(t);
  const whip = t >= 29.3 ? 0 : Math.min(40, Math.max(0, Math.abs(c1.fx - c0.fx) * c1.z - 45) * 0.35);

  // --- the reveal: the classroom shrinks into the coin, which becomes a star ---
  const shrink = ease(seg(t, 14.5, 15.6));
  const ccam = camAt(CLASS_CAM, Math.min(t, 14.5));
  const coinScreen = {x: 960 + (COIN.x - ccam.fx) * ccam.z, y: 540 + (COIN.y - ccam.fy) * ccam.z};

  // --- the globe ---
  const pIn = ease(seg(t, 15.0, 16.4));
  const pOrbit = ease(seg(t, 16.4, 17.6));
  const pDive = seg(t, 17.7, 18.85);
  const pastO = ease(seg(t, 16.3, 17.0));
  let lon = lerp(-10, 75, pIn), lat = 12, R = lerp(140, 360, pIn), gcx = lerp(1650, 1040, pIn), gcy = 560;
  if (t >= 16.4) {
    lon = lerp(75, 136.5, pOrbit);
    lat = lerp(12, 10.5, pOrbit);
    R = lerp(360, 470, pOrbit);
    gcx = lerp(1040, 960, pOrbit);
    gcy = lerp(560, 540, pOrbit);
  }
  if (t >= 17.7) {
    R = 470 * Math.pow(9000 / 470, easeIn(pDive) * 0.85 + pDive * 0.15);
    lon = lerp(136.5, YAP[0], easeOut(pDive * 1.4));
    lat = lerp(10.5, YAP[1], easeOut(pDive * 1.4));
  }
  const pin = t >= 17.5 ? {at: YAP, drop: 1 - bounce(seg(t, 17.5, 18.05)), ring: t > 17.95 ? ((t - 17.95) % 0.7) / 0.7 : 0, label: 'YAP', labelOpacity: seg(t, 17.95, 18.2)} : null;
  const globeProps = {lon, lat, R, cx: gcx, cy: gcy, cloudDrift: t * 4, frontClouds: seg(t, 18.15, 18.7), frontZoom: 1 + 1.6 * seg(t, 18.3, 18.95), stars: R < 1400};

  // --- Yap ---
  const aerialZoom = 0.85 + 0.45 * ease(seg(t, 18.8, 19.6));
  const vz = 1 + 5 * easeIn(seg(t, 19.5, 19.98));
  const k = 1.55 * aerialZoom;
  const village = {x: 1010 + k * -64.1, y: 560 + k * 139.7};

  const famO = ease(seg(t, 20.6, 22.3)); // orbit
  const dolly = ease(seg(t, 23.3, 24.95));
  const stoneX = lerp(660, 610, famO);
  const look = seg(t, 22.3, 22.75);
  const gullP = seg(t, 22.45, 23.15);

  // --- under the sea / the shore ---
  const wipeUp = lerp(1180, -140, easeIn(seg(t, 24.6, 25.0)));
  const sink = ease(seg(t, 25.0, 26.2));
  const wipeDown = lerp(-140, 1180, ease(seg(t, 27.0, 27.45)));
  const crabBlink = 0.3 + 0.7 * tri(t, 26.5, 26.6, 26.78);
  const push = easeIn(seg(t, 28.85, 29.3));
  const nod = bump(t, 27.45, 0.55) + bump(t, 28.25, 0.55);

  return (
    <AbsoluteFill style={{background: C.deepInk}}>
      <InkDefs />
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id="tlb-whip" x="-10%" y="0" width="120%" height="100%">
          <feGaussianBlur stdDeviation={`${whip.toFixed(1)} 0`} />
        </filter>
      </svg>

      {/* GLOBE (15.0–19.2) */}
      {t >= 15.0 && t < 19.2 && (
        <AbsoluteFill>
          {t < 17.0 && <Globe {...globeProps} pin={null} />}
          {t >= 16.3 && (
            <AbsoluteFill style={{opacity: pastO}}>
              <Globe {...globeProps} past pin={pin} clouds={0.55} />
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      )}

      {/* SKY between the classroom and space (14.4–15.9) */}
      {t >= 14.4 && t < 15.9 && (
        <AbsoluteFill style={{opacity: 1 - seg(t, 15.0, 15.85), background: `linear-gradient(180deg, ${mix(C.insightTeal, C.snow, 0.45)} 0%, ${mix(C.paperCream, C.snow, 0.3)} 100%)`}}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {[[300, 260, 1.2], [1500, 200, 1], [1180, 820, 1.4], [420, 860, 1]].map(([x, y, s], i) => (
              <g key={i} fill="#FFFFFF" opacity={0.9} style={{filter: 'blur(4px)'}} transform={`translate(${(x - 960) * shrink * 0.8} ${(y - 540) * shrink * 0.8})`}>
                {Array.from({length: 5}, (_, j) => <circle key={j} cx={x + (j - 2) * 60 * s} cy={y - Math.sin((j / 4) * Math.PI) * 40 * s} r={55 * s} />)}
              </g>
            ))}
          </svg>
        </AbsoluteFill>
      )}

      {/* CLASSROOM (0–15.6, and the payoff from 29.3) */}
      {(t < 15.6 || t >= 29.3) && (
        <AbsoluteFill
          style={{
            transform: t < 15.6 ? `scale(${1 - 0.985 * shrink})` : undefined,
            transformOrigin: `${coinScreen.x}px ${coinScreen.y}px`,
            borderRadius: shrink > 0 ? 14 : 0,
            overflow: 'hidden',
            boxShadow: shrink > 0 ? '0 0 0 22px #F4EEDD, 0 40px 90px rgba(0,0,0,0.35)' : undefined,
            filter: whip > 0.6 ? 'url(#tlb-whip)' : undefined,
          }}
        >
          <ClassroomShot t={t} f={f} />
        </AbsoluteFill>
      )}

      {/* the coin becomes a star */}
      {t >= 14.5 && t < 16.2 && (
        <AbsoluteFill style={{opacity: 1 - seg(t, 15.7, 16.15)}}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <Glint x={coinScreen.x} y={coinScreen.y} s={lerp(1.6, 0.45, seg(t, 14.5, 15.6)) * (1 + 0.15 * Math.sin(t * 18))} color="#BFFFF5" />
          </svg>
        </AbsoluteFill>
      )}

      {/* YAP FROM ABOVE (18.85–20.0) */}
      {t >= 18.85 && t < 20.0 && (
        <AbsoluteFill style={{transform: `scale(${vz})`, transformOrigin: `${village.x}px ${village.y}px`}}>
          <YapAerial zoom={aerialZoom} part={easeOut(seg(t, 18.85, 19.6))} t={t} />
        </AbsoluteFill>
      )}
      {/* through the cloud: white-out */}
      {t >= 18.55 && t < 19.2 && <AbsoluteFill style={{background: '#FFF9EE', opacity: tri(t, 18.55, 18.86, 19.2)}} />}

      {/* THE STONE-MONEY PATH (19.8–20.75): crane down, then track along it */}
      {t >= 19.8 && t < 20.75 && (
        <AbsoluteFill style={{opacity: seg(t, 19.8, 19.98)}}>
          <VillageSet t={t} cam={{z: 1.08 + 0.22 * ease(seg(t, 20.2, 20.75)), fx: 960, fy: lerp(300, 600, easeOut(seg(t, 19.8, 20.35))) + 20 * seg(t, 20.2, 20.75)}} />
        </AbsoluteFill>
      )}

      {/* THE FAMILY AND THEIR STONE (20.55–25.05): orbit, gull lands, dolly toward the sea */}
      {t >= 20.55 && t < 25.05 && (
        <AbsoluteFill style={{opacity: seg(t, 20.6, 20.7)}}>
          <VillageSet t={t} cam={{z: lerp(1.5, 2.8, dolly), fx: lerp(lerp(1150, 850, famO), 960, dolly), fy: lerp(640, 575, dolly), blurBoost: 1}} backBlur={2.2 * (1 - dolly * 0.6)}>
            {/* crane up over the family toward the sea: they drop out of the bottom of frame */}
            <AbsoluteFill style={{transform: `translateY(${(easeIn(seg(t, 23.3, 24.95)) * 1150).toFixed(1)}px) scale(${1 + 0.45 * dolly})`, transformOrigin: '960px 1080px', filter: dolly > 0.02 ? `blur(${(dolly * 6).toFixed(1)}px)` : undefined}}>
              <svg viewBox="0 0 1920 1080" width="100%" height="100%">
                <Fei x={stoneX} y={1000} d={800} turn={lerp(0.97, 0.72, famO)} seed={9} glint={tri(t, 20.95, 21.2, 21.7)} />
                {gullP >= 1 && <SittingGull x={stoneX + 60} y={204} s={0.9} />}
                <Person look={DAD} state={st({...ACT.braggart, lookX: -0.6 * look, lookY: -0.2 * look}, t < 22.3 ? 'proud' : 'neutral', {blink: blinkAt(t, 3.4, 0.2), breath: breathAt(t, 0)})} x={1190 - 50 * famO} feet={1010} scale={0.8} />
                <Person look={KID} state={st({...ACT.idle, lookX: lerp(-0.8, -0.6, look), lookY: lerp(-0.6, -0.2, look), headTilt: -6}, t < 22.3 ? 'happy' : 'curious', {blink: blinkAt(t, 2.9, 1.1), breath: breathAt(t, 1)})} x={1380 - 45 * famO} feet={1040} scale={0.8} />
                <Person look={MUM} state={st({...ACT.explain, lookX: lerp(0.6, 0.7, look), lookY: -0.2}, t < 22.3 ? 'happy' : 'neutral', {blink: blinkAt(t, 3.8, 2.0), breath: breathAt(t, 2)})} x={1590 - 40 * famO} feet={1010} scale={0.78} flip />
                {gullP > 0 && gullP < 1 && (
                  <path
                    transform={`translate(${lerp(1850, stoneX + 60, easeOut(gullP))} ${lerp(80, 170, easeOut(gullP))}) scale(0.9 ${0.9 * (0.55 + 0.45 * Math.sin(t * 24))})`}
                    d="M -40 0 Q -20 -22 0 0 Q 20 -22 40 0 Q 20 -10 0 6 Q -20 -10 -40 0 Z" fill={C.snow} stroke={C.inkNavy} strokeWidth={3} strokeLinejoin="round"
                  />
                )}
              </svg>
            </AbsoluteFill>
          </VillageSet>
        </AbsoluteFill>
      )}

      {/* UNDER THE SEA (24.6–27.5): the water rises over the lens, we sink, soft landing, the crab */}
      {t >= 24.6 && t < 27.5 && (
        <AbsoluteFill style={{clipPath: t < 25.1 ? `inset(${Math.max(0, wipeUp)}px 0 0 0)` : t >= 27.0 ? `inset(${Math.max(0, wipeDown)}px 0 0 0)` : undefined, background: mix(mix(C.insightTeal, C.inkNavy, 0.35), mix(C.insightTeal, '#9FEDE2', 0.35), 0.25)}}>
          {t >= 25.0 && (
            <AbsoluteFill style={{transform: `translateY(${t < 27.0 ? 300 * (1 - sink) : Math.max(0, wipeDown)}px) scale(${1 + 0.025 * seg(t, 26.2, 27.0)})`}}>
              <UnderStone t={t - 25.0} blink={crabBlink} />
            </AbsoluteFill>
          )}
          {/* the descent sits on top and feathers out at its lower edge, so there's no seam as we sink */}
          {t < 26.3 && (
            <AbsoluteFill
              style={{
                transform: `translateY(${t < 25.0 ? Math.max(0, wipeUp) : -1080 * sink}px)`,
                opacity: 1 - seg(sink, 0.3, 0.75),
                maskImage: t >= 25.0 ? 'linear-gradient(180deg, #000 55%, transparent 100%)' : undefined,
                WebkitMaskImage: t >= 25.0 ? 'linear-gradient(180deg, #000 55%, transparent 100%)' : undefined,
              }}
            >
              <UnderDescent t={t - 24.6} />
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      )}

      {/* THE SHORE (27.0–29.3): rising out of the water; everyone nods; push in on their stone */}
      {t >= 27.0 && t < 29.3 && (
        <AbsoluteFill style={{clipPath: `inset(0 0 ${Math.max(0, 1080 - wipeDown)}px 0)`}}>
          <ShoreScene t={t} nod={Math.min(1, nod)} cam={{z: lerp(1.0, 1.8, push), fx: 960, fy: lerp(540 + Math.sin(t * 2.2) * 6, 660, push)}} />
        </AbsoluteFill>
      )}
      {t >= 24.6 && t < 25.05 && <Foam y={wipeUp} t={t} />}
      {t >= 27.0 && t < 27.5 && <Foam y={wipeDown} t={t} />}

      <Audio src={staticFile('audio/tlb-crypto/episode.wav')} />
      <OpeningSound />
    </AbsoluteFill>
  );
};
