# Cryptocurrency: the opening 31.5 s (first moving section)

Status: **APPROVED by the owner (2026-12-04)**, including the match-cut return. **Sound pass APPROVED 2026-12-04**, with fewer whooshes: only the whip pan and the dive keep one.

- Render: `out/the-logic-behind/cryptocurrency/opening.mp4` (1920×1080, 30 fps, 31.5 s, the
  approved voice from `voice/episode.wav`).
- Source: `engine/src/episodes/cryptocurrency/Opening.tsx`, composition `TLB-Crypto-Opening`.
  It's built only from the approved look-dev sets.
- Re-render:
  1. `cd engine && node scripts/use-channel.mjs the-logic-behind`
  2. `npx remotion render src/index.ts TLB-Crypto-Opening ../out/the-logic-behind/cryptocurrency/opening.mp4`

  The audio comes from `engine/public/audio/tlb-crypto/episode.wav`, a gitignored copy of the
  approved mix.

## Engagement check (a development every 3–4 s; Look / Change / Next)

Every development, in seconds:

| Time | What happens |
|---|---|
| 0.3 | dolly in |
| 1.34 | punch-in + collar pop |
| 1.45 | kids turn round |
| 3.2 | whip pan to Mia |
| 3.9 | page nod |
| 4.5 | two-shot |
| 4.95 | Mia's eyes slide up |
| 6.2 | grin wobbles |
| 6.45 | a kid snorts |
| 7.45 | parallax truck |
| 7.6 | host leans in |
| 8.74 | Mia's smug nod |
| 10.0 | move to the coin |
| 10.02 | hologram appears |
| 11.12 | grab |
| 11.75 | empty hand |
| 11.88 | "$1,000s" spins up |
| 12.9 | class goes quiet |
| 13.9 | pull back |
| 14.5 | classroom shrinks into a window; coin becomes a star |
| 15.0 | Earth turns in |
| 16.3 | warms to the old map |
| 16.4 | orbit to the Pacific |
| 17.5 | pin bounces onto Yap |
| 17.7 | dive |
| 18.55 | white-out through the clouds |
| 18.85 | Yap from above, clouds part |
| 19.5 | zoom to the village |
| 19.8 | crane down the stone-money path |
| 20.2 | track |
| 20.6 | the family, orbit around the stone |
| 20.95 | glint |
| 22.3 | heads turn to the sea |
| 22.45 | gull lands on the stone |
| 23.3 | crane up over them |
| 24.6 | the sea rises over the lens |
| 25.0 | sink |
| 26.2 | soft landing ⏸ |
| 26.5 | crab blinks |
| 27.0 | crane up out of the water |
| 27.45 and 28.25 | villagers nod together |
| 28.85 | push in on their stone |
| 29.3 | match-cut: stone → the ₿ on Sam's hoodie |
| 29.56 | collar pop |
| 30.05 | two-shot, Mia's flat stare |

**Longest gap: ~1.5 s** (the final hold), well under 4 s. No camera move repeats back to back.
Ambient life runs under every hold: blinks and breathing on every character, palms swaying, gulls,
glitter on the sea, fish, rising bubbles, swaying weed, drifting clouds, and the hologram's flicker
and spin.

## Quality check (Q1–Q9, from frames every 0.5 s)

- **Q1 focus:** every shot has one subject. The camera move or the light points at it.
- **Q2 depth:** the parallax camera is live in the classroom and the village, there's a blurred
  foreground in each set, and the family stays in focus while the village is soft.
- **Q3 light:** morning windows (classroom) → space → old map → golden Yap → light from the surface
  underwater → golden shore.
- **Q4 consistency:** the approved stills, unchanged.
- **Q5 motion:** everything is eased. The pin bounces, the collar pop and the nods have overshoot
  and settle, and the whip pan has directional motion blur (only on genuinely fast moves).
- **Q6 hierarchy:** ambient motion is small and slow next to the subject's action.
- **Q7 transitions:** all motivated.
  - The classroom shrinks into a window, and the coin becomes a star.
  - We dive through the clouds onto the island.
  - The water rises over the lens, then we sink.
  - We crane up out of the sea.
  - The stone match-cuts to the ₿ badge.
- **Q8 phone:** "YAP" and "$1,000s" are the only words on screen, and both are large.
- **Q9 originality:** no templates and no pop-ins.

## Fixed during review

- **The globe rendered black:** its lighting filters weren't loaded once the classroom left the
  screen.
- **The door truck was blurred like a whip:** blur now kicks in only above whip speed.
- **Sam's grab missed the coin:** the arm angles are now solved so the fist lands in it.
- **The family dolly pushed into a blurry stone:** it's now a crane up over them.
- **The sink showed seams and navy bands:** it's now a feathered dissolve over moving water.
- **The badge was off-centre at the match-cut:** fixed.

## Known gaps / deviations (your call)

1. **Sound pass added (see below).** The music reuses "Backwards Walk" from the milk video. I picked
   it by its tags because I can't listen, so judge it by ear.
2. **The whip back to the classroom (29.3 s) is a match-cut** plus a fast pull-out from the badge,
   not a sideways whip pan. It keeps the stone → ₿ link clean.
3. **Mia's page turn (3.9 s)** is a head nod, not an animated page.
4. **No captions** (long-form). They can be turned on if wanted.

## Sound pass (2026-12-04)

Source: `engine/src/episodes/cryptocurrency/OpeningSound.tsx`. The files are from your Epidemic Sound
subscription, listed in `engine/public/audio-lib/epidemic/SOURCES.md`. They're gitignored, so don't
publish them.

| Time | Sound | Picture |
|---|---|---|
| 0–14.5 and from 29.3 | classroom murmur (dips at 12.9, when the class goes quiet) | classroom |
| 1.34 and 29.56 | small pop | Sam's collar pops |
| 3.3 | fast whoosh | whip pan to Mia |
| 10.05 | short twinkle | the hologram coin appears |
| 11.9 | pop | the "$1,000s" tag |
| 17.5 | boing | the pin bounces onto Yap |
| 18.25 | air whoosh, rising to the white-out | the dive through the clouds |
| 18.4–29.6 | gentle sea; faint while we're under water | Yap, the shore |
| 20.95 | twinkle | glint on the family's stone |
| 22.55 | gull cry | the gull lands |
| 24.8 / 24.95 | splash, then rising bubbles that are gone by 26.45 | the sea rises over the lens, then the sink |
| 26.5 | a single crab click, after a quiet beat | the crab blinks |
| 27.05 | splash | breaking the surface |
| whole opening | music: "Backwards Walk" (instruments stem), soft under the voice and lifting in the gaps | |

**Measured, not just listened to.** I subtracted the approved voice from the render to isolate the new
sound.
- The voice is unchanged (gain 0.996, no time shift).
- Every cue lands within 0.02 s of its picture event.
- While someone is talking, the voice sits a median 15 dB above everything else. At its closest it's
  still 5–8 dB above (the whip at 3.3 and the pin at 17.5, both turned down after the first pass).
- The full mix is -16.5 LUFS overall, peaking at -2.8 dBFS.

**Owner note (2026-12-04): use fewer whooshes.** The whooshes on the hand through the coin, the pull-back
and the match-cut are gone. Only the whip pan and the dive keep one.
