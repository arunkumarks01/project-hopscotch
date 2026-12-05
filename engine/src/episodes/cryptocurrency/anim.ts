// Shared animation helpers for the cryptocurrency episode (chapter 1 onward; the approved opening keeps
// its own copy so it can't change). Times are in seconds.
import timeline from '../../../../channels/the-logic-behind/videos/cryptocurrency/voice/timeline.json';
import {Cam} from '../../lookdev/Classroom';
import {blendPose, Pose} from '../../character/poses';
import {lineVisemes, visemeAt, VisSpan} from '../../character/visemes';

export const FPS = 30;

export type Ease = (x: number) => number;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lin: Ease = (x) => clamp01(x);
export const ease: Ease = (x) => {
  x = clamp01(x);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOut: Ease = (x) => 1 - Math.pow(1 - clamp01(x), 3);
export const easeIn: Ease = (x) => Math.pow(clamp01(x), 3);
export const easeOutBack: Ease = (x) => {
  x = clamp01(x);
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
export const bounce: Ease = (x) => {
  x = clamp01(x);
  const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
  return n * (x -= 2.625 / d) * x + 0.984375;
};
export const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
/** 0 → 1 → 0 between a and b, peaking at m. */
export const tri = (t: number, a: number, m: number, b: number) => (t < a || t > b ? 0 : t < m ? (t - a) / (m - a) : 1 - (t - m) / (b - m));
/** A smooth 0 → 1 → 0 bump starting at `at`, lasting `len`. */
export const bump = (t: number, at: number, len: number) => (t < at || t > at + len ? 0 : Math.sin(((t - at) / len) * Math.PI));
/** A damped wobble after `at` (0 before): amplitude 1, decays with k, freq in rad/s. */
export const wobble = (t: number, at: number, k = 5, freq = 20) => (t < at ? 0 : Math.exp(-(t - at) * k) * Math.sin((t - at) * freq));

export type CamKey = {t: number; z: number; fx: number; fy: number; e?: Ease};
/** Camera between keys: eased per segment, zoom in log space (constant-feeling speed). */
export const camAt = (keys: CamKey[], t: number): Cam => {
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

export type PoseKey = {t: number; pose: Pose; d?: number};
/** Pose = blend from the previous key's pose into this key's over d seconds (eased). */
export const poseAt = (keys: PoseKey[], t: number): Pose => {
  let i = 0;
  while (i < keys.length - 1 && keys[i + 1].t <= t) i++;
  if (i === 0) return keys[0].pose;
  const k = keys[i];
  return blendPose(keys[i - 1].pose, k.pose, ease(seg(t, k.t, k.t + (k.d ?? 0.3))));
};
export const pick = <T,>(keys: [number, T][], t: number): T => {
  let v = keys[0][1];
  for (const [kt, kv] of keys) if (t >= kt) v = kv;
  return v;
};

export const blinkAt = (t: number, period: number, offset: number) => {
  const p = (((t + offset) % period) + period) % period;
  return p < 0.16 ? Math.sin((p / 0.16) * Math.PI) : 0;
};
export const breathAt = (t: number, o: number) => Math.sin(((t + o) * 2 * Math.PI) / 3.6);

// ---- lip-sync from the approved timeline (absolute episode frames) --------------------------------------
type Word = {word: string; start_ms: number; end_ms: number};
type Line = {id: string; speaker: string; start_ms: number; words: Word[]};
const SPANS: Record<string, VisSpan[]> = {};
for (const l of (timeline as unknown as {lines: Line[]}).lines) (SPANS[l.speaker] ??= []).push(...lineVisemes(l.words, FPS));
export const vis = (who: string, frame: number) => visemeAt(SPANS[who] ?? [], frame);
