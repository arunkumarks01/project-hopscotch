import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from '../brand/palette';
import {accentFor, Bg, Box, inkFor, plateStyle} from './common';

export const TitleCard: React.FC<{box: Box; bg: Bg; kicker?: string; title: string; subtitle?: string; onSet?: boolean}> = ({box, bg, kicker, title, subtitle, onSet}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ink = inkFor(bg);
  const accent = accentFor(bg);
  const {width: W, height: H} = useVideoConfig();
  const size = Math.min(box.width * (H > W ? 0.13 : 0.1), 150);
  const words = title.split(' ');
  const kickerIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const subStart = 8 + words.length * 3 + 6;
  const subIn = spring({frame: frame - subStart, fps, config: {damping: 16}});

  return (
    <div style={{position: 'absolute', ...box, display: 'flex', flexDirection: 'column', justifyContent: 'center', fontFamily: FONT, color: ink}}>
      <div style={{position: 'relative'}}>
      {onSet && <div style={{...plateStyle(bg, size * 0.45), opacity: 0.94 * Math.min(1, kickerIn * 1.5)}} />}
      {kicker && (
        <div style={{position: 'relative', fontSize: size * 0.26, letterSpacing: size * 0.06, fontWeight: 700, color: accent, opacity: kickerIn, marginBottom: size * 0.2}}>
          {kicker.toUpperCase()}
        </div>
      )}
      <div style={{position: 'relative', fontSize: size, fontWeight: 800, lineHeight: 1.05}}>
        {words.map((w, i) => {
          const s = spring({frame: frame - 6 - i * 3, fps, config: {damping: 14, stiffness: 170}});
          return (
            <span key={i} style={{display: 'inline-block', marginRight: size * 0.25, opacity: s, transform: `translateY(${(1 - s) * size * 0.45}px)`}}>
              {w}
            </span>
          );
        })}
      </div>
      {subtitle && (
        <div style={{position: 'relative', fontSize: size * 0.38, marginTop: size * 0.3, opacity: subIn * 0.8, transform: `translateY(${(1 - subIn) * 20}px)`}}>{subtitle}</div>
      )}
      </div>
    </div>
  );
};
