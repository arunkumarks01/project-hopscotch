// Situational backgrounds ("sets"), drawn in code in the brand palette.
// Each set has three parallax layers so the camera gets real depth:
//   back  (moves least)  ->  mid  ->  [content + host]  ->  front (moves most)
// Canvas: the frame is 0..1920 x 0..1080; everything bleeds 240/135 units
// beyond it so parallax and 9:16 crops never show an edge.
import React from 'react';
import {FONT, palette, shade} from '../brand/palette';
import {TropicsBack, TropicsFront, TropicsMid} from './tropics';

export type SetName = 'supermarket' | 'street' | 'kitchen' | 'office' | 'duskHills' | 'tropics';
export type SetLayer = 'back' | 'mid' | 'front';
export const SET_VIEWBOX = {x: -240, y: -135, w: 2400, h: 1350};
export const LAYER_DEPTH: Record<SetLayer, number> = {back: 0.35, mid: 0.7, front: 1.3};

const P = palette;
const tint = (c: string, a: number) => shade(c, a);

/** Small deterministic RNG so sets look hand-placed but render identically every time. */
const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const PRODUCT_COLORS = [P.signalCoral, P.logicAmber, P.insightTeal, P.snow, tint(P.inkNavy, 0.35), tint(P.signalCoral, 0.4), tint(P.logicAmber, -0.2), tint(P.insightTeal, 0.45), tint(P.slate, 0.3)];

// =========================================================================
// SUPERMARKET — one-point perspective aisle, dairy fridges at the very back.
// =========================================================================
const VP = {x: 960, y: 520};
const FAR_Z = 3.55; // depth of the back wall (near shelf edge is z = 1)
const SHELF_NEAR_X = 180; // left shelf near edge (right shelf mirrors)
const SHELF_TOP_NEAR = 60;
const FLOOR_NEAR = 1016;
const CEIL_NEAR = -330;

/** Project a point on the left wall plane (x = near edge at z=1) at depth z and near-height y. */
const proj = (xNear: number, yNear: number, z: number) => ({x: VP.x + (xNear - VP.x) / z, y: VP.y + (yNear - VP.y) / z});
const quad = (a: {x: number; y: number}, b: {x: number; y: number}, c: {x: number; y: number}, d: {x: number; y: number}) =>
  `M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y} L ${d.x} ${d.y} Z`;

const Shelf: React.FC<{side: 1 | -1; seed: number}> = ({side, seed}) => {
  const r = rng(seed);
  const xn = side === 1 ? SHELF_NEAR_X : 1920 - SHELF_NEAR_X;
  const rows = 5;
  const yAt = (f: number) => SHELF_TOP_NEAR + (FLOOR_NEAR - 40 - SHELF_TOP_NEAR) * f;
  const els: React.ReactNode[] = [];
  // back panel
  els.push(<path key="panel" d={quad(proj(xn, SHELF_TOP_NEAR, 1), proj(xn, SHELF_TOP_NEAR, FAR_Z), proj(xn, FLOOR_NEAR, FAR_Z), proj(xn, FLOOR_NEAR, 1))} fill={tint(P.slate, 0.62)} />);
  // kick plate
  els.push(<path key="kick" d={quad(proj(xn, FLOOR_NEAR - 40, 1), proj(xn, FLOOR_NEAR - 40, FAR_Z), proj(xn, FLOOR_NEAR, FAR_Z), proj(xn, FLOOR_NEAR, 1))} fill={tint(P.slate, 0.15)} />);
  for (let k = 0; k < rows; k++) {
    const top = yAt(k / rows);
    const bottom = yAt((k + 1) / rows);
    const rowH = bottom - top;
    // products, spaced evenly in real depth so they compress naturally
    let z = 1.0 + r() * 0.05;
    while (z < FAR_Z - 0.05) {
      const dz = 0.055 + r() * 0.06;
      const z2 = Math.min(FAR_Z, z + dz);
      if (r() > 0.12) {
        const h = rowH * (0.45 + r() * 0.4);
        const col = PRODUCT_COLORS[Math.floor(r() * PRODUCT_COLORS.length)];
        const pTop = bottom - 14 - h;
        els.push(<path key={`p${k}-${z}`} d={quad(proj(xn, pTop, z), proj(xn, pTop, z2), proj(xn, bottom - 14, z2), proj(xn, bottom - 14, z))} fill={col} />);
        const band = pTop + h * (0.35 + r() * 0.2);
        els.push(<path key={`b${k}-${z}`} d={quad(proj(xn, band, z), proj(xn, band, z2), proj(xn, band + h * 0.18, z2), proj(xn, band + h * 0.18, z))} fill={P.snow} opacity={0.55} />);
      }
      z = z2 + 0.012;
    }
    // shelf board + price strip
    els.push(<path key={`s${k}`} d={quad(proj(xn, bottom - 14, 1), proj(xn, bottom - 14, FAR_Z), proj(xn, bottom + 6, FAR_Z), proj(xn, bottom + 6, 1))} fill={tint(P.slate, 0.25)} />);
    els.push(<path key={`ps${k}`} d={quad(proj(xn, bottom - 4, 1), proj(xn, bottom - 4, FAR_Z), proj(xn, bottom + 6, FAR_Z), proj(xn, bottom + 6, 1))} fill={P.logicAmber} opacity={0.85} />);
  }
  // top cap
  els.push(<path key="cap" d={quad(proj(xn, SHELF_TOP_NEAR - 26, 1), proj(xn, SHELF_TOP_NEAR - 26, FAR_Z), proj(xn, SHELF_TOP_NEAR, FAR_Z), proj(xn, SHELF_TOP_NEAR, 1))} fill={tint(P.slate, 0.05)} />);
  return <g>{els}</g>;
};

