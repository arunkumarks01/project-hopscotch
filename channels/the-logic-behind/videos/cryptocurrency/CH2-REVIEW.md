# Cryptocurrency: chapter 2 animation (93.99–153.25 s, "Who Needs a Bank?")

Status:
- **Picture APPROVED by the owner (2026-12-05).** The stills (`CH2-STILLS-REVIEW.md`) were approved the same day.
- **Sound pass APPROVED by the owner (2026-12-05).** See the last section. Chapter 2 is done.

- **Render:** `out/the-logic-behind/cryptocurrency/chapter2.mp4` (1920×1080, 30 fps, 59.3 s).
  - It carries the approved voice from `voice/episode.wav`, trimmed to start at 93.99 s.
  - It now carries the sound pass too (see the last section).
- **Source:**
  - `engine/src/episodes/cryptocurrency/Chapter2.tsx`, composition `TLB-Crypto-Ch2`.
  - The sets are the approved look-dev (`lookdev/Chapter2.tsx`, `lookdev/Chapter2Sets.tsx`), with
    opt-in animation params. With those params left out, all 12 stills redraw pixel-identical to the
    approved contact sheet (checked).
  - Two small things are new in the episode file:
    - the night apartment block (C2-15);
    - the striped barrier (C2-21).
- **Re-render:**
  1. `cd engine && node scripts/use-channel.mjs the-logic-behind`
  2. `npx remotion render src/index.ts TLB-Crypto-Ch2 ../out/the-logic-behind/cryptocurrency/chapter2.mp4 --codec=h264 --crf=18 --concurrency=2`

  It takes about 6 min. At concurrency 4 the render browser crashed once under load.

## Engagement check (a development every 3–4 s; Look / Change / Next)

These are the main developments, in episode seconds. Smaller ones in between (blinks, breathing,
lip-sync, the moth's flutter, the coin's bob, the "?" bobbing) aren't listed.

