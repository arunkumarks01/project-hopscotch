import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, palette} from '../brand/palette';
import {AnimatedHost, HostCue} from '../character/AnimatedHost';
import {MAIN_HOST} from './cast';

export const POSE_CUES: (HostCue & {label: string; note: string})[] = [
  {at: 0, pose: 'idle', expression: 'neutral', label: 'IDLE', note: 'breathing · blinking'},
  {at: 30, pose: 'wave', expression: 'happy', talk: true, label: 'WAVE', note: 'hello + talking'},
  {at: 90, pose: 'explain', expression: 'neutral', talk: true, label: 'EXPLAIN', note: 'talking gesture'},
  {at: 150, pose: 'point', expression: 'curious', label: 'POINT', note: 'camera follows the point'},
  {at: 210, pose: 'think', expression: 'curious', label: 'THINK', note: 'looking up, hand to chin'},
  {at: 270, pose: 'shrug', expression: 'concerned', label: 'SHRUG', note: '"nobody knows"'},
  {at: 330, pose: 'present', expression: 'happy', talk: true, label: 'PRESENT', note: '"here is the logic"'},
  {at: 390, pose: 'idle', expression: 'happy', label: 'IDLE', note: 'back to rest'},
];

export const HostPoses: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  let i = 0;
  POSE_CUES.forEach((c, idx) => {
    if (c.at <= frame) i = idx;
  });
  const cue = POSE_CUES[i];
  const local = frame - cue.at;

  // Camera: slow drift all the time + a fast push toward the pointed side.
  const drift = interpolate(frame, [0, durationInFrames], [1, 1.07]);
  const pointCue = POSE_CUES.find((c) => c.pose === 'point')!;
  const push = spring({frame: frame - pointCue.at - 6, fps, config: {damping: 16, stiffness: 160}});
  const release = spring({frame: frame - pointCue.at - 56, fps, config: {damping: 20}});
  const punch = push * (1 - release);
  const scale = drift + 0.14 * punch;
  const panX = -160 * punch;

  const textIn = spring({frame: local, fps, config: {damping: 14}});

  return (
    <AbsoluteFill style={{background: palette.inkNavy, fontFamily: FONT, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateX(${panX}px) scale(${scale})`, transformOrigin: '50% 60%'}}>
        <AbsoluteFill style={{background: `radial-gradient(circle at 32% 55%, ${palette.logicAmber}33 0%, transparent 45%)`}} />
        <div style={{position: 'absolute', left: 260, top: 70}}>
          <AnimatedHost look={MAIN_HOST} cues={POSE_CUES} height={920} seed={4} />
        </div>
        <div style={{position: 'absolute', left: 1080, top: 380, color: palette.snow}}>
          <div style={{fontSize: 24, letterSpacing: 8, color: palette.logicAmber, fontWeight: 700, opacity: textIn}}>POSE {i + 1}/{POSE_CUES.length}</div>
          <div style={{fontSize: 150, fontWeight: 800, lineHeight: 1, transform: `translateY(${(1 - textIn) * 40}px)`, opacity: textIn}}>{cue.label}</div>
          <div style={{fontSize: 34, color: palette.paperCream, opacity: 0.75 * textIn, marginTop: 14}}>{cue.note}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
