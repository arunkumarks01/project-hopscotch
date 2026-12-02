import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, palette} from '../brand/palette';
import {AnimatedHost} from '../character/AnimatedHost';
import {HostLook} from '../character/Host';
import {MAIN_HOST} from './cast';

/** Same person, different looks — the "change the dress per video" requirement. */
const LOOKS: {look: HostLook; label: string}[] = [
  {look: MAIN_HOST, label: 'sweater'},
  {look: {...MAIN_HOST, outfit: 'suit'}, label: 'suit'},
  {look: {...MAIN_HOST, outfit: 'labcoat', glasses: 'square'}, label: 'lab coat + square glasses'},
  {look: {...MAIN_HOST, outfit: 'hoodie', glasses: 'none'}, label: 'hoodie, no glasses'},
  {look: {...MAIN_HOST, outfit: 'tshirt', hair: 'curly'}, label: 't-shirt + curly hair'},
  {look: {...MAIN_HOST, outfit: 'suit', hair: 'bald', facialHair: 'beard'}, label: 'suit + bald + beard'},
  {look: {...MAIN_HOST, outfit: 'sweater', hair: 'spiky', facialHair: 'stubble'}, label: 'spiky + stubble'},
  {look: MAIN_HOST, label: 'back to default'},
];
const HOLD = 30;

export const OutfitSwap: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const idx = Math.min(LOOKS.length - 1, Math.floor(frame / HOLD));
  const local = frame - idx * HOLD;
  const pop = spring({frame: local, fps, config: {damping: 9, stiffness: 220}});
  const scale = idx === 0 ? 1 : 0.9 + 0.1 * pop;
  const ring = interpolate(local, [0, 14], [60, 520], {extrapolateRight: 'clamp'});
  const ringOpacity = idx === 0 ? 0 : interpolate(local, [0, 14], [0.7, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: palette.paperCream, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 80, top: 52}}>
        <div style={{fontSize: 22, letterSpacing: 6, color: palette.slate, fontWeight: 700}}>THE LOGIC BEHIND</div>
        <div style={{fontSize: 44, color: palette.deepInk, fontWeight: 800, marginTop: 4}}>Outfit &amp; hair swap — one prop change each</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 960 - ring,
          top: 560 - ring,
          width: ring * 2,
          height: ring * 2,
          borderRadius: '50%',
          border: `14px solid ${palette.logicAmber}`,
          opacity: ringOpacity,
        }}
      />
      <div style={{position: 'absolute', left: 0, right: 0, top: 160, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${scale})`, transformOrigin: '50% 100%'}}>
          <AnimatedHost look={LOOKS[idx].look} cues={[{at: 0, pose: 'present', expression: 'happy'}]} height={820} seed={4} />
        </div>
      </div>
      <div style={{position: 'absolute', right: 120, bottom: 120, fontSize: 40, fontWeight: 700, color: palette.inkNavy}}>
        <span style={{color: palette.signalCoral}}>{String(idx + 1).padStart(2, '0')}</span> {LOOKS[idx].label}
      </div>
    </AbsoluteFill>
  );
};

export const OUTFIT_SWAP_FRAMES = LOOKS.length * HOLD;
