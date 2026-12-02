import React from 'react';
import {AbsoluteFill, getRemotionEnvironment, useVideoConfig} from 'remotion';
import {VERTICAL_SAFE} from './common';

/** Shows the 9:16 platform-UI zones in Remotion Studio only. Never rendered into the video. */
export const SafeZoneGuide: React.FC = () => {
  const {width: W, height: H} = useVideoConfig();
  if (!getRemotionEnvironment().isStudio || H <= W) return null;
  const s = VERTICAL_SAFE;
  const zone: React.CSSProperties = {position: 'absolute', background: 'rgba(228,87,46,0.25)', pointerEvents: 'none'};
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{...zone, left: 0, right: 0, top: 0, height: H * s.top}} />
      <div style={{...zone, left: 0, right: 0, top: H * s.bottom, bottom: 0}} />
      <div style={{...zone, left: W * s.right, right: 0, top: H * s.top, height: H * (s.bottom - s.top)}} />
      <div style={{position: 'absolute', left: 20, top: H * s.bottom + 16, color: '#fff', font: '600 28px sans-serif'}}>platform UI zone (captions, buttons)</div>
    </AbsoluteFill>
  );
};
