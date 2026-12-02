import {OBJECT_KINDS} from '../../dialogue/objects';
import React from 'react';

// Costumes and held props for country balls, drawn in the 350x340 ball box. They sit on the deforming body and
// swing with lag (the caller passes `swing` in degrees). Original art; thick dark outline to match the faces.
const INK = '#0a0d10';
const OUT = 5.5;

export type Wearable = 'none' | 'topHat' | 'helmet' | 'wizardHat' | 'crown';
export type HeldItem = 'none' | 'sword' | 'trophy' | 'baguette' | 'flag' | 'stamp' | 'checkbook' | 'binoculars' | 'suitcase' | 'rocket' | 'chip' | 'panda' | 'bubbleTea' | 'moneyBag' | 'bear';
/** Held items drawn with the stage-object art (src/dialogue/objects.tsx). */
const OBJECT_HELD: Partial<Record<HeldItem, string>> = {rocket: 'rocket', chip: 'chip', panda: 'panda', bubbleTea: 'bubbleTea', moneyBag: 'moneyBag', bear: 'bear'};

/** Fake disguise mustache, drawn on the face (face coordinates, centre x=175). */
export const Mustache: React.FC = () => (
  <g stroke={INK} strokeWidth={4} strokeLinejoin="round" fill="#2a1d16">
    <path d="M 175 160 Q 160 146 134 158 Q 118 166 128 178 Q 146 168 175 172 Q 204 168 222 178 Q 232 166 216 158 Q 190 146 175 160 Z" />
  </g>
);

/** The binoculars are drawn over the eyes (the caller renders them after the face). */
export const Binoculars: React.FC<{cx: number; cy: number}> = ({cx, cy}) => (
  <g transform={`translate(${cx} ${cy - 30})`} stroke={INK} strokeWidth={OUT} strokeLinejoin="round">
    <rect x={-48} y={-22} width={40} height={50} rx={12} fill="#2f3a4a" />
    <rect x={8} y={-22} width={40} height={50} rx={12} fill="#2f3a4a" />
    <rect x={-12} y={-8} width={24} height={16} rx={4} fill="#4a586d" />
    <circle cx={-28} cy={4} r={13} fill="#9fd8ff" strokeWidth={4} />
    <circle cx={28} cy={4} r={13} fill="#9fd8ff" strokeWidth={4} />
    <path d="M -34 -2 L -26 -6 M 22 -2 L 30 -6" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
  </g>
);

export const Hat: React.FC<{kind: Wearable; cx: number; topY: number; w: number; swing: number; lag: number; uid: string}> = ({kind, cx, topY, w, swing, lag, uid}) => {
  if (kind === 'none') return null;
  const s = Math.min(1.25, 0.85 + w * 0.2); // hats scale a little with body width
  return (
    <g transform={`translate(${cx} ${topY + lag}) rotate(${swing * 0.35}) scale(${s})`}>
      {kind === 'topHat' && (
        <g strokeLinejoin="round" stroke={INK} strokeWidth={OUT}>
          <ellipse cx={0} cy={8} rx={60} ry={11} fill="#1d2230" />
          <path d="M -36 6 L -33 -66 Q -33 -76 -22 -76 L 22 -76 Q 33 -76 33 -66 L 36 6 Z" fill="#232a3b" />
          <path d="M -35.5 -14 L 35.5 -14 L 36 6 L -36 6 Z" fill="#c8312b" />
          <ellipse cx={0} cy={-76} rx={31} ry={7} fill="#2d364c" />
          <path d="M -24 -64 L -22 -22" stroke="#6b7694" strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />
        </g>
      )}
      {kind === 'helmet' && (
        <g strokeLinejoin="round" stroke={INK} strokeWidth={OUT}>
          <path d="M -62 18 Q -66 -46 0 -52 Q 66 -46 62 18 Z" fill="#8c97a6" />
          <path d="M -62 18 L 62 18 L 66 30 L -66 30 Z" fill="#6f7a89" />
          <path d="M -9 18 L -9 56 Q 0 62 9 56 L 9 18 Z" fill="#7a8696" />
          <path d="M -44 -14 Q -30 -38 -6 -42" fill="none" stroke="#dfe6ee" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
          {[-40, -20, 0, 20, 40].map((x) => <circle key={x} cx={x} cy={24} r={3.2} fill="#c7cfd9" strokeWidth={2} />)}
        </g>
      )}
      {kind === 'wizardHat' && (
        <g strokeLinejoin="round" stroke={INK} strokeWidth={OUT}>
          <path d="M -50 14 Q -22 -42 -4 -112 Q 12 -122 22 -92 Q 20 -60 50 14 Z" fill="#4b3fa3" />
          <ellipse cx={0} cy={14} rx={74} ry={13} fill="#3a3085" />
          <path d="M -50 8 Q 0 24 50 8 L 52 14 Q 0 30 -52 14 Z" fill="#f2c94c" strokeWidth={3.5} />
          <polygon points="-8,-40 -3,-28 10,-28 0,-20 4,-8 -8,-15 -20,-8 -16,-20 -26,-28 -13,-28" fill="#f2c94c" strokeWidth={3} />
        </g>
      )}
      {kind === 'crown' && (
        <g strokeLinejoin="round" stroke={INK} strokeWidth={OUT}>
          <path d="M -48 14 L -56 -44 L -26 -14 L 0 -58 L 26 -14 L 56 -44 L 48 14 Z" fill="#ffcf33" />
          <rect x={-48} y={2} width={96} height={14} rx={4} fill="#e6b21f" />
          <circle cx={0} cy={-58} r={7} fill="#e63946" strokeWidth={3.5} />
          <circle cx={-56} cy={-44} r={6} fill="#3a86ff" strokeWidth={3.5} />
          <circle cx={56} cy={-44} r={6} fill="#2ec4b6" strokeWidth={3.5} />
        </g>
      )}
    </g>
  );
};

