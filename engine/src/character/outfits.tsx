import React from 'react';
import {palette, shade} from '../brand/palette';

export type OutfitName = 'suit' | 'hoodie' | 'tshirt' | 'labcoat' | 'sweater' | 'apron' | 'barber';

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
const shirtColor = '#EFE4CC'; // undyed linen shirt (story characters)
const leather = '#8A5A36';
const smockColor = '#F3EEE4';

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
  // Craftsperson (e.g. a shoemaker): rolled-sleeve linen shirt under a leather work apron with a tool pocket.
  apron: {
    torso: shirtColor,
    sleeve: shade(shirtColor, SLEEVE_SHADE),
    longSleeve: false,
    pants: shade(palette.slate, -0.25),
    shoes: shade(leather, -0.35),
    detail: ({cx, l, r, top, bottom}) => (
      <g>
        <path d={`M ${cx - 30} ${top + 1} Q ${cx} ${top + 30} ${cx + 30} ${top + 1}`} stroke={shade(shirtColor, -0.2)} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d={`M ${cx - 44} ${top + 2} L ${cx - 38} ${top + 62} M ${cx + 44} ${top + 2} L ${cx + 38} ${top + 62}`} stroke={shade(leather, -0.3)} strokeWidth={7} strokeLinecap="round" />
        <path d={`M ${cx - 42} ${top + 58} L ${cx + 42} ${top + 58} L ${r - 6} ${bottom + 34} Q ${cx} ${bottom + 44} ${l + 6} ${bottom + 34} Z`} fill={leather} />
        <path d={`M ${cx - 42} ${top + 58} L ${cx + 42} ${top + 58}`} stroke={shade(leather, -0.3)} strokeWidth={5} />
        <rect x={cx - 34} y={top + 120} width={68} height={46} rx={6} fill={shade(leather, -0.14)} />
        <rect x={cx - 18} y={top + 92} width={8} height={40} rx={3} fill={'#C9A26B'} />
        <rect x={cx + 6} y={top + 100} width={6} height={30} rx={3} fill={palette.slate} />
        <path d={`M ${cx - 36} ${top + 116} L ${cx + 36} ${top + 116}`} stroke={shade(leather, 0.25)} strokeWidth={3} strokeDasharray="6 6" />
      </g>
    ),
  },
  // Barber: white smock with a side-buttoned collar and a red-and-white striped hem (echoes the pole).
  barber: {
    torso: smockColor,
    sleeve: shade(smockColor, SLEEVE_SHADE),
    longSleeve: false,
    pants: shade(palette.inkNavy, 0.25),
    shoes: palette.deepInk,
    detail: ({cx, l, r, top, bottom}) => (
      <g>
        <rect x={cx - 34} y={top - 2} width={68} height={20} rx={8} fill={shade(smockColor, -0.1)} />
        {[0, 1, 2].map((i) => <circle key={i} cx={cx + 28} cy={top + 46 + i * 34} r={5} fill={shade(smockColor, -0.35)} />)}
        <line x1={cx + 18} y1={top + 18} x2={cx + 18} y2={bottom - 30} stroke={shade(smockColor, -0.14)} strokeWidth={3} />
        <rect x={l + 22} y={top + 64} width={36} height={30} rx={4} fill={shade(smockColor, -0.06)} />
        <rect x={l + 28} y={top + 52} width={7} height={26} rx={2} fill={palette.inkNavy} />
        <rect x={l} y={bottom - 30} width={r - l} height={30} fill={palette.signalCoral} />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${l + i * ((r - l) / 7) - 6} ${bottom} L ${l + i * ((r - l) / 7) + 6} ${bottom} L ${l + i * ((r - l) / 7) + 18} ${bottom - 30} L ${l + i * ((r - l) / 7) + 6} ${bottom - 30} Z`} fill={smockColor} />)}
      </g>
    ),
  },
};
