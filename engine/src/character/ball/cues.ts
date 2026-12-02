// Ball acting cues and their evaluation. Everything is a pure function of the frame (seeded randomness only), so any frame
// renders identically. Times are frames from the start of the scene. Lift is measured in ball radii, x in ball widths.
import {JellyParams, JellyState, jellyAt} from './jelly';
import {resolveExpression} from './expressionNames';
import {CountryballExpressionId} from './expressions';
import {HeldItem, Wearable} from './wearables';

export type BallCue =
  | {at: number; do: 'expression'; id: string} // hard cut to a face
  | {at: number; do: 'hop'; height?: number; dur?: number; count?: number}
  | {at: number; do: 'drop'; from?: number; dur?: number} // falls in from above and lands (squash + wobble)
  | {at: number; do: 'move'; dx: number; dur: number; style?: 'slide' | 'hop' | 'lunge'; hops?: number} // dx in ball widths; lunge goes and comes back
  | {at: number; do: 'look'; x: number; y: number} // gaze, -1..1 (the whole eye shifts; no pupils)
  | {at: number; do: 'turn'; to: number} // facing, -1..1
  | {at: number; do: 'say'; dur: number; env?: number[]} // speaking for dur frames; env = optional per-frame loudness 0..1 (from the audio)
  | {at: number; do: 'react'; kind: 'hit' | 'shock' | 'cheer'; dur?: number; dir?: -1 | 0 | 1} // dir: knocked back toward that side
  | {at: number; do: 'emote'; kind: EmoteKind; dur?: number} // a cartoon symbol above the head
  | {at: number; do: 'wear'; wearable: Wearable} // change costume
  | {at: number; do: 'hold'; item: HeldItem; side?: 'left' | 'right'} // pick up / put down a prop
  | {at: number; do: 'scale'; to: number; dur?: number}; // grow or shrink (e.g. a flex puff)

export type EmoteKind = 'sweat' | 'sparkle' | 'anger' | 'heart' | 'question' | 'exclaim' | 'zzz' | 'money';

export interface BallState {
  lift: number;
  x: number; // ball widths from its home position
  lean: number; // degrees
  expression: CountryballExpressionId;
  look: {x: number; y: number};
  turn: number;
  mouthOpen: number;
  talk: number; // 0..1 speech loudness (drives the speaking bounce, also for mouthless balls)
  blink: number;
  sway: number;
  jelly: JellyState;
  landings: {u: number; s: number}[]; // active landing effects: progress 0..1, strength
  impact: number | null; // 0..1 while a hit burst is showing
  emotes: {kind: EmoteKind; u: number; t: number}[]; // active emotes: progress 0..1, seconds since start
  wearable: Wearable | null; // costume set by a `wear` cue (null = use the actor's default)
  held: {item: HeldItem; side: 'left' | 'right'} | null; // prop set by a `hold` cue (null = use the default)
  scale: number;
}

const hash01 = (s: string, i: number) => {
  let h = 2166136261 ^ i;
  for (let k = 0; k < s.length; k++) h = Math.imul(h ^ s.charCodeAt(k), 16777619);
  return ((h >>> 0) % 10000) / 10000;
};
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

const REACT_DUR = 20;
const reactDur = (c: Extract<BallCue, {do: 'react'}>) => c.dur ?? REACT_DUR;
const LUNGE_OUT = 0.35; // fraction of a lunge spent going out (contact at this point)

/** Horizontal position contributed by one move cue at frame f, in ball widths. */
function movePos(c: Extract<BallCue, {do: 'move'}>, f: number): number {
  const u = (f - c.at) / c.dur;
  if (u <= 0) return 0;
  if (c.style === 'lunge') {
    if (u >= 1) return 0;
    return c.dx * (u < LUNGE_OUT ? easeOut(u / LUNGE_OUT) : 1 - easeInOut((u - LUNGE_OUT) / (1 - LUNGE_OUT)));
  }
  return c.dx * easeInOut(clamp(u, 0, 1));
}

/** Frame at which a lunge makes contact. Use it to time the other ball's `react`. */
export const lungeContactFrame = (c: {at: number; dur: number}) => c.at + Math.round(c.dur * LUNGE_OUT);

