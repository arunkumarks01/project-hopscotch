// Lip-sync sheet: the 9 mouth shapes (Flex Wars model) on Host, Sam and Mia.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Host, HostLook} from '../character/Host';
import {Viseme, VISEME_INFO} from '../character/visemes';
import {ACT, HOST, MIA, SAM, st} from './cast';
import {C, Finish, INK, InkDefs, TLB_FONT} from './look';

const ORDER: Viseme[] = ['X', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export const MouthSheet: React.FC = () => (
  <AbsoluteFill style={{background: C.paperCream}}>
    <InkDefs />
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <text x={64} y={84} fontFamily={TLB_FONT} fontWeight={800} fontSize={46} fill={C.inkNavy}>Lip-sync · the 9 mouth shapes (same model as Flex Wars)</text>
      <text x={64} y={122} fontFamily={TLB_FONT} fontWeight={500} fontSize={24} fill={C.slate}>Timed from each word's real start and end in voice/timeline.json · "rest" keeps the expression's own mouth</text>
      {([[HOST, 'Host'], [SAM, 'Sam'], [MIA, 'Mia']] as [HostLook, string][]).map(([look, name], row) => {
        const kid = look.age === 'kid';
        const cy = kid ? 406 : 212;
        const r = kid ? 120 : 132;
        return (
          <g key={name}>
            <text x={64} y={260 + row * 280} fontFamily={TLB_FONT} fontWeight={800} fontSize={32} fill={C.inkNavy}>{name}</text>
            {ORDER.map((v, i) => (
              <g key={v}>
                <rect x={200 + i * 190} y={170 + row * 280} width={172} height={172} rx={18} fill={C.snow} stroke={`${C.inkNavy}22`} strokeWidth={2} />
                <svg x={200 + i * 190} y={170 + row * 280} width={172} height={172} viewBox={`${200 - r} ${cy - r * 0.7} ${r * 2} ${r * 2}`}>
                  <Host look={look} state={st(ACT.idle, row === 2 ? 'deadpan' : row === 1 ? 'happy' : 'neutral', {viseme: v})} ink={{filter: INK.L}} />
                </svg>
                {row === 0 && (
                  <text x={286 + i * 190} y={160} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={800} fontSize={26} fill={C.inkNavy}>{v}</text>
                )}
                {row === 2 && (
                  <text x={286 + i * 190} y={1000} textAnchor="middle" fontFamily={TLB_FONT} fontWeight={600} fontSize={17} fill={C.slate}>{VISEME_INFO[v]}</text>
                )}
              </g>
            ))}
          </g>
        );
      })}
    </svg>
    <Finish vignette={0.1} />
  </AbsoluteFill>
);
