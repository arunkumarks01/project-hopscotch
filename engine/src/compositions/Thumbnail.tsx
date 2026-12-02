import React from 'react';
import {AbsoluteFill, Img, staticFile, useVideoConfig} from 'remotion';
import {getProp} from '../assets/registry';
import {FONT, palette} from '../brand/palette';
import {HostLook, HostSvg} from '../character/Host';
import {POSES, PoseName} from '../character/poses';
import {SetBehind} from '../sets/SetView';
import {SetName} from '../sets/sets';

export type ThumbnailProps = {
  headline: string; // 2-5 words; the bold line
  highlight?: string; // a word inside the headline to colour
  set: SetName;
  prop?: string;
  look: HostLook;
  pose: PoseName;
  expression: 'neutral' | 'happy' | 'curious' | 'surprised' | 'concerned';
  hostSide: 'left' | 'right';
};

/** A designed 1280x720 thumbnail: set + host + one big prop + a short punchy headline. */
export const Thumbnail: React.FC<ThumbnailProps> = ({headline, highlight, set, prop, look, pose, expression, hostSide}) => {
  const {width: W, height: H} = useVideoConfig();
  const hostLeft = hostSide === 'left';
  const words = headline.split(' ');
  // ~3 lines in the top-right; the prop gets the space below.
  const longest = Math.max(...words.map((w) => w.length));
  const size = Math.min(W * 0.072, (W * 0.5) / (Math.max(8, longest) * 0.7));
  const hostH = H * 1.02;

  return (
    <AbsoluteFill style={{background: palette.inkNavy, overflow: 'hidden', fontFamily: FONT}}>
      <SetBehind name={set} cam={{x: W / 2, y: H / 2, z: 1.05}} dim={0.12} bg="navy" />
      <div style={{position: 'absolute', [hostLeft ? 'left' : 'right']: -W * 0.03, bottom: -H * 0.02}}>
        <HostSvg look={look} height={hostH} state={{pose: POSES[pose], expression, mouthOpen: expression === 'surprised' ? 0.5 : 0, blink: 0, breath: 0}} style={{transform: hostLeft ? undefined : 'scaleX(-1)'}} />
      </div>
      {prop && (
        <div style={{position: 'absolute', [hostLeft ? 'right' : 'left']: W * 0.05, bottom: H * 0.04, width: H * 0.4, height: H * 0.4, transform: 'rotate(-7deg)', filter: 'drop-shadow(0 14px 0 rgba(11,19,36,0.25))'}}>
          <Img src={staticFile(getProp(prop).file)} style={{width: '100%', height: '100%'}} />
        </div>
      )}
      <div
        style={{
          position: 'absolute',
          [hostLeft ? 'right' : 'left']: W * 0.04,
          top: H * 0.06,
          maxWidth: W * 0.5,
          background: palette.inkNavy,
          borderRadius: size * 0.35,
          padding: `${size * 0.3}px ${size * 0.5}px`,
          boxShadow: '0 14px 0 rgba(0,0,0,0.25)',
          fontWeight: 900,
          fontSize: size,
          lineHeight: 1.02,
          color: palette.snow,
          textTransform: 'uppercase',
          letterSpacing: -1,
        }}
      >
        {words.map((w, i) => (
          <span key={i} style={{color: highlight && w.replace(/[^\w]/g, '').toLowerCase() === highlight.toLowerCase() ? palette.logicAmber : palette.snow}}>
            {w}{' '}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
