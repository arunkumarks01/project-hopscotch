import React, {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender} from 'remotion';
import {CountryballExpressionId, getExpression} from './expressions';
import {JellyParams, JellyState, jellyShape} from './jelly';
import {Binoculars, Hat, Held, HeldItem, Mustache, Wearable} from './wearables';

// Ported from vidforge's CountryBall.tsx. Ball geometry lives in the same 350x340 box the faces are drawn in.
export const BALL_BOX = {width: 350, height: 340, cx: 175, cy: 150, r: 80};
const INK = '#0a0d10';
const EYE_CENTRE_Y = 118;

/** Hold the render until the flag image has loaded (SVG <image> does not delay Remotion on its own). */
export const useImageReady = (href: string) => {
  const [handle] = useState(() => delayRender(`flag ${href}`));
  useEffect(() => {
    const img = new Image();
    img.onload = () => continueRender(handle);
    img.onerror = () => cancelRender(new Error(`Could not load flag image ${href}`));
    img.src = href;
  }, [handle, href]);
};

/** Countryballs have no mouth: everything below this line of the face art (the preset's mouth) is never drawn. */
const FACE_CLIP_BOTTOM = 163;

function FaceLayer({id, uid, blink}: {id: CountryballExpressionId; uid: string; blink: number}) {
  const html = getExpression(id).face;
  const sy = 1 - 0.92 * blink;
  return (
    <g clipPath={`url(#face-${uid})`}>
      {blink < 0.02 ? <g dangerouslySetInnerHTML={{__html: html}} /> : <g transform={`translate(0 ${EYE_CENTRE_Y * (1 - sy)}) scale(1 ${sy})`} dangerouslySetInnerHTML={{__html: html}} />}
    </g>
  );
}

export type FlagBallProps = {
  uid: string;
  flagHref: string;
  jelly: {params: JellyParams; state: JellyState; seed: string};
  mouthless: boolean;
  expression: CountryballExpressionId;
  turn: number;
  look: {x: number; y: number};
  blink: number;
  mouthOpen: number;
  wearable?: Wearable;
  held?: {item: HeldItem; side: 'left' | 'right'};
  faceItem?: 'none' | 'mustache';
  swing?: number; // degrees: lagging swing of costumes/props (from sway + lean)
};

/** One ball, drawn into the 350x340 box. Expression changes are hard cuts: a cross-fade of two faces over a flag reads as a ghost. */
export const FlagBall: React.FC<FlagBallProps> = ({uid, flagHref, jelly, expression, turn, look, blink, wearable = 'none', held = {item: 'none', side: 'right'}, faceItem = 'none', swing = 0}) => {
  useImageReady(flagHref);
  const {cx, cy, r} = BALL_BOX;
  const p = jelly.params;
  const fw = Math.pow(p.wx, 0.8) * p.face;
  const fh = Math.pow(p.wy, 0.7) * p.face;
  const faceTransform =
    `translate(${cx + turn * 36 * fw + look.x * 5 * p.gaze} ${cy + look.y * 4 * p.gaze + jelly.state.faceDy - (p.wy - 1) * r * 0.18}) ` +
    `scale(${(1 - 0.34 * Math.abs(turn)) * fw} ${fh}) translate(${-cx} ${-cy})`;
  const shape = jellyShape(p, jelly.state, jelly.seed, cx, cy, r);
  const bodyD = shape.d;
  const imgK = Math.max(1, p.wx, p.wy) * 1.05;

  return (
    <g>
      <defs>
        <clipPath id={`body-${uid}`}><path d={bodyD} /></clipPath>
        <clipPath id={`face-${uid}`}><rect x={0} y={0} width={BALL_BOX.width} height={FACE_CLIP_BOTTOM} /></clipPath>
        {p.rim !== 'none' && (
          <linearGradient id={`rim-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={p.rim} stopOpacity="0.95" />
            <stop offset="0.45" stopColor={p.rim} stopOpacity="0.25" />
            <stop offset="1" stopColor={p.rim} stopOpacity="0" />
          </linearGradient>
        )}
        <radialGradient id={`bounce-${uid}`} cx="0.5" cy="1.02" r="0.55">
          <stop offset="0" stopColor="#ffe2b0" stopOpacity="0.34" />
          <stop offset="1" stopColor="#ffe2b0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`spec-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`shade-${uid}`} cx="0.36" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="0.42" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.78" stopColor="#000000" stopOpacity="0.16" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.42" />
        </radialGradient>
      </defs>
      <path d={bodyD} fill="#ffffff" />
      <g clipPath={`url(#body-${uid})`}>
        <g transform={`translate(${turn * 20} 0)`}>
          <image href={flagHref} x={cx - 100 * imgK} y={cy - 100 * imgK} width={200 * imgK} height={200 * imgK} preserveAspectRatio="xMidYMid slice" />
        </g>
        <path d={bodyD} fill={`url(#shade-${uid})`} />
        <path d={bodyD} fill={`url(#bounce-${uid})`} />
        <ellipse cx={cx - 34 * p.wx} cy={cy - 38 * p.wy} rx={20 * p.wx} ry={11 * p.wy} fill={`url(#spec-${uid})`} transform={`rotate(-32 ${cx - 34 * p.wx} ${cy - 38 * p.wy})`} />
      </g>
      <path d={bodyD} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {p.rim !== 'none' && <path d={bodyD} fill="none" stroke={`url(#rim-${uid})`} strokeWidth={4} strokeLinejoin="round" transform={`translate(${cx} ${cy}) scale(0.965) translate(${-cx} ${-cy})`} />}
      <Held item={held.item} side={held.side} cx={cx} cy={cy} reach={(shape.right - shape.left) / 2 * 0.9} swing={swing} flagHref={flagHref} uid={uid} />
      <g transform={faceTransform}>
        <FaceLayer id={expression} uid={uid} blink={blink} />
        {faceItem === 'mustache' && <Mustache />}
        {held.item === 'binoculars' && <Binoculars cx={175} cy={150} />}
      </g>
      <Hat kind={wearable} cx={cx + turn * 10} topY={shape.top + 6} w={p.wx} swing={swing} lag={-jelly.state.faceDy * 0.5} uid={uid} />
    </g>
  );
};
