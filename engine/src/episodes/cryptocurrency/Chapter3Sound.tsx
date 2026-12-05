// THE LOGIC BEHIND · Cryptocurrency · sound pass for chapter 3, "A notebook everyone checks" (153.25–245.34 s), 2026-12-05.
// Epidemic Sound files from the user's subscription (engine/public/audio-lib/epidemic/, gitignored; see
// SOURCES.md there). No new downloads: everything is from the existing library. Every cue is timed to a picture event
// in Chapter3.tsx (episode seconds, matching the engagement table in CH3-REVIEW.md). Same mixing rules as the
// opening, chapter 1 and chapter 2: music ducks under the voice; whooshes only on the biggest move (owner,
// 2026-12-04), here just the whip pan to the globe (194.2).
import React from 'react';
import {Audio, Sequence} from 'remotion';
import {staticFile} from 'remotion';
import timeline from '../../../../channels/the-logic-behind/videos/cryptocurrency/voice/timeline.json';

const FPS = 30;
/** Chapter 3 starts at this episode frame (= CH3_START_FRAME in Chapter3.tsx). */
const START = 4598;
const lib = (p: string) => staticFile(`audio-lib/epidemic/${p}`);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
/** Episode seconds → chapter frame. */
const fr = (t: number) => Math.round(t * FPS) - START;

// ---- one-shot effects (episode seconds) ------------------------------------------------------------
// at = when the sound's own attack lands; lead = where that attack sits in the file (measured);
// skip = seconds trimmed off the front; len = play only this long (0.12 s fade out); fadeIn = seconds.
type Cue = {at: number; file: string; vol: number; lead?: number; skip?: number; len?: number; fadeIn?: number; note: string};

/** Small repeated ticks (chalk, pencils, rows lighting up, typing). */
const ticks = (times: number[], vol: number, note: string): Cue[] =>
  times.map((at, i) => ({at, file: i % 2 ? 'sfx/tick-2.wav' : 'sfx/tick-1.wav', vol: vol * (0.8 + 0.2 * ((i * 7) % 3)), note}));
/** n evenly spaced times from t0, with a tiny hand-made wobble so it doesn't sound mechanical. */
const run = (t0: number, n: number, step: number) => Array.from({length: n}, (_, i) => t0 + i * step + ((i * 5) % 4) * 0.012);

