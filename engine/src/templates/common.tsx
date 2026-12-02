import type React from 'react';
import {useVideoConfig} from 'remotion';
import {palette} from '../brand/palette';
import {SceneHost} from '../spec/schema';

export type Bg = 'cream' | 'navy' | 'amber' | 'teal' | 'coral';

export const BG: Record<Bg, string> = {
  cream: palette.paperCream,
  navy: palette.inkNavy,
  amber: palette.logicAmber,
  teal: palette.insightTeal,
  coral: palette.signalCoral,
};

export const isDark = (bg: Bg) => bg === 'navy' || bg === 'teal' || bg === 'coral';
export const inkFor = (bg: Bg) => (isDark(bg) ? palette.snow : palette.deepInk);
export const accentFor = (bg: Bg) => (bg === 'navy' || bg === 'teal' ? palette.logicAmber : bg === 'amber' ? palette.inkNavy : palette.signalCoral);

export type Box = {left: number; top: number; width: number; height: number};
export type Layout = {
  vertical: boolean;
  content: Box;
  host?: {cx: number; bottom: number; height: number};
};

/**
 * Where content and the host go, for any aspect ratio.
 * 16:9 -> host on one side, content on the other.
 * 9:16 -> content on top, host at the bottom.
 */
/**
 * 9:16 safe zones (fractions of the frame). Shorts/Reels draw captions, the
 * channel name and buttons over the bottom and right edge, so text and the
 * host's face stay inside this box. Backgrounds may still fill the full frame.
 */
export const VERTICAL_SAFE = {top: 0.08, bottom: 0.75, left: 0.06, right: 0.87};

export const useLayout = (host?: Pick<SceneHost, 'position'>): Layout => {
  const {width: W, height: H} = useVideoConfig();
  const vertical = H > W;
  if (vertical) {
    const s = VERTICAL_SAFE;
    const safe = {left: W * s.left, top: H * s.top, width: W * (s.right - s.left), height: H * (s.bottom - s.top)};
    if (!host) return {vertical, content: safe};
    return {
      vertical,
      // Text band on top; the host owns the middle. Only legs/feet reach into the bottom UI zone.
      content: {...safe, height: H * 0.26},
      host: {cx: safe.left + safe.width / 2, bottom: H * 0.86, height: H * 0.5},
    };
  }
  if (!host) {
    return {vertical, content: {left: W * 0.08, top: H * 0.1, width: W * 0.84, height: H * 0.8}};
  }
  const hostLeft = host.position !== 'right';
  return {
    vertical,
    content: {left: hostLeft ? W * 0.38 : W * 0.06, top: H * 0.1, width: W * 0.56, height: H * 0.8},
    host: {cx: hostLeft ? W * 0.19 : W * 0.81, bottom: H * 0.985, height: H * 0.88},
  };
};

/** Evenly spread reveal times when the spec does not give them. */
export const spreadTimes = (count: number, start: number, end: number) =>
  Array.from({length: count}, (_, i) => (count === 1 ? start : start + ((end - start) * i) / (count - 1)));

/** Semi-opaque panel that keeps text readable on top of a busy set. */
export const plateStyle = (bg: Bg, pad: number): React.CSSProperties => ({
  background: BG[bg],
  opacity: 0.94,
  borderRadius: pad * 0.6,
  boxShadow: '0 12px 0 rgba(11,19,36,0.12)',
  position: 'absolute',
  inset: -pad,
});
