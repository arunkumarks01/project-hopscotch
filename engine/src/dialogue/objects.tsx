import React from 'react';

// Drawn stage objects for dialogue scenes. Each is drawn in a 100x100 box (the base sits on y=100, centred at x=50),
// except wide pieces which declare their own box. Original art with the same thick dark outline as the balls.
const INK = '#0a0d10';
const SW = 3;

type Draw = React.FC<{t: number}>;

const Ballot: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <rect x={12} y={30} width={76} height={70} rx={4} fill="#b37442" />
    {[44, 58, 72, 86].map((y) => <path key={y} d={`M 12 ${y} L 88 ${y}`} stroke="#7a4b27" strokeWidth={2} />)}
    <rect x={5} y={20} width={90} height={14} rx={4} fill="#8a5632" />
    <rect x={28} y={24} width={44} height={5} rx={2} fill={INK} />
    <rect x={26} y={44} width={48} height={30} rx={4} fill="#fff8e6" strokeWidth={2.5} />
    <text x={50} y={66} fontSize={19} fontWeight={900} textAnchor="middle" fill="#c8312b" stroke="none" fontFamily="Arial Black, Arial, sans-serif">VOTE</text>
    <path d="M 36 82 L 44 90 L 62 76" fill="none" stroke="#2e8b57" strokeWidth={5} strokeLinecap="round" />
  </g>
);

const Bush: Draw = ({t}) => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <ellipse cx={30} cy={78} rx={30} ry={22} fill="#2f7a3e" />
    <ellipse cx={70} cy={78} rx={30} ry={22} fill="#2a6e38" />
    <ellipse cx={50} cy={62} rx={34} ry={28} fill="#3a8b49" />
    <path d="M 14 70 Q 22 52 30 70 M 62 54 Q 72 36 80 56 M 40 48 Q 50 30 58 50" fill="none" stroke="#1f5a2b" strokeWidth={2.5} />
    {/* leaves on top flutter slightly */}
    <path d={`M 20 52 Q ${14 + Math.sin(t * 9) * 2} 36 30 44 Z`} fill="#46a057" />
    <path d={`M 74 46 Q ${84 + Math.sin(t * 8) * 2} 30 80 54 Z`} fill="#46a057" />
  </g>
);

/** A bush with two glowing eyes watching from the leaves. */
const BushEyes: Draw = ({t}) => {
  const glow = 0.6 + 0.4 * Math.sin(t * 5);
  return (
    <g>
      <Bush t={t} />
      <g>
        {[38, 62].map((x) => (
          <g key={x}>
            <circle cx={x} cy={58} r={11} fill="#fff7b0" opacity={0.35 * glow} />
            <ellipse cx={x} cy={58} rx={6.5} ry={8} fill="#fff" stroke={INK} strokeWidth={2.5} />
            <circle cx={x + 1.5} cy={59} r={2.6} fill={INK} />
          </g>
        ))}
      </g>
    </g>
  );
};

const Airport: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <rect x={8} y={92} width={84} height={8} rx={2} fill="#4a5568" />
    <path d="M 14 96 L 86 96" stroke="#fff" strokeWidth={2} strokeDasharray="6 5" />
    <rect x={10} y={62} width={64} height={30} fill="#dfe6ee" />
    {[16, 30, 44, 58].map((x) => <rect key={x} x={x} y={70} width={9} height={9} fill="#7cc4f2" strokeWidth={2} />)}
    <rect x={72} y={36} width={14} height={56} fill="#c9d2dc" />
    <path d="M 68 36 L 90 36 L 86 26 L 72 26 Z" fill="#c8312b" />
    <path d="M 78 16 L 78 26" strokeWidth={2.5} />
    <path d="M 18 58 L 60 54 L 66 58 L 60 60 Z M 38 56 L 30 46 L 36 46 L 46 56" fill="#fff" strokeWidth={2.5} />
  </g>
);

