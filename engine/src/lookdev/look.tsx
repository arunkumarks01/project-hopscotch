// The Logic Behind look kit (look-dev, 2026-12-04). Implements the frozen visual standard
// (channels/the-logic-behind/VISUAL-DIRECTION.md): one outline weight in ink navy, one form shadow
// and one highlight per shape, a rim light that separates subjects from the set, contact shadows,
// soft atmospheric depth. Every character part and hero prop gets the same treatment through ONE
// SVG filter, so the whole channel reads as one hand.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import channel from '../../../channels/the-logic-behind/channel.json';

/** TLB palette, read from the channel itself (independent of whichever channel the engine theme is on). */
export const C = channel.theme.palette as {
  inkNavy: string; paperCream: string; logicAmber: string; signalCoral: string;
  insightTeal: string; slate: string; deepInk: string; snow: string;
};
export const TLB_FONT = channel.theme.font as string;

export const mix = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return '#' + [16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('');
};

/** Filter ids. "L" = key light from the left (rim on the left, form shadow on the right), "R" = the reverse. */
export const INK = {
  L: 'tlb-ink-L',
  R: 'tlb-ink-R',
  top: 'tlb-ink-top', // overhead light (underwater, globe props)
} as const;

type FilterSpec = {id: string; lx: number; ly: number; rim: string; shadow: string; width: number; shadowAmt?: number; rimAmt?: number};

/** One ink + light filter. Works on whatever the filtered group draws:
 *  outline = dilated silhouette in ink navy; form shadow = the band of the shape facing away from the light;
 *  rim = a thin band on the lit edge. Units are the filtered element's user units. */
const InkFilter: React.FC<FilterSpec> = ({id, lx, ly, rim, shadow, width, shadowAmt = 0.3, rimAmt = 0.85}) => {
  const sd = width * 4.2; // form-shadow depth
  const rd = width * 1.6; // rim thickness
  return (
    <filter id={id} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius={width} result="dil" />
      <feFlood floodColor={C.inkNavy} result="inkc" />
      <feComposite in="inkc" in2="dil" operator="in" result="outline" />
      {/* form shadow: shift the silhouette toward the light; what's left uncovered faces away from it */}
      <feOffset in="SourceAlpha" dx={lx * sd} dy={ly * sd} result="towardLight" />
      <feComposite in="SourceAlpha" in2="towardLight" operator="out" result="band" />
      <feGaussianBlur in="band" stdDeviation={width * 0.9} result="bandSoft" />
      <feFlood floodColor={shadow} floodOpacity={shadowAmt} />
      <feComposite in2="bandSoft" operator="in" result="sh1" />
      <feComposite in="sh1" in2="SourceAlpha" operator="in" result="formShadow" />
      {/* rim light on the lit edge */}
      <feOffset in="SourceAlpha" dx={-lx * rd} dy={-ly * rd} result="awayLight" />
      <feComposite in="SourceAlpha" in2="awayLight" operator="out" result="rimBand" />
      <feFlood floodColor={rim} floodOpacity={rimAmt} />
      <feComposite in2="rimBand" operator="in" result="rimLight" />
      <feMerge>
        <feMergeNode in="outline" />
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="formShadow" />
        <feMergeNode in="rimLight" />
      </feMerge>
    </filter>
  );
};

/** Put once in every frame (inside any <svg>): ids are document-global. `rim` = colour of the key light. */
export const InkDefs: React.FC<{rim?: string; shadow?: string; width?: number}> = ({rim = '#FFE7B8', shadow = C.inkNavy, width = 4}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      <InkFilter id={INK.L} lx={-0.8} ly={-0.5} rim={rim} shadow={shadow} width={width} />
      <InkFilter id={INK.R} lx={0.8} ly={-0.5} rim={rim} shadow={shadow} width={width} />
      <InkFilter id={INK.top} lx={0} ly={-1} rim={rim} shadow={shadow} width={width} />
      {/* same look, half the outline: for things drawn small in their own units */}
      <InkFilter id={`${INK.L}-thin`} lx={-0.8} ly={-0.5} rim={rim} shadow={shadow} width={width * 0.5} />
      <InkFilter id={`${INK.R}-thin`} lx={0.8} ly={-0.5} rim={rim} shadow={shadow} width={width * 0.5} />
      <filter id="tlb-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="10" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      {/* paper grain: very low-contrast noise so flat fills feel printed, not digital */}
      <filter id="tlb-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncA type="table" tableValues="0 0.07" />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
);

/** Soft elliptical contact shadow (grounds anything standing on a surface). */
export const Contact: React.FC<{cx: number; cy: number; rx: number; ry?: number; o?: number}> = ({cx, cy, rx, ry = rx * 0.14, o = 0.28}) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.deepInk} opacity={o} style={{filter: `blur(${Math.max(2, ry * 0.35)}px)`}} />
);

/** Lens finish over the whole frame: vignette + grain. */
export const Finish: React.FC<{vignette?: number; tint?: string}> = ({vignette = 0.35, tint = C.deepInk}) => (
  <>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 70% at 50% 48%, rgba(0,0,0,0) 55%, ${tint}${Math.round(vignette * 255).toString(16).padStart(2, '0')} 100%)`}} />
    <AbsoluteFill>
      <svg width="100%" height="100%">
        <rect width="100%" height="100%" filter="url(#tlb-grain)" />
      </svg>
    </AbsoluteFill>
  </>
);

/** A full-frame SVG in the TLB 1920x1080 canvas. */
export const Frame: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{overflow: 'hidden', ...style}}>
      {children}
    </svg>
  </AbsoluteFill>
);

/** Small deterministic RNG so scenery looks hand-placed but renders identically. */
export const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
