// The Logic Behind recurring cast (look-dev 2026-12-04). Sam and Mia are channel-level characters:
// the same look in every video, like their voices (channels/the-logic-behind/voice/voices.json).
import {HostLook, HostState} from '../character/Host';
import {MAIN_HOST} from '../compositions/cast';
import {Pose, POSES} from '../character/poses';

export const HOST: HostLook = MAIN_HOST;

/** Sam: energetic, overconfident, slightly mischievous. Oversized teal hoodie with his bitcoin badge. */
export const SAM: HostLook = {
  age: 'kid', body: 'regular', head: 'round', skin: 'light', hair: 'spiky', hairColor: 'brown',
  facialHair: 'none', glasses: 'none', outfit: 'hoodie', print: 'bitcoin',
};

/** Mia: calm, intelligent, naturally sarcastic. Bun, square glasses, coral tee with a tick. */
export const MIA: HostLook = {
  age: 'kid', body: 'slim', head: 'oval', skin: 'brown', hair: 'bun', hairColor: 'black',
  facialHair: 'none', glasses: 'square', outfit: 'tshirt',
};

/** Acting poses for the hook (same conventions as character/poses.ts). */
export const ACT: Record<string, Pose> = {
  idle: POSES.idle,
  // Sam: "I'm rich" – chest out, fists on hips.
  braggart: {
    armL: {upper: 52, fore: -88, hand: 'fist'},
    armR: {upper: 52, fore: -88, hand: 'fist'},
    headTilt: -6, shoulderLift: 4, lean: -4, lookX: 0, lookY: -0.4, wave: 0,
  },
  // Sam: proudly presenting an EMPTY hand.
  emptyHand: {
    armL: {upper: 52, fore: -88, hand: 'fist'},
    armR: {upper: 38, fore: 108, hand: 'palm'},
    headTilt: -4, shoulderLift: 2, lean: -2, lookX: 0.6, lookY: -0.3, wave: 0,
  },
  // Mia: reading, book held in front.
  reading: {
    armL: {upper: -14, fore: -98, hand: 'fist'},
    armR: {upper: -14, fore: -98, hand: 'fist'},
    headTilt: 4, shoulderLift: 0, lean: 2, lookX: 0.2, lookY: 0.8, wave: 0,
  },
  // Mia: arms crossed.
  crossed: {
    armL: {upper: -22, fore: -112, hand: 'fist'},
    armR: {upper: -22, fore: -112, hand: 'fist'},
    headTilt: 5, shoulderLift: 3, lean: 0, lookX: 0.4, lookY: 0, wave: 0,
  },
  // Host: leaning in a doorway, one hand up on the frame.
  lean: {
    armL: {upper: 8, fore: -14, hand: 'fist'},
    armR: {upper: 110, fore: 70, hand: 'open'},
    headTilt: -6, shoulderLift: 2, lean: 4, lookX: -0.8, lookY: 0, wave: 0,
  },
  // Host: open palm-up gesture at waist height.
  explain: {
    armL: {upper: 6, fore: -10, hand: 'fist'},
    armR: {upper: 16, fore: 78, hand: 'open'},
    headTilt: -3, shoulderLift: 0, lean: 0, lookX: 0, lookY: 0, wave: 0,
  },
};

export const st = (pose: Pose, expression: HostState['expression'], extra: Partial<HostState> = {}): HostState => ({
  pose, expression, mouthOpen: 0, blink: 0, breath: 0, ...extra,
});
