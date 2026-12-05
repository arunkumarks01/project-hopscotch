import React from 'react';
import {hairColors, HairColor, palette, shade, SkinTone, skinTones} from '../brand/palette';
import {hairLayers, HairStyle} from './hair';
import {OUTFITS, OutfitName} from './outfits';
import {ArmPose, Hand, Pose} from './poses';
import {Viseme, VisemeMouth} from './visemes';

export type BodyType = 'slim' | 'regular' | 'broad';
export type HeadShape = 'round' | 'oval' | 'square';
export type FacialHair = 'none' | 'stubble' | 'mustache' | 'beard';
export type Glasses = 'none' | 'round' | 'square' | 'halfmoon';
export type Expression = 'neutral' | 'happy' | 'curious' | 'surprised' | 'concerned' | 'smug' | 'deadpan' | 'awkward' | 'proud';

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
  /** 'kid' = child proportions (bigger head to body, shorter limbs), same feet line as an adult. Default adult. */
  age?: 'adult' | 'kid';
  /** Chest print on the outfit, e.g. Sam's bitcoin badge. */
  print?: 'bitcoin' | 'plain'; // 'plain' = no chest logo (e.g. people in a story, not the channel cast)
  /** Override the outfit's main colour (e.g. two kids in hoodies told apart). */
  outfitColor?: string;
  /** Headwear. 'cap' = a flat cap (story characters, e.g. the shoemaker). */
  hat?: 'none' | 'cap';
  /** Hat colour (default a tweed brown). */
  hatColor?: string;
};

/** TLB look-dev: ink outline + form shadow + rim light, via an SVG filter defined once per frame
 *  (see lookdev/look.tsx InkDefs). Pass the filter id; omit for the original flat look. */
export type InkStyle = {filter: string};

