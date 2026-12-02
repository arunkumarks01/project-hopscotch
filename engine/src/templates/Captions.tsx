import React, {useMemo} from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, palette} from '../brand/palette';
import {VERTICAL_SAFE} from './common';

export type CaptionWord = {w: string; start: number; end: number};
type Chunk = {words: CaptionWord[]; start: number; end: number};

/** Group words into short phrases (<= 4 words / 26 chars), breaking at pauses. */
const makeChunks = (words: CaptionWord[]): Chunk[] => {
  const chunks: Chunk[] = [];
  let cur: CaptionWord[] = [];
  const flush = () => {
    if (cur.length) chunks.push({words: cur, start: cur[0].start, end: cur[cur.length - 1].end});
    cur = [];
  };
  words.forEach((w, i) => {
    cur.push(w);
    const chars = cur.reduce((n, x) => n + x.w.length + 1, 0);
    const gap = words[i + 1] ? words[i + 1].start - w.end : 1;
    if (cur.length >= 4 || chars >= 26 || gap > 0.28) flush();
  });
  flush();
  return chunks;
};

/**
 * Burned-in word-by-word captions. Sit inside the 9:16 safe area (above the platform UI),
 * the word being spoken lights up. `delay` = seconds into the scene when the audio starts.
 */
export const Captions: React.FC<{words: CaptionWord[]; delay: number; speaker?: string; accent?: string; top?: boolean}> = ({words, delay, speaker, accent, top}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const chunks = useMemo(() => makeChunks(words), [words]);
  const t = frame / fps - delay;
  const vertical = H > W;

  const idx = chunks.findIndex((c, i) => t >= c.start - 0.04 && t < (chunks[i + 1] ? chunks[i + 1].start - 0.04 : c.end + 0.45));
  if (idx < 0) return null;
  const chunk = chunks[idx];
  const pop = spring({frame: Math.round((t - chunk.start + 0.04) * fps), fps, config: {damping: 14, stiffness: 220}});

  const fontSize = vertical ? W * 0.068 : H * 0.052;
  const centerX = vertical ? (W * (VERTICAL_SAFE.left + VERTICAL_SAFE.right)) / 2 : W / 2;
  const maxWidth = vertical ? W * 0.8 : W * 0.7;
  const bottom = vertical ? H * (1 - VERTICAL_SAFE.bottom) + H * 0.005 : H * 0.07;

  return (
    <div style={{position: 'absolute', left: centerX - maxWidth / 2, width: maxWidth, ...(top ? {top: H * (vertical ? 0.085 : 0.05)} : {bottom}), display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none'}}>
      {speaker && (
        <div style={{marginBottom: fontSize * 0.18, padding: `${fontSize * 0.08}px ${fontSize * 0.4}px`, borderRadius: fontSize, background: accent ?? palette.logicAmber, color: palette.deepInk, fontFamily: FONT, fontWeight: 900, fontSize: fontSize * 0.55, letterSpacing: fontSize * 0.06, textTransform: 'uppercase', boxShadow: '0 5px 0 rgba(0,0,0,0.22)'}}>
          {speaker}
        </div>
      )}
      <div
        style={{
          background: 'rgba(11,19,36,0.88)',
          borderRadius: fontSize * 0.55,
          padding: `${fontSize * 0.28}px ${fontSize * 0.6}px`,
          textAlign: 'center',
          fontFamily: FONT,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.18,
          color: palette.snow,
          transform: `scale(${0.92 + 0.08 * Math.min(1, pop)})`,
          boxShadow: '0 8px 0 rgba(0,0,0,0.18)',
        }}
      >
        {chunk.words.map((w, i) => {
          // Only the newest spoken word is highlighted (two scaled words would collide).
          const latest = chunk.words.reduce((a, x, k) => (t >= x.start - 0.02 ? k : a), -1);
          const active = i === latest && t < w.end + 0.1;
          const spoken = t >= w.start - 0.02;
          return (
            <span key={i} style={{display: 'inline-block', marginRight: i < chunk.words.length - 1 ? fontSize * 0.3 : 0, color: active ? palette.logicAmber : spoken ? palette.snow : 'rgba(251,248,242,0.55)', transform: active ? 'scale(1.05)' : 'none'}}>
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
