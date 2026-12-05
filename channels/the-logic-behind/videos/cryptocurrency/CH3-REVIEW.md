# Cryptocurrency: chapter 3 animation (153.25–245.34 s, "A notebook everyone checks")

Status:
- **Picture APPROVED by the owner (2026-12-05),** with both "Your call" items as proposed. The stills
  (`CH3-STILLS-REVIEW.md`) were approved the same day.
- **Sound pass APPROVED by the owner (2026-12-05).** See the last section. Chapter 3 is done.

- **Render:** `out/the-logic-behind/cryptocurrency/chapter3.mp4` (1920×1080, 30 fps, 92.1 s).
  - It carries the approved voice from `voice/episode.wav`, trimmed to start at 153.25 s, and now the sound
    pass too (see the last section).
- **Source:**
  - `engine/src/episodes/cryptocurrency/Chapter3.tsx`, composition `TLB-Crypto-Ch3`.
  - `engine/src/episodes/cryptocurrency/Chapter3Sound.tsx`: the sound pass (cue list, beds, music).
  - The sets are the approved look-dev (`lookdev/Chapter3.tsx`), with opt-in animation params. With
    those params left out, the stills redraw pixel-identical to the approved PNGs. LD-42 was re-checked
    after the last param (the jar's cross and swing) went in: 0 changed pixels.
  - Small things that are new in the episode file:
    - chalk that writes itself in;
    - Sam's SAM 100 card with its "?";
    - the BUSTED! stamp;
    - a hand that tries to pull page 42 out;
    - the reading highlight on the codes page;
    - the cloak-to-mask poof.
- **Re-render:**
  1. `cd engine && node scripts/use-channel.mjs the-logic-behind`
  2. `npx remotion render src/index.ts TLB-Crypto-Ch3 ../out/the-logic-behind/cryptocurrency/chapter3.mp4 --codec=h264 --crf=18 --concurrency=2`

  It takes about 10 min. Keep concurrency at 2.

## Engagement check (a development every 3–4 s; Look / Change / Next)

These are the main developments, in episode seconds. Smaller ones in between aren't listed: blinks,
breathing, lip-sync, the jar's swing, pencils wagging, the stars twinkling, the neighbours waving.

| Time | What happens |
|---|---|
| 153.3 | Sam's finger comes down to the class notebook's page corner |
| 154.0 | the page turns over: **3 · A NOTEBOOK EVERYONE CHECKS**; the badge pops (154.7) |
| 156.34 | "honest": the fingerprint stamp lands; slow dolly in on the title |
| 157.45 | cut to the class; glide across the desks |
| 160.04 | the camera finds the jar; **SNACK FUND** chalks itself in; the jar swings at "No" (161.06) |
| 161.46 | "treasurer": the TREASURER card is crossed out; **no treasurer!** chalks in |
| 162.7 | pull back; every kid lifts their own copy, row by row |
| 163.5 | Sam and Mia lift theirs; glint on Sam's copy at "notebook" (164.54) |
| 165.26 | two-shot: Mia reaches across the aisle |
| 166.26 | two coins arc over to Sam's hand; he closes his fist (167.3) |
| 167.56 | Mia's bubble: **MIA → SAM / 2 coins** |
| 168.88 | pull out: the whole class writes it down, heads down, pencils wagging |
| 169.98 | "Simple": everyone looks up, happy |
| 170.69 | "Until Sam has an idea": slow dolly onto Sam's sideways smirk; the room dims; a glint in his eye |
| 172.25 | Sam on his chair, scribbling on his card |
| 173.42 | "hundred coins": he flings up **SAM 100** |
| 174.37 | "From who?": cut in to Mia's flat stare |
| 175.0 | "From… the universe": back and up; his arm to the ceiling; the ceiling opens on stars (175.34) |
| 176.34 | **THE RULES**: punch out from the title to the whole poster |
| 177.89 | a hand comes in to point at rule 1 |
| 179.52 | rule 1 writes in; the coin history pops coin by coin (180.64) |
| 181.76 | the hand moves to rule 2; it writes in; the signed slip pops (182.84); the signature draws (183.2) |
| 183.92 | Sam, proud, holds up SAM 100; a "?" pops over it at "nowhere" (185.03) |
| 185.93 | every kid raises a rubber stamp, row by row |
| 187.38 | they slam at once: REJECTED on every copy; Sam's desk jumps; camera shake; two big REJECTED marks |
| 188.18 | overhead on the empty teacher's desk: a ring pulses on the chair ("no boss"), then the jar ("no treasurer") |
| 189.9 | crane up: the whole class from above; the teal web lights desk to desk (190.11) |
| 192.2 | tilt to the board: **decentralized** chalks itself in |
| 194.2 | whip pan to the globe at night; it turns |
| 195.18 | screens light up city by city |
| 197.0 | the callout pops: one computer with its copy; the tick at "checks" (198.64) |
| 199.39 | payment slips pop in, then fly into the open PAGE 45 |
| 200.3 | its rows write in |
| 201.9 | the page closes, drops in front of page 44 and is chained on; pull back on the whole chain |
| 203.2 | truck along the pages |
| 204.4 | fingerprints stamp in from the oldest page to the newest; each one's copy hops along a dotted arc (205.2) |
| 206.24 | the magnified fingerprint pops in; **7f3a…9c** types out |
| 208.54 | Sam, in sunglasses, tiptoes back along the chain, block to block |
| 210.3 | the eraser rubs out page 41's fingerprint; crumbs fly |
| 211.79 | a new fingerprint pops in; punch-in |
| 213.83 | page 42 turns red with a ✗; the camera trucks along the chain; page 43 (215.13), page 44 (215.55) |
| 216.03 | BUSTED!: alarms flash, the spotlight finds Sam, his shades jump |
| 216.73 | the chain glows; **BLOCK** stamps in, then **CHAIN** (217.35); pull back |
| 218.0 | a pulse of light runs down the chain |
| 219.45 | a hand comes up from below and tugs page 42; the chain yanks it back (220.3) |
| 221.55 | Sam holds out his wallet; glint and push-in at "wallets" (222.63) |
| 223.65 | it opens: empty; an echo; Sam goes awkward |
| 225.1 | rack to the shared notebook over the class, coins on its page |
| 227.13 | back to the wallet: the key glows up (227.6) |
| 228.41 | a line of light runs from the key to the coins; pull back |
| 229.4 | PAGE 41 full of names; slow pan down |
| 230.43 | glint on the page at "notebook" |
| 231.37 | "every payment ever": a reading highlight sweeps down the rows |
| 233.33 | the names flip into codes, row by row; pull back |
| 236.0 | the **PRIVATE** stamp slams |
| 236.39 | "…ish": the little sign drops in and wobbles |
| 237.36 | three pages; the sticky note **1A9f…k2 = SAM** pops (237.75) |
| 238.19 | every 1A9f…k2 lights up |
| 239.3 | the magnifier tracks the glowing trail back through the pages |
| 240.94 | the chapter 1 market square: Sam fades under a sparkly cloak (241.24) |
| 242.12 | "Hi Sam!" anyway |
| 242.82 | poof: the cloak becomes a little mask; punch in (243.06) |
| 243.9 | "Hi Sam!" again; Sam goes from smug to awkward; pull back |

No static stretch is longer than about 1.5 s.

## Q1–Q9 (frozen VISUAL-DIRECTION.md), checked on 0.5 s contact sheets plus full frames

| Q | Check | Result |
|---|---|---|
| Q1 | one clear focus per shot | ✓ |
| Q2 | depth | ✓ the class's three row planes plus the blurred foreground chair; the chain recedes; the pages overlap in the trace |
| Q3 | light | ✓ the approved grades, plus the dim for Sam's idea, the cosmic light, the spotlight and alarms, and the wallet's glow |
| Q4 | consistency | ✓ the same Sam, Mia, classroom, coin, wallet, globe and market square as before |
| Q5 | motion has weight | ✓ ease and settle on every move; overshoot on every pop; the desk jump and camera shake on the slam; the tug snaps back with a wobble |
| Q6 | hierarchy | ✓ |
| Q7 | transitions motivated | ✓ the page turn into the chapter, the dolly into Sam's idea, the crane up for "decentralized", a whip pan to the globe, the page closing into a block, the cloak-to-mask poof |
| Q8 | reads on a phone | ✓ punch-ins on the coins, the eye glint, the new fingerprint, the mask and the code callout |
| Q9 | original | ✓ |

## What self-review caught and fixed

1. **The BLOCKCHAIN shot:** the hand that tugs page 42 came down from the top, through the title. It now
   comes up from below and pulls the page down.
2. **"From… the universe":** the camera ended too wide and cut off Mia's face. It now settles on the
   approved LD-44 framing.
3. **The chapter card:** the dolly cropped the notebook's top edge. It now settles a little higher, so
   the whole title page stays in.
4. **The class:** the last move trucked right until the blurred foreground chair filled the corner as an
   unreadable teal blob. It now drifts in toward Sam's raised copy, where the glint lands.
5. **Mia's "2 coins" bubble** ran off the right edge. It now sits over her head.
6. **The rubber stamps** sat on the desk fronts, below the desk tops, because the arm poses dropped the
   hands too low. They now hover over the desks, rise, and slam onto the desk tops.
7. **The second big REJECTED mark** was clipped at the frame edge. It moved onto the wall under the board,
   clear of the kids' faces.
8. **The pages becoming blocks:** the pull-back went wider than the set, so the floor stopped with a hard
   edge and PAGE 45 hung off it. The floor now carries on, PAGE 45 lands with room for its chain, and the
   camera stays at 0.9 or closer.
9. **Busted:** as the camera started trucking, Sam's head left the top of the frame. A middle key keeps
   him in until the first red page.
10. **The poster** sat empty for about 1.5 s before the hand came in. It now opens on a punch-out from the
    title.
11. **The wallet** was held up for about 2 s with little change. Now there's a glint and a push-in at
    "wallets".
12. **The names page** had about 4 s of slow pan only. Now a glint lands at "notebook", and a reading
    highlight sweeps down the rows at "every payment ever".

## Your call

1. **The new page lands in front of page 44** (the newest page is nearest the camera) rather than the
   whole chain sliding back one slot. Sliding the chain would mean redrawing the approved set, so I kept
   it as it is.
2. **The blurred teal shape at the right edge** of some class shots is the approved stills' foreground
   chair, the near depth plane. I kept it, but made sure no camera move makes it fill the frame. Say if
   you'd rather it went.

## Sound pass (2026-12-05)

- **Source:** `engine/src/episodes/cryptocurrency/Chapter3Sound.tsx`, mounted after the voice in `Chapter3.tsx`.
  The cue list is timed to the engagement table above (episode seconds).
- **No new downloads.** Everything is from the Epidemic files already in `engine/public/audio-lib/epidemic/`
  (gitignored; never redistribute).
- **Rules, as in the opening and chapters 1 and 2:** the music ducks under the voice; **one whoosh only** (the
  whip pan to the globe, 194.2); stamps and slams are short; nothing on every blink or breath.
- **Muted render for measuring:** `--props='{"voice":false}'`.

**Music.** "Backwards Walk" carries straight on from chapter 2: its second copy (started at 119.99 s) is picked
up mid-track, and a **third copy starts on the bar line at 240.0 s**, under the market square (the second one's
tail fades out under it). Same levels and ducking as before.

**Beds**
| Time | Bed | Why |
|---|---|---|
| 153.25–194.4 | the classroom murmur | chapter 2's crowd murmur carries on at the same level; it dips under the close-up chapter card, comes back for the class, eases off for the overhead shots and goes at the whip pan |
| 194.0–222.0 | a low room hum (the vault's) | the globe, the blocks and the chain: "inside the computer" |
| 221.2–229.9 | the classroom murmur again | Sam's wallet scene is back in the dimmed class |
| 229.9–240.7 | none (music only) | the pages, codes and trace are quiet and close |
| 240.7–245.34 | the market traders | the cut to the chapter 1 square; it carries into chapter 4 |

**Cues** (about 220 sounds in all, counting each tick; the main ones)
| Time | Sound | What |
|---|---|---|
| 154.25 / 154.7 / 156.38 | paper; pop + sparkle; stamp | the page turns; the badge pops; the fingerprint stamp lands |
| 160.04 / 161.46 | chalk ticks | SNACK FUND and no treasurer! write in |
| 161.06 / 161.55 | clink; squeak | the jar swings; TREASURER is crossed out |
| 162.72–163.62 | soft pops, paper flutter | copies lift row by row, then Sam's and Mia's |
| 166.3–167.3 | sparkle; two clinks; thud | the coins arc across and land; his fist closes |
| 167.56 | lid pop | Mia's bubble |
| 168.95–169.95 | 14 soft ticks | thirty pencils scribble |
| 171.6 | sparkle | the glint in Sam's eye |
| 172.4–173.45 | ticks; paper | Sam scribbles; the SAM 100 card flies up |
| 175.34–175.5 | sparkle; pop; ding | the ceiling opens on stars |
| 178.3–183.2 | taps; pops; ticks; pen squeak | the rules write in; coins pop; the slip and signature |
| 185.03 | pop | the "?" over Sam's card |
| 185.95–186.39 | 3 soft pops | the stamps rise, row by row |
| 187.38–187.66 | thud + bonk; boing; thud; bonk | **the slam**: REJECTED everywhere; Sam's desk jumps; the two big marks |
| 188.35 / 189.27 | sparkle; clink | the rings on the chair and the jar |
| 190.15–191.7 / 192.6–193.3 | 12 ticks + sparkle; 13 chalk ticks | the web lights up desk to desk; decentralized chalks in |
| **194.2** | **whoosh** | whip pan to the globe (the only whoosh) |
| 195.2–196.3 / 197.0 / 198.64 | ticks + sparkle; pop; ding | cities light up; the callout; the tick |
| 199.45–201.3 | pops; paper; 8 ticks | slips pop in, fly into PAGE 45 and land; its rows write in |
| 202.3–202.5 | lid pop; thud; chain | the page closes, drops in as a block and is chained on |
| 204.4–205.2 | 6 stamps; sparkle | fingerprints stamp in; the copies hop along their arcs |
| 206.24–207.4 | pop; 7 ticks | the code callout; 7f3a…9c types out |
| 209.48–210.48 | 3 soft thuds | Sam tiptoes block to block |
| 210.35 / 211.79 | long squeak; pop | the eraser rubs; the new fingerprint |
| 213.83 / 215.13 / 215.55 | 3 bonks | pages 42, 43 and 44 turn red |
| 216.03 / 216.12 | digital alarm; bonk | BUSTED! |
| 216.8–218.0 | sparkle; BLOCK + CHAIN bonks; chain clank; pulse | the chain glows; the title stamps; light runs down it |
| 220.3 / 220.55 | chain snaps taut; boing | the page won't come out |
| 223.7 / 224.05 | lid pop; hollow thud | the wallet opens, empty |
| 225.1 / 227.6 / 228.07 / 228.4 | pop + paper; sparkle; ding; sparkle | the shared notebook; the key lights; the line to the coins |
| 231.4–232.7 / 233.33–233.9 | 6 ticks; 6 ticks + shimmer | the highlight sweeps the rows; names flip to codes |
| 236.1 / 236.45 | bonk + thud; boing | the PRIVATE stamp slams; the …ish sign wobbles in |
| 237.75–239.3 | pop; 3 ticks; sparkle | the sticky note; every 1A9f…k2 lights; the magnifier's trail |
| 241.24–244.1 | sparkle; pops; **poof**; boing; ding; pops; squeak | the cloak; "Hi Sam!"; the cloak becomes a mask; Sam goes awkward |

**Measured on audio renders with the voice muted and with it, against the approved voice file:**
- The voice is unchanged: gain 1.000, correlation 1.000, no time shift.
- Cue attacks land within 0.01 s of their picture events (checked on the files), except the block drop at
  202.45, which sits 0.13 s early because the page-close pop leads into it.
- While someone is talking, the voice sits a median 22.7 dB above everything else; 94% of the time it's
  10 dB or more above.
- At its closest it's +4.1 dB, on "swap" (220.4 s). The slam on "no" (187.4 s) and the BUSTED! hit (216.3 s)
  were the two tightest; both were turned down to about +4.5 and +4.9 dB. (Chapter 2's closest was +4.9 dB.)
- Peak level 0.907 with the voice, so no clipping. Beds sit at about −38 to −42 dB; the quietest stretch,
  the codes and trace pages, is music only.

**Notes for your ear:**
- **The music loop at 240 s:** the track's instrumental stem fades in from near-silence and has a quiet tail,
  so each loop point has about a second where the music nearly vanishes. Chapter 2's loop at 120 s is the
  same; this one lands on the cut to the market square. The market bed fades in just after it. Please
  listen at 239–242 s.
- **The BUSTED! alarm (216.03)** is the quiet digital pulse from chapter 2's glitch, not a siren. It sits on
  the word "Busted", so a louder one would cover it.
- **The slam (187.38)** is kept low because it lands on the word "no". If it should hit harder, the cost is
  that word.
- **The hum under the globe, blocks and chain (194–222)** is the vault's room tone at a low level. If it
  feels like the wrong place, it's one line.
- **Not scored:** blinks, Sam's smirk, the camera moves and the stars' twinkling. I didn't find a clean fit
  and kept the mix uncluttered.
- I can't listen, so the files were chosen by title and measured envelope. Please judge the chain snap
  (220.3), the alarm and the poof (242.82) by ear.