export const speechAmp = (cues: readonly BallCue[], f: number, fps: number, seed: string): number => {
  for (const c of cues) {
    if (c.do !== 'say' || f < c.at || f >= c.at + c.dur) continue;
    if (c.env) return clamp(c.env[Math.floor(f - c.at)] ?? 0, 0, 1);
    const u = (f - c.at) / c.dur;
    const syllables = Math.max(2, Math.round(c.dur / (0.17 * fps)));
    const x = u * syllables;
    const i = Math.floor(x);
    const amp = 0.45 + 0.55 * hash01(seed + c.at, i);
    const env = Math.min(1, u * 14, (1 - u) * 14);
    return amp * Math.sin(Math.PI * (x - i)) ** 0.8 * env;
  }
  return 0;
};

/** Height above the ground (in radii) at frame f. */
export function liftAt(cues: readonly BallCue[], f: number, fps = 30, seed = 'x'): number {
  let lift = 0;
  // A ball with a drop cue waits above the frame until it falls.
  const firstDrop = cues.filter((c): c is Extract<BallCue, {do: 'drop'}> => c.do === 'drop').sort((a, b) => a.at - b.at)[0];
  if (firstDrop && f < firstDrop.at) return firstDrop.from ?? 4;
  for (const c of cues) {
    if (c.do === 'hop') {
      const dur = c.dur ?? 18;
      if (f >= c.at && f < c.at + dur) lift += (c.height ?? 0.9) * Math.sin(Math.PI * ((((f - c.at) / dur) * (c.count ?? 1)) % 1));
    } else if (c.do === 'drop') {
      const dur = c.dur ?? 14;
      const t = (f - c.at) / dur;
      if (t >= 0 && t < 1) lift += (c.from ?? 4) * (1 - t * t);
    } else if (c.do === 'move' && c.style === 'hop') {
      const u = (f - c.at) / c.dur;
      if (u >= 0 && u < 1) lift += 0.55 * Math.abs(Math.sin(Math.PI * (c.hops ?? Math.max(1, Math.round(Math.abs(c.dx) / 0.45))) * u));
    } else if (c.do === 'react') {
      const u = (f - c.at) / reactDur(c);
      if (u >= 0 && u < 1) lift += c.kind === 'hit' ? 0.45 * Math.sin(Math.PI * u) : c.kind === 'cheer' ? 0.6 * Math.abs(Math.sin(2 * Math.PI * u)) : 0.25 * Math.sin(Math.PI * u);
    }
  }
  // The speaker bobs with its voice (this is what makes a mouthless ball look like it is talking).
  lift += 0.05 * speechAmp(cues, f, fps, seed);
  return lift;
}

/** Every moment the ball lands, with a strength used for the shockwave/dust. */
export function landings(cues: readonly BallCue[]): {t: number; s: number}[] {
  const out: {t: number; s: number}[] = [];
  for (const c of cues) {
    if (c.do === 'hop') {
      const n = c.count ?? 1;
      for (let k = 1; k <= n; k++) out.push({t: c.at + ((c.dur ?? 18) * k) / n, s: 0.35 + 0.22 * (c.height ?? 0.9)});
    } else if (c.do === 'drop') out.push({t: c.at + (c.dur ?? 14), s: Math.min(1.3, 0.5 + (c.from ?? 4) * 0.12)});
    else if (c.do === 'move' && c.style === 'hop') {
      const n = c.hops ?? Math.max(1, Math.round(Math.abs(c.dx) / 0.45));
      for (let k = 1; k <= n; k++) out.push({t: c.at + (c.dur * k) / n, s: 0.4});
    }
  }
  return out;
}

function expressionAt(cues: readonly BallCue[], f: number): CountryballExpressionId {
  let id: CountryballExpressionId = 'neutral';
  let t = -1;
  for (const c of cues) if (c.do === 'expression' && c.at <= f && c.at >= t) { id = resolveExpression(c.id); t = c.at; }
  for (const c of cues) {
    if (c.do !== 'react') continue;
    const u = (f - c.at) / reactDur(c);
    if (u < 0 || u >= 1) continue;
    if (c.kind === 'hit') return u < 0.55 ? 'wince' : 'spiral-dizzy';
    if (c.kind === 'shock') return 'wide-shock';
    return 'star-eyes-hype';
  }
  return id;
}