export const CH3_CUES: Cue[] = [
  // C3-01 the chapter card: Sam turns the page
  {at: 154.25, file: 'sfx/paper-1.wav', vol: 0.2, lead: 0.34, len: 0.9, note: 'the page turns over'},
  {at: 154.7, file: 'sfx/pop-1.wav', vol: 0.14, lead: 0.05, note: 'the amber 3 badge pops'},
  {at: 154.75, file: 'sfx/twinkle-1.wav', vol: 0.07, len: 0.5, note: 'with a sparkle'},
  {at: 156.38, file: 'sfx/bonk-1.wav', vol: 0.14, lead: 0.03, len: 0.25, note: 'the fingerprint stamp lands'},
  // C3-02 Sam's class: the snack fund, no treasurer
  ...ticks(run(160.04, 7, 0.09), 0.09, 'SNACK FUND chalks itself in'),
  {at: 161.06, file: 'sfx/rings-1.wav', vol: 0.08, lead: 0.25, len: 0.5, note: 'the jar swings: coins clink'},
  {at: 161.55, file: 'sfx/squeak-1.wav', vol: 0.08, len: 0.3, note: 'TREASURER is crossed out'},
  ...ticks(run(161.46, 10, 0.065), 0.09, 'no treasurer! chalks in'),
  {at: 162.72, file: 'sfx/pop-2.wav', vol: 0.08, note: 'copies lift: first row'},
  {at: 162.9, file: 'sfx/paper-1.wav', vol: 0.06, lead: 0.34, len: 0.6, note: 'a flutter of notebooks'},
  {at: 163.04, file: 'sfx/pop-2.wav', vol: 0.1, note: 'second row'},
  {at: 163.36, file: 'sfx/pop-2.wav', vol: 0.12, note: 'third row'},
  {at: 163.5, file: 'sfx/pop-1.wav', vol: 0.12, lead: 0.05, note: "Sam's copy goes up"},
  {at: 163.62, file: 'sfx/pop-2.wav', vol: 0.1, note: "Mia's copy goes up"},
  {at: 164.54, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.5, note: "glint on Sam's copy"},
  // C3-03 Mia pays Sam
  {at: 166.3, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.5, note: 'the first coin arcs across'},
  {at: 166.8, file: 'sfx/rings-1.wav', vol: 0.12, lead: 0.25, len: 0.5, note: 'it lands in his hand'},
  {at: 166.65, file: 'sfx/twinkle-1.wav', vol: 0.06, len: 0.4, note: 'the second coin'},
  {at: 167.15, file: 'sfx/rings-1.wav', vol: 0.1, lead: 0.25, len: 0.5, note: 'and lands'},
  {at: 167.3, file: 'sfx/thud-1.wav', vol: 0.06, lead: 0.14, note: 'his fist closes'},
  {at: 167.56, file: 'sfx/pop-lid-1.wav', vol: 0.12, lead: 0.05, note: 'MIA → SAM bubble pops'},
  ...ticks(run(168.95, 14, 0.075), 0.09, 'thirty pencils scribble'),
  {at: 171.6, file: 'sfx/twinkle-1.wav', vol: 0.1, len: 0.5, note: 'the glint in Sam\'s eye: he has an idea'},
  // C3-04 "From… the universe"
  ...ticks(run(172.4, 6, 0.12), 0.08, 'Sam scribbles on his card'),
  {at: 173.45, file: 'sfx/paper-1.wav', vol: 0.15, lead: 0.08, skip: 1.0, len: 0.8, note: 'the SAM 100 card flies up'},
  {at: 175.34, file: 'sfx/twinkle-1.wav', vol: 0.14, len: 0.8, note: 'the ceiling opens on stars'},
  {at: 175.4, file: 'sfx/pop-1.wav', vol: 0.1, lead: 0.05, note: 'the stars pop in'},
  {at: 175.5, file: 'sfx/ding-1.wav', vol: 0.08, note: 'one star twinkles'},
  // C3-05 the rules
  {at: 178.3, file: 'sfx/tick-2.wav', vol: 0.4, note: 'the pointing hand arrives'},
  {at: 179.52, file: 'sfx/pop-1.wav', vol: 0.12, lead: 0.05, note: 'rule 1 pops in'},
  ...ticks(run(179.58, 6, 0.06), 0.1, 'rule 1 writes in'),
  {at: 180.7, file: 'sfx/pop-2.wav', vol: 0.1, note: 'coin 1'},
  {at: 180.95, file: 'sfx/pop-2.wav', vol: 0.1, note: 'coin 2'},
  {at: 181.2, file: 'sfx/pop-2.wav', vol: 0.1, note: 'coin 3'},
  {at: 181.76, file: 'sfx/pop-1.wav', vol: 0.12, lead: 0.05, note: 'rule 2 pops in'},
  ...ticks(run(181.82, 6, 0.06), 0.1, 'rule 2 writes in'),
  {at: 182.4, file: 'sfx/tick-2.wav', vol: 0.4, note: 'the hand taps rule 2'},
  {at: 182.84, file: 'sfx/pop-lid-1.wav', vol: 0.09, lead: 0.05, note: 'the signed slip pops in'},
  {at: 183.2, file: 'sfx/squeak-1.wav', vol: 0.06, len: 0.5, note: 'the signature draws'},
  // C3-06 REJECTED
  {at: 185.03, file: 'sfx/pop-1.wav', vol: 0.12, lead: 0.05, note: 'the "?" pops over Sam\'s card'},
  {at: 185.95, file: 'sfx/pop-2.wav', vol: 0.06, note: 'stamps rise: front row'},
  {at: 186.17, file: 'sfx/pop-2.wav', vol: 0.06, note: 'middle row'},
  {at: 186.39, file: 'sfx/pop-2.wav', vol: 0.06, note: 'back row'},
  {at: 187.38, file: 'sfx/thud-1.wav', vol: 0.13, lead: 0.14, note: 'every stamp slams at once'},
  {at: 187.4, file: 'sfx/bonk-1.wav', vol: 0.09, lead: 0.03, len: 0.35, note: 'REJECTED'},
  {at: 187.5, file: 'sfx/boing-1.wav', vol: 0.07, lead: 0.04, note: "Sam's desk jumps"},
  {at: 187.55, file: 'sfx/thud-1.wav', vol: 0.11, lead: 0.14, note: 'big REJECTED mark 1'},
  {at: 187.66, file: 'sfx/bonk-1.wav', vol: 0.07, lead: 0.03, len: 0.25, note: 'big REJECTED mark 2'},
  // C3-07 decentralized
  {at: 188.35, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.4, note: 'ring on the empty chair: no boss'},
  {at: 189.27, file: 'sfx/rings-1.wav', vol: 0.1, lead: 0.25, len: 0.5, note: 'ring on the jar: no treasurer'},
  {at: 190.3, file: 'sfx/twinkle-1.wav', vol: 0.1, len: 1.2, note: 'the web lights up'},
  ...ticks(run(190.15, 12, 0.14), 0.12, 'desk to desk'),
  ...ticks(run(192.6, 13, 0.055), 0.1, 'decentralized chalks itself in'),
  // C3-08 the world's computers
  {at: 194.2, file: 'sfx/whoosh-fast-1.wav', vol: 0.3, lead: 0.1, note: 'whip pan to the globe (the only whoosh in this chapter)'},
  {at: 195.3, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.7, note: 'screens light up'},
  ...ticks(run(195.2, 10, 0.11), 0.12, 'city by city'),
  {at: 197.0, file: 'sfx/pop-1.wav', vol: 0.14, lead: 0.05, note: 'the computer callout pops'},
  {at: 198.64, file: 'sfx/ding-1.wav', vol: 0.14, note: 'the tick: it checks out'},
  // C3-09 pages → blocks
  ...[0, 1, 2, 3, 4].map((i): Cue => ({at: 199.45 + i * 0.12, file: 'sfx/pop-2.wav', vol: 0.06, note: 'a payment slip pops in'})),
  {at: 199.9, file: 'sfx/paper-1.wav', vol: 0.12, lead: 0.34, len: 0.9, note: 'the slips fly into the page'},
  ...ticks([200.42, 200.62, 200.82, 201.02, 201.22], 0.2, 'each slip lands on PAGE 45'),
  ...ticks([200.5, 200.9, 201.3], 0.18, 'its rows write in'),
  {at: 202.3, file: 'sfx/pop-lid-1.wav', vol: 0.12, lead: 0.05, note: 'the page closes'},
  {at: 202.45, file: 'sfx/thud-1.wav', vol: 0.25, lead: 0.14, note: 'it drops in as a block'},
  {at: 202.5, file: 'sfx/rings-1.wav', vol: 0.15, lead: 0.25, len: 0.6, note: 'and is chained on'},
  ...ticks([204.4, 204.56, 204.72, 204.88, 205.04, 205.2], 0.3, 'fingerprints stamp in, oldest first'),
  {at: 205.2, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.8, note: 'copies hop along their dotted arcs'},
  {at: 206.24, file: 'sfx/pop-1.wav', vol: 0.14, lead: 0.05, note: 'the magnified fingerprint pops in'},
  ...ticks(run(206.56, 7, 0.12), 0.18, '7f3a…9c types out'),
  // C3-10 Busted
  {at: 209.48, file: 'sfx/thud-1.wav', vol: 0.08, lead: 0.14, note: 'Sam tiptoes: hop 1'},
  {at: 209.98, file: 'sfx/thud-1.wav', vol: 0.08, lead: 0.14, note: 'hop 2'},
  {at: 210.48, file: 'sfx/thud-1.wav', vol: 0.08, lead: 0.14, note: 'hop 3'},
  {at: 210.35, file: 'sfx/squeak-1.wav', vol: 0.08, len: 1.0, note: 'the eraser rubs the fingerprint out'},
  {at: 211.79, file: 'sfx/pop-1.wav', vol: 0.08, lead: 0.05, note: 'a new fingerprint pops in'},
  {at: 213.83, file: 'sfx/bonk-1.wav', vol: 0.12, lead: 0.03, len: 0.25, note: 'page 42 turns red'},
  {at: 215.13, file: 'sfx/bonk-1.wav', vol: 0.12, lead: 0.03, len: 0.25, note: 'page 43 turns red'},
  {at: 215.55, file: 'sfx/bonk-1.wav', vol: 0.12, lead: 0.03, len: 0.25, note: 'page 44 turns red'},
  {at: 216.03, file: 'sfx/glitch-1.wav', vol: 0.09, lead: 0.02, len: 0.7, note: 'the alarms go off'},
  {at: 216.12, file: 'sfx/bonk-1.wav', vol: 0.09, lead: 0.03, len: 0.35, note: 'BUSTED! stamps down'},
  // C3-11 BLOCKCHAIN
  {at: 216.8, file: 'sfx/twinkle-1.wav', vol: 0.12, len: 1.0, note: 'the whole chain glows'},
  {at: 217.1, file: 'sfx/bonk-1.wav', vol: 0.2, lead: 0.03, len: 0.3, note: 'BLOCK stamps in'},
  {at: 217.38, file: 'sfx/bonk-1.wav', vol: 0.22, lead: 0.03, len: 0.3, note: 'CHAIN stamps in'},
  {at: 217.4, file: 'sfx/rings-1.wav', vol: 0.12, lead: 0.25, len: 0.6, note: 'a chain clank'},
  {at: 218.0, file: 'sfx/twinkle-1.wav', vol: 0.1, len: 1.0, note: 'a pulse of light runs down the chain'},
  {at: 220.3, file: 'sfx/rings-1.wav', vol: 0.15, lead: 0.25, len: 0.8, note: 'the chain snaps taut: the page won\'t come out'},
  {at: 220.55, file: 'sfx/boing-1.wav', vol: 0.07, lead: 0.04, note: 'it springs back'},
  // C3-12 wallets hold a key
  {at: 222.63, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.5, note: 'glint on the wallet'},
  {at: 223.7, file: 'sfx/pop-lid-1.wav', vol: 0.12, lead: 0.05, note: 'the wallet opens'},
  {at: 224.05, file: 'sfx/thud-1.wav', vol: 0.08, lead: 0.14, note: 'empty: a hollow echo'},
  {at: 225.1, file: 'sfx/pop-1.wav', vol: 0.12, lead: 0.05, note: 'the shared notebook pops in'},
  {at: 225.15, file: 'sfx/paper-1.wav', vol: 0.1, lead: 0.34, len: 0.6, note: 'with a flutter of pages'},
  {at: 227.6, file: 'sfx/twinkle-1.wav', vol: 0.12, len: 0.8, note: 'the key glows up'},
  {at: 228.07, file: 'sfx/ding-1.wav', vol: 0.09, note: 'the key is lit'},
  {at: 228.4, file: 'sfx/twinkle-1.wav', vol: 0.1, len: 0.8, note: 'a line of light runs to the coins'},
  // C3-13 codes, private… ish
  {at: 230.43, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.4, note: 'glint on the page'},
  ...ticks(run(231.4, 6, 0.26), 0.2, 'the reading highlight sweeps down the rows'),
  ...ticks(run(233.33, 6, 0.12), 0.22, 'names flip into codes'),
  {at: 233.35, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.8, note: 'as the page shimmers'},
  {at: 236.1, file: 'sfx/bonk-1.wav', vol: 0.25, lead: 0.03, len: 0.3, note: 'the PRIVATE stamp slams'},
  {at: 236.12, file: 'sfx/thud-1.wav', vol: 0.18, lead: 0.14, note: 'on the page'},
  {at: 236.45, file: 'sfx/boing-1.wav', vol: 0.12, lead: 0.04, note: 'the …ish sign drops in and wobbles'},
  // C3-14 trace it back
  {at: 237.75, file: 'sfx/pop-1.wav', vol: 0.14, lead: 0.05, note: 'the sticky note pops: = SAM'},
  ...ticks([238.2, 238.3, 238.4], 0.2, 'every 1A9f…k2 lights up'),
  {at: 238.2, file: 'sfx/twinkle-1.wav', vol: 0.06, len: 0.4, note: 'with a shimmer'},
  {at: 239.3, file: 'sfx/twinkle-1.wav', vol: 0.1, len: 1.2, note: 'the magnifier follows the trail back'},
  // C3-15 cloak, then mask
  {at: 241.24, file: 'sfx/twinkle-1.wav', vol: 0.14, len: 1.0, note: 'Sam fades under the cloak'},
  {at: 242.12, file: 'sfx/pop-2.wav', vol: 0.07, note: '"Hi Sam!" anyway'},
  {at: 242.2, file: 'sfx/pop-2.wav', vol: 0.05, note: 'and the other one'},
  {at: 242.82, file: 'sfx/pop-lid-1.wav', vol: 0.16, lead: 0.05, note: 'poof: the cloak is gone'},
  {at: 242.84, file: 'sfx/pop-1.wav', vol: 0.1, lead: 0.05, note: 'in a puff'},
  {at: 243.06, file: 'sfx/boing-1.wav', vol: 0.1, lead: 0.04, note: 'the little mask pops on'},
  {at: 243.25, file: 'sfx/ding-1.wav', vol: 0.1, note: 'ta-da'},
  {at: 243.9, file: 'sfx/pop-2.wav', vol: 0.1, note: '"Hi Sam!" again'},
  {at: 244.0, file: 'sfx/pop-2.wav', vol: 0.08, note: 'and again'},
  {at: 244.1, file: 'sfx/squeak-1.wav', vol: 0.05, len: 0.3, note: 'Sam goes awkward'},
];