const HangingSign: React.FC<{z: number; text: string; color: string}> = ({z, text, color}) => {
  const w = 560 / z;
  const h = 110 / z;
  const c = proj(960, CEIL_NEAR + 300, z);
  const ceil = proj(960, CEIL_NEAR, z);
  return (
    <g>
      <line x1={c.x - w * 0.35} y1={ceil.y} x2={c.x - w * 0.35} y2={c.y} stroke={tint(P.slate, 0.2)} strokeWidth={4 / z} />
      <line x1={c.x + w * 0.35} y1={ceil.y} x2={c.x + w * 0.35} y2={c.y} stroke={tint(P.slate, 0.2)} strokeWidth={4 / z} />
      <rect x={c.x - w / 2} y={c.y} width={w} height={h} rx={14 / z} fill={color} />
      <text x={c.x} y={c.y + h * 0.68} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58 / z} letterSpacing={6 / z} fill={P.snow}>
        {text}
      </text>
    </g>
  );
};

const supermarket: Record<SetLayer, React.ReactNode> = {
  back: (
    <g>
      <rect x={-240} y={-135} width={2400} height={1350} fill={tint(P.paperCream, -0.03)} />
      {/* ceiling */}
      <path d={quad({x: -240, y: -135}, {x: 2160, y: -135}, proj(1920 - SHELF_NEAR_X, CEIL_NEAR, FAR_Z), proj(SHELF_NEAR_X, CEIL_NEAR, FAR_Z))} fill={tint(P.paperCream, -0.07)} />
      {/* back wall with the dairy fridges */}
      {(() => {
        const tl = proj(SHELF_NEAR_X, CEIL_NEAR, FAR_Z);
        const br = proj(1920 - SHELF_NEAR_X, FLOOR_NEAR, FAR_Z);
        const w = br.x - tl.x;
        const fridgeTop = proj(SHELF_NEAR_X, 150, FAR_Z).y;
        return (
          <g>
            <rect x={tl.x} y={tl.y} width={w} height={br.y - tl.y} fill={tint(P.paperCream, -0.1)} />
            <rect x={tl.x + 10} y={fridgeTop - 58} width={w - 20} height={46} rx={8} fill={P.insightTeal} />
            <text x={960} y={fridgeTop - 24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} letterSpacing={8} fill={P.snow}>
              DAIRY
            </text>
            {[0, 1, 2, 3].map((i) => {
              const fw = (w - 30) / 4;
              const x = tl.x + 15 + i * fw;
              return (
                <g key={i}>
                  <rect x={x + 3} y={fridgeTop} width={fw - 6} height={br.y - fridgeTop - 6} rx={4} fill={tint(P.insightTeal, 0.62)} />
                  <rect x={x + 3} y={fridgeTop} width={fw - 6} height={br.y - fridgeTop - 6} rx={4} fill="none" stroke={tint(P.slate, 0.35)} strokeWidth={3} />
                  {[0.3, 0.55, 0.8].map((f) => (
                    <rect key={f} x={x + 10} y={fridgeTop + (br.y - fridgeTop) * f - 16} width={fw - 20} height={14} rx={3} fill={P.snow} opacity={0.9} />
                  ))}
                  <line x1={x + fw - 14} y1={fridgeTop + 30} x2={x + fw - 14} y2={fridgeTop + 90} stroke={tint(P.slate, 0.2)} strokeWidth={4} strokeLinecap="round" />
                </g>
              );
            })}
          </g>
        );
      })()}
      {/* floor with perspective tiles */}
      <path d={quad(proj(SHELF_NEAR_X, FLOOR_NEAR, FAR_Z), proj(1920 - SHELF_NEAR_X, FLOOR_NEAR, FAR_Z), proj(1920 - SHELF_NEAR_X, FLOOR_NEAR, 0.5), proj(SHELF_NEAR_X, FLOOR_NEAR, 0.5))} fill={tint(P.paperCream, -0.13)} />
      {Array.from({length: 13}, (_, i) => {
        const xn = SHELF_NEAR_X + ((1920 - 2 * SHELF_NEAR_X) * i) / 12;
        const a = proj(xn, FLOOR_NEAR, FAR_Z);
        const b = proj(xn, FLOOR_NEAR, 0.5);
        return <line key={`v${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={tint(P.paperCream, -0.2)} strokeWidth={2} />;
      })}
      {[0.55, 0.7, 0.85, 1, 1.25, 1.6, 2.1, 2.8].map((z) => {
        const a = proj(SHELF_NEAR_X, FLOOR_NEAR, z);
        const b = proj(1920 - SHELF_NEAR_X, FLOOR_NEAR, z);
        return <line key={`h${z}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={tint(P.paperCream, -0.2)} strokeWidth={2} />;
      })}
      {/* ceiling light panels */}
      {[0.75, 1.1, 1.6, 2.3, 3.1].map((z) => {
        const a = proj(860, CEIL_NEAR, z);
        const b = proj(1060, CEIL_NEAR, z);
        const c = proj(1060, CEIL_NEAR, z + 0.12);
        const d = proj(860, CEIL_NEAR, z + 0.12);
        return <path key={z} d={quad(a, b, c, d)} fill={P.snow} />;
      })}
      <ellipse cx={VP.x} cy={VP.y + 40} rx={520} ry={260} fill={P.snow} opacity={0.35} />
    </g>
  ),
  mid: (
    <g>
      <Shelf side={1} seed={7} />
      <Shelf side={-1} seed={19} />
      <HangingSign z={2.6} text="BREAD" color={P.logicAmber} />
      <HangingSign z={1.55} text="SNACKS" color={P.signalCoral} />
    </g>
  ),
  front: (
    <g>
      {[1, -1].map((side) => {
        const x = side === 1 ? -240 : 1920 + 10;
        const r = rng(side === 1 ? 3 : 5);
        return (
          <g key={side}>
            <rect x={x} y={-135} width={250} height={1350} fill={tint(P.slate, -0.1)} />
            {[120, 400, 680, 960].map((y) => (
              <g key={y}>
                <rect x={x} y={y} width={250} height={18} fill={tint(P.slate, -0.3)} />
                {[0, 1, 2].map((i) => (
                  <rect key={i} x={x + 14 + i * 78} y={y - 150 + r() * 40} width={64} height={150 - r() * 40} rx={6} fill={PRODUCT_COLORS[Math.floor(r() * PRODUCT_COLORS.length)]} opacity={0.9} />
                ))}
              </g>
            ))}
          </g>
        );
      })}
    </g>
  ),
};

// =========================================================================
// STREET — side view: sky, skyline, shopfronts (incl. the supermarket), lamp.
// =========================================================================
const building = (x: number, w: number, h: number, color: string, seed: number, ground = 860) => {
  const r = rng(seed);
  const top = ground - h;
  const cols = Math.max(2, Math.floor(w / 70));
  const rows = Math.max(2, Math.floor((h - 160) / 90));
  const win: React.ReactNode[] = [];
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++)
      win.push(
        <rect key={`${i}-${j}`} x={x + 24 + i * ((w - 48) / cols)} y={top + 40 + j * 90} width={(w - 48) / cols - 18} height={52} rx={4} fill={r() > 0.25 ? tint(P.inkNavy, 0.55) : P.logicAmber} opacity={0.9} />,
      );
  return (
    <g key={`bld${x}`}>
      <rect x={x} y={top} width={w} height={h} fill={color} />
      <rect x={x - 8} y={top - 16} width={w + 16} height={18} fill={shade(color, -0.15)} />
      {win}
    </g>
  );
};