/** Smoothly move toward the latest cue value (6-frame ease). */
function eased(cues: readonly BallCue[], f: number, kind: 'look' | 'turn'): {x: number; y: number} {
  let from = {x: 0, y: 0};
  let to = {x: 0, y: 0};
  let at = -Infinity;
  const own = cues.filter((c) => c.do === kind && c.at <= f).sort((a, b) => a.at - b.at);
  for (const c of own) {
    const v = c.do === 'look' ? {x: c.x, y: c.y} : c.do === 'turn' ? {x: c.to, y: 0} : to;
    from = f - at >= 6 ? to : from;
    to = v;
    at = c.at;
    if (f - c.at < 6) break;
  }
  const t = clamp((f - at) / 6, 0, 1);
  return {x: from.x + (to.x - from.x) * easeOut(t), y: from.y + (to.y - from.y) * easeOut(t)};
}

/** Tiny involuntary eye jumps every ~0.9 s: keeps a still ball alive. */
const saccade = (seed: string, f: number, fps: number) => {
  const step = Math.floor(f / (fps * 0.9));
  return {x: (hash01(seed, 40 + step) - 0.5) * 0.28, y: (hash01(seed, 90 + step) - 0.5) * 0.18};
};

/** Deterministic blink: a short triangle every ~2.6-3.6 s. */
export function blinkAt(seed: string, f: number, fps: number): number {
  const period = Math.round(fps * (2.6 + hash01(seed, 1) * 1.0));
  const d = (f + Math.round(hash01(seed, 2) * period)) % period;
  return d < 5 ? 1 - Math.abs(d - 2) / 3 : 0;
}

export function evaluateBall(cues: readonly BallCue[], f: number, fps: number, jelly: JellyParams, seed: string): BallState {
  let sway = 0;
  let impact: number | null = null;
  for (const c of cues) {
    if (c.do !== 'react' || c.kind !== 'hit') continue;
    const u = (f - c.at) / reactDur(c);
    if (u >= 0 && u < 1) sway = 0.19 * Math.sin(3 * Math.PI * u);
    const iu = (f - c.at) / 11;
    if (iu >= 0 && iu < 1) impact = iu;
  }
  const knock = (c: Extract<BallCue, {do: 'react'}>, g: number) => {
    const u = (g - c.at) / reactDur(c);
    return c.kind === 'hit' && c.dir && u >= 0 && u < 1 ? c.dir * 0.32 * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.8 : 0;
  };
  const xAt = (g: number) => cues.reduce((sum, c) => (c.do === 'move' ? sum + movePos(c, g) : c.do === 'react' ? sum + knock(c, g) : sum), 0);
  const x = xAt(f);
  const v = (xAt(f + 1) - xAt(f - 1)) / 2; // widths per frame
  const look = eased(cues, f, 'look');
  const sac = saccade(seed, f, fps);
  const amp = speechAmp(cues, f, fps, seed);
  let wearable: Wearable | null = null;
  let held: BallState['held'] = null;
  let scale = 1;
  let scaleFrom = 1;
  for (const c of [...cues].sort((a, b) => a.at - b.at)) {
    if (c.at > f) break;
    if (c.do === 'wear') wearable = c.wearable;
    else if (c.do === 'hold') held = {item: c.item, side: c.side ?? 'right'};
    else if (c.do === 'scale') {
      const dur = Math.max(1, c.dur ?? Math.round(0.4 * fps));
      scaleFrom = scale;
      scale = scaleFrom + (c.to - scaleFrom) * easeOut(clamp((f - c.at) / dur, 0, 1));
    }
  }
  const emotes = cues
    .filter((c): c is Extract<BallCue, {do: 'emote'}> => c.do === 'emote' && f >= c.at && f < c.at + (c.dur ?? Math.round(1.6 * fps)))
    .map((c) => ({kind: c.kind, u: (f - c.at) / (c.dur ?? Math.round(1.6 * fps)), t: (f - c.at) / fps}));
  return {
    lift: liftAt(cues, f, fps, seed),
    x,
    lean: clamp(v * fps * 5, -14, 14),
    expression: expressionAt(cues, f),
    look: {x: look.x + sac.x, y: look.y + sac.y},
    turn: eased(cues, f, 'turn').x,
    mouthOpen: amp,
    talk: amp,
    blink: blinkAt(seed, f, fps),
    sway,
    jelly: jellyAt((i) => liftAt(cues, i, fps, seed), f, fps, jelly),
    landings: landings(cues).filter((l) => f - l.t >= 0 && f - l.t < 26).map((l) => ({u: (f - l.t) / 26, s: l.s})),
    impact,
    emotes,
    wearable,
    held,
    scale,
  };
}
