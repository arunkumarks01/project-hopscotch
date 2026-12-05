// Lip-sync for the TLB rig: the same model as Flex Wars (channels/flex-wars/reel/lipsync.js):
// the 9 Rhubarb mouth shapes (X rest, A-H) and a text -> timed-shapes estimate from spelling.
// Ported to React/TS so every channel speaks the same way; TLB times it from the REAL word times in
// the video's voice/timeline.json, so shapes land inside each spoken word.
import React from 'react';

export type Viseme = 'X' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
export const VISEME_INFO: Record<Viseme, string> = {
  X: 'rest', A: 'M B P (lips shut)', B: 'K S T N D, EE', C: 'EH, AE (open)', D: 'AA, I (wide)',
  E: 'AO, ER, R', F: 'OO, OW, W (round)', G: 'F V (teeth on lip)', H: 'L (tongue up)',
};

type Ink = {ink: string; dark: string; tongue: string; sw: number};

const Open: React.FC<{d: string; teeth?: string | null; tongue?: string | null; k: Ink}> = ({d, teeth, tongue, k}) => (
  <g>
    <path d={d} fill={k.dark} stroke={k.ink} strokeWidth={k.sw} strokeLinejoin="round" />
    {tongue && <path d={tongue} fill={k.tongue} />}
    {teeth && <path d={teeth} fill="#fff" />}
    <path d={d} fill="none" stroke={k.ink} strokeWidth={k.sw} strokeLinejoin="round" />
  </g>
);

/** One mouth shape, centred on (0,0), in Flex Wars units (about 25 wide); scale it to the face. */
const SHAPES: Record<Viseme, (k: Ink) => React.ReactNode> = {
  X: (k) => <path d="M -10 -1 Q 0 4 10 -1" fill="none" stroke={k.ink} strokeWidth={k.sw} strokeLinecap="round" />,
  A: (k) => (
    <g>
      <path d="M -8.5 1 Q 0 2.4 8.5 1" fill="none" stroke={k.ink} strokeWidth={k.sw * 1.3} strokeLinecap="round" />
      <path d="M -10.6 -1.2 Q -11.8 1 -10.6 3.2 M 10.6 -1.2 Q 11.8 1 10.6 3.2" fill="none" stroke={k.ink} strokeWidth={k.sw * 0.6} strokeLinecap="round" />
    </g>
  ),
  B: (k) => (
    <g>
      <path d="M -10 -2 Q 0 -4 10 -2 Q 9 4.5 0 4.5 Q -9 4.5 -10 -2 Z" fill="#fff" stroke={k.ink} strokeWidth={k.sw} strokeLinejoin="round" />
      <path d="M -9 1 Q 0 .2 9 1" stroke={k.ink} strokeWidth={k.sw * 0.5} fill="none" />
    </g>
  ),
  C: (k) => <Open k={k} d="M -11 -3 Q 0 -5.5 11 -3 Q 10 8 0 8 Q -10 8 -11 -3 Z" teeth="M -10 -3.1 Q 0 -5.3 10 -3.1 L 9.4 -.6 Q 0 -2.6 -9.4 -.6 Z" tongue="M -5 6.3 Q 0 3.6 5 6.3 Q 3 8 0 8 Q -3 8 -5 6.3 Z" />,
  D: (k) => <Open k={k} d="M -12.5 -5 Q 0 -8 12.5 -5 Q 11.5 13 0 13 Q -11.5 13 -12.5 -5 Z" teeth="M -11.6 -5.1 Q 0 -7.7 11.6 -5.1 L 10.9 -2 Q 0 -4.4 -10.9 -2 Z" tongue="M -7 10 Q 0 5 7 10 Q 4 13 0 13 Q -4 13 -7 10 Z" />,
  E: (k) => <Open k={k} d="M -8 -2 Q 0 -5 8 -2 Q 8 8.5 0 8.5 Q -8 8.5 -8 -2 Z" tongue="M -4 6.6 Q 0 4.4 4 6.6 Q 2.5 8.4 0 8.4 Q -2.5 8.4 -4 6.6 Z" />,
  F: (k) => (
    <g>
      <path d="M 0 -3 C 3.6 -3 5 -.2 5 2 C 5 5 3 7 0 7 C -3 7 -5 5 -5 2 C -5 -.2 -3.6 -3 0 -3 Z" fill={k.dark} stroke={k.ink} strokeWidth={k.sw * 1.25} strokeLinejoin="round" />
      <path d="M -1.8 -2.2 Q 0 -1.5 1.8 -2.2" stroke="#fff" strokeWidth={k.sw * 0.45} fill="none" strokeLinecap="round" />
    </g>
  ),
  G: (k) => (
    <g>
      <Open k={k} d="M -10 -2 Q 0 -4 10 -2 Q 8 5 0 5 Q -8 5 -10 -2 Z" teeth="M -9.5 -2.1 Q 0 -4 9.5 -2.1 L 8.8 1.8 Q 0 .5 -8.8 1.8 Z" />
      <path d="M -8 2.8 Q 0 1.6 8 2.8" stroke={k.ink} strokeWidth={k.sw * 0.6} fill="none" strokeLinecap="round" />
    </g>
  ),
  H: (k) => <Open k={k} d="M -11 -3 Q 0 -5.5 11 -3 Q 10 8 0 8 Q -10 8 -11 -3 Z" teeth="M -10 -3.1 Q 0 -5.3 10 -3.1 L 9.4 -.6 Q 0 -2.6 -9.4 -.6 Z" tongue="M -5.5 7.8 Q -6 1 0 -1.2 Q 6 1 5.5 7.8 Z" />,
};

