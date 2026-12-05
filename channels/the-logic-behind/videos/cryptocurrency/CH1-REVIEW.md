# Cryptocurrency: chapter 1 animation (31.53–93.99 s, "Before money")

Status:
- **Picture APPROVED by the owner (2026-12-04).** The stills (`CH1-STILLS-REVIEW.md`) were approved the same day.
- **Sound pass APPROVED by the owner (2026-12-05).** See the last section. Chapter 1 is done.

- **Render:** `out/the-logic-behind/cryptocurrency/chapter1.mp4` (1920×1080, 30 fps, 62.5 s). It
  carries the approved voice from `voice/episode.wav`, trimmed to start at 31.53 s.
- **Source:**
  - `engine/src/episodes/cryptocurrency/Chapter1.tsx`, composition `TLB-Crypto-Ch1`;
  - shared helpers in `anim.ts`;
  - the sets are the approved look-dev (`lookdev/Market.tsx`, `Chapter1.tsx`, `Yap.tsx`,
    `Underwater.tsx`, `Globe.tsx`), with small opt-in animation params. With those params left out,
    the sets draw exactly as the approved stills.
- **Rig:** one opt-in addition, `HostState.step` (a walk cycle). Nothing changes when it's left out.
- **Re-render:**
  1. `cd engine && node scripts/use-channel.mjs the-logic-behind`
  2. `npx remotion render src/index.ts TLB-Crypto-Ch1 ../out/the-logic-behind/cryptocurrency/chapter1.mp4 --codec=h264 --crf=18`

  It takes about 4 min.

## Engagement check (a development every 3–4 s; Look / Change / Next)

These are the main developments, in episode seconds. Smaller ones in between (blinks, breathing, the fly,
bunting, the goat, bobbing water) aren't listed.

| Time | What happens |
|---|---|
| 31.53 | the "BEFORE MONEY" wheel rolls into the classroom and wobbles to rest |
| 33.58 | it rolls back and peels the classroom away to reveal the market |
| 35.05 | crane down into the square |
| ~36 | You walks in with the apple crate; an apple bounces; the shoe sole flaps |
| 38.95 | whip pan to the shoe shop, over You's shoulder |
| 40.6 | the hand with the apple rises; glint |
| 42.17 | reverse on the Shoemaker: he pushes it away |
| ~43 | cap lift; the mop springs up; punch-in and shake; scissors bubble |
| 45.04 | whip pan to the barber street: a domino of head-shakes |
| ~47 | the pear gets a bite |
| 48.02 | You plops down on the crate; a fly circles; ZZZ |
| 49.4 | dolly out: the whole market is slumped on crates |
| 50.95 | crane down to the table |
| 52.0 | an arm sweeps the jumble off |
| 53.08 | a scoop of shells bounces in |
| 54.0 | the pepper sack drops and squashes; peppercorns roll |
| 55.25 | the copper rings clink down; a glint runs along them |
| 56.8 | macro on one shell |
| 57.35 | its sparkle fizzles and drops |
| 58.45 | the row of faces |
| 59.15 | they all nod |
| 60.75 | push into a copper ring: the globe shows through the hole |
| 61.75 | the globe turns; the pin bounces onto Yap; "YAP" types on; labels stagger in; PACIFIC OCEAN spreads |
| 64.95 | dive through the clouds, white-out |
| 65.3 | twelve feet: the host walks in, looks up… and up; the tape snaps up; the tag pops |
| 67.62 | the stone rolls into a living room |
| 68.48 | BONK: shake, dust, the lamp swings, the picture tilts, the cat opens one eye |
| 69.12 | whip pan to the route map: a dotted line draws; the canoe icon leads it; push in |
| 71.45 | crossfade to the voyage, rolling with the sea |
| 73.53 | whip pan to the beach: the raft lands |
| 74.9 | glint on "precious" |
| 75.69 | two men push; the stone doesn't move |
| 77.93 | the sale: handshake; a pat on the stone; the buyer walks off and beckons; a gull lands |
| ~80 | a receipt flutters in and away; a paperwork stack scatters |
| 82.44 | crane up: thought bubbles pop over every house |
| 84.0 | foam wipe up the lens; we sink to the sea floor |
| 85.55 | the crab waves a claw |
| 86.55 | a bubble rises with the family inside |
| 87.6 | a gold glint runs across the stone; the crab polishes it |
| 88.5 | foam wipe down to the beach at sunset |
| 89.85 | the kid shows an empty hand |
| 90.9 | memory bubbles rise |
| 92.39 | they gather into one glowing ring (handing over to chapter 2) |

## Q1–Q9 (frozen VISUAL-DIRECTION.md), checked on 0.5 s contact sheets plus full frames

| | Check | Result |
|---|---|---|
| Q1 | one clear focus per shot | ✓ (after fixes 1 and 2 below) |
| Q2 | depth | ✓ parallax planes, blurred foregrounds, soft backgrounds |
| Q3 | light | ✓ the approved grades, plus the sunset grade |
| Q4 | consistency | ✓ the same cast, stone, globe and pin as the opening |
| Q5 | motion has weight | ✓ ease and settle on every move; bounces and squash on drops |
| Q6 | hierarchy | ✓ |
| Q7 | transitions motivated | ✓ the wheel peel, whip pans (4), the iris through the ring, the cloud dive, foam wipes up and down, the ring hand-off |
| Q8 | reads on a phone | ✓ |
| Q9 | original | ✓ |

## What review of the first render caught and fixed