// ---- ducking: is anyone talking? (same as the opening, chapter 1 and chapter 2) ----------------------
type Word = {start_ms: number; end_ms: number};
const SPANS: [number, number][] = [];
for (const l of (timeline as unknown as {lines: {words: Word[]}[]}).lines)
  for (const w of l.words) {
    const s = w.start_ms / 1000, e = w.end_ms / 1000;
    const last = SPANS[SPANS.length - 1];
    if (last && s - last[1] < 0.35) last[1] = Math.max(last[1], e);
    else SPANS.push([s, e]);
  }
const talking = (t: number) => {
  let v = 0;
  for (const [s, e] of SPANS) {
    if (t < s - 0.15 || t > e + 0.4) continue;
    v = Math.max(v, t < s ? ramp(t, s - 0.15, s) : t > e ? 1 - ramp(t, e, e + 0.4) : 1);
  }
  return v;
};

// ---- music: "Backwards Walk" continues from chapter 2 ------------------------------------------------
// Same levels as chapters 1 and 2. The track is 53 bars of 2.264 s (about 119.99 s) plus a 1.75 s tail, so every copy
// starts from its beginning on the bar line while the previous one's tail fades out. Chapter 2's second copy started
// at episode frame 3600 (119.99 s) and is still playing here, so it's picked up at file frame START − 3600. The third
// copy starts at episode frame 7200 (240.0 s, two loops in), under the market square.
const LOOP1_FRAME = 3600;
const LOOP2_FRAME = 7200;
const LOOP2_AT = LOOP2_FRAME / FPS;
const musicLevel = (t: number) => 0.18 - 0.142 * talking(t);
const musicB = (t: number) => musicLevel(t) * (1 - ramp(t, LOOP2_AT - 0.3, LOOP2_AT + 1.3));
const musicC = (t: number) => musicLevel(t) * ramp(t, LOOP2_AT, LOOP2_AT + 0.5);