const street: Record<SetLayer, React.ReactNode> = {
  back: (
    <g>
      <rect x={-240} y={-135} width={2400} height={1350} fill={tint(P.insightTeal, 0.72)} />
      <circle cx={1500} cy={170} r={95} fill={tint(P.logicAmber, 0.25)} />
      {[[-100, 120, 1], [520, 60, 0.8], [1150, 200, 1.1], [1850, 90, 0.9]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill={P.snow}>
          <ellipse cx={0} cy={30} rx={110} ry={34} />
          <circle cx={-30} cy={10} r={48} />
          <circle cx={35} cy={0} r={58} />
        </g>
      ))}
      {Array.from({length: 22}, (_, i) => {
        const r = rng(100 + i);
        const w = 90 + r() * 110;
        const h = 220 + r() * 360;
        return <rect key={i} x={-240 + i * 115} y={760 - h} width={w} height={h + 100} fill={tint(P.slate, 0.5 + r() * 0.12)} />;
      })}
    </g>
  ),
  mid: (
    <g>
      {building(-240, 380, 560, tint(P.logicAmber, 0.45), 1)}
      {building(160, 300, 680, tint(P.slate, 0.42), 2)}
      {/* the supermarket */}
      <rect x={480} y={420} width={820} height={440} fill={P.snow} />
      <rect x={470} y={404} width={840} height={22} fill={tint(P.slate, 0.2)} />
      <rect x={560} y={445} width={660} height={84} rx={12} fill={P.signalCoral} />
      <text x={890} y={503} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} letterSpacing={6} fill={P.snow}>
        SUPERMARKET
      </text>
      {Array.from({length: 12}, (_, i) => (
        <path key={i} d={`M ${500 + i * 65} 560 L ${565 + i * 65} 560 L ${565 + i * 65} 600 Q ${532 + i * 65} 630 ${500 + i * 65} 600 Z`} fill={i % 2 ? P.snow : P.signalCoral} />
      ))}
      <rect x={530} y={640} width={300} height={220} fill={tint(P.insightTeal, 0.55)} />
      <rect x={870} y={640} width={160} height={220} fill={tint(P.inkNavy, 0.45)} />
      <rect x={1060} y={640} width={220} height={220} fill={tint(P.insightTeal, 0.55)} />
      {/* loading bay on the side */}
      <rect x={1300} y={520} width={330} height={340} fill={tint(P.slate, 0.3)} />
      <rect x={1340} y={600} width={250} height={260} fill={tint(P.slate, 0.55)} />
      {Array.from({length: 8}, (_, i) => (
        <line key={i} x1={1340} y1={620 + i * 30} x2={1590} y2={620 + i * 30} stroke={tint(P.slate, 0.3)} strokeWidth={4} />
      ))}
      <rect x={1365} y={545} width={200} height={40} rx={6} fill={P.logicAmber} />
      <text x={1465} y={574} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={3} fill={P.deepInk}>
        LOADING BAY
      </text>
      {building(1640, 320, 620, tint(P.insightTeal, 0.4), 3)}
      {building(1960, 300, 500, tint(P.signalCoral, 0.5), 4)}
      {/* pavement + road */}
      <rect x={-240} y={860} width={2400} height={90} fill={tint(P.paperCream, -0.1)} />
      <rect x={-240} y={860} width={2400} height={10} fill={tint(P.slate, 0.3)} />
      <rect x={-240} y={950} width={2400} height={400} fill={tint(P.slate, -0.25)} />
      {Array.from({length: 14}, (_, i) => (
        <rect key={i} x={-200 + i * 180} y={1070} width={100} height={14} rx={7} fill={P.snow} opacity={0.8} />
      ))}
    </g>
  ),
  front: (
    <g>
      <rect x={1880} y={240} width={22} height={740} fill={P.deepInk} />
      <path d="M 1891 250 Q 1891 200 1840 200 L 1790 200" stroke={P.deepInk} strokeWidth={14} fill="none" />
      <ellipse cx={1780} cy={212} rx={46} ry={18} fill={P.logicAmber} />
      <rect x={-200} y={700} width={40} height={300} fill={tint(P.signalCoral, -0.45)} />
      <circle cx={-180} cy={620} r={150} fill={tint(P.insightTeal, -0.15)} />
      <circle cx={-60} cy={680} r={110} fill={P.insightTeal} />
    </g>
  ),
};

