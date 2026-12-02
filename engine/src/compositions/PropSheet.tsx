import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FONT, palette} from '../brand/palette';
import manifest from '../../assets-src/manifest.json';

/** Dev sheet: every prop, original (small, left) vs palette-locked (right). */
export const PropSheet: React.FC = () => {
  const ids = Object.keys(manifest.props);
  return (
    <AbsoluteFill style={{background: palette.paperCream, fontFamily: FONT, padding: 40, display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: 12}}>
      {ids.map((id) => (
        <div key={id} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 6}}>
            <Img src={staticFile(`props-original/${id}.svg`)} style={{width: 56, height: 56, opacity: 0.9}} />
            <Img src={staticFile(`props/${id}.svg`)} style={{width: 110, height: 110}} />
          </div>
          <div style={{fontSize: 16, color: palette.slate, fontWeight: 600}}>{id}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
