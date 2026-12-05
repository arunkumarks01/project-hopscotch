// THE LOGIC BEHIND · Cryptocurrency · sound pass for chapter 1, "Before money" (31.53–93.99 s), 2026-12-04.
// Epidemic Sound files from the user's subscription (engine/public/audio-lib/epidemic/, gitignored; see
// SOURCES.md there). Every cue is timed to a picture event in Chapter1.tsx (episode seconds, matching the
// engagement table in CH1-REVIEW.md). Same mixing rules as the approved opening (OpeningSound.tsx):
// music ducks under the voice; whooshes only on the biggest moves (owner, 2026-12-04) — here the first whip
// pan and the cloud dive. The other whip pans are carried by the ambience changing under the cut.
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import timeline from '../../../../channels/the-logic-behind/videos/cryptocurrency/voice/timeline.json';

const FPS = 30;
/** Chapter 1 starts at this episode frame (= CH1_START_FRAME in Chapter1.tsx). */
const START = 946;
const lib = (p: string) => staticFile(`audio-lib/epidemic/${p}`);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
/** Episode seconds → chapter frame. */
const fr = (t: number) => Math.round(t * FPS) - START;

// ---- one-shot effects (episode seconds) ------------------------------------------------------------
// at = when the sound's own attack lands; lead = where that attack sits in the file (measured);
// skip = seconds trimmed off the front; len = play only this long (0.12 s fade out); fadeIn = seconds.
type Cue = {at: number; file: string; vol: number; lead?: number; skip?: number; len?: number; fadeIn?: number; note: string};
export const CH1_CUES: Cue[] = [
  // C1-01/02 the chapter card
  {at: 31.62, file: 'sfx/stone-roll-1.wav', vol: 0.14, lead: 0.1, skip: 0.25, len: 1.0, note: 'the stone wheel rolls in'},
  {at: 32.55, file: 'sfx/thud-1.wav', vol: 0.25, lead: 0.15, note: 'it rocks to a stop'},
  {at: 33.62, file: 'sfx/stone-roll-1.wav', vol: 0.1, lead: 0.17, skip: 1.3, len: 1.15, note: 'it rolls away, peeling the classroom'},
  // C1-03…05 the market square
  {at: 37.65, file: 'sfx/pop-1.wav', vol: 0.18, lead: 0.05, note: 'You catches the tossed apple'},
  {at: 38.95, file: 'sfx/whoosh-fast-1.wav', vol: 0.3, lead: 0.1, note: 'whip pan to the shoe shop (whoosh 1 of 2)'},
  // C1-06…09 the shoe shop
  {at: 41.2, file: 'sfx/twinkle-1.wav', vol: 0.18, len: 0.5, note: 'glint on the offered apple'},
  {at: 43.82, file: 'sfx/boing-1.wav', vol: 0.2, lead: 0.04, note: 'the cap lifts: the mop springs up'},
  {at: 44.3, file: 'sfx/scissors-1.wav', vol: 0.28, skip: 0.05, len: 0.62, note: 'scissors in the thought bubble (two snips)'},
  // C1-10/11 the barber street (the whip at 45.04 has no whoosh)
  {at: 47.47, file: 'sfx/bite-1.wav', vol: 0.2, lead: 0.45, len: 0.75, note: 'a bite of the pear'},
  {at: 47.77, file: 'sfx/bite-1.wav', vol: 0.16, lead: 0.45, len: 0.75, note: 'and another'},
  // C1-12/13 the slump
  {at: 48.17, file: 'sfx/thud-1.wav', vol: 0.08, lead: 0.15, note: 'You plops down on the crate'},
  {at: 48.3, file: 'sfx/fly-1.wav', vol: 0.07, len: 2.6, fadeIn: 0.3, note: 'a fly circles'},
  // C1-14…19 the table
  {at: 53.23, file: 'sfx/shells-1.wav', vol: 0.24, lead: 0.45, len: 1.0, note: 'a scoop of shells lands'},
  {at: 54.22, file: 'sfx/thud-1.wav', vol: 0.15, lead: 0.15, note: 'the pepper sack slumps down'},
  {at: 55.43, file: 'sfx/rings-1.wav', vol: 0.25, lead: 0.2, len: 1.2, note: 'the copper rings clink down'},
  {at: 55.65, file: 'sfx/twinkle-1.wav', vol: 0.15, len: 0.55, note: 'a glint runs along the rings'},
  {at: 57.36, file: 'sfx/twinkle-1.wav', vol: 0.05, len: 0.3, note: "the shell's sparkle… fizzles (cut short on purpose)"},
  // C1-20…22 the globe
  {at: 62.73, file: 'sfx/boing-1.wav', vol: 0.12, lead: 0.04, note: 'the pin bounces onto Yap'},
  {at: 62.97, file: 'sfx/tick-1.wav', vol: 0.4, note: '"Y"'},
  {at: 63.05, file: 'sfx/tick-1.wav', vol: 0.35, note: '"A"'},
  {at: 63.14, file: 'sfx/tick-1.wav', vol: 0.38, note: '"P"'},
  {at: 64.9, file: 'sfx/whoosh-1.wav', vol: 1.1, lead: 0.2, note: 'dive through the clouds (whoosh 2 of 2)'},
  // C1-23 twelve feet
  {at: 66.3, file: 'sfx/tape-1.wav', vol: 0.35, lead: 0.35, note: 'the tape measure snaps up'},
  {at: 66.45, file: 'sfx/pop-2.wav', vol: 0.25, note: 'the 12 ft tag pops'},
  // C1-24 the living room
  {at: 67.62, file: 'sfx/stone-roll-1.wav', vol: 0.14, lead: 0.05, skip: 0.3, len: 0.86, note: 'the stone rolls in'},
  {at: 68.48, file: 'sfx/bonk-1.wav', vol: 0.2, len: 0.25, note: 'BONK (short: it lands on "ceiling")'},
  {at: 68.76, file: 'sfx/debris-1.wav', vol: 0.3, skip: 0.75, len: 1.4, note: 'plaster dust trickles down, after the word'},
  // C1-26/27 the voyage and the beach (whips at 69.12 and 73.53 have no whoosh; the sea carries them)
  {at: 74.3, file: 'sfx/thud-1.wav', vol: 0.2, lead: 0.15, note: 'the raft grounds on the sand'},
  {at: 74.9, file: 'sfx/twinkle-1.wav', vol: 0.09, len: 0.5, note: 'glint on "precious"'},
  // C1-29…32 the sale
  {at: 80.1, file: 'sfx/gull-1.wav', vol: 0.25, note: 'the gull lands on the stone'},
  {at: 80.55, file: 'sfx/paper-1.wav', vol: 0.16, lead: 0.3, len: 1.05, note: 'the receipt flutters in and away'},
  {at: 81.6, file: 'sfx/thud-1.wav', vol: 0.2, lead: 0.15, note: 'the paperwork stack lands'},
  {at: 82.02, file: 'sfx/paper-1.wav', vol: 0.36, skip: 0.55, len: 0.9, note: 'the paperwork scatters'},
  // C1-33 the island remembers
  {at: 82.63, file: 'sfx/pop-1.wav', vol: 0.2, lead: 0.05, note: 'thought bubble 1'},
  {at: 82.88, file: 'sfx/pop-2.wav', vol: 0.06, note: 'thought bubble 2'},
  {at: 83.13, file: 'sfx/pop-1.wav', vol: 0.18, lead: 0.05, note: 'thought bubble 3'},
  {at: 83.43, file: 'sfx/pop-2.wav', vol: 0.12, note: 'thought bubble 4'},
  // C1-34…36 under the sea
  {at: 84.1, file: 'sfx/splash-1.wav', vol: 0.4, lead: 0.02, note: 'the sea rises over the lens'},
  {at: 84.4, file: 'sfx/underwater-1.wav', vol: 0.2, skip: 0.6, len: 1.5, note: 'sinking: bubbles rise past'},
  {at: 85.57, file: 'sfx/crab-1.wav', vol: 0.11, lead: 0.01, len: 0.8, note: 'the crab waves a claw'},
  {at: 86.6, file: 'sfx/underwater-1.wav', vol: 0.18, skip: 2.0, len: 0.95, fadeIn: 0.15, note: 'the family bubble rises'},
  {at: 87.62, file: 'sfx/twinkle-1.wav', vol: 0.09, len: 0.7, note: 'gold glint across the stone'},
  {at: 87.72, file: 'sfx/squeak-1.wav', vol: 0.1, len: 0.9, note: 'the crab polishes'},
  // C1-37/38 the sunset
  {at: 88.6, file: 'sfx/splash-2.wav', vol: 0.4, lead: 0.05, note: 'breaking the surface onto the beach'},
  {at: 90.95, file: 'sfx/twinkle-1.wav', vol: 0.04, len: 0.9, note: 'memory bubbles rise'},
  {at: 93.05, file: 'sfx/ding-1.wav', vol: 0.32, note: 'they glow into one ring'},
];

