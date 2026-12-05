// THE LOGIC BEHIND · Cryptocurrency · sound pass for chapter 2, "Who Needs a Bank?" (93.99–153.25 s), 2026-12-05.
// Epidemic Sound files from the user's subscription (engine/public/audio-lib/epidemic/, gitignored; see
// SOURCES.md there). Every cue is timed to a picture event in Chapter2.tsx (episode seconds, matching the
// engagement table in CH2-REVIEW.md). Same mixing rules as the approved opening and chapter 1: music ducks under
// the voice; whooshes only on the two biggest moves (owner, 2026-12-04) — here the dive into the UK pin (102.0)
// and the whip pan to the map (129.84). The second whip pan (137.65) is carried by the bed changing under the cut.
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import timeline from '../../../../channels/the-logic-behind/videos/cryptocurrency/voice/timeline.json';

const FPS = 30;
/** Chapter 2 starts at this episode frame (= CH2_START_FRAME in Chapter2.tsx). */
const START = 2820;
const lib = (p: string) => staticFile(`audio-lib/epidemic/${p}`);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
/** Episode seconds → chapter frame. */
const fr = (t: number) => Math.round(t * FPS) - START;

// ---- one-shot effects (episode seconds) ------------------------------------------------------------
// at = when the sound's own attack lands; lead = where that attack sits in the file (measured);
// skip = seconds trimmed off the front; len = play only this long (0.12 s fade out); fadeIn = seconds.
type Cue = {at: number; file: string; vol: number; lead?: number; skip?: number; len?: number; fadeIn?: number; note: string};

/** Small repeated ticks (typing, the page counter, phones lighting up). */
const ticks = (times: number[], vol: number, note: string): Cue[] =>
  times.map((at, i) => ({at, file: i % 2 ? 'sfx/tick-2.wav' : 'sfx/tick-1.wav', vol: vol * (0.8 + 0.2 * ((i * 7) % 3)), note}));
const typingTimes = Array.from({length: 13}, (_, i) => 123.05 + i * 0.09 + ((i * 5) % 4) * 0.012);
const digitTimes = Array.from({length: 12}, (_, i) => 105.5 + i * 0.092 + ((i * 3) % 3) * 0.01);
const pageTimes = Array.from({length: 8}, (_, i) => 125.25 + ((i + 1) * 0.65) / 8.999);
const standUps = [151.92, 152.0, 152.08, 152.17, 152.24, 152.33, 152.4, 152.5, 152.58, 152.68];

