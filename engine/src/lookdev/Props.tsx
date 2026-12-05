// SIGNATURE PROPS for The Logic Behind (look-dev 2026-12-04). Drawn for the channel in the channel
// style: ink outline, one form shadow, one highlight, contact shadow. They recur across the episode,
// so viewers learn them: the stone (fei), the hologram coin, the Notebook, the Price-Check phone.
import React, {useId} from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Contact, Finish, INK, InkDefs, mix, rng, TLB_FONT} from './look';

const sid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

export const LIMESTONE = '#E8DDC4';
const LIME_SHADE = '#B9A782';
const LIME_DEEP = '#8C7A58';

/** The stone (fei): a pale limestone wheel with a hole in the middle.
 *  Upright: (x, y) = centre of its base on the ground, d = diameter, turn = how much of the face we
 *  see (1 = straight on). Lying: flat on the ground, `tilt` = how much of the top face we see. */
export const Fei: React.FC<{
  x: number; y: number; d: number; turn?: number; lying?: boolean; tilt?: number; seed?: number;
  ink?: string; tint?: string; glint?: number; moss?: number;
  /** Rolling: turns the carved face detail (degrees) while the silhouette and the light stay put. */
  spin?: number;
}> = ({x, y, d, turn = 0.82, lying = false, tilt = 0.34, seed = 3, ink = INK.L, tint, glint = 0, moss = 0, spin = 0}) => {
  const id = sid(useId());
  const R = d / 2;
  const face = tint ? mix(LIMESTONE, tint, 0.35) : LIMESTONE;
  const side = tint ? mix(LIME_SHADE, tint, 0.35) : LIME_SHADE;
  const t = d * 0.15; // thickness
  // geometry: face ellipse (cx, cy, rx, ry) + extrusion vector (ex, ey) toward the far side
  const g = lying
    ? {cx: x, cy: y - t, rx: R, ry: R * tilt, ex: 0, ey: t}
    : {cx: x, cy: y - R, rx: R * turn, ry: R, ex: t * (turn < 1 ? 1 : 0), ey: 0};
  const hole = 0.21;
  const sidePath = lying
    ? `M ${g.cx - g.rx} ${g.cy} L ${g.cx - g.rx} ${g.cy + g.ey} A ${g.rx} ${g.ry} 0 0 0 ${g.cx + g.rx} ${g.cy + g.ey} L ${g.cx + g.rx} ${g.cy} Z`
    : `M ${g.cx} ${g.cy - g.ry} L ${g.cx + g.ex} ${g.cy - g.ry} A ${g.rx} ${g.ry} 0 0 1 ${g.cx + g.ex} ${g.cy + g.ry} L ${g.cx} ${g.cy + g.ry} Z`;
  const r = rng(seed);
  const chisel = Array.from({length: 24}, () => {
    const a = r() * Math.PI * 2;
    const k = hole + 0.12 + r() * (0.82 - hole);
    return {px: g.cx + Math.cos(a) * g.rx * k, py: g.cy + Math.sin(a) * g.ry * k, a, s: 0.5 + r()};
  });
  return (
    <g>
      <defs>
        <clipPath id={`fh${id}`}>
          <ellipse cx={g.cx} cy={g.cy} rx={g.rx * hole} ry={g.ry * hole} />
        </clipPath>
        <mask id={`fm${id}`} maskUnits="userSpaceOnUse" x={g.cx - g.rx - d} y={g.cy - g.ry - d} width={d * 3} height={d * 3}>
          <rect x={g.cx - g.rx - d} y={g.cy - g.ry - d} width={d * 3} height={d * 3} fill="#fff" />
          {/* see-through part of the hole: front opening ∩ back opening */}
          <ellipse cx={g.cx + g.ex} cy={g.cy + g.ey} rx={g.rx * hole} ry={g.ry * hole} fill="#000" clipPath={`url(#fh${id})`} />
        </mask>
        <filter id={`fn${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={Math.min(0.09, 18 / d)} numOctaves={3} seed={seed} />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.26  0 0 0 -1.6 1.05" />
        </filter>
        <clipPath id={`ff${id}`}>
          <ellipse cx={g.cx} cy={g.cy} rx={g.rx} ry={g.ry} />
          <path d={sidePath} />
          <ellipse cx={g.cx + g.ex} cy={g.cy + g.ey} rx={g.rx} ry={g.ry} />
        </clipPath>
        <radialGradient id={`fg${id}`} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor={mix(face, '#FFFFFF', 0.35)} />
          <stop offset="0.6" stopColor={face} />
          <stop offset="1" stopColor={mix(face, LIME_SHADE, 0.6)} />
        </radialGradient>
      </defs>
      {!lying && <Contact cx={x + g.ex * 0.5} cy={y} rx={g.rx + t} ry={d * 0.06} o={0.38} />}
      {lying && <Contact cx={x} cy={y - t * 0.2} rx={R * 1.08} ry={R * tilt * 1.1} o={0.3} />}
      <g filter={`url(#${ink})`} mask={`url(#fm${id})`}>
        <path d={sidePath} fill={side} />
        <ellipse cx={g.cx + g.ex} cy={g.cy + g.ey} rx={g.rx} ry={g.ry} fill={side} />
        <ellipse cx={g.cx} cy={g.cy} rx={g.rx} ry={g.ry} fill={`url(#fg${id})`} />
        <g transform={spin ? `translate(${g.cx} ${g.cy}) scale(${g.rx / g.ry} 1) rotate(${spin}) scale(${g.ry / g.rx} 1) translate(${-g.cx} ${-g.cy})` : undefined}>
        {/* limestone grain: mottled, matte */}
        <rect x={g.cx - g.rx - 4} y={g.cy - g.ry - 4} width={g.rx * 2 + Math.abs(g.ex) + 8} height={g.ry * 2 + g.ey + 8} filter={`url(#fn${id})`} clipPath={`url(#ff${id})`} opacity={0.32} />
        {/* chisel marks: short arcs, darker, a few lighter */}
        {chisel.map((c, i) => (
          <path key={i} d={`M ${c.px} ${c.py} q ${Math.cos(c.a + 1.6) * 7 * c.s * (d / 300)} ${Math.sin(c.a + 1.6) * 7 * c.s * (d / 300)} ${Math.cos(c.a + 1.6) * 14 * c.s * (d / 300)} 0`} stroke={i % 5 ? LIME_SHADE : '#FFF8E8'} strokeWidth={Math.max(1.2, d / 180)} fill="none" strokeLinecap="round" opacity={0.45} />
        ))}
        {/* a worn ring where it has been rolled and handled */}
        <ellipse cx={g.cx} cy={g.cy} rx={g.rx * 0.62} ry={g.ry * 0.62} fill="none" stroke={LIME_SHADE} strokeOpacity={0.35} strokeWidth={d / 70} />
        </g>
        {/* the hole: its inner wall, then (via the mask) a view straight through */}
        <ellipse cx={g.cx} cy={g.cy} rx={g.rx * hole} ry={g.ry * hole} fill={LIME_DEEP} />
        <ellipse cx={g.cx} cy={g.cy} rx={g.rx * hole} ry={g.ry * hole} fill="none" stroke={mix(LIME_DEEP, C.inkNavy, 0.4)} strokeWidth={d / 90} />
        {moss > 0 && (
          <g opacity={moss}>
            {chisel.slice(0, 16).map((c, i) => (
              <ellipse key={i} cx={c.px} cy={c.py} rx={d * 0.03 * c.s} ry={d * 0.018 * c.s} fill={mix(C.insightTeal, '#3E6B2A', 0.6)} opacity={0.4} style={{filter: `blur(${d / 160}px)`}} />
            ))}
          </g>
        )}
        {/* one highlight: the lit upper-left rim */}
        <path
          d={`M ${g.cx - g.rx * 0.86} ${g.cy - g.ry * 0.28} A ${g.rx * 0.92} ${g.ry * 0.92} 0 0 1 ${g.cx + g.rx * 0.1} ${g.cy - g.ry * 0.9}`}
          stroke="#FFFBF0" strokeWidth={d / 40} fill="none" strokeLinecap="round" opacity={0.4} style={{filter: `blur(${d / 220}px)`}}
        />
      </g>
      {glint > 0 && <Glint x={g.cx - g.rx * 0.42} y={g.cy - g.ry * 0.86} s={d / 520} o={glint} />}
    </g>
  );
};

/** A four-point sparkle (light catching a rim). */
export const Glint: React.FC<{x: number; y: number; s?: number; o?: number; color?: string}> = ({x, y, s = 1, o = 1, color = '#FFFDF4'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#tlb-glow)">
    <path d="M 0 -34 Q 3 -3 34 0 Q 3 3 0 34 Q -3 3 -34 0 Q -3 -3 0 -34 Z" fill={color} />
  </g>
);

const HOLO = '#7FF3E6';

/** The hologram ₿ coin: glowing, see-through, with scan lines; `spin` 0..1 turns it edge-on. */
export const HoloCoin: React.FC<{x: number; y: number; r: number; spin?: number; beam?: boolean; price?: number}> = ({x, y, r, spin = 0.18, beam = true, price = 0}) => {
  const id = sid(useId());
  const sx = Math.max(0.12, Math.cos(spin * Math.PI));
  return (
    <g>
      <defs>
        <linearGradient id={`hb${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={HOLO} stopOpacity={0.55} />
          <stop offset="1" stopColor={HOLO} stopOpacity={0} />
        </linearGradient>
        <clipPath id={`hc${id}`}>
          <ellipse cx={x} cy={y} rx={r * sx} ry={r} />
        </clipPath>
      </defs>
      {beam && <path d={`M ${x - r * 0.35} ${y + r * 2.1} L ${x + r * 0.35} ${y + r * 2.1} L ${x + r * 1.05} ${y - r * 0.2} L ${x - r * 1.05} ${y - r * 0.2} Z`} fill={`url(#hb${id})`} opacity={0.55} />}
      <g filter="url(#tlb-glow)">
        {/* coin edge (thickness), visible as it turns */}
        <ellipse cx={x + r * 0.16 * (1 - sx) + r * 0.04} cy={y} rx={r * sx} ry={r} fill={HOLO} opacity={0.35} />
        <ellipse cx={x} cy={y} rx={r * sx} ry={r} fill={HOLO} fillOpacity={0.22} stroke={HOLO} strokeWidth={r * 0.06} />
        <ellipse cx={x} cy={y} rx={r * sx * 0.8} ry={r * 0.8} fill="none" stroke={HOLO} strokeWidth={r * 0.025} strokeDasharray={`${r * 0.08} ${r * 0.06}`} />
        <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={r * 1.05} fill="#E9FFFB" transform={`translate(${x} 0) scale(${sx} 1) translate(${-x} 0)`}>₿</text>
      </g>
      {/* scan lines: faint, so it reads as light, not stripes */}
      <g clipPath={`url(#hc${id})`} opacity={0.14}>
        {Array.from({length: Math.round(r / 7)}, (_, i) => (
          <rect key={i} x={x - r} y={y - r + i * 14} width={r * 2} height={2} fill={C.deepInk} />
        ))}
      </g>
      {/* the symbol on top of everything, crisp */}
      <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={r * 1.05} fill="#FFFFFF" opacity={0.9} transform={`translate(${x} 0) scale(${sx} 1) translate(${-x} 0)`}>₿</text>
      {price > 0 && <PriceTag x={x + r * 0.95} y={y - r * 0.85} s={r / 120} o={price} />}
    </g>
  );
};

/** "$1,000s" amber tag on a string (it spins up on "thousands"). */
export const PriceTag: React.FC<{x: number; y: number; s?: number; o?: number; text?: string}> = ({x, y, s = 1, o = 1, text = '$1,000s'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-8)`} opacity={o}>
    <path d="M -40 40 Q -10 10 18 -6" stroke={C.snow} strokeWidth={4} fill="none" strokeDasharray="2 0" />
    <g filter={`url(#${INK.L})`}>
      <path d="M 10 -40 L 236 -40 Q 248 -40 248 -28 L 248 28 Q 248 40 236 40 L 10 40 L -20 0 Z" fill={C.logicAmber} />
      <circle cx={8} cy={0} r={8} fill={mix(C.logicAmber, C.inkNavy, 0.5)} />
    </g>
    <text x={132} y={18} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={52} fill={C.inkNavy}>{text}</text>
  </g>
);

/** The Notebook: Bitcoin's shared record. Open; each page is a block with a coloured fingerprint stamp,
 *  and links of chain join the pages. */
export const Notebook: React.FC<{x: number; y: number; w: number; stamps?: [string, string]}> = ({x, y, w, stamps = [C.signalCoral, C.insightTeal]}) => {
  const k = w / 600;
  const page = (side: -1 | 1, stamp: string) => {
    const px = side < 0 ? -290 : 10;
    return (
      <g>
        <path d={side < 0 ? 'M -290 -170 Q -150 -196 -6 -176 L -6 196 Q -150 176 -290 196 Z' : 'M 6 -176 Q 150 -196 290 -170 L 290 196 Q 150 176 6 196 Z'} fill={C.snow} />
        {/* ruled lines = transactions */}
        {Array.from({length: 7}, (_, i) => (
          <g key={i}>
            <rect x={px + 34} y={-112 + i * 34} width={side < 0 ? 150 - (i % 3) * 22 : 170 - (i % 2) * 30} height={9} rx={4} fill={C.slate} opacity={0.45} />
            <rect x={px + 210} y={-112 + i * 34} width={36} height={9} rx={4} fill={C.logicAmber} opacity={0.8} />
          </g>
        ))}
        {/* block header */}
        <rect x={px + 30} y={-160} width={110} height={26} rx={7} fill={C.inkNavy} />
        <text x={px + 85} y={-141} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={800} fontSize={18} fill={C.snow}>{side < 0 ? 'PAGE 41' : 'PAGE 42'}</text>
        {/* fingerprint stamp */}
        <g transform={`translate(${px + 225} ${-148}) rotate(${side * 12})`} opacity={0.9}>
          {[22, 17, 12, 7].map((rr, i) => (
            <path key={i} d={`M ${-rr} 4 A ${rr} ${rr * 1.15} 0 1 1 ${rr} 4`} fill="none" stroke={stamp} strokeWidth={3.4} strokeLinecap="round" />
          ))}
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <Contact cx={0} cy={214} rx={330} ry={26} o={0.3} />
      <g filter={`url(#${INK.L})`}>
        {/* cover peeking out */}
        <path d="M -306 -176 Q -150 -204 0 -184 Q 150 -204 306 -176 L 306 212 Q 150 192 0 212 Q -150 192 -306 212 Z" fill={C.insightTeal} />
        {/* page edges */}
        <path d="M -298 -172 L -298 204 Q -150 186 0 204 Q 150 186 298 204 L 298 -172 Z" fill={mix(C.paperCream, C.logicAmber, 0.2)} />
        {page(-1, stamps[0])}
        {page(1, stamps[1])}
      </g>
      {/* spine shadow */}
      <rect x={-14} y={-180} width={28} height={378} fill={C.inkNavy} opacity={0.12} style={{filter: 'blur(5px)'}} />
      {/* page 42 carries page 41's fingerprint: that copy is the link, and a chain joins the two */}
      <g transform="translate(176 -148) rotate(-6)" opacity={0.9}>
        {[15, 11, 7, 3].map((rr, i) => (
          <path key={i} d={`M ${-rr} 3 A ${rr} ${rr * 1.15} 0 1 1 ${rr} 3`} fill="none" stroke={stamps[0]} strokeWidth={2.6} strokeLinecap="round" />
        ))}
      </g>
      <g filter={`url(#${INK.L}-thin)`}>
        {Array.from({length: 9}, (_, i) => {
          const t = i / 8;
          const cx = -65 + t * 240;
          const cy = -150 - Math.sin(t * Math.PI) * 70;
          const a = Math.atan2(-Math.cos(t * Math.PI) * 70 * Math.PI, 240) * (180 / Math.PI);
          return i % 2 === 0 ? (
            <rect key={i} x={cx - 18} y={cy - 10} width={36} height={20} rx={10} fill="none" stroke={mix(C.slate, C.snow, 0.35)} strokeWidth={7} transform={`rotate(${a} ${cx} ${cy})`} />
          ) : (
            <rect key={i} x={cx - 17} y={cy - 3.5} width={34} height={7} rx={3.5} fill={mix(C.slate, C.snow, 0.2)} transform={`rotate(${a} ${cx} ${cy})`} />
          );
        })}
      </g>
    </g>
  );
};

/** The Price-Check phone: green (up) → amber (wobble) → red (down). */
export const PricePhone: React.FC<{x: number; y: number; h: number; mood: 'up' | 'flat' | 'down'; tilt?: number}> = ({x, y, h, mood, tilt = 0}) => {
  const k = h / 520;
  const col = {up: '#4CC38A', flat: C.logicAmber, down: C.signalCoral}[mood];
  const line = {
    up: 'M -100 90 L -60 60 L -30 72 L 10 20 L 40 34 L 100 -40',
    flat: 'M -100 30 L -60 -10 L -30 50 L 10 0 L 40 40 L 100 10',
    down: 'M -100 -40 L -60 -10 L -30 -24 L 10 40 L 40 26 L 100 96',
  }[mood];
  const price = {up: '$64,210', flat: '$61,870', down: '$38,040'}[mood];
  const arrow = {up: '▲ 4.2%', flat: '◆ 0.3%', down: '▼ 31%'}[mood];
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${k})`}>
      <Contact cx={0} cy={272} rx={140} ry={18} o={0.3} />
      <g filter={`url(#${INK.L})`}>
        <rect x={-130} y={-260} width={260} height={520} rx={38} fill={mix(C.inkNavy, C.slate, 0.25)} />
        <rect x={-114} y={-238} width={228} height={476} rx={26} fill={C.deepInk} />
      </g>
      <rect x={-38} y={-232} width={76} height={14} rx={7} fill="#000" opacity={0.6} />
      {/* screen glow in the mood colour */}
      <rect x={-114} y={-238} width={228} height={476} rx={26} fill={col} opacity={0.14} />
      <text x={0} y={-150} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={700} fontSize={26} fill={C.snow} opacity={0.75}>BTC</text>
      <text x={0} y={-98} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={44} fill={C.snow}>{price}</text>
      <rect x={-70} y={-78} width={140} height={40} rx={20} fill={col} />
      <text x={0} y={-49} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={900} fontSize={24} fill={C.deepInk}>{arrow}</text>
      <g transform="translate(0 70)">
        {[-60, 0, 60].map((gy) => <line key={gy} x1={-100} x2={100} y1={gy} y2={gy} stroke={C.snow} strokeOpacity={0.1} strokeWidth={2} />)}
        <path d={`${line} L 100 120 L -100 120 Z`} fill={col} opacity={0.18} />
        <path d={line} fill="none" stroke={col} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" filter="url(#tlb-glow)" />
      </g>
      {/* glass highlight */}
      <path d="M -104 -228 L -10 -228 L -104 -40 Z" fill="#FFFFFF" opacity={0.06} />
    </g>
  );
};

/** LD-13: the props sheet. Each prop on its own lit plinth with a contact shadow; labels say what it's for. */
export const PropsSheet: React.FC = () => {
  const label = (x: number, y: number, name: string, note: string) => (
    <g>
      <text x={x} y={y} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={800} fontSize={30} fill={C.inkNavy}>{name}</text>
      <text x={x} y={y + 30} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={500} fontSize={20} fill={C.slate}>{note}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 80% at 40% 35%, ${mix(C.paperCream, '#FFFFFF', 0.4)} 0%, ${C.paperCream} 55%, ${mix(C.paperCream, C.logicAmber, 0.28)} 100%)`}}>
      <InkDefs />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <text x={64} y={84} fontFamily={TLB_FONT} fontWeight={800} fontSize={46} fill={C.inkNavy}>The Logic Behind · signature props</text>
        <text x={64} y={122} fontFamily={TLB_FONT} fontWeight={500} fontSize={24} fill={C.slate}>Drawn for the channel · ink outline, one shade, one highlight, contact shadow · they recur, so viewers learn them</text>
        {/* floor line */}
        <rect x={0} y={760} width={1920} height={320} fill={mix(C.paperCream, C.logicAmber, 0.18)} />
        <rect x={0} y={760} width={1920} height={6} fill={C.inkNavy} opacity={0.08} />

        <Fei x={330} y={800} d={520} turn={0.8} glint={1} />
        {label(330, 880, 'The stone (fei)', 'Yap · supply · risks · payoff')}

        <Notebook x={900} y={560} w={560} />
        {label(900, 880, 'The Notebook', "Bitcoin's shared record: pages = blocks")}

        <PricePhone x={1380} y={520} h={360} mood="up" tilt={-6} />
        <PricePhone x={1560} y={540} h={360} mood="flat" />
        <PricePhone x={1740} y={520} h={360} mood="down" tilt={6} />
        {label(1560, 880, 'The Price-Check phone', 'green → amber → red')}

        {/* hologram coin over a palm, small inset */}
        <g transform="translate(0 0)">
          <rect x={1440} y={150} width={420} height={118} rx={18} fill={C.deepInk} />
          <HoloCoin x={1510} y={209} r={44} beam={false} />
          <PriceTag x={1580} y={212} s={0.62} />
        </g>
        <text x={1650} y={294} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={700} fontSize={20} fill={C.slate}>hologram ₿ + price tag (hook, payoff)</text>
      </svg>
      <Finish vignette={0.14} />
    </AbsoluteFill>
  );
};
