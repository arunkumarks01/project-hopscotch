import React from 'react';
import {Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, palette} from '../brand/palette';
import {getProp} from '../assets/registry';
import {StageProp} from '../spec/schema';
import {Caption} from './Caption';
import {Bg, Box} from './common';

/** In 9:16 a prop's `v` block overrides its x / y / size / moveTo. */
export const resolveProp = (p: StageProp, vertical: boolean): StageProp => (vertical && p.v ? {...p, ...p.v} : p);

/** Shared by the template and the camera, so camera targets match what is drawn. */
export const stageGeometry = (box: Box, rawProps: StageProp[], hasCaption: boolean, vertical: boolean, captionAt: 'top' | 'bottom' = 'bottom', frame?: {w: number; h: number}) => {
  const props = rawProps.map((p) => resolveProp(p, vertical));
  // 9:16: the caption sits in the top band and props are placed in FULL-FRAME fractions
  // (x across the frame, y = where the prop's base touches, down the frame), so they can sit on the set's floor.
  const full = vertical && frame;
  const capH = hasCaption ? (full ? frame.h * 0.11 : box.height * 0.2) : 0;
  const area = full
    ? {left: 0, top: 0, width: frame.w, height: frame.h}
    : {left: box.left, top: box.top + (captionAt === 'top' ? capH : 0), width: box.width, height: box.height - capH};
  const unit = Math.min(area.width, area.height);
  const seen: Record<string, number> = {};
  const items = props.map((p) => {
    const base = p.id ?? p.prop;
    seen[base] = (seen[base] ?? 0) + 1;
    const id = seen[base] > 1 ? `${base}${seen[base]}` : base;
    const size = p.size * unit;
    const cx = area.left + p.x * area.width;
    const by = area.top + p.y * area.height;
    return {id, size, cx, by, center: {x: cx, y: by - size / 2}};
  });
  return {capH, area, unit, items};
};

const ease = Easing.inOut(Easing.cubic);

const StagePropView: React.FC<{p: StageProp; g: ReturnType<typeof stageGeometry>; i: number}> = ({p: rawProp, g, i}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const p = resolveProp(rawProp, H > W);
  const it = g.items[i];
  const local = frame - Math.round(p.at * fps);
  if (local < 0) return null;
  const asset = getProp(p.prop);

  // Position (with optional move).
  let cx = it.cx;
  let by = it.by;
  if (p.moveTo) {
    const m0 = Math.round(p.moveTo.at * fps);
    const m = ease(interpolate(frame, [m0, m0 + Math.max(1, Math.round(p.moveTo.duration * fps))], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
    cx += (g.area.left + p.moveTo.x * g.area.width - it.cx) * m;
    by += (g.area.top + p.moveTo.y * g.area.height - it.by) * m;
  }

  // Entrance.
  const s = spring({frame: local, fps, config: {damping: 11, stiffness: 170}});
  const bounce = spring({frame: local, fps, config: {damping: 8, stiffness: 120}});
  let dx = 0;
  let dy = 0;
  let scale = 1;
  let opacity = 1;
  switch (p.enter) {
    case 'pop':
      scale = s;
      break;
    case 'drop':
      dy = -(by + it.size) * (1 - bounce);
      break;
    case 'slideLeft':
      dx = -(cx + it.size + W * 0.1) * (1 - s);
      break;
    case 'slideRight':
      dx = (W - cx + it.size + W * 0.1) * (1 - s);
      break;
    case 'rise':
      dy = it.size * 0.6 * (1 - s);
      opacity = s;
      break;
    case 'none':
      break;
  }

  // Exit.
  if (p.exitAt !== undefined) {
    const e = Math.round(p.exitAt * fps);
    const k = interpolate(frame, [e, e + 8], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    scale *= k;
    if (k <= 0) return null;
  }

  // Idle life.
  const t = frame / fps + i * 0.7;
  let idleY = 0;
  let rot = 0;
  if (p.idle === 'float') idleY = Math.sin(t * 2.1) * it.size * 0.025;
  if (p.idle === 'wobble') rot = Math.sin(t * 3) * 4;
  if (p.idle === 'bounce') idleY = -Math.abs(Math.sin(t * 3.2)) * it.size * 0.06;

  const fs = Math.max(16, it.size * 0.16);
  const tag = spring({frame: local - 8, fps, config: {damping: 11, stiffness: 200}});
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: cx - it.size * 0.36,
          top: by - it.size * 0.05,
          width: it.size * 0.72,
          height: it.size * 0.1,
          borderRadius: '50%',
          background: '#000',
          opacity: 0.14 * Math.min(1, scale) * opacity,
          transform: `translateX(${dx}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: cx - it.size / 2,
          top: by - it.size,
          width: it.size,
          height: it.size,
          opacity,
          transformOrigin: '50% 100%',
          transform: `translate(${dx}px, ${dy + idleY}px) rotate(${rot}deg) scale(${scale})`,
        }}
      >
        <Img src={staticFile(asset.file)} style={{width: '100%', height: '100%', transform: p.flip ? 'scaleX(-1)' : undefined}} />
        {p.label && (
          <div
            style={{
              position: 'absolute',
              right: -it.size * 0.12,
              top: -it.size * 0.02,
              padding: `${fs * 0.2}px ${fs * 0.6}px`,
              borderRadius: fs,
              background: palette.signalCoral,
              color: palette.snow,
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: fs,
              letterSpacing: 2,
              whiteSpace: 'nowrap',
              transform: `scale(${tag}) rotate(6deg)`,
            }}
          >
            {p.label}
          </div>
        )}
      </div>
    </>
  );
};

export const Stage: React.FC<{box: Box; bg: Bg; props: StageProp[]; caption?: string; captionAt: 'top' | 'bottom'; vertical: boolean; onSet: boolean}> = ({
  box,
  bg,
  props,
  caption,
  captionAt,
  vertical,
  onSet,
}) => {
  const {width: FW, height: FH} = useVideoConfig();
  const g = stageGeometry(box, props, Boolean(caption), vertical, captionAt, {w: FW, h: FH});
  const fontSize = Math.min(box.width * (vertical ? 0.06 : 0.045), 56);
  return (
    <>
      {props.map((p, i) => (
        <StagePropView key={i} p={p} g={g} i={i} />
      ))}
      {caption && <Caption text={caption} left={box.left} top={vertical || captionAt === 'top' ? box.top : box.top + box.height - g.capH} width={box.width} height={g.capH} bg={bg} onSet={onSet} fontSize={fontSize} />}
    </>
  );
};
