import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, palette} from '../brand/palette';
import {AnimatedHost, HostCue} from '../character/AnimatedHost';
import {PoseName} from '../character/poses';
import {CAST} from './cast';

const SHOWCASE: {pose: PoseName; expression: HostCue['expression']; talk?: boolean}[] = [
  {pose: 'wave', expression: 'happy', talk: true},
  {pose: 'explain', expression: 'neutral', talk: true},
  {pose: 'present', expression: 'happy'},
  {pose: 'think', expression: 'curious'},
  {pose: 'point', expression: 'curious'},
  {pose: 'shrug', expression: 'concerned'},
  {pose: 'idle', expression: 'surprised'},
  {pose: 'explain', expression: 'happy', talk: true},
];

export const HostVariants: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: palette.paperCream, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 80, top: 52}}>
        <div style={{fontSize: 22, letterSpacing: 6, color: palette.slate, fontWeight: 700}}>THE LOGIC BEHIND</div>
        <div style={{fontSize: 44, color: palette.deepInk, fontWeight: 800, marginTop: 4}}>Host rig v0 — one skeleton, swappable parts</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 160,
          bottom: 30,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
        }}
      >
        {CAST.map((c, i) => {
          const s = spring({frame: frame - i * 4, fps, config: {damping: 12}});
          const act = SHOWCASE[i];
          const cues: HostCue[] = [
            {at: 0, pose: 'idle'},
            {at: 30 + i * 6, pose: act.pose, expression: act.expression, talk: act.talk},
          ];
          return (
            <div
              key={i}
              style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', transform: `scale(${s})`}}
            >
              <AnimatedHost look={c.look} cues={cues} seed={i + 1} height={360} />
              <div style={{fontSize: 18, color: palette.slate, marginTop: 2, fontWeight: 600}}>{c.label}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