1. **The slump (48–51 s):** You seemed to be standing behind the crate, not sitting on it, and
   the Shoemaker crowded the close-up.
   - Fix: a new `Seated` helper draws the crate behind, the body cut at the seat, and short shins and
     shoes in front.
   - You plops down with a small bounce. The Shoemaker and the fish seller sit on their crates further
     right.
2. **The macro shell (56.8–58 s):** the frame showed a cluster of shells, and the sparkle was too
   small to see. Now one shell sits alone at the table's edge, filling the frame, and the sparkle is
   larger.
3. **The beach (73.5–75.7 s):** the raft was too small to register; it's now 1.5× bigger, with a
   matching glint.
4. **Under the sea (84.4–88.6 s):** the sink and the tilt-up slid the picture down, so a flat teal
   band showed at the top. The moves are now a zoom anchored at the top edge, so no edge can show.
   The family bubble is bigger (r 86 → 120) so the faces read.

## Known gaps / your call

- **The kid's empty hand** at 89.85 s uses Sam's pose. At that size it can still read a little like a
  wave.
- **No distance on the route map** (as in the stills: sources differ, and the narration says
  "hundreds of miles").

## Sound pass (2026-12-05)

- **Source:** `engine/src/episodes/cryptocurrency/Chapter1Sound.tsx`, mounted in `Chapter1.tsx`.
  - Rendering with `--props='{"voice":false}'` mutes the narration, to measure the sound on its own.
- **Files:** 12 new Epidemic Sound files, approved by the owner. They're listed in
  `engine/public/audio-lib/epidemic/SOURCES.md`; they're gitignored and must not be redistributed.
  The rest reuse the opening's files.

**Beds**

| Time | Bed |
|---|---|
| to 35 | the classroom murmur carries over from the opening and fades as the wheel peels the classroom away |
| 34–61.5 | the market: busy in the square, softer in the shop doorway, flat when everyone's worn out, low at the table, gone into the ring |
| 65.3 on | the sea: faint in the village, silent indoors and on the map, big on the voyage, muffled under water, back for the sunset |
| whole chapter | music: "Backwards Walk" continues from the opening at the same level in the gaps, but dips lower under the voice (see the note below) |

**Whooshes: two only** (owner's rule): the first whip pan (38.95) and the cloud dive (64.9). The other
three whip pans are carried by the bed changing under the cut.

**Cues**

| Time | Sound | Picture |
|---|---|---|
| 31.62 / 32.55 / 33.62 | stone rolling, a thud, rolling away | the chapter wheel |
| 37.65 | pop | You catches the apple |
| 38.95 | fast whoosh | whip to the shoe shop |
| 41.2 | twinkle | the apple's glint |
| 43.82 | boing | the mop springs up |
| 44.3 | two scissor snips | the haircut bubble |
| 47.47 / 47.77 | two crunchy bites | the pear |
| 48.17 / 48.3 | soft thud, a fly buzzing | You plops onto the crate |
| 53.23 / 54.22 / 55.43 | shells clatter, a sack thud, rings clink | the table fills up |
| 55.65 / 57.36 | twinkle; a cut-short twinkle | the rings' glint; the sparkle that fizzles |
| 62.73 / 62.97–63.14 | boing, three typing ticks | the pin drops; "YAP" types on (as the voice says "Yap") |
| 64.9 | air whoosh | the dive |
| 66.3 / 66.45 | tape-measure snap, pop | the 12 ft tape and tag |
| 67.62 / 68.48 / 68.76 | stone roll, BONK, plaster trickle | the living room |
| 74.3 / 74.9 | soft thud, twinkle | the raft lands; "precious" |
| 80.1 / 80.55 / 81.6 / 82.02 | gull, paper flutter, thud, paper scatter | the sale |
| 82.63–83.43 | four soft pops | thought bubbles over the houses |
| 84.1 / 84.4 | splash, sinking bubbles | under the sea |
| 85.57 / 86.6 | crab clicks, a bubble rising | the claw wave; the family bubble |
| 87.62 / 87.72 | twinkle, polishing squeak | the gold glint; the crab polishes |
| 88.6 | splash | up onto the sunset beach |
| 90.95 / 93.05 | soft twinkle, chime | memories rise and glow into one ring |

**Measured on a render with the voice muted, against the approved voice file:**
- The voice is unchanged: gain 1.000, no time shift.
- Every cue's attack lands within 0.06 s of its picture event, except the scissors (+0.08 s) and the sinking bubbles (+0.11 s).
- While someone is talking, the voice sits a median 23 dB above everything else; 95% of the time
  it's 8.6 dB or more above.
- At its closest it's +5 dB or more, with one exception: the quiet end of "something" at 91.5 s,
  where it's +4.2 dB.
- Several cues were turned down to get there: the stone rolls, the plop, the sack, the ticks, the
  crab, and three twinkles.

**Notes for your ear:**
- **The BONK** lands exactly on the start of "ceiling" (68.48 s) in the approved voice. It's kept short
  and fairly quiet so the word stays clear, and the plaster trickle waits until the word ends.
  - If it feels too soft, the fix is a louder BONK with the word slightly masked. I'd keep it as is.
- **The music ducks deeper under the voice than in the opening** (0.038 vs 0.08). This stretch of the
  track is busier, and the opening's level left quiet words only 1–3 dB clear.
  - In the gaps it's the same level as the opening.
  - So where the two sections join, the music under speech is about 6 dB lower in chapter 1.
- **The sole flap and the cat** have no sound; I didn't find a clean fit and kept the mix uncluttered.
- I can't listen, so the files were chosen by title and measured envelope. Please judge the market
  bed and the bite by ear.
