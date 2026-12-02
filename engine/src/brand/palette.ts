import theme from './theme.json';

export type ColorToken = 'inkNavy' | 'paperCream' | 'logicAmber' | 'signalCoral' | 'insightTeal' | 'slate' | 'deepInk' | 'snow';

// The active channel's brand palette. Every asset (ours or open-source) is normalised into these
// colours so the whole channel feels like one world. Written by `node scripts/use-channel.mjs <channel>` (render/studio
// scripts do this automatically) from channels/<id>/channel.json. One channel per bundle.
export const palette = theme.palette as Record<ColorToken, string>;

export const skinTones = {
  porcelain: '#F6D7C3',
  light: '#EDC2A3',
  tan: '#D49A6A',
  brown: '#A86B43',
  deep: '#6E4228',
} as const;
export type SkinTone = keyof typeof skinTones;

export const hairColors = {
  black: '#1E1B1A',
  brown: '#5A3A22',
  blonde: '#D9A955',
  auburn: '#8E3B22',
  gray: '#A7A9AC',
} as const;
export type HairColor = keyof typeof hairColors;

/** Mix a hex colour toward black (amount < 0) or white (amount > 0). */
export const shade = (hex: string, amount: number): string => {
  const n = parseInt(hex.slice(1), 16);
  const target = amount < 0 ? 0 : 255;
  const p = Math.min(1, Math.abs(amount));
  return (
    '#' +
    [(n >> 16) & 255, (n >> 8) & 255, n & 255]
      .map((c) => Math.round((target - c) * p + c).toString(16).padStart(2, '0'))
      .join('')
  );
};

export const FONT = theme.font;
