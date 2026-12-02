// Organic, vector-native transitions in the brand palette: wave, drop, swoosh, blob.
// Each is a @remotion/transitions presentation: the entering scene is revealed
// through an animated clip shape, led by a coloured "liquid" edge.
import React from 'react';
import {AbsoluteFill, Easing, useVideoConfig} from 'remotion';
import type {TransitionPresentation, TransitionPresentationComponentProps} from '@remotion/transitions';
import {palette} from '../brand/palette';

type Props = {color: string};
type PresProps = TransitionPresentationComponentProps<Props>;

const ease = Easing.inOut(Easing.cubic);

const Wave: React.FC<PresProps> = ({children, presentationDirection, presentationProgress, passedProps}) => {
  const {width: W, height: H} = useVideoConfig();
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = ease(presentationProgress);
  const amp = H * 0.035;
  const edge = (level: number, phase: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 48; i++) {
      const x = (W * i) / 48;
      pts.push(`L ${x.toFixed(1)} ${(level + amp * Math.sin((x / W) * Math.PI * 3 + phase)).toFixed(1)}`);
    }
    return `M 0 ${H} ${pts.join(' ')} L ${W} ${H} Z`;
  };
  const lead = H * (1.12 - p * 1.42);
  const phase = presentationProgress * 9;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <path d={edge(lead, phase)} fill={palette.snow} opacity={0.55} />
        <path d={edge(lead + H * 0.06, phase + 1.1)} fill={passedProps.color} />
      </svg>
      <AbsoluteFill style={{clipPath: `path("${edge(lead + H * 0.13, phase + 2.2)}")`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const Drop: React.FC<PresProps> = ({children, presentationDirection, presentationProgress, passedProps}) => {
  const {width: W, height: H} = useVideoConfig();
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const ox = W / 2;
  const oy = H / 2;
  const diag = Math.hypot(W, H) / 2;
  // First 20%: a drop falls in. Then it splashes open with ripple rings.
  const fall = Math.min(1, presentationProgress / 0.2);
  const open = ease(Math.max(0, (presentationProgress - 0.2) / 0.8));
  const R = open * diag * 1.05;
  const ringBase = Math.min(W, H) * 0.05;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {open === 0 && <ellipse cx={ox} cy={-40 + (oy + 40) * Easing.in(Easing.quad)(fall)} rx={ringBase * 0.5} ry={ringBase * 0.7} fill={passedProps.color} />}
        {open > 0 && <circle cx={ox} cy={oy} r={R + ringBase * 0.8} fill={passedProps.color} />}
        {open > 0 &&
          [1, 2, 3].map((k) => (
            <circle key={k} cx={ox} cy={oy} r={R + ringBase * (0.8 + k * 0.9)} fill="none" stroke={passedProps.color} strokeWidth={ringBase * 0.22} opacity={(1 - open) * (1 - k * 0.25)} />
          ))}
      </svg>
      <AbsoluteFill style={{clipPath: `circle(${R}px at ${ox}px ${oy}px)`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const Swoosh: React.FC<PresProps> = ({children, presentationDirection, presentationProgress, passedProps}) => {
  const {width: W, height: H} = useVideoConfig();
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = ease(presentationProgress);
  // A curved band sweeps across; the cut happens while it covers the screen.
  const band = (x: number, w: number) => {
    const bulge = W * 0.12;
    return `M ${x} ${-H * 0.2} Q ${x + bulge} ${H / 2} ${x} ${H * 1.2} L ${x + w} ${H * 1.2} Q ${x + w + bulge} ${H / 2} ${x + w} ${-H * 0.2} Z`;
  };
  const w = W * 1.45;
  const x = -w - W * 0.15 + p * (w + W * 1.3);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: presentationProgress >= 0.5 ? 1 : 0}}>{children}</AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <path d={band(x - W * 0.08, w)} fill={palette.snow} opacity={0.6} />
        <path d={band(x, w)} fill={passedProps.color} />
      </svg>
    </AbsoluteFill>
  );
};

const Blob: React.FC<PresProps> = ({children, presentationDirection, presentationProgress, passedProps}) => {
  const {width: W, height: H} = useVideoConfig();
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = ease(presentationProgress);
  const ox = W * 0.62;
  const oy = H * 0.55;
  const diag = Math.hypot(W, H);
  const shape = (R: number, phase: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const r = R * (1 + 0.08 * Math.sin(5 * a + phase) + 0.05 * Math.sin(3 * a - phase * 0.7));
      pts.push(`${i ? 'L' : 'M'} ${(ox + r * Math.cos(a)).toFixed(1)} ${(oy + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(' ') + ' Z';
  };
  const R = p * diag * 0.95;
  const phase = presentationProgress * 7;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <path d={shape(R * 1.12 + 30, phase)} fill={passedProps.color} />
      </svg>
      <AbsoluteFill style={{clipPath: `path("${shape(R, phase + 0.8)}")`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const make =
  (component: React.FC<PresProps>) =>
  (props: Props): TransitionPresentation<Props> => ({component, props});

export const wave = make(Wave);
export const drop = make(Drop);
export const swoosh = make(Swoosh);
export const blob = make(Blob);