const MoneyBag: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <path d="M 30 36 Q 8 62 14 90 Q 20 100 50 100 Q 80 100 86 90 Q 92 62 70 36 Z" fill="#c9a266" />
    <path d="M 30 36 Q 36 24 28 18 L 72 18 Q 64 24 70 36 Q 50 44 30 36 Z" fill="#b58a4e" />
    <path d="M 36 30 Q 50 36 64 30" fill="none" strokeWidth={4} stroke="#8a5632" />
    <text x={50} y={82} fontSize={34} fontWeight={900} textAnchor="middle" fill="#2e8b57" stroke={INK} strokeWidth={2} fontFamily="Arial Black, Arial, sans-serif">$</text>
  </g>
);

const BubbleTea: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <path d="M 28 36 L 34 98 Q 50 102 66 98 L 72 36 Z" fill="#f0d9b5" />
    <path d="M 30 56 L 34 98 Q 50 102 66 98 L 70 56 Z" fill="#c98e5a" />
    <ellipse cx={50} cy={36} rx={25} ry={6} fill="#f7ede0" />
    <path d="M 24 36 Q 50 22 76 36" fill="#e9556f" />
    <path d="M 56 30 L 66 4" strokeWidth={5} stroke="#2ec4b6" strokeLinecap="round" fill="none" />
    {[[40, 90], [50, 94], [60, 90], [45, 82], [55, 84], [38, 78], [62, 78]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} fill="#2a1d16" strokeWidth={1.5} />)}
  </g>
);

const Panda: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <ellipse cx={50} cy={72} rx={30} ry={28} fill="#fff" />
    <circle cx={26} cy={92} r={11} fill={INK} /><circle cx={74} cy={92} r={11} fill={INK} />
    <ellipse cx={30} cy={66} rx={10} ry={18} fill={INK} transform="rotate(25 30 66)" />
    <ellipse cx={70} cy={66} rx={10} ry={18} fill={INK} transform="rotate(-25 70 66)" />
    <circle cx={50} cy={34} r={24} fill="#fff" />
    <circle cx={30} cy={16} r={9} fill={INK} /><circle cx={70} cy={16} r={9} fill={INK} />
    <ellipse cx={40} cy={34} rx={7} ry={9} fill={INK} transform="rotate(-18 40 34)" /><ellipse cx={60} cy={34} rx={7} ry={9} fill={INK} transform="rotate(18 60 34)" />
    <circle cx={41} cy={34} r={2.6} fill="#fff" stroke="none" /><circle cx={59} cy={34} r={2.6} fill="#fff" stroke="none" />
    <ellipse cx={50} cy={44} rx={5} ry={3.6} fill={INK} />
  </g>
);

const FormosanBear: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <ellipse cx={50} cy={74} rx={32} ry={26} fill="#262b33" />
    <path d="M 34 60 L 50 84 L 66 60 L 58 60 L 50 72 L 42 60 Z" fill="#f4f1e6" strokeWidth={2.5} />
    <circle cx={26} cy={94} r={11} fill="#262b33" /><circle cx={74} cy={94} r={11} fill="#262b33" />
    <circle cx={50} cy={36} r={24} fill="#262b33" />
    <circle cx={30} cy={18} r={9} fill="#262b33" /><circle cx={70} cy={18} r={9} fill="#262b33" />
    <circle cx={30} cy={18} r={4} fill="#5b4a3a" stroke="none" /><circle cx={70} cy={18} r={4} fill="#5b4a3a" stroke="none" />
    <ellipse cx={50} cy={46} rx={11} ry={9} fill="#c9a77a" />
    <ellipse cx={50} cy={42} rx={4.5} ry={3.2} fill={INK} />
    <circle cx={40} cy={32} r={3.4} fill="#fff" stroke="none" /><circle cx={60} cy={32} r={3.4} fill="#fff" stroke="none" />
    <circle cx={40.8} cy={32.4} r={1.6} fill={INK} stroke="none" /><circle cx={59.2} cy={32.4} r={1.6} fill={INK} stroke="none" />
  </g>
);