// ---- ambience beds (t = episode seconds) -------------------------------------------------------------
// Volumes follow chapter 2's, which were set from each file's measured loudness so the beds sit at about -38…-45 dB.
/** The classroom: chapter 2's crowd murmur carries straight on (same level at 153.25), dips under the close-up
 *  card, comes back for the class, eases off for the overhead shots, and goes at the whip pan to the globe. */
const classLevel = (t: number) => {
  const card = 1 - 0.55 * (1 - ramp(t, 157.0, 157.8));
  const over = 1 - 0.4 * ramp(t, 188.1, 188.8);
  const out = 1 - ramp(t, 193.6, 194.4);
  return 1.2 * card * over * out * (1 - 0.35 * talking(t));
};
const classA = (t: number) => classLevel(t) * (1 - ramp(t, 172.5, 173.5));
const classB = (t: number) => classLevel(t) * ramp(t, 172.5, 173.5);
/** The globe, the blocks, the chain: a quiet low hum (the vault's), the "inside the computer" room tone. */
const hum = (t: number) => 0.14 * ramp(t, 194.0, 195.0) * (1 - ramp(t, 220.8, 221.8)) * (1 - 0.3 * talking(t));
/** Sam's wallet scene is back in the (dimmed) classroom. */
const wallet = (t: number) => 0.9 * ramp(t, 221.2, 222.0) * (1 - ramp(t, 229.0, 229.8)) * (1 - 0.35 * talking(t));
/** The market square: the traders murmur from the cut to the cloak. */
const market = (t: number) => 0.045 * ramp(t, 240.7, 241.6) * (1 - 0.3 * talking(t));