| Time | What happens |
|---|---|
| 93.99 | chapter 1's glowing ring shrinks into a gold coin and drops out of the sunset sky |
| 94.5 | match cut: the coin falls into the corner shop; the camera tilts down with it |
| 94.9 | it lands in the host's wallet; the wallet dips |
| 95.29 | "right?": head tilt, curious |
| 96.01 | the bank card flips out of the wallet and spins up past the lens |
| 96.55 | the host points at the lens |
| 96.95 | insert: the card slaps down on the counter (squash, dust): **WHO NEEDS A BANK? 2** |
| 97.4 | the finger taps the card; glint |
| 97.84 | back in the shop: the wallet tilts toward us; the lonely coin rolls |
| 98.58 | a moth flutters out of the wallet; dust puffs |
| 98.9 | punch-in on the moth; the host peeks up at it, awkward |
| 99.34 | hard cut to a close-up; the shop dims to a spotlight |
| 100.37 | iris: the whole globe sits inside his glasses lens, then grows to fill the frame |
| 100.59 | the globe turns; the pin bounces onto the UK; "UK" fades in |
| 102.0 | dive into the pin |
| 102.33 | the ALL THE MONEY jar: notes and coins tumble down; crane to the bottom |
| 103.7 | the thin 3% layer gets its label |
| 105.32 | pull back: the whole jar |
| 105.45 | glowing digits rise and fill the rest of the jar |
| 106.73 | the digits stream into a huge vault door |
| 107.13 | it swings open; one tiny laptop on a stool |
| 108.09 | push in to the laptop; locked off |
| 108.81 | dive into the screen, teal flash |
| 109.35 | the Notebook: the names write in one at a time |
| 111.13 | "who owns": MIA 30 → 31, coral flash |
| 112.24 | dolly out: the Notebook belongs to the Banker; the queue watches |
| 112.73 | "fine": he beams; glint |
| 114.1 | "trust": he straightens his tie |
| 114.67 | "keeps": the Notebook snaps shut into his arms, a hug; the queue goes deadpan |
| 115.75 | the calendar pages flip 2004 → 2008; rack focus to it |
| 117.25 | the 2008 page tears off |
| 117.49 | the page flies across a dusk city; the banks wobble like jelly (Dutch tilt) |
| 118.77 | "big trouble": the middle bank buckles; papers blow out; shake |
| 119.85 | the government building throws a life ring |
| 120.55 | the ring lands around the bank; its wobble stops |
| 121.72 | night: crane up a dark apartment block to one lit window |
| 123.0 | push into the window: a silhouette types |
| 123.53 | "Satoshi Nakamoto" types on under the paper's title |
| 124.57 | Satoshi's room: push on the screen |
| 125.25 | the pages fan out, 1/9 → 9/9 |
| 126.09 | they fold into paper planes and fly out of the window; one flies past the lens |
| 126.82 | the chair swivels round: the face is a "?" |
| 128.16 | "nobody knows": a shrug; the "?" bobs |
| 129.40 | "still": a smaller shrug; tiny punch-in |
| 129.84 | whip pan to the rooftops map: Sam's phone, the little bank, Mia's phone |
| 131.13 | "send": the coin lifts off Sam's phone (SENT) |
| 131.37 | "straight": it zips toward the bank; the camera whips with it |
| 131.85 | "anyone": other phones on the map light up |
| 132.91 | "no bank": the bank steps aside, offended (puff) |
| 133.0 | the coin zips past to Mia: GOT IT; teal ring |
| 134.29 | "which": the coin sets off again; a striped barrier swings up |
| 135.42 | "problem": SMACK, shake; the coin spins flat |
| 135.82 | big keycaps: Ctrl + C |
| 136.35 | Ctrl + V |
| 136.75 | snap to the screen |
| 137.0 | "copied": an exact copy pops out: "coin" / "also coin" |
| 137.65 | whip pan to the corner shop: Sam rubs his hands; Mia deadpan |
| 139.11 | "buy": he slaps the coin down; one candy bar slides over |
| 140.51 | "copy": he taps his phone |
| 140.79 | the coin doubles with a flash |
| 141.49 | "buy candy": the candy pile shoots to the ceiling and buries the shopkeeper; tilt up |
| 142.56 | "double spending": the coins rise into the air, ringed in red with a dotted link |
| 142.95 | Mia lifts the **DOUBLE SPENDING** slate; push in |
| 144.17 | more copies pop in, glitching |
| 145.51 | the pile wobbles; the shopkeeper's hand pokes out, waving |
| 146.11 | back at the Banker: the copied coin floats up to him |
| 147.01 | "checking": his finger runs down the Notebook; SPENT stamps on Sam's row |
| 147.75 | the copy fizzles out, like the shell's sparkle in chapter 1 |
| 148.55 | "no bank": he vanishes in a puff of smoke; the Notebook drops flat onto the desk |
| 149.43 | the empty hall: the chair turns; the copied coin hovers, turning left and right; slow pull back |
| 150.44 | Satoshi's silhouette leans in from the left edge |
| 151.0 | its finger goes up |
| 151.88 | "everybody": rows of people stand up, back to front and from the middle out, each with their own notebook; pull back to the full hall |

The longest stretch without a new development is about 1.3 s (129.84–131.13, the map settling before
the coin lifts off).

## Q1–Q9 (frozen VISUAL-DIRECTION.md), checked on 0.5 s contact sheets plus full frames

| Q | Check | Result |
|---|---|---|
| Q1 | one clear focus per shot | ✓ |
| Q2 | depth | ✓ parallax planes in the shop, hall and candy shop; blurred backgrounds; rack focus to the calendar |
| Q3 | light | ✓ the approved grades, plus the shop's spotlight dim and the night block |
| Q4 | consistency | ✓ the same host, Sam, Mia, coin and globe as before; the shell's fizzle and the ring call back to chapter 1 |
| Q5 | motion has weight | ✓ ease and settle on every move; squash on the card slap; bounce on the pin and the Notebook drop; shake on the buckle and the barrier |
| Q6 | hierarchy | ✓ |
| Q7 | transitions motivated | ✓ the ring-to-coin match cut, the iris through the glasses lens, the dive into the pin, the digits streaming into the vault, the dive into the laptop screen, the flying calendar page, whip pans (2), the puff |
| Q8 | reads on a phone | ✓ the moth and the paper's title get punch-ins |
| Q9 | original | ✓ |