export const CH2_CUES: Cue[] = [
  // C2-01 the ring becomes a coin and drops into the corner shop
  {at: 94.08, file: 'sfx/twinkle-1.wav', vol: 0.1, len: 0.5, note: 'the glowing ring shrinks into a coin'},
  {at: 94.9, file: 'sfx/rings-1.wav', vol: 0.18, lead: 0.25, len: 0.6, note: 'the coin clinks into the wallet'},
  // C2-02 the bank card
  {at: 96.35, file: 'sfx/pop-lid-1.wav', vol: 0.12, lead: 0.05, note: 'the card flips out of the wallet'},
  {at: 97.12, file: 'sfx/thud-1.wav', vol: 0.28, lead: 0.14, note: 'the card slaps down on the counter'},
  {at: 97.2, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.5, note: 'glint on the card'},
  {at: 97.45, file: 'sfx/tick-2.wav', vol: 0.45, note: 'the finger taps the card'},
  // C2-03 the moth
  {at: 98.58, file: 'sfx/fly-1.wav', vol: 0.07, len: 1.0, fadeIn: 0.2, note: 'the moth flutters out of the wallet'},
  // C2-05 the globe through the lens
  {at: 100.45, file: 'sfx/twinkle-1.wav', vol: 0.07, len: 0.6, note: 'the globe opens inside the glasses lens'},
  {at: 100.59, file: 'sfx/boing-1.wav', vol: 0.07, lead: 0.04, note: 'the pin bounces onto the UK'},
  {at: 102.2, file: 'sfx/whoosh-1.wav', vol: 1.1, lead: 0.2, note: 'dive into the pin (whoosh 1 of 2)'},
  // C2-06/07 the jar
  {at: 102.4, file: 'sfx/paper-1.wav', vol: 0.1, lead: 0.34, len: 1.0, note: 'notes tumble down the jar'},
  {at: 103.2, file: 'sfx/rings-1.wav', vol: 0.08, lead: 0.25, len: 0.8, note: 'the coins land in the thin layer'},
  {at: 103.7, file: 'sfx/pop-1.wav', vol: 0.12, lead: 0.05, note: 'the 3% label pops in'},
  ...ticks(digitTimes, 0.2, 'digits fill the rest of the jar'),
  // C2-08 the vault
  {at: 107.13, file: 'sfx/vault-door-1.wav', vol: 0.2, lead: 0.08, len: 1.2, note: 'the vault door swings open'},
  {at: 108.15, file: 'sfx/ding-1.wav', vol: 0.12, note: 'one small laptop'},
  // C2-09 the Notebook
  {at: 109.05, file: 'sfx/twinkle-1.wav', vol: 0.12, len: 0.8, note: 'the dive into the laptop screen'},
  ...ticks([109.35, 109.537, 109.724, 109.911, 110.098, 110.285], 0.3, 'a name writes into the Notebook'),
  {at: 111.13, file: 'sfx/ding-1.wav', vol: 0.14, note: 'MIA 30 ticks over to 31'},
  // C2-10…12 the Banker
  {at: 112.75, file: 'sfx/twinkle-1.wav', vol: 0.09, len: 0.5, note: 'the Banker beams'},
  {at: 114.1, file: 'sfx/squeak-1.wav', vol: 0.1, len: 0.5, note: 'he straightens his tie'},
  {at: 114.7, file: 'sfx/thud-1.wav', vol: 0.12, lead: 0.14, note: 'the Notebook snaps shut into his arms'},
  {at: 115.75, file: 'sfx/tick-2.wav', vol: 0.25, note: 'calendar page flips'},
  {at: 115.87, file: 'sfx/tick-1.wav', vol: 0.22, note: 'and again'},
  {at: 115.98, file: 'sfx/tick-2.wav', vol: 0.25, note: 'and again'},
  {at: 116.1, file: 'sfx/tick-1.wav', vol: 0.3, note: 'it lands on 2008'},
  {at: 117.28, file: 'sfx/paper-1.wav', vol: 0.25, skip: 0.55, len: 0.6, note: 'the 2008 page tears off'},
  // C2-13/14 2008
  {at: 117.72, file: 'sfx/boing-1.wav', vol: 0.08, lead: 0.04, note: 'the banks wobble like jelly'},
  {at: 118.9, file: 'sfx/debris-1.wav', vol: 0.15, lead: 0.1, skip: 0.7, len: 1.2, note: 'the middle bank buckles'},
  {at: 119.1, file: 'sfx/paper-1.wav', vol: 0.1, lead: 0.34, len: 1.0, note: 'papers blow out'},
  {at: 120.62, file: 'sfx/thud-1.wav', vol: 0.15, lead: 0.14, note: 'the life ring lands'},
  {at: 120.65, file: 'sfx/boing-1.wav', vol: 0.07, lead: 0.04, note: 'the bank stops wobbling'},
  // C2-15…18 Satoshi
  ...ticks(typingTimes, 0.11, 'typing in the lit window'),
  {at: 125.25, file: 'sfx/paper-1.wav', vol: 0.2, lead: 0.34, len: 1.0, note: 'the pages fan out'},
  ...ticks(pageTimes, 0.15, 'page counter ticks up'),
  {at: 126.1, file: 'sfx/paper-1.wav', vol: 0.18, lead: 0.08, skip: 1.0, len: 1.2, note: 'pages fold into paper planes and fly out'},
  {at: 126.85, file: 'sfx/squeak-1.wav', vol: 0.1, lead: 0.04, len: 0.5, note: 'the chair swivels round'},
  {at: 128.2, file: 'sfx/pop-lid-1.wav', vol: 0.1, lead: 0.05, note: 'the "?" pops up'},
  // C2-19…21 straight to anyone
  {at: 129.84, file: 'sfx/whoosh-fast-1.wav', vol: 0.3, lead: 0.1, note: 'whip pan to the map (whoosh 2 of 2)'},
  {at: 131.15, file: 'sfx/pop-1.wav', vol: 0.14, lead: 0.05, note: 'the coin lifts off the phone'},
  {at: 131.4, file: 'sfx/twinkle-1.wav', vol: 0.1, len: 0.6, note: 'it zips toward the bank'},
  ...ticks([131.85, 131.97, 132.09, 132.22], 0.25, 'other phones light up'),
  {at: 132.95, file: 'sfx/pop-lid-1.wav', vol: 0.12, lead: 0.05, note: 'the bank steps aside, offended'},
  {at: 133.05, file: 'sfx/twinkle-1.wav', vol: 0.1, len: 0.6, note: 'the coin zips past to Mia'},
  {at: 133.42, file: 'sfx/ding-1.wav', vol: 0.16, note: 'GOT IT'},
  {at: 134.7, file: 'sfx/boing-1.wav', vol: 0.1, lead: 0.04, note: 'the barrier swings up'},
  {at: 135.42, file: 'sfx/bonk-1.wav', vol: 0.2, lead: 0.03, len: 0.25, note: 'the coin smacks the barrier (short: it lands on "problem")'},
  // C2-22 copy, paste
  {at: 135.92, file: 'sfx/tick-1.wav', vol: 0.5, note: 'Ctrl'},
  {at: 136.0, file: 'sfx/tick-2.wav', vol: 0.5, note: 'C'},
  {at: 136.34, file: 'sfx/tick-1.wav', vol: 0.5, note: 'Ctrl'},
  {at: 136.46, file: 'sfx/tick-2.wav', vol: 0.5, note: 'V'},
  {at: 136.78, file: 'sfx/pop-lid-1.wav', vol: 0.15, lead: 0.05, note: 'snap to the screen'},
  {at: 137.0, file: 'sfx/pop-1.wav', vol: 0.1, lead: 0.05, note: 'the copy pops out'},
  {at: 137.0, file: 'sfx/twinkle-1.wav', vol: 0.05, len: 0.6, note: 'and sparkles'},
  // C2-23…26 double spending in the corner shop (the whip at 137.65 has no whoosh; the bed carries it)
  {at: 139.13, file: 'sfx/thud-1.wav', vol: 0.2, lead: 0.14, note: 'the coin slaps the counter'},
  {at: 139.15, file: 'sfx/rings-1.wav', vol: 0.15, lead: 0.25, len: 0.5, note: 'with a clink'},
  {at: 139.5, file: 'sfx/paper-1.wav', vol: 0.08, lead: 0.34, len: 0.5, note: 'one candy bar slides over'},
  {at: 140.52, file: 'sfx/tick-2.wav', vol: 0.5, note: 'Sam taps his phone'},
  {at: 140.8, file: 'sfx/pop-1.wav', vol: 0.2, lead: 0.05, note: 'the coin doubles'},
  {at: 140.8, file: 'sfx/twinkle-1.wav', vol: 0.18, len: 0.6, note: 'with a flash'},
  {at: 141.49, file: 'sfx/shells-1.wav', vol: 0.25, lead: 0.09, skip: 0.9, len: 1.0, note: 'the candy pile shoots up'},
  {at: 142.05, file: 'sfx/thud-1.wav', vol: 0.18, lead: 0.14, note: 'the pile settles'},
  {at: 142.58, file: 'sfx/pop-lid-1.wav', vol: 0.2, lead: 0.05, note: 'freeze: "double spending"'},
  {at: 142.75, file: 'sfx/twinkle-1.wav', vol: 0.05, len: 0.4, note: 'the coins rise, ringed in red'},
  {at: 143.0, file: 'sfx/thud-1.wav', vol: 0.06, lead: 0.14, note: 'Mia lifts the slate'},
  {at: 144.2, file: 'sfx/glitch-1.wav', vol: 0.7, lead: 0.02, len: 1.2, note: 'the copies multiply and glitch'},
  {at: 144.3, file: 'sfx/pop-2.wav', vol: 0.1, note: 'copy 1'},
  {at: 144.6, file: 'sfx/pop-2.wav', vol: 0.08, note: 'copy 2'},
  {at: 144.9, file: 'sfx/pop-2.wav', vol: 0.1, note: 'copy 3'},
  {at: 145.2, file: 'sfx/pop-2.wav', vol: 0.08, note: 'copy 4'},
  {at: 145.5, file: 'sfx/shells-1.wav', vol: 0.05, skip: 1.0, len: 0.6, note: 'the pile wobbles'},
  {at: 145.55, file: 'sfx/pop-2.wav', vol: 0.05, note: 'the shopkeeper\'s hand pokes out'},
  // C2-27/28 the Banker checks, then vanishes
  {at: 146.3, file: 'sfx/twinkle-1.wav', vol: 0.1, len: 0.6, note: 'the copied coin floats up to him'},
  ...ticks([147.1, 147.25, 147.4, 147.55], 0.22, 'his finger runs down the Notebook'),
  {at: 147.68, file: 'sfx/bonk-1.wav', vol: 0.12, lead: 0.03, len: 0.25, note: 'SPENT stamps down'},
  {at: 147.8, file: 'sfx/twinkle-1.wav', vol: 0.05, len: 0.3, note: 'the copy… fizzles (cut short on purpose, like the shell)'},
  {at: 148.58, file: 'sfx/pop-lid-1.wav', vol: 0.14, lead: 0.05, note: 'puff: he vanishes'},
  {at: 148.6, file: 'sfx/pop-1.wav', vol: 0.07, lead: 0.05, note: 'in a puff of smoke'},
  {at: 148.98, file: 'sfx/thud-1.wav', vol: 0.22, lead: 0.14, note: 'the Notebook drops flat onto the desk'},
  // C2-29…31 the empty hall, and everybody
  {at: 149.75, file: 'sfx/twinkle-1.wav', vol: 0.06, len: 0.5, note: 'the lonely coin hovers'},
  {at: 150.0, file: 'sfx/squeak-1.wav', vol: 0.04, len: 0.4, note: 'the empty chair turns'},
  {at: 151.1, file: 'sfx/twinkle-1.wav', vol: 0.08, len: 0.5, note: "Satoshi's finger goes up"},
  ...standUps.map((at, i): Cue => ({at, file: i % 2 ? 'sfx/pop-2.wav' : 'sfx/pop-1.wav', vol: i % 2 ? 0.08 : 0.1, lead: i % 2 ? 0 : 0.26, note: 'people stand up, row by row'})),
  {at: 152.55, file: 'sfx/ding-1.wav', vol: 0.15, note: 'everybody'},
];