// ---- ducking: is anyone talking? (same as the opening) ---------------------------------------------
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

// ---- music: "Backwards Walk" continues from the opening ------------------------------------------
// Same level as the opening in the gaps (0.18). Under the voice it ducks deeper (0.038) than the opening's 0.08:
// this stretch of the track is busier, and 0.08 left some quiet words within 1–3 dB of it (measured).
const music = (t: number) => 0.18 - 0.142 * talking(t);

// ---- ambience beds (t = episode seconds) ------------------------------------------------------------
/** The classroom murmur carries over from the opening, gone as the wheel peels the classroom away. */
const classroom = (t: number) => 1.4 * (1 - ramp(t, 34.0, 35.0));
/** The market: busy in the square, softer in the shop doorway, flat when everyone's worn out. */
const market = (t: number) => {
  const shape =
    t < 38.95 ? ramp(t, 33.9, 35.0)
    : t < 45.04 ? 0.75
    : t < 48.02 ? 0.9
    : t < 50.95 ? 0.45
    : 0.35 * (1 - ramp(t, 60.75, 61.5));
  return 0.09 * shape * (1 - 0.35 * talking(t));
};
/** The sea: faint in the village, gone indoors and on the map, big on the voyage, muffled underwater. */
const sea = (t: number) => {
  const level =
    t < 65.3 ? 0
    : t < 67.62 ? 0.3 * ramp(t, 65.3, 65.8)
    : t < 70.6 ? 0
    : t < 73.53 ? 1.0 * ramp(t, 70.6, 71.6)
    : t < 75.69 ? 0.7
    : t < 84.0 ? 0.35
    : t < 88.5 ? 0.2
    : 0.55;
  return 0.7 * level;
};

export const Chapter1Sound: React.FC = () => (
  <>
    <Audio src={lib('music/backwards-walk-instruments.mp3')} trimBefore={START} volume={(f) => music((START + f) / FPS)} />
    <Sequence durationInFrames={fr(35.1)} name="classroom bed">
      <Audio src={lib('amb/amb-classroom-1.mp3')} trimBefore={START} volume={(f) => classroom((START + f) / FPS)} />
    </Sequence>
    <Sequence from={fr(33.9)} durationInFrames={fr(61.5) - fr(33.9)} name="market bed">
      <Audio src={lib('amb/amb-market-1.mp3')} trimBefore={10 * FPS} volume={(f) => market(33.9 + f / FPS)} />
    </Sequence>
    <Sequence from={fr(65.3)} name="sea bed">
      <Audio src={lib('amb/amb-sea-1.mp3')} trimBefore={60 * FPS} volume={(f) => sea(65.3 + f / FPS)} />
    </Sequence>
    {CH1_CUES.map((c, i) => (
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