const Rocket: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <path d="M 20 100 L 26 86 L 74 86 L 80 100 Z" fill="#6b7686" />
    <path d="M 36 86 L 32 62 L 40 70 L 40 86 Z M 64 86 L 68 62 L 60 70 L 60 86 Z" fill="#c8312b" />
    <path d="M 50 4 Q 66 26 62 80 L 38 80 Q 34 26 50 4 Z" fill="#f4f6f9" />
    <path d="M 50 4 Q 58 14 60 28 L 40 28 Q 42 14 50 4 Z" fill="#c8312b" />
    <circle cx={50} cy={50} r={9} fill="#7cc4f2" /><circle cx={47} cy={47} r={2.6} fill="#fff" stroke="none" />
    <path d="M 42 86 Q 50 100 58 86" fill="#ffb347" strokeWidth={2.5} />
  </g>
);

const Chip: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    {[22, 34, 46, 58, 70].map((p) => (
      <g key={p}>
        <rect x={p} y={30} width={6} height={10} fill="#d8b04a" strokeWidth={2} /><rect x={p} y={92} width={6} height={10} fill="#d8b04a" strokeWidth={2} />
        <rect x={10} y={p + 22} width={10} height={6} fill="#d8b04a" strokeWidth={2} /><rect x={86} y={p + 22} width={10} height={6} fill="#d8b04a" strokeWidth={2} />
      </g>
    ))}
    <rect x={18} y={38} width={68} height={58} rx={6} fill="#2b3544" />
    <rect x={32} y={50} width={40} height={34} rx={4} fill="#41d3c4" />
    <path d="M 38 60 L 66 60 M 38 68 L 62 68 M 38 76 L 66 76" stroke="#0e4d49" strokeWidth={3} />
    <text x={80} y={108} fontSize={0} />
  </g>
);

const CashPile: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    {[[8, 78, 40, 20, -6], [46, 80, 44, 20, 5], [26, 62, 44, 20, -3], [14, 46, 40, 20, 8], [40, 36, 44, 20, -7]].map(([x, y, w, h, r], i) => (
      <g key={i} transform={`rotate(${r} ${(x as number) + (w as number) / 2} ${(y as number) + (h as number) / 2})`}>
        <rect x={x} y={y} width={w} height={h} rx={3} fill={i % 2 ? '#5cbf6a' : '#4aa85a'} />
        <circle cx={(x as number) + (w as number) / 2} cy={(y as number) + (h as number) / 2} r={5} fill="#a7e3ae" strokeWidth={2} />
      </g>
    ))}
  </g>
);

/** A wide foreground hill used to hide the bottom of actors who are "peeking over the horizon". */
const Ridge: Draw = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <path d="M 0 100 L 0 56 Q 40 20 100 40 T 200 44 L 200 100 Z" fill="#2c6a38" />
    <path d="M 0 60 Q 40 26 100 44 T 200 48" fill="none" stroke="#5bb36a" strokeWidth={4} opacity={0.7} />
    {[20, 60, 110, 150, 180].map((x) => <path key={x} d={`M ${x} 64 q 4 -14 8 0 q 4 -14 8 0`} fill="none" stroke="#1f5a2b" strokeWidth={2.5} />)}
  </g>
);

export const OBJECT_KINDS: Record<string, {draw: Draw; box: [number, number]}> = {
  ballotBox: {draw: Ballot, box: [100, 100]},
  bush: {draw: Bush, box: [100, 100]},
  bushEyes: {draw: BushEyes, box: [100, 100]},
  airport: {draw: Airport, box: [100, 100]},
  moneyBag: {draw: MoneyBag, box: [100, 100]},
  bubbleTea: {draw: BubbleTea, box: [100, 100]},
  panda: {draw: Panda, box: [100, 100]},
  bear: {draw: FormosanBear, box: [100, 100]},
  rocket: {draw: Rocket, box: [100, 100]},
  chip: {draw: Chip, box: [100, 100]},
  cashPile: {draw: CashPile, box: [100, 100]},
  ridge: {draw: Ridge, box: [200, 100]},
};

export const DrawnObject: React.FC<{kind: string; t: number}> = ({kind, t}) => {
  const k = OBJECT_KINDS[kind];
  if (!k) throw new Error(`Unknown stage object "${kind}". Known: ${Object.keys(OBJECT_KINDS).join(', ')}`);
  const [w, h] = k.box;
  const Draw = k.draw;
  return (
    <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} width="100%" height="100%" style={{overflow: 'visible', display: 'block'}}>
      <Draw t={t} />
    </svg>
  );
};