// =========================================================================
// KITCHEN — side view: window, cabinets, counter, fridge.
// =========================================================================
const kitchen: Record<SetLayer, React.ReactNode> = {
  back: (
    <g>
      <rect x={-240} y={-135} width={2400} height={1350} fill={tint(P.logicAmber, 0.78)} />
      <rect x={1180} y={170} width={460} height={380} rx={10} fill={P.snow} />
      <rect x={1205} y={195} width={410} height={330} fill={tint(P.insightTeal, 0.6)} />
      <circle cx={1520} cy={270} r={44} fill={tint(P.logicAmber, 0.2)} />
      <ellipse cx={1320} cy={330} rx={80} ry={26} fill={P.snow} />
      <rect x={1405} y={195} width={12} height={330} fill={P.snow} />
      <rect x={1205} y={355} width={410} height={12} fill={P.snow} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={160 + i * 230} y={120} width={215} height={260} rx={8} fill={tint(P.insightTeal, 0.35)} />
          <rect x={160 + i * 230 + 95} y={330} width={26} height={8} rx={4} fill={P.snow} />
        </g>
      ))}
      <rect x={1760} y={300} width={240} height={14} fill={tint(P.slate, 0.2)} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={1780 + i * 70} y={230} width={50} height={70} rx={10} fill={[P.signalCoral, P.logicAmber, P.insightTeal][i]} />
      ))}
    </g>
  ),
  mid: (
    <g>
      {/* fridge */}
      <rect x={-120} y={200} width={330} height={800} rx={22} fill={P.snow} />
      <rect x={-120} y={470} width={330} height={10} fill={tint(P.slate, 0.45)} />
      <rect x={170} y={300} width={14} height={120} rx={7} fill={tint(P.slate, 0.2)} />
      <rect x={170} y={540} width={14} height={160} rx={7} fill={tint(P.slate, 0.2)} />
      {/* counter */}
      <rect x={210} y={640} width={2000} height={40} fill={tint(P.slate, 0.15)} />
      <rect x={230} y={680} width={1960} height={320} fill={tint(P.insightTeal, 0.2)} />
      {Array.from({length: 7}, (_, i) => (
        <g key={i}>
          <rect x={250 + i * 280} y={700} width={260} height={280} rx={8} fill={tint(P.insightTeal, 0.35)} />
          <rect x={360 + i * 280} y={720} width={40} height={10} rx={5} fill={P.snow} />
        </g>
      ))}
      {/* kettle + fruit bowl */}
      <path d="M 1340 640 L 1350 560 Q 1390 530 1430 560 L 1440 640 Z" fill={P.signalCoral} />
      <rect x={1372} y={538} width={36} height={14} rx={7} fill={tint(P.signalCoral, -0.3)} />
      <ellipse cx={1660} cy={630} rx={90} ry={22} fill={P.logicAmber} />
      <circle cx={1630} cy={608} r={26} fill={P.signalCoral} />
      <circle cx={1680} cy={604} r={28} fill={tint(P.insightTeal, -0.1)} />
      {/* floor */}
      <rect x={-240} y={1000} width={2400} height={350} fill={tint(P.slate, 0.55)} />
      {Array.from({length: 16}, (_, i) => (
        <line key={i} x1={-240 + i * 160} y1={1000} x2={-240 + i * 160} y2={1215} stroke={tint(P.slate, 0.4)} strokeWidth={3} />
      ))}
    </g>
  ),
  front: (
    <g>
      <rect x={1950} y={860} width={170} height={200} rx={14} fill={P.signalCoral} />
      {[-50, 0, 50].map((dx, i) => (
        <ellipse key={i} cx={2035 + dx} cy={780 - Math.abs(dx) * 0.6} rx={42} ry={110} fill={tint(P.insightTeal, -0.2 + i * 0.1)} transform={`rotate(${dx * 0.5} ${2035 + dx} 860)`} />
      ))}
    </g>
  ),
};

