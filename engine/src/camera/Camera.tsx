import React from 'react';
import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {HOST_VIEWBOX} from '../character/Host';
import {CameraMove, Scene} from '../spec/schema';
import {dialogueTargets} from '../dialogue/DialogueScene';
import {checklistGeometry, checklistTimes} from '../templates/Checklist';
import {Layout, VERTICAL_SAFE} from '../templates/common';
import {propHeroGeometry} from '../templates/PropHero';
import {stageGeometry} from '../templates/Stage';

type Pt = {x: number; y: number};
type Cam = {x: number; y: number; z: number; roll?: number};

/** Named points the spec can aim the camera at. */
export const sceneTargets = (scene: Scene, layout: Layout, W: number, H: number): Record<string, Pt> => {
  const c = layout.content;
  const t: Record<string, Pt> = {
    center: {x: W / 2, y: H / 2},
    content: {x: c.left + c.width / 2, y: c.top + c.height / 2},
  };
  if (layout.host) {
    const h = layout.host;
    t.host = {x: h.cx, y: h.bottom - h.height / 2};
    // Head centre sits ~25% down the rig's view box.
    t.hostFace = {x: h.cx, y: h.bottom - h.height * (1 - (212 - HOST_VIEWBOX.y) / HOST_VIEWBOX.h)};
  }
  switch (scene.template) {
    case 'dialogue':
      Object.assign(t, dialogueTargets(scene, W, H));
      break;
    case 'titleCard':
      t.title = t.content;
      break;
    case 'factCard':
      t.card = t.content;
      break;
    case 'propHero': {
      const g = propHeroGeometry(c, Boolean(scene.caption), layout.vertical);
      t.prop = g.prop;
      t.caption = g.caption;
      break;
    }
    case 'stage': {
      const g = stageGeometry(c, scene.props, Boolean(scene.caption), layout.vertical, scene.captionAt, {w: W, h: H});
      g.items.forEach((it, i) => {
        t[`prop:${it.id}`] = it.center;
        if (i === 0) t.prop = it.center;
      });
      if (scene.caption) t.caption = {x: c.left + c.width / 2, y: layout.vertical || scene.captionAt === 'top' ? c.top + g.capH / 2 : c.top + c.height - g.capH / 2};
      break;
    }
    case 'checklist': {
      const g = checklistGeometry(c, scene.items, scene.title);
      t.title = g.title;
      scene.items.forEach((_, i) => (t[`item:${i}`] = g.item(i)));
      break;
    }
  }
  return t;
};

/** Built-in camera language per template — used when the spec says camera: "auto". */
export const autoCamera = (scene: Scene): CameraMove[] => {
  switch (scene.template) {
    case 'propHero':
      return [{at: 0.1, target: 'content', zoom: 1.08, speed: 'slow'}];
    case 'factCard':
      return [
        {at: 0, target: 'card', zoom: 1.04, speed: 'slow'},
        {at: 0.45, target: 'card', zoom: 1.14, speed: 'snap'},
      ];
    case 'checklist': {
      // The camera follows the ticks, then pulls back to show the whole list.
      const times = checklistTimes(scene.items.length, scene.duration, scene.revealAt);
      const moves: CameraMove[] = times.map((at, i) => ({at: Math.max(0, at - 0.25), target: `item:${i}`, zoom: 1.32, speed: 'fast'}));
      const last = times[times.length - 1] + 0.8;
      if (last < scene.duration - 0.4) moves.push({at: last, target: 'content', zoom: 1.02, speed: 'slow'});
      return moves;
    }
    case 'stage': {
      // Visit each focus prop as it enters, then settle back on the whole stage.
      const moves: CameraMove[] = [{at: 0, target: 'content', zoom: 1.04, speed: 'slow'}];
      const seen: Record<string, number> = {};
      let lastFocus = -1;
      scene.props.forEach((p) => {
        const base = p.id ?? p.prop;
        seen[base] = (seen[base] ?? 0) + 1;
        const id = seen[base] > 1 ? `${base}${seen[base]}` : base;
        if (p.focus) {
          moves.push({at: Math.max(0, p.at - 0.1), target: `prop:${id}`, zoom: 1.3, speed: 'fast'});
          lastFocus = Math.max(lastFocus, p.at);
        }
      });
      if (lastFocus >= 0 && lastFocus + 1.4 < scene.duration - 0.3) moves.push({at: lastFocus + 1.4, target: 'content', zoom: 1.04, speed: 'slow'});
      return moves;
    }
    case 'dialogue':
    case 'titleCard':
      return [];
  }
};

const DURATION = {cut: 0, slow: 1.2, fast: 0.45, snap: 0.6, drift: 2.0, glide: 3.4};
const slowEase = Easing.bezier(0.45, 0, 0.2, 1);
const fastEase = Easing.out(Easing.cubic);

const progressOf = (m: CameraMove, dt: number, fps: number) => {
  if (m.speed === 'cut') return 1;
  if (m.speed === 'snap') return spring({frame: dt * fps, fps, config: {damping: 11, stiffness: 260, mass: 0.6}});
  const p = Math.max(0, Math.min(1, dt / DURATION[m.speed]));
  return m.speed === 'fast' ? fastEase(p) : slowEase(p);
};

