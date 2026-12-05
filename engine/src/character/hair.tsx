import React from 'react';

export type HairStyle = 'bald' | 'short' | 'sidePart' | 'curly' | 'long' | 'bun' | 'spiky' | 'mop';

type Geo = {cx: number; cy: number; rx: number; ry: number};
type Layers = {back?: React.ReactNode; front?: React.ReactNode};

const rad = (deg: number) => (deg * Math.PI) / 180;

/** A cap of hair over the skull, with a swept (side) or centre-parted hairline. */
const domePath = ({cx, cy, rx, ry}: Geo, extra: number, part: 'side' | 'center' = 'side') => {
  const top = ry + extra;
  const k = (top * 4) / 3; // cubic control height that puts the apex at `top`
  const yb = cy - ry * 0.05; // temples
  const xl = cx - rx - extra * 0.6;
  const xr = cx + rx + extra * 0.6;
  const hairline =
    part === 'side'
      ? `Q ${cx + rx * 0.5} ${cy - ry * 0.78} ${cx - rx * 0.1} ${cy - ry * 0.56} ` +
        `Q ${cx - rx * 0.7} ${cy - ry * 0.55} ${cx - rx + 6} ${yb + 4}`
      : `Q ${cx + rx * 0.45} ${cy - ry * 0.5} ${cx} ${cy - ry * 0.66} ` +
        `Q ${cx - rx * 0.45} ${cy - ry * 0.5} ${cx - rx + 6} ${yb + 4}`;
  return `M ${xl} ${yb} C ${xl} ${yb - k} ${xr} ${yb - k} ${xr} ${yb} L ${cx + rx - 8} ${yb} ${hairline} Z`;
};

const mirrorAbout = (cx: number) => `translate(${2 * cx} 0) scale(-1 1)`;

/** `pop` (mop only): 1 = full overgrown mop; small values squash it flat (e.g. under a cap) so it can spring up. */
export const hairLayers = (style: HairStyle, g: Geo, color: string, pop = 1): Layers => {
  const {cx, cy, rx, ry} = g;
  switch (style) {
    case 'mop': {
      // An overgrown, uncombed mop: big lumpy tufts all round the top, a few strands flicking out.
      const k = Math.max(0.05, pop);
      const tufts: [number, number, number][] = [];
      for (let a = 172; a <= 368; a += 15) {
        const grow = (18 + ((a * 7) % 23)) * k;
        tufts.push([cx + (rx + 6 * k + grow * 0.6) * Math.cos(rad(a)), cy - ry * 0.12 + (ry + 6 * k + grow) * Math.sin(rad(a)), (12 + 18 * k) + ((a * 3) % 11) * k]);
      }
      for (let a = 205; a <= 335; a += 26) tufts.push([cx + rx * 0.55 * Math.cos(rad(a)), cy - ry * 0.15 + (ry * 0.8 + 30 * k) * Math.sin(rad(a)), 14 + 20 * k]);
      const flick = (a: number, len: number) => {
        const x0 = cx + (rx + 10) * Math.cos(rad(a)), y0 = cy - ry * 0.1 + (ry + 20 * k) * Math.sin(rad(a));
        const x1 = cx + (rx + 10 + len * k) * Math.cos(rad(a + 8)), y1 = cy - ry * 0.1 + (ry + 20 * k + len * k) * Math.sin(rad(a + 8));
        return `M ${x0 - 9} ${y0} Q ${(x0 + x1) / 2} ${(y0 + y1) / 2 - 18} ${x1} ${y1} Q ${(x0 + x1) / 2 + 4} ${(y0 + y1) / 2 - 4} ${x0 + 9} ${y0} Z`;
      };
      return {
        back: <ellipse cx={cx} cy={cy - ry * 0.05} rx={rx + 22 * k} ry={ry * (0.35 + 0.4 * k)} fill={color} />,
        front: (
          <g fill={color}>
            <path d={domePath(g, 10)} />
            {tufts.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
            {k > 0.5 && <path d={[flick(200, 70), flick(250, 60), flick(300, 80), flick(338, 55)].join(' ')} />}
          </g>
        ),
      };
    }
    case 'bald':
      return {
        front: (
          <ellipse
            cx={cx - rx * 0.35}
            cy={cy - ry * 0.62}
            rx={rx * 0.24}
            ry={ry * 0.1}
            fill="#fff"
            opacity={0.3}
            transform={`rotate(-28 ${cx - rx * 0.35} ${cy - ry * 0.62})`}
          />
        ),
      };
    case 'short':
      return {front: <path d={domePath(g, 10)} fill={color} />};
    case 'sidePart':
      return {
        front: (
          <g transform={mirrorAbout(cx)}>
            <path d={domePath(g, 18)} fill={color} />
          </g>
        ),
      };
    case 'curly': {
      const blobs: [number, number, number][] = [];
      for (let a = 186; a <= 354; a += 14) {
        blobs.push([cx + (rx + 4) * Math.cos(rad(a)), cy - ry * 0.05 + (ry + 8) * Math.sin(rad(a)), 22]);
      }
      for (let a = 210; a <= 330; a += 24) {
        blobs.push([cx + rx * 0.6 * Math.cos(rad(a)), cy - ry * 0.1 + ry * 0.75 * Math.sin(rad(a)), 24]);
      }
      return {
        front: (
          <g fill={color}>
            <path d={domePath(g, 4)} />
            {blobs.map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} />
            ))}
          </g>
        ),
      };
    }
    case 'long':
      return {
        back: <rect x={cx - rx - 16} y={cy - ry * 0.7} width={2 * rx + 32} height={ry * 1.8} rx={rx * 0.6} fill={color} />,
        front: <path d={domePath(g, 12, 'center')} fill={color} />,
      };
    case 'bun':
      return {
        front: (
          <g fill={color}>
            <circle cx={cx} cy={cy - ry - 20} r={34} />
            <path d={domePath(g, 8, 'center')} />
          </g>
        ),
      };
    case 'spiky': {
      const spikes: string[] = [];
      for (let a = 196; a <= 344; a += 21) {
        const p = (deg: number, grow: number) =>
          `${cx + (rx + grow) * Math.cos(rad(deg))} ${cy + (ry + grow) * Math.sin(rad(deg))}`;
        spikes.push(`M ${p(a - 11, 4)} L ${p(a, 38)} L ${p(a + 11, 4)} Z`);
      }
      return {
        front: (
          <g fill={color}>
            <path d={domePath(g, 8)} />
            <path d={spikes.join(' ')} />
          </g>
        ),
      };
    }
  }
};