## What self-review caught and fixed

1. **The iris into the globe** opened on a featureless patch of land. Now the whole planet sits inside the
   glasses lens first, then grows to fill the frame.
2. **The jar** filled with digits only in its last 0.4 s, so "the rest is just numbers" barely registered.
   It now fills across "The rest… Numbers" (105.45–106.6).
3. **The Notebook** sat still for about 2 s (109.2–111.1). Its names now write in one at a time up to
   "notebook".
4. **The coral flash** on MIA's 30 → 31 was off the number; now it's on it.
5. **When the Banker vanishes,** the Notebook fell past the desk and off the bottom of the frame. It now
   drops flat onto the desk top.
6. **The torn 2008 page** stayed stuck in the top-right corner when we come back to the Banker (146 s).
   It now belongs to C2-12 only.

## Your call

1. **The calendar reads 2004 before it flips to 2008** (112–115.75). It needs a starting year for the
   flip to mean something. Say if you'd rather it read 2008 all along and only tear off.
2. **The moth punch-in (98.9)** shows only the top of the host's head peeking up at the moth. It's meant
   as a gag; say if you'd rather see his face.

## Sound pass (2026-12-05)

- **Source:** `engine/src/episodes/cryptocurrency/Chapter2Sound.tsx`, mounted in `Chapter2.tsx`.
  - Rendering with `--props='{"voice":false}'` mutes the narration, to measure the sound on its own.
- **Files:** 5 new Epidemic Sound files, approved by the owner. They're listed in
  `engine/public/audio-lib/epidemic/SOURCES.md`; they're gitignored and must not be redistributed.
  The rest reuse chapter 1's files.
  - Night ambience, 2008 city ambience, vault hum, vault door, a digital glitch.

**Music.** "Backwards Walk" continues from chapter 1 at the same levels (ducked to 0.038 under the voice).
The track is only 120 s long, so a second copy starts from its beginning at 119.99 s. That's exactly
53 bars of 2.264 s, so the beat stays on the grid, and the first copy's tail fades out under it.

**Beds**

| Time | Bed |
|---|---|
| 94.3–100.5 | the corner shop: the street, faint through the window |
| 106.5–109.5 | the vault: a low hum that swells as the door opens |
| 112.1–117.5 | the Banker's queue murmurs (the classroom murmur, reused) |
| 117.3–122 | 2008: city traffic, a siren far off |
| 121.1–130 | night: crickets, distant traffic hum |
| 129.8–136 | the rooftops: the city from above, far away |
| 137.4–146.5 | back in the corner shop |
| 146–151.8 | none: the Banker's hall is quiet, and then the empty hall is silent on purpose |
| 151.8 on | the crowd murmurs up as everybody stands (it carries into chapter 3) |

