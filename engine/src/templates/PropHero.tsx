import React from 'react';
import {Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, palette} from '../brand/palette';
import {getProp} from '../assets/registry';
import {Caption} from './Caption';
import {accentFor, Bg, BG, Box} from './common';

/** Shared by the template and the camera, so camera targets match what is drawn. */
export const propHeroGeometry = (box: Box, hasCaption: boolean, vertical: boolean) => {
  const capH = hasCaption ? box.height * (vertical ? 0.2 : 0.22) : 0;
  const size = Math.min(box.width, box.height - capH) * 0.7;
  return {
    capH,
    size,
    prop: {x: box.left + box.width / 2, y: box.top + (box.height - capH) / 2},
    caption: {x: box.left + box.width / 2, y: box.top + box.height - capH / 2},
  };
};

export const PropHero: React.FC<{box: Box; bg: Bg; prop: string; caption?: string; label?: string; vertical: boolean; onSet: boolean}> = ({box, bg, prop, caption, label, vertical, onSet}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const asset = getProp(prop);
  const accent = accentFor(bg);
  const {capH, size} = propHeroGeometry(box, Boolean(caption), vertical);

  const pop = spring({frame, fps, config: {damping: 10, stiffness: 160}});
  const float = Math.sin(frame / 18) * size * 0.015;
  const tilt = Math.sin(frame / 26) * 2;
  const disc = spring({frame: frame - 2, fps, config: {damping: 18}});
  const tagIn = spring({frame: frame - 14, fps, config: {damping: 11, stiffness: 200}});
  const fontSize = Math.min(box.width * 0.055, 64);

  return (
    <div style={{position: 'absolute', ...box, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: box.height - capH, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {/* On a set the disc becomes a solid backdrop so the prop reads against the scenery. */}
        <div
          style={{
            position: 'absolute',
            width: size * 1.15,
            height: size * 1.15,
            borderRadius: '50%',
            background: onSet ? BG[bg] : accent,
            opacity: onSet ? 0.92 : 0.14,
            transform: `scale(${disc})`,
            boxShadow: onSet ? '0 14px 0 rgba(11,19,36,0.12)' : undefined,
          }}
        />
        <div style={{position: 'relative', width: size, height: size, transform: `translateY(${float}px) rotate(${tilt}deg) scale(${pop})`}}>
          <Img src={staticFile(asset.file)} style={{width: '100%', height: '100%'}} />
          {label && (
            <div
              style={{
                position: 'absolute',
                right: -size * 0.08,
                top: size * 0.02,
                padding: `${fontSize * 0.15}px ${fontSize * 0.4}px`,
                borderRadius: fontSize,
                background: palette.signalCoral,
                color: palette.snow,
                fontWeight: 800,
                fontSize: fontSize * 0.55,
                letterSpacing: 2,
                transform: `scale(${tagIn}) rotate(6deg)`,
              }}
            >
              {label}
            </div>
          )}
        </div>
      </div>
      {caption && <Caption text={caption} left={0} top={box.height - capH} width={box.width} height={capH} bg={bg} onSet={onSet} fontSize={fontSize} />}
    </div>
  );
};
