// Pose library for the host rig.
// Angles are in degrees, written in an "outward" convention so both arms read
// the same way: 0 = hanging straight down, positive = swinging away from the
// body, negative = swinging across the body. `fore` is relative to `upper`.
// armL = the arm on the viewer's left, armR = the arm on the viewer's right.

export type Hand = 'fist' | 'open' | 'point' | 'palm'; // palm = flat open hand, fingers spread (presenting)
export type ArmPose = {upper: number; fore: number; hand: Hand};

export type Pose = {
  armL: ArmPose;
  armR: ArmPose;
  headTilt: number; // degrees, + = tilt toward viewer's right
  shoulderLift: number; // px, + = shoulders up (shrug)
  lean: number; // degrees, whole upper body around the hips
  lookX: number; // -1..1 eye direction
  lookY: number; // -1..1 (- = up)
  wave: number; // forearm wave amplitude in degrees (armR)
};

const relaxed: ArmPose = {upper: 6, fore: -10, hand: 'fist'};

export const POSES = {
  idle: {armL: relaxed, armR: relaxed, headTilt: 0, shoulderLift: 0, lean: 0, lookX: 0, lookY: 0, wave: 0},
  wave: {
    armL: relaxed,
    armR: {upper: 145, fore: 25, hand: 'open'},
    headTilt: 5, shoulderLift: 0, lean: -1, lookX: 0, lookY: 0, wave: 22,
  },
  explain: {
    armL: relaxed,
    armR: {upper: 25, fore: -140, hand: 'open'},
    headTilt: -3, shoulderLift: 0, lean: 0, lookX: 0, lookY: 0, wave: 0,
  },
  point: {
    armL: {upper: 4, fore: -14, hand: 'fist'},
    armR: {upper: 82, fore: 8, hand: 'point'},
    headTilt: 4, shoulderLift: 0, lean: 3, lookX: 1, lookY: 0, wave: 0,
  },
  think: {
    armL: {upper: -45, fore: -137, hand: 'fist'},
    armR: {upper: 4, fore: -12, hand: 'fist'},
    headTilt: -7, shoulderLift: 0, lean: -2, lookX: 0.5, lookY: -1, wave: 0,
  },
  shrug: {
    armL: {upper: 32, fore: 95, hand: 'open'},
    armR: {upper: 32, fore: 95, hand: 'open'},
    headTilt: 7, shoulderLift: 12, lean: 0, lookX: 0, lookY: 0, wave: 0,
  },
  present: {
    armL: {upper: 38, fore: 25, hand: 'open'},
    armR: {upper: 38, fore: 25, hand: 'open'},
    headTilt: 0, shoulderLift: 0, lean: 0, lookX: 0, lookY: 0, wave: 0,
  },
} satisfies Record<string, Pose>;

export type PoseName = keyof typeof POSES;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const blendArm = (a: ArmPose, b: ArmPose, t: number): ArmPose => ({
  upper: lerp(a.upper, b.upper, t),
  fore: lerp(a.fore, b.fore, t),
  hand: t < 0.5 ? a.hand : b.hand,
});

/** Interpolate between two poses. t may overshoot 0..1 (springs) — that's intended. */
export const blendPose = (a: Pose, b: Pose, t: number): Pose => ({
  armL: blendArm(a.armL, b.armL, t),
  armR: blendArm(a.armR, b.armR, t),
  headTilt: lerp(a.headTilt, b.headTilt, t),
  shoulderLift: lerp(a.shoulderLift, b.shoulderLift, t),
  lean: lerp(a.lean, b.lean, t),
  lookX: lerp(a.lookX, b.lookX, t),
  lookY: lerp(a.lookY, b.lookY, t),
  wave: lerp(a.wave, b.wave, t),
});