const mix = (a: Cam, b: Cam, p: number): Cam => ({x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, z: a.z + (b.z - a.z) * p, roll: (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * p});

/** Evaluate the camera at time t (seconds). Later moves interrupt earlier ones smoothly. */
export const evalCamera = (moves: CameraMove[], targets: Record<string, Pt>, t: number, fps: number, W: number, H: number, free = false): Cam => {
  const resolve = (m: CameraMove): Cam => {
    // "at:0.5,0.3" = a free point, as fractions of the frame (for shots that aim at scenery, not an actor)
    const at = /^at:(-?[\d.]+),(-?[\d.]+)$/.exec(m.target);
    const p = targets[m.target] ?? (at ? {x: parseFloat(at[1]) * W, y: parseFloat(at[2]) * H} : undefined);
    if (!p) throw new Error(`Camera target "${m.target}" not found. Available: ${Object.keys(targets).join(', ')}`);
    return {x: p.x, y: p.y, z: m.zoom, roll: m.roll ?? 0};
  };
  const sorted = [...moves].sort((a, b) => a.at - b.at);
  let from: Cam = {x: W / 2, y: H / 2, z: 1, roll: 0};
  let cam = from;
  for (let i = 0; i < sorted.length; i++) {
    const m = sorted[i];
    if (m.at > t) break;
    const to = resolve(m);
    const next = sorted[i + 1];
    if (next && next.at <= t) {
      from = mix(from, to, progressOf(m, next.at - m.at, fps));
      cam = from;
      continue;
    }
    cam = mix(from, to, progressOf(m, t - m.at, fps));
  }

  // 9:16: platform UI covers the right edge and bottom, so the camera only
  // travels vertically and zooms half as much — text never slides into the UI.
  // Dialogue scenes (free = true) have no text inside the camera, so they may pan and zoom fully in 9:16 too.
  const vertical = H > W && !free;
  const baseZ = vertical ? Math.min(1.1, 1 + (cam.z - 1) * 0.5) : cam.z;
  const baseX = vertical ? (W * (VERTICAL_SAFE.left + VERTICAL_SAFE.right)) / 2 : cam.x;

  // Never fully static: a slow push plus a tiny handheld-style float.
  const z = Math.max(free ? 0.45 : 1, baseZ * (1 + (vertical ? 0.006 : 0.012) * t));
  let x = baseX + Math.sin(t * 0.6) * W * 0.003;
  let y = cam.y + Math.cos(t * 0.45) * H * 0.003;

  // Impact shake: each move with shake > 0 kicks the frame and decays over ~0.6s.
  let roll = cam.roll ?? 0;
  for (const m of moves) {
    if (!m.shake || t < m.at) continue;
    const k = m.shake * Math.exp(-(t - m.at) * 5.5);
    x += (Math.sin(t * 61) + Math.sin(t * 43 + 1)) * 0.5 * k * W * 0.022;
    y += (Math.sin(t * 53 + 2) + Math.sin(t * 37)) * 0.5 * k * H * 0.014;
    roll += Math.sin(t * 47) * k * 1.6;
  }

  // Keep the frame inside the scene (no empty edges). Zoomed out (z < 1) the view is wider than the scene, so just centre it.
  const hw = W / (2 * z);
  const hh = H / (2 * z);
  x = hw * 2 >= W ? W / 2 + (x - W / 2) * 0.35 : Math.min(W - hw, Math.max(hw, x));
  y = hh * 2 >= H ? H / 2 + (y - H / 2) * 0.35 : Math.min(H - hh, Math.max(hh, y));
  return {x, y, z, roll};
};

export type CameraState = Cam;

/** The scene's camera at the current frame. */
export const useCamera = (scene: Scene, layout: Layout): Cam => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const moves = scene.camera === 'auto' ? autoCamera(scene) : scene.camera === 'static' ? [] : scene.camera;
  return evalCamera(moves, sceneTargets(scene, layout, W, H), frame / fps, fps, W, H, scene.template === 'dialogue');
};

/**
 * One parallax plane. depth 1 = moves exactly with the camera (content, host);
 * < 1 = further away (moves and zooms less); > 1 = foreground (moves more).
 */
export const CameraLayer: React.FC<{cam: Cam; depth?: number; children: React.ReactNode}> = ({cam, depth = 1, children}) => {
  const {width: W, height: H} = useVideoConfig();
  const z = 1 + (cam.z - 1) * depth;
  const x = W / 2 + (cam.x - W / 2) * depth;
  const y = H / 2 + (cam.y - H / 2) * depth;
  return (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${W / 2}px, ${H / 2}px) rotate(${(cam.roll ?? 0) * depth}deg) scale(${z * (1 + Math.abs(cam.roll ?? 0) * 0.014)}) translate(${-x}px, ${-y}px)`}}>
      {children}
    </AbsoluteFill>
  );
};