// ---- ducking: is anyone talking? (same as the opening and chapter 1) ---------------------------------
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

// ---- music: "Backwards Walk" continues from chapter 1 ------------------------------------------------
// Same levels as chapter 1. The track is 53 bars of 2.264 s (119.99 s) plus a 1.75 s tail, so a second copy starts
// from its beginning at 119.99 s, exactly on the bar line, while the first one's tail fades out.
const LOOP_AT = 119.99;
const musicLevel = (t: number) => 0.18 - 0.142 * talking(t);
const musicA = (t: number) => musicLevel(t) * (1 - ramp(t, LOOP_AT - 0.3, LOOP_AT + 1.3));
const musicB = (t: number) => musicLevel(t) * ramp(t, LOOP_AT, LOOP_AT + 0.5);

// ---- ambience beds (t = episode seconds) -------------------------------------------------------------
// Volumes were set from each file's measured loudness so the beds sit at about -38…-45 dB, as in chapter 1.
/** The corner shop: the street, faint through the window. */
const shop = (t: number) => 0.04 * ramp(t, 94.3, 95.2) * (1 - ramp(t, 99.9, 100.4));
/** The vault: a low hum that swells as the door opens. */
const vault = (t: number) => 0.3 * ramp(t, 106.5, 107.3) * (1 - ramp(t, 108.7, 109.4)) * (1 + 0.2 * ramp(t, 107.13, 107.6));
/** The Banker's hall: the queue murmurs; the crowd comes back at the end. */
const queue = (t: number) => {
  const hall = ramp(t, 112.1, 112.8) * (1 - ramp(t, 116.9, 117.5));
  const crowd = ramp(t, 151.9, 153.0);
  return 1.2 * Math.max(hall, crowd) * (1 - 0.35 * talking(t));
};
/** 2008: traffic, a siren far off. */
const city = (t: number) => 0.082 * ramp(t, 117.3, 118.1) * (1 - ramp(t, 121.2, 121.9)) * (1 - 0.35 * talking(t));
/** Night: crickets, distant traffic hum. */
const night = (t: number) => 0.75 * ramp(t, 121.1, 121.9) * (1 - ramp(t, 129.5, 130.0)) * (1 - 0.3 * talking(t));
/** The rooftops: the city from above, far away. */
const roofs = (t: number) => 0.04 * ramp(t, 129.8, 130.6) * (1 - ramp(t, 135.4, 136.0));
/** Back in the corner shop. */
const shop2 = (t: number) => 0.04 * ramp(t, 137.4, 138.1) * (1 - ramp(t, 145.9, 146.5));

