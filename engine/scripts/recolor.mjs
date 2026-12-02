// Palette lock: rewrites every colour in an open-source SVG into the brand palette.
//
// How: each source colour is converted to OKLab (a perceptual colour space).
//  - Its HUE picks a brand colour family (amber, coral, teal, navy, slate...).
//  - Its LIGHTNESS is preserved by tinting/shading that family colour until it
//    matches. So the drawing keeps its light/dark structure (readability),
//    but every colour now belongs to "The Logic Behind".
//
// Usage: node scripts/recolor.mjs        (reads assets-src/manifest.json)
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const manifest = JSON.parse(readFileSync(join(ROOT, 'assets-src/manifest.json'), 'utf8'));

// Hue families (keep in sync with src/brand/palette.ts).
const FAMILIES = {
  amber: '#F2A541',
  coral: '#E4572E',
  teal: '#2A9D8F',
  navy: '#2B4C8C', // a lifted navy so dark blues stay blue, not black
  brown: '#8A5A36', // low-chroma warm tones (bread, wood)
};
const NEUTRAL = '#5C6B7A'; // slate — for greys
const SNOW = '#FBF8F2';
const INK = '#0B1324';

// ---- colour maths ----------------------------------------------------------
const hexToRgb = (h) => {
  let s = h.replace('#', '');
  if (s.length === 3) s = s.split('').map((c) => c + c).join('');
  const n = parseInt(s, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgbToHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const oklab = (hex) => {
  const [r, g, b] = hexToRgb(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {L, C: Math.hypot(A, B), h: (Math.atan2(B, A) * 180) / Math.PI};
};
const mix = (hex, amount) => {
  const t = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  return rgbToHex(hexToRgb(hex).map((c) => c + (t - c) * p));
};
/** Tint/shade `base` until its OKLab lightness matches L. */
const matchLightness = (base, L) => {
  let lo = -0.9, hi = 0.92;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (oklab(mix(base, mid)).L < L) lo = mid; else hi = mid;
  }
  return mix(base, (lo + hi) / 2);
};
const hueDist = (a, b) => Math.abs((((a - b) % 360) + 540) % 360 - 180);

const familyHues = Object.fromEntries(Object.entries(FAMILIES).map(([k, v]) => [k, oklab(v).h]));

export const lockColor = (hex) => {
  const c = oklab(hex);
  if (c.L > 0.96 && c.C < 0.04) return SNOW;
  if (c.L < 0.2) return matchLightness(INK, Math.max(c.L, 0.16));
  if (c.C < 0.035) return matchLightness(NEUTRAL, c.L); // greys
  const h = (c.h + 360) % 360;
  let family;
  if (c.C < 0.09 && h > 20 && h < 100) family = 'brown'; // warm but dull: wood, crust, leather
  else if (h >= 115 && h < 200) family = 'teal'; // greens, cyans
  else if (h >= 200 && h < 290) family = c.L > 0.62 ? 'teal' : 'navy'; // light blues read as "cool/water" teal
  else if (h >= 290 && h < 345) family = c.L > 0.55 ? 'coral' : 'navy'; // purples/pinks: no plum in the brand
  else family = hueDist(h, familyHues.coral) < hueDist(h, familyHues.amber) ? 'coral' : 'amber';
  return matchLightness(FAMILIES[family], c.L);
};

// ---- run -------------------------------------------------------------------
const NAMED = {white: '#FFFFFF', black: '#000000'};
let total = 0;
for (const [id, a] of Object.entries(manifest.props)) {
  let svg = readFileSync(join(ROOT, 'assets-src', a.src), 'utf8');
  if (a.recolor !== false) {
    svg = svg
      .replace(/(fill|stroke|stop-color)="(white|black)"/g, (_, attr, name) => `${attr}="${NAMED[name]}"`)
      .replace(/#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b/g, (m) => lockColor(m));
  }
  const out = join(ROOT, 'public/props', `${id}.svg`);
  mkdirSync(dirname(out), {recursive: true});
  writeFileSync(out, svg);
  total++;
}
console.log(`palette-locked ${total} props -> public/props/`);