/** Everything that changes frame to frame. */
export type HostState = {
  pose: Pose;
  expression: Expression;
  mouthOpen: number; // 0..1 (talking)
  blink: number; // 0..1
  breath: number; // -1..1
  /** Lip-sync mouth shape (Flex Wars model, character/visemes.tsx). When set it replaces mouthOpen. */
  viseme?: Viseme;
  /** 0 = hat on the head, 1 = lifted clear above it (raised by the hand, tilted). */
  hatLift?: number;
  /** Mop hair only: 1 = full mop; small = squashed flat (under a hat). Overshoot > 1 for a springy pop. */
  hairPop?: number;
  /** Walking: the step cycle (1 = one full left-right stride). Each foot lifts in turn; undefined = standing. */
  step?: number;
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
/** Where an adult's feet touch the ground (kids are placed on the same line). */
export const FOOT_Y = TORSO_BOTTOM - 10 + LEG;

type Geo = {torsoBottom: number; upper: number; fore: number; leg: number};
const ADULT: Geo = {torsoBottom: TORSO_BOTTOM, upper: UPPER, fore: FORE, leg: LEG};
const KID: Geo = {torsoBottom: TORSO_TOP + 168, upper: 80, fore: 72, leg: 140};
/** Kids are drawn at this scale about their feet: about 0.7 of an adult's height, head about 0.9 of an adult's. */
const KID_SCALE = 0.9;

const BODY: Record<BodyType, {torsoW: number; limb: number}> = {
  slim: {torsoW: 128, limb: 28},
  regular: {torsoW: 150, limb: 32},
  broad: {torsoW: 182, limb: 38},
};
const KID_BODY: Record<BodyType, {torsoW: number; limb: number}> = {
  slim: {torsoW: 112, limb: 24},
  regular: {torsoW: 126, limb: 27},
  broad: {torsoW: 148, limb: 31},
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
  if (hand === 'palm') {
    // A big flat, clearly EMPTY open hand: palm, four spread fingers with gaps, thumb out to the side.
    const k = w * 2.5; // exaggerated on purpose: the empty hand is the joke, it must read on a phone
    return (
      <g fill={skin} {...outline(skin)}>
        {[-36, -12, 12, 36].map((a, i) => (
          <rect key={i} x={-k * 0.09} y={y + k * 0.25} width={k * 0.18} height={k * (i === 0 || i === 3 ? 0.78 : 0.95)} rx={k * 0.09} transform={`rotate(${a} 0 ${y + k * 0.3})`} />
        ))}
        <ellipse cx={0} cy={y + k * 0.24} rx={k * 0.36} ry={k * 0.32} />
        <rect x={-k * 0.1} y={y + k * 0.05} width={k * 0.2} height={k * 0.5} rx={k * 0.1} transform={`rotate(${side * 64} 0 ${y + k * 0.26})`} />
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
  upperLen?: number;
  foreLen?: number;
  filter?: string;
}> = ({x, y, side, pose, limb: w, skin, sleeve, longSleeve, upperLen = UPPER, foreLen = FORE, filter}) => {
  const UPPER = upperLen;
  const FORE = foreLen;
  const capsule = (len: number, fill: string) => (
    <rect x={-w / 2} y={-w / 2} width={w} height={len + w} rx={w / 2} fill={fill} {...outline(fill)} />
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${pose.upper * side})`} filter={filter ? `url(#${filter})` : undefined}>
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
    smug: {lift: 2, l: 6, r: -10, curious: -9},
    deadpan: {lift: 5, l: 0, r: 0, curious: 0},
    awkward: {lift: -6, l: -12, r: 12, curious: 0},
    proud: {lift: -8, l: -6, r: 6, curious: 0},
  }[expression];
  const by = cy - ry * 0.18 + brow.lift;
  const my = cy + ry * 0.62;
  // Upper lids (0 = open, 1 = shut): attitude lives in the lids.
  // Looking up lifts the lids, so a deadpan glance upward still shows the eyes moving.
  const lid = ({smug: 0.42, deadpan: 0.52}[expression as 'smug' | 'deadpan'] ?? 0) * (1 + Math.min(0, pose.lookY) * 0.7);

  let mouth: React.ReactNode;
  if (state.viseme && state.viseme !== 'X') {
    mouth = <VisemeMouth v={state.viseme} cx={cx} cy={my + 2} size={1.7} ink={MOUTH} dark={MOUTH} tongue={palette.signalCoral} />;
  } else if (mouthOpen > 0.06) {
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
  } else if (expression === 'proud') {
    // Big confident grin with a strip of teeth.
    mouth = (
      <g>
        <path d={`M ${cx - 26} ${my - 4} Q ${cx} ${my + 30} ${cx + 26} ${my - 4} Z`} fill={MOUTH} />
        <path d={`M ${cx - 22} ${my - 2} Q ${cx} ${my + 6} ${cx + 22} ${my - 2} L ${cx + 20} ${my + 3} Q ${cx} ${my + 10} ${cx - 20} ${my + 3} Z`} fill="#fff" />
      </g>
    );
  } else if (expression === 'smug') {
    mouth = <path d={`M ${cx - 14} ${my + 4} Q ${cx + 4} ${my + 8} ${cx + 18} ${my - 6}`} stroke={MOUTH} strokeWidth={5} fill="none" strokeLinecap="round" />;
  } else if (expression === 'deadpan') {
    mouth = <line x1={cx - 11} y1={my + 3} x2={cx + 11} y2={my + 3} stroke={MOUTH} strokeWidth={5} strokeLinecap="round" />;
  } else if (expression === 'awkward') {
    // A grin that has started to wobble.
    mouth = (
      <path
        d={`M ${cx - 22} ${my} Q ${cx - 15} ${my + 7} ${cx - 8} ${my + 1} Q ${cx - 1} ${my - 5} ${cx + 6} ${my + 2} Q ${cx + 13} ${my + 8} ${cx + 21} ${my - 1}`}
        stroke={MOUTH}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
    );
  } else {
    const d = {
      neutral: `M ${cx - 13} ${my + 1} Q ${cx} ${my + 8} ${cx + 13} ${my + 1}`,
      curious: `M ${cx - 12} ${my + 3} Q ${cx + 2} ${my + 9} ${cx + 15} ${my - 2}`,
      concerned: `M ${cx - 14} ${my + 7} Q ${cx} ${my - 3} ${cx + 14} ${my + 7}`,
    }[expression];
    mouth = <path d={d} stroke={MOUTH} strokeWidth={5} fill="none" strokeLinecap="round" />;
  }

  const eye = (x: number) =>
    expression === 'proud' ? (
      // Eyes squeezed shut in a happy arc.
      <path d={`M ${x - 10} ${ey + 2} Q ${x} ${ey - 10} ${x + 10} ${ey + 2}`} stroke={palette.deepInk} strokeWidth={5} fill="none" strokeLinecap="round" />
    ) : (
      <g transform={`translate(${px} ${py})`}>
        <ellipse cx={x} cy={ey} rx={8.5} ry={Math.max(1.2, 11 * (1 - blink))} fill={palette.deepInk} />
        {blink < 0.5 && lid < 0.5 && <circle cx={x + 2.6} cy={ey - 3.6} r={2.8} fill="#fff" />}
        {lid > 0 && blink < 0.5 && (
          <g>
            {/* skin lid covering the top of the eye, with a firm lid line */}
            <rect x={x - 12} y={ey - 13} width={24} height={2 + 22 * lid} fill={skin} />
            <line x1={x - 11} y1={ey - 11 + 22 * lid} x2={x + 11} y2={ey - 11 + 22 * lid} stroke={palette.deepInk} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        )}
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
          {look.glasses === 'halfmoon' ? (
            // Reading glasses perched low: flat tops, round bottoms, thin gold rims.
            <g stroke="#B08A3E" strokeWidth={3.5}>
              <path d={`M ${cx - ex - 20} ${ey + 4} L ${cx - ex + 20} ${ey + 4} A 20 15 0 0 1 ${cx - ex - 20} ${ey + 4} Z`} />
              <path d={`M ${cx + ex - 20} ${ey + 4} L ${cx + ex + 20} ${ey + 4} A 20 15 0 0 1 ${cx + ex - 20} ${ey + 4} Z`} />
            </g>
          ) : look.glasses === 'round' ? (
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
          {look.glasses === 'halfmoon' ? (
            <g stroke="#B08A3E" strokeWidth={3.5} fill="none">
              <path d={`M ${cx - ex + 20} ${ey + 5} Q ${cx} ${ey} ${cx + ex - 20} ${ey + 5}`} />
              <line x1={cx - ex - 20} y1={ey + 4} x2={cx - rx + 2} y2={ey - 6} />
              <line x1={cx + ex + 20} y1={ey + 4} x2={cx + rx - 2} y2={ey - 6} />
            </g>
          ) : (
            <>
              <path d={`M ${cx - ex + 21} ${ey - 3} Q ${cx} ${ey - 10} ${cx + ex - 21} ${ey - 3}`} fill="none" />
              <line x1={cx - ex - 22} y1={ey - 4} x2={cx - rx + 2} y2={ey - 8} />
              <line x1={cx + ex + 22} y1={ey - 4} x2={cx + rx - 2} y2={ey - 8} />
            </>
          )}
        </g>
      )}
    </g>
  );
};

/** The host rig, drawn in character-local coordinates (see HOST_VIEWBOX). */
export const Host: React.FC<{look: HostLook; state: HostState; ink?: InkStyle}> = ({look, state, ink}) => {
  const {pose, breath} = state;
  const kid = look.age === 'kid';
  const G = kid ? KID : ADULT;
  const TORSO_BOTTOM = G.torsoBottom;
  const LEG = G.leg;
  const body = (kid ? KID_BODY : BODY)[look.body];
  const head = HEAD[look.head];
  const skin = skinTones[look.skin];
  const base = OUTFITS[look.outfit];
  const outfit = look.outfitColor
    ? {...base, torso: look.outfitColor, sleeve: shade(look.outfitColor, -0.13)}
    : base;
  const fx = ink ? `url(#${ink.filter})` : undefined;
  const w = body.torsoW;
  const l = CX - w / 2;
  const r = CX + w / 2;
  const limb = body.limb;
  const legW = limb * 1.3;
  const footY = TORSO_BOTTOM - 10 + LEG;
  const shoulderInset = w / 2 - limb / 2 - 3;
  const shoulderY = TORSO_TOP + 26 - pose.shoulderLift;
  const breathY = breath * 2.5;
  // Kids stand on the adult feet line, scaled about their feet.
  const place = kid ? `translate(0 ${FOOT_Y - footY}) translate(${CX} ${footY}) scale(${KID_SCALE}) translate(${-CX} ${-footY})` : undefined;

  const hairGeo =
    look.head === 'square'
      ? {cx: CX, cy: HEAD_CY, rx: head.rx + 10, ry: head.ry + 4}
      : {cx: CX, cy: HEAD_CY, rx: head.rx, ry: head.ry};
  const hair = hairLayers(look.hair, hairGeo, hairColors[look.hairColor], state.hairPop ?? 1);
  const lift = state.hatLift ?? 0;
  const capColor = look.hatColor ?? '#7A6A55';
  const cap =
    look.hat === 'cap' ? (
      // Flat cap seen from the front: a soft crown, a band at the brow, a short peak shading the forehead.
      <g transform={`translate(${-lift * 62} ${-lift * 92}) rotate(${-lift * 26} ${CX - head.rx} ${HEAD_CY - head.ry * 0.5})`}>
        <path d={`M ${CX - head.rx - 14} ${HEAD_CY - head.ry * 0.38} C ${CX - head.rx - 10} ${HEAD_CY - head.ry * 1.32} ${CX + head.rx + 26} ${HEAD_CY - head.ry * 1.36} ${CX + head.rx + 18} ${HEAD_CY - head.ry * 0.42} Z`} fill={capColor} />
        <path d={`M ${CX - head.rx * 0.6} ${HEAD_CY - head.ry * 1.02} Q ${CX + head.rx * 0.2} ${HEAD_CY - head.ry * 0.9} ${CX + head.rx * 0.8} ${HEAD_CY - head.ry * 0.62}`} stroke={shade(capColor, -0.22)} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d={`M ${CX - head.rx * 0.96} ${HEAD_CY - head.ry * 0.42} Q ${CX} ${HEAD_CY - head.ry * 0.14} ${CX + head.rx * 0.98} ${HEAD_CY - head.ry * 0.44} Q ${CX} ${HEAD_CY - head.ry * 0.3} ${CX - head.rx * 0.96} ${HEAD_CY - head.ry * 0.42} Z`} fill={shade(capColor, -0.3)} />
        <circle cx={CX + head.rx * 0.1} cy={HEAD_CY - head.ry * 1.12} r={7} fill={shade(capColor, -0.2)} />
      </g>
    ) : null;
  const headTransform = `translate(0 ${-pose.shoulderLift * 0.35 - breath * 1.2}) rotate(${pose.headTilt} ${CX} ${HEAD_CY + head.ry})`;

  const leg = (side: 1 | -1) => {
    const hx = CX - side * w * 0.2;
    // walking: this foot lifts and swings forward on its half of the stride
    const lift = state.step === undefined ? 0 : Math.max(0, Math.sin((state.step + (side > 0 ? 0 : 0.5)) * 2 * Math.PI));
    return (
      <g transform={`translate(0 ${-lift * LEG * 0.11}) rotate(${side * (2.5 + lift * 6)} ${hx} ${TORSO_BOTTOM - 10})`}>
        <rect x={hx - legW / 2} y={TORSO_BOTTOM - 20} width={legW} height={LEG + 6} rx={legW / 2} fill={outfit.pants} {...outline(outfit.pants)} />
        <ellipse cx={hx - side * 12} cy={footY + 4} rx={legW * 0.95} ry={15} fill={outfit.shoes} />
        <rect x={hx - side * 12 - legW * 0.95} y={footY + 6} width={legW * 1.9} height={7} rx={3.5} fill={shade(outfit.shoes, outfit.shoes === palette.snow ? -0.2 : 0.25)} />
      </g>
    );
  };

  return (
    <g transform={place}>
      <ellipse cx={CX} cy={footY + 16} rx={w * 0.95} ry={13} fill="#000" opacity={ink ? 0.24 : 0.16} />
      <g filter={fx}>
        {leg(1)}
        {leg(-1)}
        <rect x={l + 8} y={TORSO_BOTTOM - 40} width={w - 16} height={70} rx={20} fill={outfit.pants} />
      </g>

      <g transform={`rotate(${pose.lean} ${CX} ${TORSO_BOTTOM}) translate(0 ${-breathY})`}>
        <g transform={headTransform} filter={fx}>{hair.back}</g>
        <rect x={CX - 18} y={HEAD_CY + head.ry * 0.6} width={36} height={TORSO_TOP + 14 - (HEAD_CY + head.ry * 0.6)} fill={shade(skin, -0.14)} />
        <g filter={fx}>
          <path d={torsoPath(l, r, TORSO_TOP, TORSO_BOTTOM)} fill={outfit.torso} {...outline(outfit.torso)} />
          {look.print === 'plain' ? (
            <path d={`M ${CX - 30} ${TORSO_TOP + 1} Q ${CX} ${TORSO_TOP + 34} ${CX + 30} ${TORSO_TOP + 1}`} stroke={shade(outfit.torso, -0.22)} strokeWidth={9} fill="none" strokeLinecap="round" />
          ) : (
            outfit.detail({cx: CX, l, r, top: TORSO_TOP, bottom: TORSO_BOTTOM})
          )}
          {look.print === 'bitcoin' && (
            <g transform={`translate(${CX + w * 0.2} ${TORSO_TOP + 58})`}>
              <circle r={17} fill={palette.logicAmber} stroke={shade(palette.logicAmber, -0.35)} strokeWidth={3} />
              <text y={7} textAnchor="middle" fontSize={21} fontWeight={900} fontFamily="Arial, sans-serif" fill={palette.snow}>₿</text>
            </g>
          )}
        </g>

        <g transform={headTransform} filter={fx}>
          <ellipse cx={CX - head.rx * 0.98} cy={HEAD_CY + head.ry * 0.15} rx={13} ry={19} fill={shade(skin, -0.06)} {...outline(skin)} />
          <ellipse cx={CX + head.rx * 0.98} cy={HEAD_CY + head.ry * 0.15} rx={13} ry={19} fill={shade(skin, -0.06)} {...outline(skin)} />
          {look.head === 'square' ? (
            <rect x={CX - head.rx} y={HEAD_CY - head.ry} width={head.rx * 2} height={head.ry * 2} rx={52} fill={skin} {...outline(skin)} />
          ) : (
            <ellipse cx={CX} cy={HEAD_CY} rx={head.rx} ry={head.ry} fill={skin} {...outline(skin)} />
          )}
          <Face cx={CX} cy={HEAD_CY} rx={head.rx} ry={head.ry} look={look} state={state} />
          {hair.front}
          {cap}
        </g>

        <Arm x={CX - shoulderInset} y={shoulderY} side={1} pose={pose.armL} limb={limb} skin={skin} sleeve={outfit.sleeve} longSleeve={outfit.longSleeve} upperLen={G.upper} foreLen={G.fore} filter={ink?.filter} />
        <Arm x={CX + shoulderInset} y={shoulderY} side={-1} pose={pose.armR} limb={limb} skin={skin} sleeve={outfit.sleeve} longSleeve={outfit.longSleeve} upperLen={G.upper} foreLen={G.fore} filter={ink?.filter} />
      </g>
    </g>
  );
};

/** Host wrapped in its own <svg>, sized by height. */
export const HostSvg: React.FC<{look: HostLook; state: HostState; height: number; style?: React.CSSProperties; ink?: InkStyle}> = ({look, state, height, style, ink}) => {
  const {x, y, w, h} = HOST_VIEWBOX;
  return (
    <svg viewBox={`${x} ${y} ${w} ${h}`} height={height} width={(height * w) / h} style={{overflow: 'visible', ...style}}>
      <Host look={look} state={state} ink={ink} />
    </svg>
  );
};
