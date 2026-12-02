import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from '../brand/palette';
import {BG, Bg, inkFor} from './common';

/** Caption band at the bottom of a content area. On a set it becomes a pill plate. */
export const Caption: React.FC<{text: string; left: number; top: number; width: number; height: number; bg: Bg; onSet: boolean; fontSize: number; delay?: number}> = ({
  text,
  left,
  top,
  width,
  height,
  bg,
  onSet,
  fontSize,
  delay = 10,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 16}});
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
        opacity: s,
        transform: `translateY(${(1 - s) * 24}px)`,
      }}
    >
      <div
        style={{
          textAlign: 'center',
          color: inkFor(bg),
          fontSize,
          fontWeight: 700,
          lineHeight: 1.15,
          ...(onSet ? {background: BG[bg], padding: `${fontSize * 0.35}px ${fontSize * 0.7}px`, borderRadius: fontSize, boxShadow: '0 8px 0 rgba(11,19,36,0.14)'} : {}),
        }}
      >
        {text}
      </div>
    </div>
  );
};
