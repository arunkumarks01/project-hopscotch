import React from 'react';
import {hairColors, HairColor, palette, shade, SkinTone, skinTones} from '../brand/palette';
import {hairLayers, HairStyle} from './hair';
import {OUTFITS, OutfitName} from './outfits';
import {ArmPose, Hand, Pose} from './poses';

export type BodyType = 'slim' | 'regular' | 'broad';
export type HeadShape = 'round' | 'oval' | 'square';
export type FacialHair = 'none' | 'stubble' | 'mustache' | 'beard';
export type Glasses = 'none' | 'round' | 'square';
export type Expression = 'neutral' | 'happy' | 'curious' | 'surprised' | 'concerned';

/** Everything that makes one character different from another. */
export type HostLook = {
  body: BodyType;
  head: HeadShape;
  skin: SkinTone;
  hair: HairStyle;
  hairColor: HairColor;
  facialHair: FacialHair;
  glasses: Glasses;
  outfit: OutfitName;
};

/** Everything that changes frame to frame. */
export type HostState = {
  pose: Pose;
  expression: Expression;
  mouthOpen: number; // 0..1 (talking)
  blink: number; // 0..1
  breath: number; // -1..1
};

export const HOST_VIEWBOX = {x: -120, y: 10, w: 640, h: 810};

// Rig geometry (character-local units).
const CX = 200;
const HEAD_CY = 212;
const TORSO_TOP = 330;
const TORSO_BOTTOM = 560;
const UPPER = 112;
const FORE = 100;
const LEG = 230;

const BODY: Record<BodyType, {torsoW: number; limb: number}> = {
  slim: {torsoW: 128, limb: 28},
  regular: {torsoW: 150, limb: 32},
  broad: {torsoW: 182, limb: 38},
};
const HEAD: Record<HeadShape, {rx: number; ry: number}> = {
  round: {rx: 90, ry: 98},
  oval: {rx: 80, ry: 106},
  square: {rx: 88, ry: 100},
};
const MOUTH = '#3A1A1E';

/** Optional self-coloured outline (darker shade of each fill). Off by default: lines
 *  expose the capsule construction of the limbs. Arms separate from the body by
 *  tone instead — sleeves are drawn a shade darker than the torso (see outfits.tsx). */
const LINE = 0;
const outline = (fill: string) => (LINE > 0 ? {stroke: shade(fill, -0.32), strokeWidth: LINE} : {});

const torsoPath = (l: number, r: number, top: number, bottom: number) => {
  const rt = Math.min(48, (r - l) * 0.32);
  const rb = 14;
  return `M ${l} ${top + rt} Q ${l} ${top} ${l + rt} ${top} L ${r - rt} ${top} Q ${r} ${top} ${r} ${top + rt} L ${r} ${bottom - rb} Q ${r} ${bottom} ${r - rb} ${bottom} L ${l + rb} ${bottom} Q ${l} ${bottom} ${l} ${bottom - rb} Z`;
};

const HandShape: React.FC<{y: number; w: number; skin: string; hand: Hand; side: 1 | -1}> = ({y, w, skin, hand, side}) => {
  const r = w * 0.62;
  if (hand === 'point') {
    return (
      <g fill={skin} {...outline(skin)}>
        <rect x={-w * 0.16} y={y} width={w * 0.32} height={w * 1.25} rx={w * 0.16} />
        <circle cx={0} cy={y + w * 0.1} r={r} />
      </g>
    );
  }
  if (hand === 'open') {
    return (
      <g fill={skin} {...outline(skin)}>
        <ellipse cx={0} cy={y + w * 0.25} rx={r * 0.95} ry={r * 1.2} />
        <ellipse cx={-side * w * 0.55} cy={y} rx={w * 0.2} ry={w * 0.38} transform={`rotate(${side * 30} ${-side * w * 0.55} ${y})`} />
      </g>
    );
  }
  return <circle cx={0} cy={y + w * 0.1} r={r} fill={skin} {...outline(skin)} />;
};

