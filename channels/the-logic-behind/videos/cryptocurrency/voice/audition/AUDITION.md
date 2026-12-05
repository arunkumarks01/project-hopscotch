# Crypto episode: voice and timing audition

Listen to these two files, then approve or change the voices and the pauses. The rest of the
episode is not generated until you approve.

| File | What it is | Length |
|---|---|---|
| `hook.wav` | The full opening hook: Sam, Mia (`mia_g`), host, with comic pauses | 31.3 s |
| `barter.wav` | Chapter 1's shoe shop: host, "you", the shoemaker | 13.8 s |
| `mia_d.wav`, `mia_e.wav`, `mia_g.wav` | Mia round 2: each locked option says her profile sample, then all three of her lines in the episode | ~13 s each |

## Voices (all approved)

| Character | Pick | Alternatives to compare | Measured pitch |
|---|---|---|---|
| Host | unchanged, locked | (none) | ~128 Hz |
| Sam | `sam_a` (**approved**) | (none) | ~290 Hz |
| Mia | `mia_g` (**approved**, round 2): young woman, calm, dry, alto | `mia_d` (mature 12-year-old), `mia_e` (13-year-old alto). Owner rejected `mia_c` as too young. | lines ~195 Hz (d and e ~312 Hz) |
| Shoemaker | `shoemaker_a` (**approved**) | (none) | ~160 Hz |
| You | `you_c` (**approved**) | (none) | (not measured) |

The alternatives are in `channels/the-logic-behind/voice/candidates/cryptocurrency/`. Each one
says that character's first line. `you_b` mispronounced its line, so it's out.

To swap a voice (for example Sam to `sam_b`), run from `voice/`:

```bash
.venv/bin/python profile_ref.py the-logic-behind cryptocurrency sam b "Okay, okay, listen. I have a plan, and honestly, it's the best plan anyone in this class has ever had."
```

Then regenerate that character's lines (`synth.py ... --only h-1 h-3`) and rebuild the timeline.
When you approve, each lock in `channels/the-logic-behind/voice/voices.json` changes from
"provisional" to "picked". Sam and Mia are channel-level profiles, so they'll sound the same in
every TLB video.

## Comic timing (edit `../../timing.json`; no voice regeneration needed)

All pauses are measured from the end of one bit of speech to the start of the next. Silence
already at the edges of a clip is trimmed, so pauses never double up.

| Where | Pause | Why |
|---|---|---|
| Before Mia's "Cool. Show me." | +250 ms | she doesn't even look up |
| Sam's "It's... on the internet" | 500 ms after "It's" | the beat where he realises he can't show it |
| Before "And honestly? Mia has a point." | +450 ms | let Sam's line land |
| After the big question | +500 ms | let it hang |
| Before "It was at the bottom of the sea." | +700 ms, then +500 ms after | beat before the reveal; room for the camera to sink |
| "...still counted. So Sam's in good company." | 550 ms after "counted" | the button |
| Before the shoemaker's line | +200 ms | barely lets you finish |
| Before "So now you're hunting for a barber..." | +400 ms | deadpan |

Base gaps between lines (speaker change, a quick back-and-forth, scene and chapter changes) are
channel defaults in `channels/the-logic-behind/voice/timing.json`.

Loudness: every line is brought to -16 LUFS (±1), and a limiter keeps peaks at -1.5 dBFS.

Rebuild after changing pauses (from `voice/`):

```bash
.venv/bin/python timeline.py the-logic-behind cryptocurrency --chapter hook --mix ../channels/the-logic-behind/videos/cryptocurrency/voice/audition/hook.wav
```

`timeline.hook.json` / `timeline.barter.json` hold the absolute times of every line, word,
beat, gag cue and speaker change, for animation, character reactions and sound effects.

## Mia, round 2

The owner rejected `mia_c` and asked for a more mature Mia. Each option was locked properly (a
5–6 s profile sample in the same voice) and then voiced her three real lines: "Cool. Show me.",
"From who?" and "So your money is basically an underwater rock." Measured on those lines,
`mia_d` and `mia_e` stay in a child's pitch range (~312 Hz), while `mia_g` is clearly more mature
(~195 Hz). To switch to `mia_d` or `mia_e`, run `profile_ref.py ... mia d` (or `e`) with the
same sample text; it's deterministic, so you get exactly the voice in the reel.

The owner approved `mia_g` on 2026-12-04. All five voices are now locked.

## Full episode

`../episode.wav` (9:00, -16.5 LUFS) and `../timeline.json`: **approved by the owner on 2026-12-04**. Three lines are re-takes (c5-5, c6-3, c3-26) and c4-20 is kept as is; all four are pinned in `../takes.json`, so re-voicing the whole episode reproduces exactly this audio.
