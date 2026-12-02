import React from 'react';
import {AbsoluteFill} from 'remotion';

/** Final look: dark vignette at the edges, plus a warm light wash (e.g. sunset). Sits above the scene, below captions. */
export const Grade: React.FC<{vignette?: number; warm?: string; warmOpacity?: number}> = ({vignette = 0.5, warm = '#ff9a4a', warmOpacity = 0.14}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <AbsoluteFill style={{background: warm, opacity: warmOpacity, mixBlendMode: 'soft-light'}} />
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 58%, rgba(0,0,0,0) 52%, rgba(6,10,28,${vignette}) 100%)`}} />
  </AbsoluteFill>
);