const Bed: React.FC<{name: string; file: string; from: number; to: number; trim?: number; vol: (t: number) => number}> = ({name, file, from, to, trim = 0, vol}) => (
  <Sequence name={name} from={fr(from)} durationInFrames={fr(to) - fr(from)}>
    <Audio src={lib(file)} trimBefore={Math.round(trim * FPS)} volume={(f) => vol(from + f / FPS)} />
  </Sequence>
);

export const Chapter2Sound: React.FC = () => (
  <>
    <Audio src={lib('music/backwards-walk-instruments.mp3')} trimBefore={START} volume={(f) => musicA((START + f) / FPS)} />
    <Sequence name="music loop" from={fr(LOOP_AT)}>
      <Audio src={lib('music/backwards-walk-instruments.mp3')} volume={(f) => musicB(LOOP_AT + f / FPS)} />
    </Sequence>
    <Bed name="shop bed" file="amb/amb-market-1.mp3" from={94.3} to={100.5} trim={20} vol={shop} />
    <Bed name="vault hum" file="amb/amb-vault-1.mp3" from={106.5} to={109.5} vol={vault} />
    <Bed name="queue murmur" file="amb/amb-classroom-1.mp3" from={112.1} to={117.6} trim={20} vol={queue} />
    <Bed name="city bed" file="amb/amb-city-1.mp3" from={117.3} to={122.0} vol={city} />
    <Bed name="night bed" file="amb/amb-night-1.mp3" from={121.1} to={130.1} vol={night} />
    <Bed name="rooftops bed" file="amb/amb-city-1.mp3" from={129.8} to={136.1} trim={30} vol={roofs} />
    <Bed name="shop bed 2" file="amb/amb-market-1.mp3" from={137.4} to={146.6} trim={40} vol={shop2} />
    <Bed name="crowd murmur" file="amb/amb-classroom-1.mp3" from={151.8} to={153.25} trim={40} vol={queue} />
    {CH2_CUES.map((c, i) => (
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
