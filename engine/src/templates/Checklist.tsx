import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, palette} from '../brand/palette';
import {Bg, Box, inkFor, isDark, plateStyle, spreadTimes} from './common';

/** Shared by the template and the camera, so camera targets match what is drawn. */
export const checklistGeometry = (box: Box, items: string[], title: string) => {
  const count = items.length;
  const longest = Math.max(...items.map((s) => s.length));
  // Fit the longest item on one line (tick + gaps ≈ 2.1em, avg glyph ≈ 0.52em).
  const fs = Math.min(box.width * 0.06, 60, (box.height * 0.7) / (count * 1.7), box.width / (longest * 0.52 + 2.1));
  const titleFs = Math.min(fs * 1.25, box.width / (title.length * 0.58));
  const titleH = titleFs * 1.25;
  const gap = fs * 0.7;
  const rowH = fs * 1.1 + fs * 0.56;
  const pitch = rowH + fs * 0.3;
  const total = titleH + gap + count * pitch - fs * 0.3;
  const top = box.top + (box.height - total) / 2;
  const rows = Array.from({length: count}, (_, i) => top + titleH + gap + i * pitch);
  return {
    fs,
    titleFs,
    top,
    titleH,
    rowH,
    rows,
    title: {x: box.left + box.width * 0.4, y: top + titleH / 2},
    item: (i: number) => ({x: box.left + box.width * 0.32, y: rows[Math.min(i, count - 1)] + rowH / 2}),
  };
};

export const checklistTimes = (count: number, duration: number, revealAt?: number[]) =>
  revealAt ?? spreadTimes(count, 0.7, Math.max(0.8, duration - 1.2));

const Tick: React.FC<{size: number; progress: number; pop: number}> = ({size, progress, pop}) => {
  const len = 30;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{flexShrink: 0, overflow: 'visible'}}>
      <circle cx={20} cy={20} r={18} fill="none" stroke={palette.slate} strokeWidth={3} opacity={0.35} />
      <circle cx={20} cy={20} r={18} fill={palette.insightTeal} transform={`translate(20 20) scale(${pop}) translate(-20 -20)`} />
      <path
        d="M 11 21 L 17.5 27 L 29 14"
        fill="none"
        stroke={palette.snow}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - progress)}
      />
    </svg>
  );
};

export const Checklist: React.FC<{box: Box; bg: Bg; title: string; items: string[]; revealAt?: number[]; duration: number; onSet?: boolean}> = ({box, bg, title, items, revealAt, duration, onSet}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ink = inkFor(bg);
  const times = checklistTimes(items.length, duration, revealAt);
  const g = checklistGeometry(box, items, title);
  const fs = g.fs;
  const titleIn = spring({frame, fps, config: {damping: 16}});

  return (
    <div style={{position: 'absolute', ...box, fontFamily: FONT, color: ink}}>
      {onSet && (
        <div style={{position: 'absolute', left: 0, right: 0, top: g.top - box.top, height: g.rows[g.rows.length - 1] + g.rowH - g.top}}>
          <div style={{...plateStyle(bg, fs * 0.8), opacity: 0.94 * titleIn}} />
        </div>
      )}
      <div
        style={{
          position: 'absolute',
          top: g.top - box.top,
          left: 0,
          right: 0,
          height: g.titleH,
          fontSize: g.titleFs,
          fontWeight: 800,
          whiteSpace: 'nowrap',
          opacity: titleIn,
          transform: `translateY(${(1 - titleIn) * 20}px)`,
        }}
      >
        {title}
      </div>
      {items.map((item, i) => {
        const at = Math.round(times[i] * fps);
        const rowIn = spring({frame: frame - at + 8, fps, config: {damping: 15}});
        const pop = spring({frame: frame - at, fps, config: {damping: 9, stiffness: 220}});
        const draw = interpolate(frame - at, [3, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const done = frame >= at;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: g.rows[i] - box.top,
              left: 0,
              right: 0,
              height: g.rowH,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              gap: fs * 0.5,
              padding: `0 ${fs * 0.4}px`,
              borderRadius: fs * 0.35,
              background: done ? (isDark(bg) ? 'rgba(255,255,255,0.08)' : 'rgba(11,19,36,0.05)') : 'transparent',
              opacity: 0.35 + 0.65 * rowIn,
              transform: `translateX(${(1 - rowIn) * 40}px)`,
            }}
          >
            <Tick size={fs * 1.1} progress={draw} pop={pop} />
            <div style={{fontSize: fs, fontWeight: done ? 700 : 500}}>{item}</div>
          </div>
        );
      })}
    </div>
  );
};
