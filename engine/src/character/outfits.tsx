import React from 'react';
import {palette, shade} from '../brand/palette';

export type OutfitName = 'suit' | 'hoodie' | 'tshirt' | 'labcoat' | 'sweater';

type Box = {cx: number; l: number; r: number; top: number; bottom: number};

export type Outfit = {
  torso: string;
  sleeve: string;
  longSleeve: boolean;
  pants: string;
  shoes: string;
  /** Details drawn on top of the torso shape (collars, ties, pockets...). */
  detail: (b: Box) => React.ReactNode;
};

// Sleeves sit a shade darker than the torso so an arm in front of the body stays readable.
const SLEEVE_SHADE = -0.13;

const suitColor = palette.slate;
const hoodieColor = palette.insightTeal;
const teeColor = palette.signalCoral;
const coatColor = palette.snow;
const sweaterColor = palette.logicAmber;

export const OUTFITS: Record<OutfitName, Outfit> = {
  suit: {
    torso: suitColor,
    sleeve: shade(suitColor, SLEEVE_SHADE),
    longSleeve: true,
    pants: shade(suitColor, -0.35),
    shoes: palette.deepInk,
    detail: ({cx, top, bottom}) => (
      <g>
        <path d={`M ${cx - 26} ${top} L ${cx + 26} ${top} L ${cx} ${top + 96} Z`} fill={palette.snow} />
        <path
          d={`M ${cx - 7} ${top + 3} L ${cx + 7} ${top + 3} L ${cx + 5} ${top + 14} L ${cx + 11} ${top + 80} L ${cx} ${top + 94} L ${cx - 11} ${top + 80} L ${cx - 5} ${top + 14} Z`}
          fill={palette.signalCoral}
        />
        <path d={`M ${cx - 26} ${top} L ${cx - 46} ${top + 22} L ${cx - 22} ${top + 58} L ${cx} ${top + 96} Z`} fill={shade(suitColor, -0.18)} />
        <path d={`M ${cx + 26} ${top} L ${cx + 46} ${top + 22} L ${cx + 22} ${top + 58} L ${cx} ${top + 96} Z`} fill={shade(suitColor, -0.18)} />
        <circle cx={cx} cy={top + 126} r={5} fill={shade(suitColor, -0.45)} />
        <circle cx={cx} cy={top + 162} r={5} fill={shade(suitColor, -0.45)} />
        <line x1={cx} y1={top + 96} x2={cx} y2={bottom} stroke={shade(suitColor, -0.25)} strokeWidth={3} />
      </g>
    ),
  },
  hoodie: {
    torso: hoodieColor,
    sleeve: shade(hoodieColor, SLEEVE_SHADE),
    longSleeve: true,
    pants: shade(palette.inkNavy, 0.18),
    shoes: palette.snow,
    detail: ({cx, l, r, top, bottom}) => (
      <g>
        <path d={`M ${cx - 38} ${top + 2} Q ${cx} ${top + 46} ${cx + 38} ${top + 2}`} stroke={shade(hoodieColor, -0.22)} strokeWidth={16} fill="none" strokeLinecap="round" />
        <line x1={cx - 12} y1={top + 26} x2={cx - 15} y2={top + 92} stroke={palette.snow} strokeWidth={4} strokeLinecap="round" />
        <line x1={cx + 12} y1={top + 26} x2={cx + 15} y2={top + 92} stroke={palette.snow} strokeWidth={4} strokeLinecap="round" />
        <path d={`M ${l + 30} ${bottom - 82} L ${r - 30} ${bottom - 82} L ${r - 16} ${bottom - 16} L ${l + 16} ${bottom - 16} Z`} fill={shade(hoodieColor, -0.12)} />
      </g>
    ),
  },
  tshirt: {
    torso: teeColor,
    sleeve: shade(teeColor, SLEEVE_SHADE),
    longSleeve: false,
    pants: shade(palette.inkNavy, 0.3),
    shoes: palette.deepInk,
    detail: ({cx, top}) => (
      <g>
        <path d={`M ${cx - 30} ${top + 1} Q ${cx} ${top + 34} ${cx + 30} ${top + 1}`} stroke={shade(teeColor, -0.22)} strokeWidth={9} fill="none" strokeLinecap="round" />
        <circle cx={cx} cy={top + 100} r={22} fill="none" stroke={palette.snow} strokeWidth={6} opacity={0.85} />
        <path d={`M ${cx - 9} ${top + 100} L ${cx - 2} ${top + 108} L ${cx + 11} ${top + 92}`} stroke={palette.snow} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
      </g>
    ),
  },
  labcoat: {
    torso: coatColor,
    sleeve: shade(coatColor, SLEEVE_SHADE),
    longSleeve: true,
    pants: palette.slate,
    shoes: palette.deepInk,
    detail: ({cx, r, top, bottom}) => (
      <g>
        <path d={`M ${cx - 30} ${top} L ${cx + 30} ${top} L ${cx} ${top + 112} Z`} fill={palette.insightTeal} />
        <path d={`M ${cx - 30} ${top} L ${cx - 50} ${top + 26} L ${cx - 24} ${top + 66} L ${cx - 3} ${top + 112} L ${cx - 3} ${bottom}`} stroke={shade(coatColor, -0.16)} strokeWidth={4} fill="none" strokeLinejoin="round" />
        <path d={`M ${cx + 30} ${top} L ${cx + 50} ${top + 26} L ${cx + 24} ${top + 66} L ${cx + 3} ${top + 112} L ${cx + 3} ${bottom}`} stroke={shade(coatColor, -0.16)} strokeWidth={4} fill="none" strokeLinejoin="round" />
        <rect x={r - 52} y={top + 72} width={30} height={26} rx={3} fill={shade(coatColor, -0.08)} />
        <rect x={r - 44} y={top + 58} width={6} height={22} rx={3} fill={palette.logicAmber} />
      </g>
    ),
  },
  sweater: {
    torso: sweaterColor,
    sleeve: shade(sweaterColor, SLEEVE_SHADE),
    longSleeve: true,
    pants: shade(palette.slate, -0.3),
    shoes: shade(palette.signalCoral, -0.35),
    detail: ({cx, l, r, top, bottom}) => (
      <g>
        <path d={`M ${cx - 28} ${top} Q ${cx} ${top + 30} ${cx + 28} ${top}`} stroke={shade(sweaterColor, -0.2)} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d={`M ${cx - 26} ${top - 2} L ${cx - 4} ${top + 14} L ${cx - 30} ${top + 24} Z`} fill={palette.snow} />
        <path d={`M ${cx + 26} ${top - 2} L ${cx + 4} ${top + 14} L ${cx + 30} ${top + 24} Z`} fill={palette.snow} />
        <rect x={l} y={bottom - 24} width={r - l} height={24} rx={10} fill={shade(sweaterColor, -0.15)} />
      </g>
    ),
  },
};