/** Draw a mouth shape at (cx, cy) on a face. `size` = scale from Flex Wars units (TLB faces ≈ 1.7). */
export const VisemeMouth: React.FC<{v: Viseme; cx: number; cy: number; size: number; ink: string; dark: string; tongue: string}> = ({v, cx, cy, size, ink, dark, tongue}) => (
  <g transform={`translate(${cx} ${cy}) scale(${size})`}>{SHAPES[v]({ink, dark, tongue, sw: 2.6})}</g>
);

// ---- text -> timed shapes (same rules as Flex Wars) -------------------------------------------

type Seg = {v: Viseme | null; u: number; ch: string};

export const textToVis = (text: string): Seg[] => {
  const out: Seg[] = [];
  const w = text.toLowerCase();
  let i = 0;
  const push = (v: Viseme | null, u: number, ch: string) => out.push({v, u, ch});
  const isV = (c: string) => 'aeiouy'.includes(c);
  while (i < w.length) {
    const c = w[i], t2 = w.substr(i, 2), t3 = w.substr(i, 3);
    if (c === ',' || c === ';') { push('X', 4, c); i++; continue; }
    if ('.!?'.includes(c)) { push('X', 3, c); i++; continue; }
    if (c === ' ') { push(null, 0.35, ' '); i++; continue; }
    if (!/[a-z]/.test(c)) { i++; continue; }
    const wordStart = i === 0 || !/[a-z]/.test(w[i - 1]), next = w[i + 1] || ' ', wordEnd = !/[a-z]/.test(next);
    if (t3 === 'igh') { push('D', 1.4, t3); push('C', 1, t3); i += 3; continue; }
    if (['ee', 'ea'].includes(t2)) { push('B', 2, t2); i += 2; continue; }
    if (['oo', 'ou', 'ow', 'ew'].includes(t2)) { push('F', 2, t2); i += 2; continue; }
    if (['or', 'aw', 'au', 'er', 'ir', 'ur'].includes(t2)) { push('E', 2, t2); i += 2; continue; }
    if (t2 === 'ar') { push('D', 2, t2); i += 2; continue; }
    if (t2 === 'th') { push('H', 1, t2); i += 2; continue; }
    if (t2 === 'ph') { push('G', 1, t2); i += 2; continue; }
    if (['sh', 'ch'].includes(t2)) { push('B', 1.2, t2); i += 2; continue; }
    if (c === 'e' && wordEnd && !wordStart && !isV(w[i - 1])) { i++; continue; } // silent final e
    if (c === 'i' && wordStart && wordEnd) { push('D', 1.4, 'I'); push('C', 1, 'I'); i++; continue; } // "I"
    if (i > 0 && c === w[i - 1] && !isV(c)) { i++; continue; } // doubled consonant
    if (c === 'y' && !wordStart) { push('C', 1.6, c); i++; continue; }
    const V = ({a: 'C', e: 'C', i: 'C', o: 'D', u: 'C'} as Record<string, Viseme>)[c];
    if (V) { push(V, 2, c); i++; continue; }
    const K = ({m: 'A', b: 'A', p: 'A', f: 'G', v: 'G', l: 'H', w: 'F', r: 'E'} as Record<string, Viseme>)[c] || 'B';
    push(K, 1, c); i++;
  }
  return out;
};

export type VisSpan = {v: Viseme; a: number; b: number; ch: string};

/** Spread a word's (or line's) shapes over frames f0..f1. Every shape gets at least 2 frames. */
export const timeVis = (text: string, f0: number, f1: number): VisSpan[] => {
  const seg = textToVis(text), tot = seg.reduce((a, s) => a + s.u, 0) || 1, k = (f1 - f0) / tot, T: VisSpan[] = [];
  let t = f0;
  seg.forEach((s) => {
    const a = Math.round(t), b = Math.round(t + s.u * k);
    t += s.u * k;
    if (!s.v || b <= a) { if (T.length && s.v === null) T[T.length - 1].b = b; return; }
    const L = T[T.length - 1];
    if (L && L.v === s.v) { L.b = b; L.ch += s.ch; } else T.push({v: s.v, a, b, ch: s.ch});
  });
  for (let j = 0; j < T.length; j++) if (T[j].b - T[j].a < 2 && T[j + 1]) { T[j].b = T[j].a + 2; T[j + 1].a = Math.max(T[j + 1].a, T[j].b); }
  return T;
};

/** TLB: shapes for a whole line from its real word times (ms, from voice/timeline.json). Gaps = rest (X). */
export const lineVisemes = (words: {word: string; start_ms: number; end_ms: number}[], fps: number): VisSpan[] =>
  words.flatMap((w) => timeVis(w.word, (w.start_ms / 1000) * fps, (w.end_ms / 1000) * fps));

export const visemeAt = (spans: VisSpan[], frame: number): Viseme => spans.find((s) => frame >= s.a && frame < s.b)?.v ?? 'X';