const Arm: React.FC<{
  x: number;
  y: number;
  side: 1 | -1; // 1 = viewer-left arm, -1 = viewer-right arm
  pose: ArmPose;
  limb: number;
  skin: string;
  sleeve: string;
  longSleeve: boolean;
}> = ({x, y, side, pose, limb: w, skin, sleeve, longSleeve}) => {
  const capsule = (len: number, fill: string) => (
    <rect x={-w / 2} y={-w / 2} width={w} height={len + w} rx={w / 2} fill={fill} {...outline(fill)} />
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${pose.upper * side})`}>
      <g transform={`translate(0 ${UPPER}) rotate(${pose.fore * side})`}>
        {capsule(FORE, longSleeve ? sleeve : skin)}
        {longSleeve && <rect x={-w / 2 - 1} y={FORE - w * 0.62} width={w + 2} height={w * 0.42} rx={w * 0.2} fill={shade(sleeve, -0.18)} />}
        <HandShape y={FORE} w={w} skin={skin} hand={pose.hand} side={side} />
      </g>
      {longSleeve ? (
        capsule(UPPER, sleeve)
      ) : (
        <>
          {capsule(UPPER, skin)}
          <rect x={-w / 2 - 3} y={-w / 2 - 2} width={w + 6} height={UPPER * 0.55 + w / 2} rx={w / 2} fill={sleeve} {...outline(sleeve)} />
        </>
      )}
    </g>
  );
};

const Face: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  look: HostLook;
  state: HostState;
}> = ({cx, cy, rx, ry, look, state}) => {
  const skin = skinTones[look.skin];
  const hair = hairColors[look.hairColor];
  const {expression, blink, mouthOpen, pose} = state;
  const ey = cy + ry * 0.1;
  const ex = rx * 0.36;
  const px = pose.lookX * 5;
  const py = pose.lookY * 4;
  const browColor = look.hair === 'bald' ? shade(skin, -0.5) : shade(hair, -0.1);
  const brow = {
    neutral: {lift: 0, l: 0, r: 0, curious: 0},
    happy: {lift: -5, l: -4, r: 4, curious: 0},
    curious: {lift: 0, l: 0, r: -6, curious: -10},
    surprised: {lift: -12, l: -6, r: 6, curious: 0},
    concerned: {lift: -3, l: -14, r: 14, curious: 0},
  }[expression];
  const by = cy - ry * 0.18 + brow.lift;
  const my = cy + ry * 0.62;

  let mouth: React.ReactNode;
  if (mouthOpen > 0.06) {
    const o = mouthOpen;
    mouth = (
      <g>
        <ellipse cx={cx} cy={my + 2} rx={14 + o * 4} ry={3 + o * 13} fill={MOUTH} />
        {o > 0.35 && <ellipse cx={cx} cy={my + 2 + o * 8} rx={8} ry={o * 4} fill={palette.signalCoral} opacity={0.8} />}
      </g>
    );
  } else if (expression === 'happy') {
    mouth = <path d={`M ${cx - 20} ${my - 2} Q ${cx} ${my + 24} ${cx + 20} ${my - 2} Z`} fill={MOUTH} />;
  } else if (expression === 'surprised') {
    mouth = <ellipse cx={cx} cy={my + 3} rx={8} ry={11} fill={MOUTH} />;
  } else {
    const d = {
      neutral: `M ${cx - 13} ${my + 1} Q ${cx} ${my + 8} ${cx + 13} ${my + 1}`,
      curious: `M ${cx - 12} ${my + 3} Q ${cx + 2} ${my + 9} ${cx + 15} ${my - 2}`,
      concerned: `M ${cx - 14} ${my + 7} Q ${cx} ${my - 3} ${cx + 14} ${my + 7}`,
    }[expression];
    mouth = <path d={d} stroke={MOUTH} strokeWidth={5} fill="none" strokeLinecap="round" />;
  }

  const eye = (x: number) => (
    <g transform={`translate(${px} ${py})`}>
      <ellipse cx={x} cy={ey} rx={8.5} ry={Math.max(1.2, 11 * (1 - blink))} fill={palette.deepInk} />
      {blink < 0.5 && <circle cx={x + 2.6} cy={ey - 3.6} r={2.8} fill="#fff" />}
    </g>
  );

  const fhColor = hair;
  // Crescent along the jaw: starts at the cheeks, wraps under the chin, inner edge sits below the mouth.
  const jaw = (start: number, depth: number, inner: number) =>
    `M ${cx - rx * 0.86} ${cy + ry * start} Q ${cx} ${cy + ry * depth} ${cx + rx * 0.86} ${cy + ry * start} Q ${cx} ${cy + ry * inner} ${cx - rx * 0.86} ${cy + ry * start} Z`;
  const showMustache = look.facialHair === 'mustache' || look.facialHair === 'beard';

  return (
    <g>
      {/* cheeks */}
      <circle cx={cx - rx * 0.56} cy={cy + ry * 0.4} r={13} fill={palette.signalCoral} opacity={0.16} />
      <circle cx={cx + rx * 0.56} cy={cy + ry * 0.4} r={13} fill={palette.signalCoral} opacity={0.16} />
      {/* facial hair sits under the mouth */}
      {look.facialHair === 'stubble' && <path d={jaw(0.3, 1.72, 0.95)} fill={fhColor} opacity={0.2} />}
      {look.facialHair === 'beard' && <path d={jaw(0.22, 2.0, 1.05)} fill={fhColor} />}
      {eye(cx - ex)}
      {eye(cx + ex)}
      <line x1={cx - ex - 13} y1={by} x2={cx - ex + 13} y2={by}stroke={browColor} strokeWidth={6} strokeLinecap="round" transform={`rotate(${brow.l} ${cx - ex} ${by})`} />
      <line x1={cx + ex - 13} y1={by + brow.curious} x2={cx + ex + 13} y2={by + brow.curious} stroke={browColor} strokeWidth={6} strokeLinecap="round" transform={`rotate(${brow.r} ${cx + ex} ${by + brow.curious})`} />
      <path d={`M ${cx - 6} ${cy + ry * 0.33} Q ${cx} ${cy + ry * 0.33 + 9} ${cx + 6} ${cy + ry * 0.33}`} stroke={shade(skin, -0.3)} strokeWidth={4} fill="none" strokeLinecap="round" />
      {showMustache && (
        <path
          d={`M ${cx} ${my - 9} Q ${cx - 14} ${my - 18} ${cx - 27} ${my - 4} Q ${cx - 14} ${my - 7} ${cx} ${my - 3} Q ${cx + 14} ${my - 7} ${cx + 27} ${my - 4} Q ${cx + 14} ${my - 18} ${cx} ${my - 9} Z`}
          fill={fhColor}
        />
      )}
      {mouth}
      {look.glasses !== 'none' && (
        <g stroke={palette.deepInk} strokeWidth={4.5} fill="#fff" fillOpacity={0.14}>
          {look.glasses === 'round' ? (
            <>
              <circle cx={cx - ex} cy={ey} r={21} />
              <circle cx={cx + ex} cy={ey} r={21} />
            </>
          ) : (
            <>
              <rect x={cx - ex - 23} y={ey - 17} width={46} height={34} rx={7} />
              <rect x={cx + ex - 23} y={ey - 17} width={46} height={34} rx={7} />
            </>
          )}
          <path d={`M ${cx - ex + 21} ${ey - 3} Q ${cx} ${ey - 10} ${cx + ex - 21} ${ey - 3}`} fill="none" />
          <line x1={cx - ex - 22} y1={ey - 4} x2={cx - rx + 2} y2={ey - 8} />
          <line x1={cx + ex + 22} y1={ey - 4} x2={cx + rx - 2} y2={ey - 8} />
        </g>
      )}
    </g>
  );
};

/** The host rig, drawn in character-local coordinates (see HOST_VIEWBOX). */
export const Host: React.FC<{look: HostLook; state: HostState}> = ({look, state}) => {
  const {pose, breath} = state;
  const body = BODY[look.body];
  const head = HEAD[look.head];
  const skin = skinTones[look.skin];
  const outfit = OUTFITS[look.outfit];
  const w = body.torsoW;
  const l = CX - w / 2;
  const r = CX + w / 2;
  const limb = body.limb;
  const legW = limb * 1.3;
  const footY = TORSO_BOTTOM - 10 + LEG;
  const shoulderInset = w / 2 - limb / 2 - 3;
  const shoulderY = TORSO_TOP + 26 - pose.shoulderLift;
  const breathY = breath * 2.5;

  const hairGeo =
    look.head === 'square'
      ? {cx: CX, cy: HEAD_CY, rx: head.rx + 10, ry: head.ry + 4}
      : {cx: CX, cy: HEAD_CY, rx: head.rx, ry: head.ry};
  const hair = hairLayers(look.hair, hairGeo, hairColors[look.hairColor]);
  const headTransform = `translate(0 ${-pose.shoulderLift * 0.35 - breath * 1.2}) rotate(${pose.headTilt} ${CX} ${HEAD_CY + head.ry})`;

  const leg = (side: 1 | -1) => {
    const hx = CX - side * w * 0.2;
    return (
      <g transform={`rotate(${side * 2.5} ${hx} ${TORSO_BOTTOM - 10})`}>
        <rect x={hx - legW / 2} y={TORSO_BOTTOM - 20} width={legW} height={LEG + 6} rx={legW / 2} fill={outfit.pants} {...outline(outfit.pants)} />
        <ellipse cx={hx - side * 12} cy={footY + 4} rx={legW * 0.95} ry={15} fill={outfit.shoes} />
        <rect x={hx - side * 12 - legW * 0.95} y={footY + 6} width={legW * 1.9} height={7} rx={3.5} fill={shade(outfit.shoes, outfit.shoes === palette.snow ? -0.2 : 0.25)} />
      </g>
    );
  };

  return (
    <g>
      <ellipse cx={CX} cy={footY + 16} rx={w * 0.95} ry={13} fill="#000" opacity={0.16} />
      {leg(1)}
      {leg(-1)}
      <rect x={l + 8} y={TORSO_BOTTOM - 40} width={w - 16} height={70} rx={20} fill={outfit.pants} />

      <g transform={`rotate(${pose.lean} ${CX} ${TORSO_BOTTOM}) translate(0 ${-breathY})`}>
        <g transform={headTransform}>{hair.back}</g>
        <rect x={CX - 18} y={HEAD_CY + head.ry * 0.6} width={36} height={TORSO_TOP + 14 - (HEAD_CY + head.ry * 0.6)} fill={shade(skin, -0.14)} />
        <path d={torsoPath(l, r, TORSO_TOP, TORSO_BOTTOM)} fill={outfit.torso} {...outline(outfit.torso)} />
        {outfit.detail({cx: CX, l, r, top: TORSO_TOP, bottom: TORSO_BOTTOM})}

        <g transform={headTransform}>
          <ellipse cx={CX - head.rx * 0.98} cy={HEAD_CY + head.ry * 0.15} rx={13} ry={19} fill={shade(skin, -0.06)} {...outline(skin)} />
          <ellipse cx={CX + head.rx * 0.98} cy={HEAD_CY + head.ry * 0.15} rx={13} ry={19} fill={shade(skin, -0.06)} {...outline(skin)} />
          {look.head === 'square' ? (
            <rect x={CX - head.rx} y={HEAD_CY - head.ry} width={head.rx * 2} height={head.ry * 2} rx={52} fill={skin} {...outline(skin)} />
          ) : (
            <ellipse cx={CX} cy={HEAD_CY} rx={head.rx} ry={head.ry} fill={skin} {...outline(skin)} />
          )}
          <Face cx={CX} cy={HEAD_CY} rx={head.rx} ry={head.ry} look={look} state={state} />
          {hair.front}
        </g>

        <Arm x={CX - shoulderInset} y={shoulderY} side={1} pose={pose.armL} limb={limb} skin={skin} sleeve={outfit.sleeve} longSleeve={outfit.longSleeve} />
        <Arm x={CX + shoulderInset} y={shoulderY} side={-1} pose={pose.armR} limb={limb} skin={skin} sleeve={outfit.sleeve} longSleeve={outfit.longSleeve} />
      </g>
    </g>
  );
};

/** Host wrapped in its own <svg>, sized by height. */
export const HostSvg: React.FC<{look: HostLook; state: HostState; height: number; style?: React.CSSProperties}> = ({look, state, height, style}) => {
  const {x, y, w, h} = HOST_VIEWBOX;
  return (
    <svg viewBox={`${x} ${y} ${w} ${h}`} height={height} width={(height * w) / h} style={{overflow: 'visible', ...style}}>
      <Host look={look} state={state} />
    </svg>
  );
};
