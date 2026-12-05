// THE LOGIC BEHIND · Cryptocurrency · sound pass for the opening 31.5 s (2026-12-04).
// Epidemic Sound files from the user's subscription (engine/public/audio-lib/epidemic/, gitignored;
// see SOURCES.md there). Every cue is timed to a picture event in Opening.tsx; the times match the
// engagement table in OPENING-REVIEW.md. Music ducks under the voice using the word times.
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import timeline from '../../../../channels/the-logic-behind/videos/cryptocurrency/voice/timeline.json';

const FPS = 30;
const lib = (p: string) => staticFile(`audio-lib/epidemic/${p}`);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
/** 0 → 1 between a and b (linear; used for fades). */
const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

// ---- one-shot effects ------------------------------------------------------------------------------
// at = when the sound's own attack should land (seconds); lead = where that attack sits in the file.
// skip = seconds trimmed off the front of the file (its attack then lands at `at`).
type Cue = {at: number; file: string; vol: number; lead?: number; skip?: number; len?: number; note: string};
// Whooshes are used sparingly (owner, 2026-12-04): only the whip pan and the dive.
export const CUES: Cue[] = [
  {at: 1.34, file: 'sfx/pop-lid-1.wav', vol: 0.32, lead: 0.05, note: 'Sam pops his collar on "rich"'},
  {at: 3.3, file: 'sfx/whoosh-fast-1.wav', vol: 0.33, lead: 0.1, note: 'whip pan to Mia'},
  {at: 10.05, file: 'sfx/twinkle-1.wav', vol: 0.22, len: 0.7, note: 'the hologram coin appears'},
  {at: 11.9, file: 'sfx/pop-2.wav', vol: 0.35, note: '"$1,000s" tag spins up'},
  {at: 17.5, file: 'sfx/boing-1.wav', vol: 0.17, lead: 0.04, note: 'the pin bounces onto Yap'},
  {at: 18.25, file: 'sfx/whoosh-1.wav', vol: 1.6, note: 'dive through the clouds'},
  {at: 20.95, file: 'sfx/twinkle-1.wav', vol: 0.18, len: 0.6, note: 'glint on the family stone'},
  {at: 22.55, file: 'sfx/gull-1.wav', vol: 0.25, note: 'the gull calls as it lands'},
  {at: 24.8, file: 'sfx/splash-1.wav', vol: 0.4, note: 'the sea rises over the lens'},
  {at: 24.95, file: 'sfx/underwater-1.wav', vol: 0.4, skip: 0.6, len: 1.5, note: 'sinking: bubbles rise past (out before the crab)'},
  {at: 26.5, file: 'sfx/crab-1.wav', vol: 0.45, lead: 0.01, len: 0.4, note: 'the crab blinks (one click)'},
  {at: 27.05, file: 'sfx/splash-2.wav', vol: 0.45, note: 'the camera breaks the surface'},
  {at: 29.56, file: 'sfx/pop-lid-1.wav', vol: 0.3, lead: 0.05, note: "Sam's second collar pop"},
];

// ---- ducking: is anyone talking? -------------------------------------------------------------------
type Word = {start_ms: number; end_ms: number};
const SPANS: [number, number][] = [];
for (const l of (timeline as unknown as {lines: {words: Word[]}[]}).lines)
  for (const w of l.words) {
    const s = w.start_ms / 1000, e = w.end_ms / 1000;
    const last = SPANS[SPANS.length - 1];
    if (last && s - last[1] < 0.35) last[1] = Math.max(last[1], e);
    else SPANS.push([s, e]);
  }
/** 1 while the voice is speaking, easing in 0.15 s before a phrase and out 0.4 s after it. */
const talking = (t: number) => {
  let v = 0;
  for (const [s, e] of SPANS) {
    if (t < s - 0.15 || t > e + 0.4) continue;
    v = Math.max(v, t < s ? ramp(t, s - 0.15, s) : t > e ? 1 - ramp(t, e, e + 0.4) : 1);
  }
  return v;
};

// ---- music: "Backwards Walk" (instruments stem), soft under the voice, lifts in the gaps ------------
const music = (t: number) => {
  const level = 0.18 - 0.1 * talking(t); // ≈ -35 LUFS under speech (voice -16.5), ≈ -28 in the gaps
  return level * ramp(t, 0, 1.2);
};

// ---- ambience beds -----------------------------------------------------------------------------------
/** Classroom murmur: there from the start, goes quiet with the class at 12.9 s, back for the return. */
const classroom = (t: number) =>
  t < 15 ? 1.6 * (1 - 0.8 * ramp(t, 12.7, 13.2)) * (1 - ramp(t, 14.4, 15.0)) : 1.4 * ramp(t, 29.3, 29.8);
/** Yap's sea: fades in as the clouds part, muffled under water, back on the shore, gone at the match-cut. */
const sea = (t: number) => {
  if (t < 18.4 || t > 29.6) return 0;
  const inn = ramp(t, 18.4, 19.6);
  const under = t > 24.8 && t < 27.05 ? 0.25 : 1; // under water the waves are far away
  const out = 1 - ramp(t, 29.2, 29.6);
  return 0.7 * inn * under * out;
};

export const OpeningSound: React.FC = () => (
  <>
    <Audio src={lib('music/backwards-walk-instruments.mp3')} volume={(f) => music(f / FPS)} />
    <Audio src={lib('amb/amb-classroom-1.mp3')} volume={(f) => classroom(f / FPS)} />
    <Sequence from={Math.round(18.4 * FPS)} name="sea bed">
      <Audio src={lib('amb/amb-sea-1.mp3')} trimBefore={20 * FPS} volume={(f) => sea(18.4 + f / FPS)} />
    </Sequence>
    {CUES.map((c, i) => (
      <Sequence
        key={i}
        name={c.note}
        from={Math.max(0, Math.round((c.at - (c.lead ?? 0)) * FPS))}
        durationInFrames={c.len ? Math.round(c.len * FPS) : undefined}
      >
        <Audio
          src={lib(c.file)}
          trimBefore={c.skip ? Math.round(c.skip * FPS) : undefined}
          volume={(f) => (c.len ? c.vol * (1 - ramp(f / FPS, c.len - 0.12, c.len)) : c.vol)}
        />
      </Sequence>
    ))}
  </>
);
