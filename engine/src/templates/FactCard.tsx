import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, palette} from '../brand/palette';
import {Bg, Box, isDark} from './common';

export const FactCard: React.FC<{box: Box; bg: Bg; text: string; highlight?: string; source?: string}> = ({box, bg, text, highlight, source}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const dark = isDark(bg);
  const cardBg = dark ? palette.snow : palette.inkNavy;
  const cardInk = dark ? palette.deepInk : palette.snow;
  const mark = dark ? palette.signalCoral : palette.logicAmber;
  const fontSize = Math.min(box.width * (H > W ? 0.08 : 0.06), 76);

  const pop = spring({frame, fps, config: {damping: 13, stiffness: 150}});
  const sweep = interpolate(frame, [14, 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const idx = highlight ? text.indexOf(highlight) : -1;
  const parts = idx >= 0 ? [text.slice(0, idx), highlight!, text.slice(idx + highlight!.length)] : [text, '', ''];

  return (
    <div style={{position: 'absolute', ...box, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
      <div
        style={{
          background: cardBg,
          color: cardInk,
          borderRadius: fontSize * 0.4,
          padding: `${fontSize * 0.9}px ${fontSize}px`,
          maxWidth: box.width * 0.92,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.25,
          boxShadow: `0 ${fontSize * 0.3}px 0 ${dark ? 'rgba(0,0,0,0.25)' : 'rgba(11,19,36,0.18)'}`,
          transform: `scale(${0.85 + 0.15 * pop}) rotate(${(1 - pop) * -3}deg)`,
          opacity: Math.min(1, pop * 1.5),
        }}
      >
        <span style={{color: mark, fontSize: fontSize * 1.6, lineHeight: 0, marginRight: fontSize * 0.15, verticalAlign: '-0.35em'}}>“</span>
        {parts[0]}
        {parts[1] && (
          <span style={{position: 'relative', color: mark, whiteSpace: 'nowrap'}}>
            {parts[1]}
            <span
              style={{
                position: 'absolute',
                left: 0,
                bottom: -fontSize * 0.08,
                height: fontSize * 0.1,
                width: `${sweep * 100}%`,
                background: mark,
                borderRadius: 4,
              }}
            />
          </span>
        )}
        {parts[2]}
        {source && (
          <div style={{marginTop: fontSize * 0.5, fontSize: fontSize * 0.42, fontWeight: 500, opacity: 0.7 * Math.min(1, sweep * 2)}}>Source: {source}</div>
        )}
      </div>
    </div>
  );
};
