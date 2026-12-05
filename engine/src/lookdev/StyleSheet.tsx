// Character style sheet: Host, Sam and Mia at their true proportions, their key expressions for the
// hook, the outline/material language and the palette. Approve this before anything is animated.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FOOT_Y, Host, HostLook, HostState} from '../character/Host';
import {ACT, HOST, MIA, SAM, st} from './cast';
import {C, Finish, INK, InkDefs, TLB_FONT} from './look';

/** A character drawn into a box of the parent SVG. scale = screen px per rig unit. */
export const Char: React.FC<{look: HostLook; state: HostState; x: number; footY: number; scale: number; ink?: string; flip?: boolean}> = ({look, state, x, footY, scale, ink = INK.L, flip}) => (
  <g transform={`translate(${x} ${footY}) scale(${flip ? -scale : scale} ${scale}) translate(-200 ${-FOOT_Y})`}>
    <Host look={look} state={state} ink={{filter: ink}} />
  </g>
);

/** Head-and-shoulders crop (for expression sheets). */
const Head: React.FC<{look: HostLook; state: HostState; x: number; y: number; size: number; label: string}> = ({look, state, x, y, size, label}) => {
  const kid = look.age === 'kid';
  const cy = kid ? 406 : 212;
  const r = kid ? 150 : 165;
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} rx={22} fill={C.snow} stroke={`${C.inkNavy}22`} strokeWidth={2} />
      <svg x={x} y={y} width={size} height={size} viewBox={`${200 - r} ${cy - r * 0.95} ${r * 2} ${r * 2}`}>
        <Host look={look} state={state} ink={{filter: INK.L}} />
      </svg>
      <text x={x + size / 2} y={y + size + 30} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={700} fontSize={22} fill={C.inkNavy}>{label}</text>
    </g>
  );
};

const Label: React.FC<{x: number; y: number; name: string; note: string}> = ({x, y, name, note}) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={800} fontSize={34} fill={C.inkNavy}>{name}</text>
    <text x={x} y={y + 30} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={500} fontSize={20} fill={C.slate}>{note}</text>
  </g>
);

export const CharacterSheet: React.FC = () => {
  const floor = 860;
  const s = 0.86; // px per rig unit: adult ≈ 575 px tall
  return (
    <AbsoluteFill style={{background: C.paperCream}}>
      <InkDefs />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        {/* drafting grid */}
        {Array.from({length: 40}, (_, i) => (
          <line key={`v${i}`} x1={i * 48} y1={0} x2={i * 48} y2={1080} stroke={C.inkNavy} strokeOpacity={0.045} strokeWidth={1} />
        ))}
        {Array.from({length: 23}, (_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 48} x2={1920} y2={i * 48} stroke={C.inkNavy} strokeOpacity={0.045} strokeWidth={1} />
        ))}
        <text x={64} y={84} fontFamily={TLB_FONT} fontWeight={800} fontSize={46} fill={C.inkNavy}>The Logic Behind · cast style sheet</text>
        <text x={64} y={122} fontFamily={TLB_FONT} fontWeight={500} fontSize={24} fill={C.slate}>True proportions on one floor line · ink outline, one form shadow, warm rim light (key light from the left)</text>

        {/* height guides */}
        {[0, 1, 2, 3].map((k) => (
          <line key={k} x1={70} x2={1040} y1={floor - k * 165} y2={floor - k * 165} stroke={C.inkNavy} strokeOpacity={k === 0 ? 0.5 : 0.12} strokeWidth={k === 0 ? 4 : 2} strokeDasharray={k === 0 ? undefined : '10 10'} />
        ))}
        <Char look={HOST} state={st(ACT.explain, 'happy')} x={290} footY={floor} scale={s} />
        <Char look={SAM} state={st(ACT.emptyHand, 'smug')} x={610} footY={floor} scale={s} />
        <Char look={MIA} state={st(ACT.crossed, 'deadpan')} x={880} footY={floor} scale={s} />
        <Label x={290} y={floor + 52} name="Host" note="the neighbor · narrator" />
        <Label x={610} y={floor + 52} name="Sam" note="overconfident · mischievous" />
        <Label x={880} y={floor + 52} name="Mia" note="calm · dry · sarcastic" />

        {/* expressions */}
        <text x={1110} y={200} fontFamily={TLB_FONT} fontWeight={800} fontSize={30} fill={C.inkNavy}>Expressions used in the hook</text>
        {[
          [SAM, [[ACT.braggart, 'proud', '"I\'m rich."'], [ACT.emptyHand, 'smug', 'empty hand'], [ACT.emptyHand, 'awkward', 'grin wobbles']]],
          [MIA, [[ACT.reading, 'deadpan', '"Cool. Show me."'], [{...ACT.reading, lookY: -1, lookX: 0.6}, 'deadpan', 'eyes slide up'], [{...ACT.crossed, headTilt: 9}, 'smug', 'tiny smug nod']]],
          [HOST, [[ACT.lean, 'smug', 'half smile'], [ACT.explain, 'curious', 'the question'], [ACT.explain, 'happy', 'warm']]],
        ].map(([look, cells], row) =>
          (cells as [typeof ACT.idle, HostState['expression'], string][]).map(([pose, ex, label], col) => (
            <Head key={`${row}-${col}`} look={look as HostLook} state={st(pose, ex)} x={1110 + col * 262} y={230 + row * 262} size={210} label={label} />
          )),
        )}

        {/* palette + material swatches */}
        {Object.entries(C).map(([k, v], i) => (
          <g key={k}>
            <rect x={70 + i * 92} y={1012} width={76} height={40} rx={8} fill={v} stroke={C.inkNavy} strokeWidth={3} />
          </g>
        ))}
        <text x={70} y={1000} fontFamily={TLB_FONT} fontWeight={700} fontSize={20} fill={C.slate}>Channel palette only</text>
      </svg>
      <Finish vignette={0.12} />
    </AbsoluteFill>
  );
};
