import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Expression, HostLook, HostSvg} from './Host';
import {blendPose, POSES, PoseName} from './poses';

/** One acting instruction: from frame `at`, move into `pose`. */
export type HostCue = {
  at: number;
  pose: PoseName;
  expression?: Expression;
  talk?: boolean;
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Deterministic blink: a short triangle every ~3s, with an occasional double blink. */
const blinkAt = (frame: number, seed: number) => {
  const period = 84 + ((seed * 17) % 40);
  const f = (frame + seed * 31) % period;
  const tri = (start: number) => {
    const d = f - start;
    return d >= 0 && d < 6 ? 1 - Math.abs(d - 2.5) / 3 : 0;
  };
  return clamp01(Math.max(tri(0), seed % 3 === 0 ? tri(9) : 0));
};

/** Placeholder lip-flap until we drive it from voiceover amplitude. */
const talkAt = (frame: number, seed: number) => {
  const o = 0.5 + 0.35 * Math.sin(frame * 0.83 + seed) + 0.25 * Math.sin(frame * 1.71 + seed * 2);
  const gap = Math.sin(frame * 0.21 + seed) > -0.6 ? 1 : 0.05; // pauses between phrases
  return clamp01(o) * gap;
};

export const AnimatedHost: React.FC<{
  look: HostLook;
  cues: HostCue[];
  height: number;
  seed?: number;
  style?: React.CSSProperties;
}> = ({look, cues, height, seed = 1, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const sorted = [...cues].sort((a, b) => a.at - b.at);
  let i = 0;
  sorted.forEach((c, idx) => {
    if (c.at <= frame) i = idx;
  });
  const cue = sorted[i];
  const prev = sorted[Math.max(0, i - 1)];

  const t = i === 0 ? 1 : spring({frame: frame - cue.at, fps, config: {damping: 13, stiffness: 140, mass: 0.8}});
  const pose = blendPose(POSES[prev.pose], POSES[cue.pose], t);

  // Secondary motion: waving forearm.
  if (pose.wave) {
    pose.armR = {...pose.armR, fore: pose.armR.fore + pose.wave * Math.sin(frame * 0.5)};
  }

  const talkRamp = cue.talk ? clamp01((frame - cue.at) / 4) : 0;

  return (
    <HostSvg
      look={look}
      height={height}
      style={style}
      state={{
        pose,
        expression: cue.expression ?? 'neutral',
        mouthOpen: talkAt(frame, seed) * talkRamp,
        blink: blinkAt(frame, seed),
        breath: Math.sin((frame / fps) * ((2 * Math.PI) / 3.6) + seed),
      }}
    />
  );
};