/** A prop held at the ball's side (balls have no arms: it just emerges from the body). Angle swings with `swing`. */
export const Held: React.FC<{item: HeldItem; side: 'left' | 'right'; cx: number; cy: number; reach: number; swing: number; flagHref: string; uid: string}> = ({item, side, cx, cy, reach, swing, flagHref, uid}) => {
  if (item === 'none' || item === 'binoculars') return null; // binoculars are drawn over the eyes by FlagBall
  const dir = side === 'right' ? 1 : -1;
  const obj = OBJECT_HELD[item];
  if (obj) {
    // A gift held up at the side, nearly upright (not mirrored, so any lettering stays readable).
    const Draw = OBJECT_KINDS[obj].draw;
    return (
      <g transform={`translate(${cx + dir * reach * 1.02} ${cy + 26}) rotate(${dir * 10 + swing * 0.6})`}>
        <g transform="translate(-42 -84) scale(0.84)"><Draw t={0} /></g>
      </g>
    );
  }
  const angle = dir * 34 + swing * dir * -1 * 0 + swing; // base tilt outward + lagging swing
  return (
    <g transform={`translate(${cx + dir * reach} ${cy + 14}) rotate(${angle}) scale(${dir} 1)`} strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={OUT}>
      {item === 'sword' && (
        <g>
          <path d="M -7 -8 L -5 -128 Q 0 -146 6 -128 L 8 -8 Z" fill="#cfd8e3" />
          <path d="M 0 -12 L 0 -128" stroke="#ffffff" strokeWidth={3} opacity={0.8} />
          <rect x={-22} y={-14} width={44} height={11} rx={4} fill="#e6b21f" />
          <rect x={-5} y={-3} width={10} height={30} rx={3} fill="#5b3a29" />
          <circle cx={0} cy={30} r={7} fill="#e6b21f" />
        </g>
      )}
      {item === 'trophy' && (
        <g>
          <path d="M -26 -78 L 26 -78 Q 24 -30 0 -22 Q -24 -30 -26 -78 Z" fill="#ffcf33" />
          <path d="M -26 -70 Q -48 -70 -42 -50 Q -38 -38 -20 -38" fill="none" strokeWidth={5} />
          <path d="M 26 -70 Q 48 -70 42 -50 Q 38 -38 20 -38" fill="none" strokeWidth={5} />
          <rect x={-5} y={-22} width={10} height={20} fill="#e6b21f" />
          <rect x={-22} y={-4} width={44} height={14} rx={4} fill="#5b3a29" />
          <path d="M -14 -68 Q -14 -44 -4 -38" fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />
        </g>
      )}
      {item === 'baguette' && (
        <g transform="rotate(8)">
          <path d="M -13 14 Q -17 -60 -8 -118 Q 0 -134 8 -118 Q 17 -60 13 14 Q 0 24 -13 14 Z" fill="#e0b070" />
          {[-96, -70, -44, -18].map((y) => <path key={y} d={`M -9 ${y + 8} Q 0 ${y - 4} 9 ${y + 8}`} fill="none" stroke="#a8742d" strokeWidth={4} />)}
        </g>
      )}
      {item === 'stamp' && (
        <g>
          <circle cx={0} cy={-84} r={13} fill="#7a4a2b" />
          <rect x={-9} y={-76} width={18} height={44} rx={6} fill="#8a5632" />
          <rect x={-30} y={-34} width={60} height={14} rx={5} fill="#6b3f24" />
          <rect x={-34} y={-22} width={68} height={22} rx={6} fill="#c8312b" />
          <path d="M -24 -16 L 24 -16" stroke="#ffb3ae" strokeWidth={3} opacity={0.8} />
        </g>
      )}
      {item === 'checkbook' && (
        <g transform="rotate(-8)">
          <rect x={-46} y={-66} width={92} height={62} rx={6} fill="#f3ead2" />
          <rect x={-46} y={-66} width={20} height={62} rx={6} fill="#b8332b" />
          {[-52, -40, -28].map((y) => <path key={y} d={`M -18 ${y} L 38 ${y}`} stroke="#9a8a6a" strokeWidth={3} />)}
          <path d="M 4 -30 Q 20 -48 38 -34 L 30 -30 Q 22 -38 14 -28 L 24 -22 Q 12 -24 4 -30 Z" fill="#3a2a1a" strokeWidth={3} />
          <text x={-36} y={-30} fontSize={26} fontWeight={900} fill="#f3ead2" stroke="none" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif">$</text>
        </g>
      )}
      {item === 'suitcase' && (
        <g>
          {/* bills, a contract and a miniature port crane sticking out of the open case */}
          <g strokeWidth={4}>
            <rect x={-30} y={-62} width={26} height={34} rx={3} fill="#5cbf6a" transform="rotate(-12 -17 -45)" />
            <rect x={-10} y={-70} width={26} height={36} rx={3} fill="#4aa85a" transform="rotate(6 3 -52)" />
            <rect x={8} y={-60} width={26} height={34} rx={3} fill="#5cbf6a" transform="rotate(16 21 -43)" />
            <rect x={-2} y={-82} width={30} height={40} rx={3} fill="#fffaf0" transform="rotate(-4 13 -62)" />
            <circle cx={20} cy={-48} r={6} fill="#c8312b" strokeWidth={3} />
            <path d="M -22 -40 L -22 -64 L 0 -64 M -22 -64 L -22 -76" stroke="#3a86ff" strokeWidth={5} fill="none" />
          </g>
          <rect x={-46} y={-30} width={92} height={54} rx={8} fill="#8a5632" />
          <rect x={-46} y={-30} width={92} height={14} rx={6} fill="#6b3f24" />
          <rect x={-8} y={-22} width={16} height={12} rx={3} fill="#ffcf33" strokeWidth={3} />
          <path d="M -16 -30 Q -16 -44 0 -44 Q 16 -44 16 -30" fill="none" strokeWidth={5} />
        </g>
      )}
      {item === 'flag' && (
        <g>
          <rect x={-4} y={-150} width={8} height={170} rx={3} fill="#5b3a29" />
          <clipPath id={`flag-${uid}`}><rect x={4} y={-146} width={92} height={62} rx={4} /></clipPath>
          <rect x={4} y={-146} width={92} height={62} rx={4} fill="#fff" />
          <g clipPath={`url(#flag-${uid})`}><image href={flagHref} x={-6} y={-166} width={112} height={112} preserveAspectRatio="xMidYMid slice" /></g>
          <rect x={4} y={-146} width={92} height={62} rx={4} fill="none" />
        </g>
      )}
    </g>
  );
};
