// The jelly body: a deformable ball driven by a damped spring. Ported from vidforge's timeline.ts / CountryBall.tsx.
// A crouch comes before each push-off, the body stretches in the air, the landing kicks the spring and it wobbles back.
// Deterministic: the spring is re-integrated from frame 0 on every call, so any frame renders identically.

export interface JellyParams {
  wx: number; wy: number; flat: number; egg: number; lump: number; boil: boolean
  soft: number; damping: number; squash: number; press: number; stretch: number; lag: number; face: number; gaze: number; rim: string
}
export interface JellyState {
  /** Body compression as a share of its height (negative = stretched). */
  comp: number
  /** 0..1: how flat the bottom is pressed. */
  flat: number
  /** Face drift (ball-box units) behind vertical motion. */
  faceDy: number
  /** Outline boil step (8 per second). */
  step: number
}

/** vidforge's defaults for the "perfect system" look. */
export const DEFAULT_JELLY: JellyParams = {wx: 1.4, wy: 1.2, flat: 0.06, egg: 0, lump: 0.02, boil: true, soft: 10, damping: 0.17, squash: 0.7, press: 3.1, stretch: 0.14, lag: 6.5, face: 1.3, gaze: 2, rim: '#fff4d6'};

/** `lift(frame)` = height of the ball above the ground, in ball radii. */
export function jellyAt(lift: (frame: number) => number, f: number, fps: number, p: JellyParams): JellyState {
  const SUB = 8;
  const dt = 1 / (fps * SUB);
  const omega = p.soft;
  const zeta = p.damping;
  const VREF = 3.2; // radii per second that count as a full-speed hop
  let c = 0;
  let cv = 0;
  let gnd = 1;
  let faceDy = 0;
  let prev = lift(0);
  const end = Math.floor(f);
  for (let i = 0; i <= end; i++) {
    const L = lift(i);
    const Ln = lift(i + 1);
    const vy = (Ln - L) * fps;
    const grounded = L < 0.02;
    const wasAir = prev >= 0.02;
    if (wasAir && grounded) cv += (Math.abs((L - prev) * fps) / 2) * p.squash * 0.65; // landing kick
    if (!wasAir && !grounded) cv -= (Math.abs(vy) / 2) * 0.45; // push-off
    let target = 0;
    if (grounded) {
      let k = 5;
      for (let j = 1; j <= 4; j++) if (lift(i + j) >= 0.03) { k = j; break; }
      target = k <= 4 ? (1 - (k - 1) / 5) * 0.07 * (0.4 + p.squash) : 0; // crouch before push-off
    } else target = -p.stretch * Math.min(1, Math.abs(vy) / VREF);
    for (let s = 0; s < SUB; s++) {
      cv += (-omega * omega * (c - target) - 2 * zeta * omega * cv) * dt;
      c += cv * dt;
      if (c > 0.5) { c = 0.5; cv = Math.min(0, cv); }
      if (c < -0.3) { c = -0.3; cv = Math.max(0, cv); }
    }
    gnd += ((grounded ? 1 : 0) - gnd) * Math.min(1, 30 / fps);
    faceDy += (Math.max(-1, Math.min(1, vy / VREF)) * p.lag * 1.3 - faceDy) * Math.min(1, 14 / fps);
    prev = L;
  }
  const flat = Math.max(0, Math.min(1, gnd * p.flat + Math.max(0, c) * p.press * gnd));
  return {comp: c, flat, faceDy, step: Math.floor((f / fps) * 8)};
}

/** Deformable outline: lumpy, wide/tall, flat where it presses the ground; the lowest point stays on the ground line. */
export function jellyShape(p: JellyParams, state: JellyState, seed: string, cx: number, cy: number, r: number): {d: string; top: number; left: number; right: number} {
  let h = 7;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 9973;
  const rng = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const boil = p.boil ? state.step : 0;
  const ph1 = rng(h) * 6.28 + boil * 1.7;
  const ph2 = rng(h + 1) * 6.28 + boil * 2.3;
  const ph3 = rng(h + 2) * 6.28 + boil * 0.9;
  const N = 72;
  const yFlat = p.wy * r * (1 - state.flat * 0.55);
  const pts: [number, number][] = [];
  let maxY = -Infinity;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const lump = 1 + p.lump * (0.5 * Math.sin(2 * a + ph1) + 0.35 * Math.sin(3 * a + ph2) + 0.25 * Math.sin(5 * a + ph3));
    let x = Math.cos(a) * r * lump;
    let y = Math.sin(a) * r * lump;
    x *= p.wx * (1 + p.egg * (y / r));
    y *= p.wy;
    if (y > yFlat) y = yFlat;
    if (y > maxY) maxY = y;
    pts.push([x, y]);
  }
  const shift = r - maxY;
  const minY = Math.min(...pts.map(([, y]) => y));
  const xs = pts.map(([x]) => x);
  return {
    d: 'M' + pts.map(([x, y]) => `${(cx + x).toFixed(1)} ${(cy + y + shift).toFixed(1)}`).join('L') + 'Z',
    top: cy + minY + shift,
    left: cx + Math.min(...xs),
    right: cx + Math.max(...xs),
  };
}

export const jellyPath = (p: JellyParams, state: JellyState, seed: string, cx: number, cy: number, r: number): string => jellyShape(p, state, seed, cx, cy, r).d;
