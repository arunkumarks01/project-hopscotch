import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT, palette} from '../brand/palette';
import {BallActor} from '../character/ball/BallActor';
import {BallCue} from '../character/ball/cues';
import {CB_PRESETS} from '../character/ball/expressions';
import {SetBehind, SetFront} from '../sets/SetView';
import {Backdrop} from '../templates/Backdrop';
import {Grade} from '../templates/Grade';

/** Dev sheet: every one of the 30 faces on the Italy ball. */
export const ExpressionSheet: React.FC = () => (
  <AbsoluteFill style={{background: palette.inkNavy, fontFamily: FONT}}>
    <Backdrop kind="shapes" bg="navy" />
    <div style={{position: 'absolute', left: 50, top: 24, color: palette.snow, fontSize: 28, fontWeight: 900, letterSpacing: 4}}>FLEX WARS — 30 ball faces</div>
    <div style={{position: 'absolute', left: 30, right: 30, top: 80, bottom: 10, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gridTemplateRows: 'repeat(5, 1fr)'}}>
      {CB_PRESETS.map((p, i) => (
        <div key={p.id} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 6}}>
          <BallActor flag={['it', 'gb-eng', 'ch', 'fr', 'jp', 'br'][i % 6]} size={118} mouthless={false} seed={p.id} cues={[{at: 0, do: 'expression', id: p.id}]} shadow />
          <div style={{color: palette.snow, fontSize: 15, fontWeight: 800, letterSpacing: 1, marginTop: 14}}>{p.label.toUpperCase()}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

const itaCues: BallCue[] = [
  {at: 0, do: 'expression', id: 'smug'},
  {at: 18, do: 'hop', height: 1.2, dur: 20},
  {at: 52, do: 'say', dur: 36},
  {at: 52, do: 'expression', id: 'angry'},
  {at: 96, do: 'move', dx: 0.42, dur: 26, style: 'lunge'},
  {at: 150, do: 'expression', id: 'smug'},
];
const engCues: BallCue[] = [
  {at: 0, do: 'expression', id: 'cool'},
  {at: 26, do: 'drop', from: 5, dur: 16},
  {at: 80, do: 'look', x: -1, y: 0},
  {at: 105, do: 'react', kind: 'hit', dur: 34, dir: 1},
  {at: 150, do: 'expression', id: 'bored'},
];
const chCues: BallCue[] = [
  {at: 0, do: 'expression', id: 'neutral'},
  {at: 0, do: 'look', x: -1, y: 0},
  {at: 120, do: 'react', kind: 'shock', dur: 22},
  {at: 150, do: 'move', dx: -1.6, dur: 40, style: 'hop'},
];

/** Dev clip for the physics: hops, a drop with landing wobble, a hit reaction, gaze, blinking, speech. */
export const BallPhysicsDemo: React.FC = () => (
  <AbsoluteFill style={{background: palette.inkNavy, fontFamily: FONT}}>
    <Backdrop kind="grid" bg="navy" />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end'}}>
      <BallActor flag="it" size={330} cues={itaCues} mouthless={false} />
      <BallActor flag="gb-eng" size={330} cues={engCues} />
      <BallActor flag="ch" size={330} cues={chCues} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 150, height: 14, background: 'rgba(255,255,255,0.12)'}} />
  </AbsoluteFill>
);

/** Quality bar test: painted scenery with depth, depth-of-field, costumes and held props that swing, warm light + vignette. */
export const BallQualityTest: React.FC = () => {
  const cam = {x: 960, y: 540, z: 1};
  const place = (cx: number, ground: number, size: number): React.CSSProperties => ({position: 'absolute', left: cx - size / 2, top: ground - size});
  return (
    <AbsoluteFill style={{background: '#1b2a3f'}}>
      <SetBehind name="duskHills" cam={cam} dim={0} bg="navy" />
      {/* background ball: smaller, higher up the hill, out of focus */}
      <div style={place(1730, 885, 150)}>
        <BallActor flag="ch" size={150} wearable="wizardHat" blur={5} glow="#ffb36b" cues={[{at: 0, do: 'expression', id: 'sleepy'}]} seed="bg1" />
      </div>
      <div style={place(190, 872, 120)}>
        <BallActor flag="fr" size={120} blur={6} glow="#ffb36b" cues={[{at: 0, do: 'expression', id: 'nervous'}]} seed="bg2" />
      </div>
      {/* the two main balls */}
      <div style={place(640, 990, 330)}>
        <BallActor flag="gb-eng" size={330} wearable="topHat" held={{item: 'trophy', side: 'right'}} glow="#ffb36b" cues={[{at: 0, do: 'expression', id: 'thinking'}, {at: 40, do: 'hop', height: 1.1, dur: 20}]} seed="en" />
      </div>
      <div style={place(1330, 990, 330)}>
        <BallActor flag="it" size={330} wearable="helmet" held={{item: 'sword', side: 'left'}} glow="#ffb36b" cues={[{at: 0, do: 'expression', id: 'angry'}, {at: 40, do: 'hop', height: 1.4, dur: 22}]} seed="it" />
      </div>
      <SetFront name="duskHills" cam={cam} />
      <Grade vignette={0.55} warm="#ff9a4a" warmOpacity={0.16} />
    </AbsoluteFill>
  );
};
