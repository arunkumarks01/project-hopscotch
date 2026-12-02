import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BallActor} from '../character/ball/BallActor';
import {BallCue} from '../character/ball/cues';
import {FONT, palette} from '../brand/palette';
import {VERTICAL_SAFE} from '../templates/common';
import type {Scene} from '../spec/schema';
import {DrawnObject, OBJECT_KINDS} from './objects';

export type DialogueSceneT = Extract<Scene, {template: 'dialogue'}>;
type ActorT = DialogueSceneT['actors'][number];
type ObjectT = DialogueSceneT['objects'][number];

/**
 * Dialogue balls are solid, not jelly: a firm body that barely wobbles, no outline boil, small squash.
 * (The showcase keeps the bouncier vidforge defaults.)
 */
export const CALM_JELLY = {wx: 1.16, wy: 1.12, flat: 0.04, lump: 0, boil: false, soft: 13, damping: 0.42, squash: 0.38, press: 2.2, stretch: 0.06, lag: 3.5};

/** Face the others: a ball with no turn cue at the start looks toward the rest of the cast (3/4 view, like the reference art). */
const autoFacing = (a: ActorT, all: ActorT[], fps: number): BallCue[] => {
  if (a.cues.some((c) => c.do === 'turn' && c.at <= 0.05)) return [];
  const others = all.filter((o) => o.id !== a.id);
  if (!others.length) return [];
  const mean = others.reduce((s, o) => s + (o.v?.x ?? o.x), 0) / others.length;
  const dir = Math.sign(mean - (a.v?.x ?? a.x)) || 1;
  const far = -2 * fps; // before the scene starts, so the ball is already turned on frame 0
  return [{at: far, do: 'turn', to: 0.7 * dir}, {at: far, do: 'look', x: 0.6 * dir, y: 0.05}];
};

/** Spec cues use seconds; the ball engine uses frames. */
export const cuesToFrames = (cues: ActorT['cues'], fps: number): BallCue[] =>
  cues.map((c) => {
    const f = (s?: number) => (s === undefined ? undefined : Math.round(s * fps));
    const out: Record<string, unknown> = {...c, at: Math.round(c.at * fps)};
    if ('dur' in c) out.dur = f((c as {dur?: number}).dur);
    return out as unknown as BallCue;
  });

/** Where an actor stands, in px. `v` overrides apply in portrait. */
export const actorBox = (a: ActorT, W: number, H: number) => {
  const vertical = H > W;
  const p = vertical && a.v ? {x: a.v.x ?? a.x, y: a.v.y ?? a.y, size: a.v.size ?? a.size} : {x: a.x, y: a.y, size: a.size};
  const size = p.size * Math.min(W, H);
  const gx = p.x * W;
  const gy = p.y * H;
  return {gx, gy, size, cx: gx, cy: gy - size * 0.5};
};

const objBox = (o: ObjectT, W: number, H: number) => {
  const vertical = H > W;
  const p = vertical && o.v ? {x: o.v.x ?? o.x, y: o.v.y ?? o.y, size: o.v.size ?? o.size} : {x: o.x, y: o.y, size: o.size};
  const [bw, bh] = OBJECT_KINDS[o.kind]?.box ?? [100, 100];
  const w = p.size * Math.min(W, H) * (bw / 100);
  const h = p.size * Math.min(W, H) * (bh / 100);
  return {gx: p.x * W, gy: p.y * H, w, h};
};

/** Targets the camera can aim at in a dialogue scene: actor:<id>, object:<id>, actors (their centre). */
export const dialogueTargets = (scene: DialogueSceneT, W: number, H: number): Record<string, {x: number; y: number}> => {
  const t: Record<string, {x: number; y: number}> = {};
  let sx = 0;
  let sy = 0;
  scene.actors.forEach((a) => {
    const b = actorBox(a, W, H);
    t[`actor:${a.id}`] = {x: b.cx, y: b.cy};
    sx += b.cx;
    sy += b.cy;
  });
  t.actors = {x: sx / scene.actors.length, y: sy / scene.actors.length};
  scene.objects.forEach((o, i) => {
    const b = objBox(o, W, H);
    t[`object:${o.id ?? o.kind}${i ? '' : ''}`] = {x: b.gx, y: b.gy - b.h / 2};
  });
  return t;
};

const StageObject: React.FC<{o: ObjectT}> = ({o}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const b = objBox(o, W, H);
  const local = frame - Math.round(o.at * fps);
  if (local < 0) return null;
  if (o.exitAt !== undefined && frame > Math.round(o.exitAt * fps) + 8) return null;
  const enter = spring({frame: local, fps, config: {damping: 11, stiffness: 150}});
  const bounce = spring({frame: local, fps, config: {damping: 8, stiffness: 110}});
  let dx = 0;
  let dy = 0;
  let scale = 1;
  let opacity = 1;
  switch (o.enter) {
    case 'pop': scale = enter; break;
    case 'drop': dy = -(b.gy + b.h) * (1 - bounce); break;
    case 'rise': dy = b.h * 0.6 * (1 - enter); opacity = enter; break;
    case 'slideLeft': dx = -(b.gx + b.w) * (1 - enter); break;
    case 'slideRight': dx = (W - b.gx + b.w) * (1 - enter); break;
    case 'none': break;
  }
  if (o.exitAt !== undefined) scale *= interpolate(frame, [Math.round(o.exitAt * fps), Math.round(o.exitAt * fps) + 8], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  let mx = 0;
  let my = 0;
  if (o.moveTo) {
    const m0 = Math.round(o.moveTo.at * fps);
    const m = interpolate(frame, [m0, m0 + Math.max(1, Math.round(o.moveTo.duration * fps))], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const e = m * m * (3 - 2 * m);
    mx = (o.moveTo.x - o.x) * W * e;
    my = (o.moveTo.y - o.y) * H * e;
  }
  const t = frame / fps;
  const rot = o.rustle ? Math.sin(t * 26) * 3.2 : 0;
  const shiftX = o.rustle ? Math.sin(t * 31) * b.w * 0.012 : 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: b.gx - b.w / 2,
        top: b.gy - b.h,
        width: b.w,
        height: b.h,
        opacity,
        transformOrigin: '50% 100%',
        transform: `translate(${dx + mx + shiftX}px, ${dy + my}px) rotate(${rot}deg) scale(${scale * (o.flip ? -1 : 1)}, ${scale})`,
        filter: 'drop-shadow(0 6px 0 rgba(0,0,0,0.18))',
      }}
    >
      <DrawnObject kind={o.kind} t={t} />
    </div>
  );
};