const Bed: React.FC<{name: string; file: string; from: number; to: number; trim?: number; vol: (t: number) => number}> = ({name, file, from, to, trim = 0, vol}) => (
  <Sequence name={name} from={fr(from)} durationInFrames={fr(to) - fr(from)}>
    <Audio src={lib(file)} trimBefore={Math.round(trim * FPS)} volume={(f) => vol(from + f / FPS)} />
  </Sequence>
);

export const Chapter3Sound: React.FC = () => (
  <>
    <Audio src={lib('music/backwards-walk-instruments.mp3')} trimBefore={START - LOOP1_FRAME} volume={(f) => musicB((START + f) / FPS)} />
    <Sequence name="music loop" from={LOOP2_FRAME - START}>
      <Audio src={lib('music/backwards-walk-instruments.mp3')} volume={(f) => musicC(LOOP2_AT + f / FPS)} />
    </Sequence>
    <Bed name="classroom murmur (from chapter 2)" file="amb/amb-classroom-1.mp3" from={153.25} to={173.6} trim={41.45} vol={classA} />
    <Bed name="classroom murmur 2" file="amb/amb-classroom-1.mp3" from={172.4} to={194.5} trim={10} vol={classB} />
    <Bed name="room hum" file="amb/amb-vault-1.mp3" from={194.0} to={222.0} trim={30} vol={hum} />
    <Bed name="classroom murmur 3" file="amb/amb-classroom-1.mp3" from={221.2} to={229.9} trim={30} vol={wallet} />
    <Bed name="market bed" file="amb/amb-market-1.mp3" from={240.7} to={245.34} trim={20} vol={market} />
    {CH3_CUES.map((c, i) => (
      <Sequence key={i} name={c.note} from={fr(c.at - (c.lead ?? 0))} durationInFrames={c.len ? Math.round(c.len * FPS) : undefined}>
        <Audio
          src={lib(c.file)}
          trimBefore={c.skip ? Math.round(c.skip * FPS) : undefined}
          volume={(f) => {
            const s = f / FPS;
            const inn = c.fadeIn ? ramp(s, 0, c.fadeIn) : 1;
            const out = c.len ? 1 - ramp(s, c.len - 0.12, c.len) : 1;
            return c.vol * inn * out;
          }}
        />
      </Sequence>
    ))}
  </>
);