**Whooshes: two only** (owner's rule): the dive into the UK pin (102.0) and the whip pan to the rooftops
(129.84). The whip back to the corner shop (137.65) is carried by the bed changing under the cut.

**Cues**

| Time | Sound | Picture |
|---|---|---|
| 94.08 / 94.9 | twinkle; coin clink | the ring becomes a coin and lands in the wallet |
| 96.35 / 97.12 / 97.2 / 97.45 | pop; thud; twinkle; tap | the card flips out, slaps down, glints, and the finger taps it |
| 98.58 | moth flutter | the moth leaves the wallet |
| 100.45 / 100.59 | twinkle; boing | the globe opens in the lens; the pin bounces onto the UK |
| 102.0 | whoosh | the dive into the pin (whoosh 1 of 2) |
| 102.4 / 103.2 / 103.7 | paper; coin clinks; pop | notes tumble, coins land, the 3% label pops in |
| 105.5–106.5 | 12 soft ticks | digits fill the rest of the jar |
| 107.13 / 108.15 | vault door; ding | the door swings open; the one laptop |
| 109.05 / 109.35–110.29 / 111.13 | twinkle; 6 ticks; ding | the dive into the screen; names write in; MIA 30 → 31 |
| 112.75 / 114.1 / 114.7 | twinkle; squeak; thud | the Banker beams, straightens his tie, hugs the Notebook |
| 115.75–116.1 / 117.28 | 4 ticks; paper tear | the calendar flips to 2008; the page tears off |
| 117.72 / 118.9 / 119.1 | boing; debris; paper | the banks wobble; the middle one buckles; papers blow out |
| 120.62 / 120.65 | thud; boing | the life ring lands; the bank stops wobbling |
| 123.05–124.1 | 13 soft ticks | Satoshi types |
| 125.25 / 125.25–125.9 | paper; 8 ticks | the pages fan out; 1/9 → 9/9 |
| 126.1 / 126.85 / 128.2 | paper; squeak; pop | the planes fly; the chair swivels; the "?" pops up |
| 129.84 | whoosh | whip pan to the map (whoosh 2 of 2) |
| 131.15 / 131.4 / 131.85–132.22 | pop; twinkle; 4 ticks | the coin lifts and zips; other phones light up |
| 132.95 / 133.05 / 133.42 | pop; twinkle; ding | the bank steps aside; the coin zips to Mia; GOT IT |
| 134.7 / 135.42 | boing; BONK | the barrier swings up; the coin smacks it |
| 135.92–136.46 | 4 key clicks | Ctrl+C, Ctrl+V |
| 136.78 / 137.0 | pop; pop + twinkle | snap to the screen; the copy pops out |
| 139.13 / 139.5 | thud + clink; paper | the coin slaps down; one candy bar slides over |
| 140.52 / 140.8 | tap; pop + twinkle | Sam taps; the coin doubles |
| 141.49 / 142.05 | candy rattle; thud | the pile shoots up and settles |
| 142.58 / 142.75 / 143.0 | pop; twinkle; thud | freeze; coins ringed in red; Mia's slate |
| 144.2 / 144.3–145.2 | glitch; 4 pops | the copies multiply and glitch |
| 145.5 / 145.55 | rattle; pop | the pile wobbles; the shopkeeper's hand pokes out |
| 146.3 / 147.1–147.55 / 147.68 | twinkle; 4 ticks; BONK | the copy floats up; his finger scans; SPENT stamps down |
| 147.8 | cut-short twinkle | the copy fizzles, like the shell in chapter 1 |
| 148.58 / 148.98 | pop; thud | he vanishes in a puff; the Notebook drops onto the desk |
| 149.75 / 150.0 / 151.1 | twinkle; squeak; twinkle | the lonely coin; the empty chair turns; Satoshi's finger goes up |
| 151.92–152.68 | 10 soft pops | people stand up, row by row |
| 152.55 | ding | everybody |

**Measured on renders with the voice muted and with it, against the approved voice file:**
- The voice is unchanged: gain 0.9997, no time shift.
- Every cue's attack lands within 0.06 s of its picture event (checked on the files), except the moth
  flutter (+0.063 s).
- While someone is talking, the voice sits a median 21.6 dB above everything else; 95% of the time
  it's 10.3 dB or more above.
- At its closest it's +4.9 dB, on the quiet word "Satoshi's" (150.45 s).
- Peak level 0.987, so no clipping. (The first version clipped: the glitch and the puff were too loud.
  Both, and about ten other cues near quiet words, were turned down.)

**Notes for your ear:**
- **The empty hall (146–151.8) has no bed on purpose**, so the vanishing and the quiet read as empty. If it
  feels dead, a very faint room tone is a one-line change.
- **The music loop at 120 s:** a second copy of the track starts from its beginning, on the beat. It
  shouldn't be noticeable under the voice, but the first seconds of the track are a different part from
  where the first copy is. Please listen at 119–121 s.
- **The glitch** (144.2) is a quiet digital pulse. If it's too subtle for "the copies multiply", it can go
  louder, but it sits on the word "digital".
- **Not scored:** the shrugs, the moth's punch-in, the pile's wobble and the 2008 page flying. I didn't
  find a clean fit and kept the mix uncluttered.
- I can't listen, so the files were chosen by title and measured envelope. Please judge the vault door,
  the night bed and the candy-pile rattle by ear.
