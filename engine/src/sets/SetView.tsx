import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {CameraLayer, CameraState} from '../camera/Camera';
import {BG, Bg} from '../templates/common';
import {Mood, MoodCtx, MOODS, moodGround, moodSky} from './tropics';
import {LAYER_DEPTH, SET_GROUND, SET_SKY, SET_VIEWBOX, SetLayer, SetName, SETS} from './sets';

/** In 9:16 the 16:9 art is shown zoomed out (anchored to the floor) so whole signs and shopfronts fit. */
const VERTICAL_SET_ZOOM = 0.8;
/** ...and lifted so key scenery (dairy fridges, shop signs) sits above the host's head; plain floor fills below. */
const VERTICAL_SET_LIFT: Record<SetName, number> = {supermarket: 0.18, street: 0.25, kitchen: 0.2, office: 0.2, duskHills: 0.2, tropics: 0.05};

/** One set layer, drawn with bleed and cropped to cover any aspect ratio (bottom-anchored). */
const LayerSvg: React.FC<{name: SetName; layer: SetLayer; mood: Mood; ox: number; oy: number}> = ({name, layer, mood, ox, oy}) => {
  const {width: W, height: H} = useVideoConfig();
  const {x, y, w, h} = SET_VIEWBOX;
  const vertical = H > W;
  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      preserveAspectRatio="xMidYMax slice"
      style={{
        position: 'absolute',
        left: -W * 0.125,
        top: -H * 0.125,
        width: W * 1.25,
        height: H * 1.25,
        overflow: 'visible', // lets a zoomed-out camera see the art beyond the bleed
        transformOrigin: '50% 100%',
        transform: `translate(${-ox * W}px, ${oy * H}px)` + (vertical ? ` translateY(${-H * VERTICAL_SET_LIFT[name]}px) scale(${VERTICAL_SET_ZOOM})` : ''),
      }}
    >
      {/* Soft look: scenery keeps only a faint outline, so the (fully outlined) balls are what pops. */}
      {name === 'tropics' && <style>{'.soft [stroke]{stroke-opacity:0.2}'}</style>}
      <g className={name === 'tropics' ? 'soft' : undefined}>
        <MoodCtx.Provider value={mood}>{SETS[name][layer]}</MoodCtx.Provider>
      </g>
    </svg>
  );
};

/** Depth of field: the further the camera pushes in, the softer the far planes (rack-focus onto the actors). */
const dof = (cam: CameraState, k: number) => Math.max(0, cam.z - 1) * k;

/** Back + mid planes (behind the content and host), with an optional colour wash. */
export const SetBehind: React.FC<{name: SetName; cam: CameraState; dim: number; bg: Bg; mood?: Mood; ox?: number; oy?: number}> = ({name, cam, dim, bg, mood = 'day', ox = 0, oy = 0}) => {
  const tropics = name === 'tropics';
  // Far planes are always a little out of focus (more when the camera pushes in) and less saturated: atmospheric depth.
  const back = (tropics ? 2.4 : 0) + dof(cam, 7);
  const mid = (tropics ? 0.9 : 0) + dof(cam, 2.2);
  const backTone = tropics ? 'saturate(0.72) brightness(1.05) ' : '';
  const midTone = tropics ? 'saturate(0.86) ' : '';
  return (
    <>
      <AbsoluteFill style={{background: tropics ? moodSky(mood) : SET_SKY[name]}} />
      <AbsoluteFill style={{top: '70%', background: tropics ? moodGround(mood) : SET_GROUND[name]}} />
      <CameraLayer cam={cam} depth={LAYER_DEPTH.back}>
        <div style={{position: 'absolute', inset: 0, filter: `${backTone}blur(${back}px)`}}>
          <LayerSvg name={name} layer="back" mood={mood} ox={ox} oy={oy} />
        </div>
      </CameraLayer>
      {tropics && <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,0) 20%, ${MOODS[mood].low}66 55%, ${MOODS[mood].low}00 80%)`}} />}
      <CameraLayer cam={cam} depth={LAYER_DEPTH.mid}>
        <div style={{position: 'absolute', inset: 0, filter: `${midTone}blur(${mid}px)`}}>
          <LayerSvg name={name} layer="mid" mood={mood} ox={ox} oy={oy} />
        </div>
      </CameraLayer>
      {dim > 0 && <AbsoluteFill style={{background: BG[bg], opacity: dim}} />}
    </>
  );
};

/** Foreground plane (in front of the host) — frames the shot and sells depth. */
export const SetFront: React.FC<{name: SetName; cam: CameraState; mood?: Mood; ox?: number; oy?: number}> = ({name, cam, mood = 'day', ox = 0, oy = 0}) => (
  <CameraLayer cam={cam} depth={LAYER_DEPTH.front}>
    <div style={{position: 'absolute', inset: 0, filter: `blur(${(name === 'tropics' ? 3 : 0) + dof(cam, 5)}px)`}}>
      <LayerSvg name={name} layer="front" mood={mood} ox={ox} oy={oy} />
    </div>
  </CameraLayer>
);