// =========================================================================
// OFFICE — window with city, whiteboard with a chart, desk, plant.
// =========================================================================
const office: Record<SetLayer, React.ReactNode> = {
  back: (
    <g>
      <rect x={-240} y={-135} width={2400} height={1350} fill={tint(P.slate, 0.7)} />
      <rect x={1150} y={110} width={760} height={520} rx={10} fill={P.snow} />
      <rect x={1175} y={135} width={710} height={470} fill={tint(P.insightTeal, 0.6)} />
      {Array.from({length: 9}, (_, i) => {
        const r = rng(40 + i);
        const h = 120 + r() * 260;
        return <rect key={i} x={1180 + i * 80} y={605 - h} width={70} height={h} fill={tint(P.inkNavy, 0.35 + r() * 0.2)} />;
      })}
      <rect x={1520} y={135} width={14} height={470} fill={P.snow} />
      {/* whiteboard */}
      <rect x={560} y={180} width={500} height={330} rx={10} fill={P.snow} />
      <rect x={560} y={180} width={500} height={330} rx={10} fill="none" stroke={tint(P.slate, 0.25)} strokeWidth={8} />
      {[0.35, 0.55, 0.45, 0.8].map((v, i) => (
        <rect key={i} x={620 + i * 100} y={470 - v * 240} width={60} height={v * 240} rx={6} fill={i === 3 ? P.signalCoral : P.insightTeal} />
      ))}
      <rect x={-150} y={200} width={220} height={160} rx={8} fill={P.logicAmber} />
      <rect x={-130} y={220} width={180} height={120} fill={tint(P.logicAmber, 0.5)} />
    </g>
  ),
  mid: (
    <g>
      <rect x={-240} y={860} width={2400} height={490} fill={tint(P.slate, 0.35)} />
      <rect x={980} y={700} width={1000} height={34} rx={6} fill={tint(P.logicAmber, -0.35)} />
      <rect x={1010} y={734} width={26} height={250} fill={tint(P.logicAmber, -0.5)} />
      <rect x={1924} y={734} width={26} height={250} fill={tint(P.logicAmber, -0.5)} />
      <rect x={1300} y={500} width={340} height={210} rx={14} fill={P.deepInk} />
      <rect x={1316} y={516} width={308} height={170} rx={6} fill={tint(P.inkNavy, 0.3)} />
      <path d="M 1340 660 L 1410 620 L 1470 640 L 1540 570 L 1600 590" stroke={P.logicAmber} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={1455} y={700} width={30} height={10} fill={P.deepInk} />
      <rect x={1060} y={640} width={110} height={60} rx={6} fill={P.signalCoral} />
      <circle cx={1800} cy={600} r={18} fill={P.logicAmber} />
      <path d="M 1800 610 L 1760 700 M 1800 610 L 1840 690" stroke={P.deepInk} strokeWidth={10} strokeLinecap="round" />
    </g>
  ),
  front: (
    <g>
      <rect x={-200} y={880} width={180} height={220} rx={14} fill={P.insightTeal} />
      {[-60, -10, 40].map((dx, i) => (
        <ellipse key={i} cx={-110 + dx} cy={780} rx={46} ry={130} fill={tint(P.insightTeal, -0.3 + i * 0.12)} transform={`rotate(${dx * 0.4} ${-110 + dx} 880)`} />
      ))}
    </g>
  ),
};