/** The stage: objects behind, actors (back to front), objects in front. Placed inside the scene camera. */
export const DialogueScene: React.FC<{scene: DialogueSceneT}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const behind = scene.objects.filter((o) => o.layer === 'behind').sort((a, b) => a.z - b.z);
  const front = scene.objects.filter((o) => o.layer === 'front').sort((a, b) => a.z - b.z);
  const actors = [...scene.actors].sort((a, b) => a.z - b.z || a.y - b.y);
  return (
    <>
      {behind.map((o, i) => <StageObject key={`b${i}`} o={o} />)}
      {actors.map((a) => {
        if (frame < Math.round(a.appearAt * fps)) return null;
        if (a.disappearAt !== undefined && frame >= Math.round(a.disappearAt * fps)) return null;
        const b = actorBox(a, W, H);
        // Walk-on: hop in from off-screen with a squash on every landing.
        let walk = {tx: 0, ty: 0, sx: 1, sy: 1};
        if (a.enter) {
          const f0 = Math.round((a.enter.at ?? a.appearAt) * fps);
          const u = Math.max(0, Math.min(1, (frame - f0) / Math.max(1, Math.round(a.enter.dur * fps))));
          const e = 1 - (1 - u) ** 3;
          const s = Math.abs(Math.sin(Math.PI * a.enter.hops * u));
          const land = u < 1 ? (1 - s) ** 6 : 0;
          const far = a.enter.from === 'left' ? -(b.gx + b.size) : W - b.gx + b.size;
          walk = {tx: far * (1 - e), ty: u < 1 ? -s * b.size * 0.3 * (1 - u * 0.4) : 0, sx: 1 + 0.12 * land, sy: 1 - 0.15 * land};
        }
        return (
          <div key={a.id} style={{position: 'absolute', left: b.gx - b.size / 2, top: b.gy - b.size, transformOrigin: '50% 100%', transform: `translate(${walk.tx}px, ${walk.ty}px) scale(${walk.sx}, ${walk.sy})`}}>
            <BallActor
              flag={a.flag}
              size={b.size}
              seed={a.id}
              mouthless={a.mouthless}
              wearable={a.wearable}
              held={a.held}
              faceItem={a.faceItem}
              glow={a.glow}
              blur={a.blur}
              jelly={{...CALM_JELLY, ...(a.jelly as object)} as never}
              cues={[...autoFacing(a, scene.actors, fps), ...cuesToFrames(a.cues, fps)]}
            />
          </div>
        );
      })}
      {front.map((o, i) => <StageObject key={`f${i}`} o={o} />)}
    </>
  );
};

/** On-screen texts (end cards, punchlines). Rendered OUTSIDE the camera so they never zoom. */
export const DialogueTexts: React.FC<{scene: DialogueSceneT}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const vertical = H > W;
  return (
    <>
      {scene.texts.map((t, i) => {
        const at = Math.round(t.at * fps);
        if (frame < at) return null;
        if (t.exitAt !== undefined && frame > Math.round(t.exitAt * fps) + 8) return null;
        const s = spring({frame: frame - at, fps, config: {damping: 12, stiffness: 160}});
        const exit = t.exitAt !== undefined ? interpolate(frame, [Math.round(t.exitAt * fps), Math.round(t.exitAt * fps) + 8], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
        const colon = t.text.indexOf(':');
        const head = colon > 0 ? t.text.slice(0, colon) : '';
        const body = colon > 0 ? t.text.slice(colon + 1).trim() : t.text;
        const size = Math.min(W, H) * (t.style === 'title' ? 0.085 : 0.056);
        const maxW = vertical ? W * (VERTICAL_SAFE.right - VERTICAL_SAFE.left) : W * 0.7;
        const left = vertical ? W * VERTICAL_SAFE.left : (W - maxW) / 2;
        return (
          <div key={i} style={{position: 'absolute', left, width: maxW, top: t.y * H, display: 'flex', justifyContent: 'center', opacity: Math.min(1, s * 1.5) * exit, transform: `scale(${0.8 + 0.2 * s})`}}>
            <div style={{background: 'rgba(10,14,39,0.93)', borderRadius: size * 0.5, padding: `${size * 0.45}px ${size * 0.7}px`, textAlign: 'center', fontFamily: FONT, boxShadow: '0 10px 0 rgba(0,0,0,0.25)'}}>
              {head && <div style={{fontSize: size * 0.62, fontWeight: 900, letterSpacing: size * 0.08, color: palette.logicAmber, marginBottom: size * 0.2}}>{head.toUpperCase()}</div>}
              <div style={{fontSize: size, fontWeight: 900, lineHeight: 1.12, color: palette.snow}}>{body}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};