// =========================================================================
// DUSK HILLS — painted landscape for Flex Wars: sunset sky, mountains, rolling hills, pines, grass blades.
// Ground (where balls stand) is the grass from y ≈ 860 down.
// =========================================================================
const duskHills: Record<SetLayer, React.ReactNode> = {
  back: (
    <g>
      <defs>
        <linearGradient id="dh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#35458c" />
          <stop offset="0.38" stopColor="#6f6fb4" />
          <stop offset="0.7" stopColor="#f09a5a" />
          <stop offset="1" stopColor="#ffd08a" />
        </linearGradient>
        <radialGradient id="dh-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.3" stopColor="#ffe08a" />
          <stop offset="0.62" stopColor="#ffa94a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dh-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc27a" stopOpacity="0" />
          <stop offset="1" stopColor="#ffc27a" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <rect x={-240} y={-135} width={2400} height={940} fill="url(#dh-sky)" />
      <circle cx={1420} cy={600} r={620} fill="url(#dh-sun)" opacity={0.55} />
      <circle cx={1420} cy={600} r={150} fill="#fff3c6" />
      {[[-120, 120, 520, 26], [520, 230, 380, 18], [900, 90, 560, 24], [1700, 200, 420, 20], [150, 330, 300, 14]].map(([x, y, w, h], i) => (
        <ellipse key={i} cx={x + w / 2} cy={y} rx={w / 2} ry={h} fill={i % 2 ? '#ffd3a1' : '#4a548f'} opacity={i % 2 ? 0.32 : 0.45} />
      ))}
      {/* far mountains, two ranges with haze between them */}
      <path d="M -240 690 L 60 520 L 220 610 L 470 430 L 700 600 L 900 520 L 1180 650 L 1500 470 L 1760 600 L 2000 500 L 2160 580 L 2160 820 L -240 820 Z" fill="#6a68a6" />
      <path d="M -240 760 L 130 640 L 360 720 L 640 590 L 900 710 L 1240 620 L 1560 720 L 1850 630 L 2160 720 L 2160 840 L -240 840 Z" fill="#4c4c8a" />
      <rect x={-240} y={560} width={2400} height={300} fill="url(#dh-haze)" />
    </g>
  ),
  mid: (
    <g>
      <defs>
        <linearGradient id="dh-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f7d47" />
          <stop offset="1" stopColor="#1f4d2c" />
        </linearGradient>
        <linearGradient id="dh-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c6234" />
          <stop offset="1" stopColor="#173a22" />
        </linearGradient>
      </defs>
      <path d="M -240 790 Q 260 700 720 760 T 1480 730 T 2160 770 L 2160 1215 L -240 1215 Z" fill="url(#dh-hill)" />
      <path d="M -240 790 Q 260 700 720 760 T 1480 730 T 2160 770" fill="none" stroke="#ffd38a" strokeWidth={5} opacity={0.5} />
      {/* pines along the ridge */}
      {(() => {
        const r = rng(77);
        return Array.from({length: 34}, (_, i) => {
          const x = -200 + i * 72 + r() * 40;
          const y = 760 + Math.sin(i * 0.55) * 18 - (i % 3) * 6;
          const h = 70 + r() * 70;
          return <path key={i} d={`M ${x} ${y} L ${x + 22} ${y - h} L ${x + 44} ${y} Z`} fill={i % 2 ? '#1a4326' : '#21532f'} />;
        });
      })()}
      <path d="M -240 870 Q 500 820 1100 860 T 2160 850 L 2160 1215 L -240 1215 Z" fill="url(#dh-field)" />
      <path d="M -240 870 Q 500 820 1100 860 T 2160 850" fill="none" stroke="#ffd38a" strokeWidth={4} opacity={0.35} />
    </g>
  ),
  front: (
    <g>
      <defs>
        <linearGradient id="dh-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c2415" stopOpacity="0" />
          <stop offset="1" stopColor="#0c2415" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <rect x={-240} y={1000} width={2400} height={215} fill="url(#dh-dark)" />
      {(() => {
        const r = rng(5);
        return Array.from({length: 170}, (_, i) => {
          const x = -240 + (i / 170) * 2400 + r() * 14;
          const h = 70 + r() * 150;
          const lean = (r() - 0.5) * 44;
          return <path key={i} d={`M ${x} 1215 Q ${x + lean * 0.5} ${1215 - h * 0.6} ${x + lean} ${1215 - h} Q ${x + lean + 6} ${1215 - h * 0.55} ${x + 14} 1215 Z`} fill={i % 3 === 0 ? '#12301c' : i % 3 === 1 ? '#0e2616' : '#1a4326'} />;
        });
      })()}
    </g>
  ),
};

const tropics: Record<SetLayer, React.ReactNode> = {back: <TropicsBack />, mid: <TropicsMid />, front: <TropicsFront />};

/** Flat colour shown above the art when a set is zoomed out (matches each set's top edge). */
export const SET_SKY: Record<SetName, string> = {
  supermarket: tint(P.paperCream, -0.07),
  street: tint(P.insightTeal, 0.72),
  kitchen: tint(P.logicAmber, 0.78),
  office: tint(P.slate, 0.7),
  duskHills: '#f09a5a',
  tropics: '#8fd4f5',
};

/** Flat floor colour used under a lifted set in 9:16. */
export const SET_GROUND: Record<SetName, string> = {
  supermarket: tint(P.paperCream, -0.13),
  street: tint(P.slate, -0.25),
  kitchen: tint(P.slate, 0.55),
  office: tint(P.slate, 0.35),
  duskHills: '#173a22',
  tropics: '#2f8444',
};

export const SETS: Record<SetName, Record<SetLayer, React.ReactNode>> = {supermarket, street, kitchen, office, duskHills, tropics};
