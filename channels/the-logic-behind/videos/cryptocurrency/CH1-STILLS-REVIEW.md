# Cryptocurrency: chapter 1 key frames (31.5–94.0 s)

Status: **APPROVED by the owner (2026-12-04).** Chapter 1 is being animated (see `CH1-REVIEW.md`).
After that: its sound pass.

- **Shot list:** `STORYBOARD.md`, chapter 1 (rows C1-01 to C1-38). It has a development every 3.1 s
  at most.
- **Stills:** `out/the-logic-behind/lookdev/LD-14` to `LD-28`, each full size plus a `.phone.png`.
  `CH1-contact-sheet.png` has all 15 on one page.
- **Source:**
  - `engine/src/lookdev/Market.tsx` (LD-14 to LD-20);
  - `engine/src/lookdev/Chapter1.tsx` (LD-21 to LD-28);
  - small opt-in additions to `Yap.tsx` (sunset grade, the kid's empty hand, extra far houses), `Globe.tsx` (`overlay`) and the character files (mop hair, apron, barber smock, half-moon glasses, cap).
- **Re-render:** `cd engine && node scripts/lookdev.mjs LD-2` (or any id prefix).

Key frames only, built for the beats that need a new set, prop or gag. Shots that reuse an approved
look aren't drawn separately here:

| Shot | Reuses |
|---|---|
| C1-27, the beach orbit | the shore and the raft |
| C1-28, pushing the stone | the village path and a pose |
| C1-30, the gull | the path and the gull |
| C1-34 to C1-36 | the sunken stone and the crab |

## Stills (Q1–Q9 from the frozen VISUAL-DIRECTION.md)

Q5 (motion) and Q7 (transitions) can't be judged from a still. For those, see the camera column in
the shot list.

| ID | Shot | What it shows | Q1 focus | Q2 depth | Q3 light | Q4 consistent | Q6 hierarchy | Q8 phone | Q9 original |
|---|---|---|---|---|---|---|---|---|---|
| LD-14 Cast | n/a | You, the Shoemaker (cap on and off, mop hair), 4 barbers, the fish seller | ✓ | n/a | ✓ rim + shadow | ✓ same build as the host | ✓ | ✓ | ✓ |
| LD-15 Chapter card | C1-01 | A stone wheel with "BEFORE MONEY" cut into the rim, "1" in the centre; it rolls backwards to wipe into the market | ✓ | ✓ market behind | ✓ | ✓ the Fei texture | ✓ | ✓ title fixed for phone size | ✓ |
| LD-16 Market wide | C1-02/03 | Square, varied facades, a second row, a tree, stalls, a goat, bunting; You with the apple crate | ✓ You | ✓ 4 layers | ✓ low sun, long shadows | ✓ | ✓ | ✓ | ✓ not a row of template houses |
| LD-17 Shoe shop, over the shoulder | C1-05/06 | Back of You's head, a hand holding out an apple; the Shoemaker in his doorway | ✓ apple → shoemaker | ✓ blurred shoulder in front | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-18 Haircut gag | C1-08/09 | The Shoemaker lifts his cap: the mop springs up | ✓ the hair | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-19 Barber street | C1-10/11 | A row of barbers, a pear hanging on a sign; You looking lost | ✓ You | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-20 The table | C1-14 to 19 | Shells, a burlap sack of peppercorns, copper rings; traders nod behind | ✓ the three things | ✓ traders soft | ✓ | ✓ | ✓ | ✓ props enlarged | ✓ |
| LD-21 The Pacific | C1-21/22 | Modern globe: the pin on Yap, Philippines / Guam / Palau for scale, **PACIFIC OCEAN** | ✓ pin | ✓ clouds | ✓ | ✓ same globe and pin | ✓ | ✓ | ✓ |
| LD-22 The route | C1-25 | Close in: a dotted route from Palau's Rock Islands toward Yap, with a tiny canoe at its head; a stone waits at Palau | ✓ the route head | ✓ reef, wave marks | ✓ | ✓ | ✓ | ✓ two words | ✓ |
| LD-23 Twelve feet | C1-23 | The host looks up at a stone twice his height; a tape measure, **12 ft** | ✓ stone + tag | ✓ village soft behind | ✓ golden | ✓ host and stone as approved | ✓ | ✓ | ✓ |
| LD-24 Living room | C1-24 | The stone wedged floor to ceiling, cracked ceiling, dust, the lamp swinging, a tilted picture, a cat with one eye open | ✓ the hit | ✓ wall, room, blurred plant in front | ✓ daylight from the door | ✓ | ✓ | ✓ | ✓ |
| LD-25 The voyage | C1-26 | An outrigger canoe with a crab-claw sail towing the stone on a bamboo raft; a storm passing left, sun right | ✓ canoe | ✓ far swells, a wave past the lens | ✓ storm → sun | ✓ | ✓ | ✓ | ✓ |
| LD-26 The sale | C1-29/31 | The elder pats the stone and shakes the buyer's hand; a receipt flutters in | ✓ handshake | ✓ | ✓ | ✓ the shore elder and neighbour | ✓ | ✓ | ✓ |
| LD-27 Remembers | C1-33 | Thought bubbles rise over every house, each showing the stone beside the buyer | ✓ bubbles | ✓ | ✓ | ✓ village as approved | ✓ | ✓ | ✓ |
| LD-28 Sunset | C1-37/38 | The shore at sunset; the kid shows an empty hand (Sam's pose); memory bubbles drift into one glowing ring | ✓ ring | ✓ | ✓ new sunset grade | ✓ same shore and people | ✓ | ✓ | ✓ |

## What self-review caught and fixed

- **The market looked like a template:** identical houses and polka-dot cobbles. Fixed with varied
  facades, a second row, a tree, packed cobbles and long shadows.
- **LD-15:** the title was too small for a phone. Once enlarged it was cut off ("EFORE MONE"), so the
  arc was lengthened.
- **LD-17:** the shoemaker was too small, the arm read as a stick, and the over-the-shoulder head was
  off-frame. Now there's a new shop front, a larger shoemaker and a proper hand with the apple.
- **LD-19:** the pear sat on a barber's head, and You hid a barber. Both fixed.
- **LD-20:** the pepper sack read as a jar and the props were too small. The sack is now burlap with
  a spill, and the props are larger.
- **LD-22:** the 50m coastline data has no Palau or Yap at this zoom, so the route crossed empty
  sea. Both islands are now traced from real coordinates, with Palau's reef.
- **LD-24:** the impact strokes and plaster chunks happened to sit like eyebrows and eyes, so the
  stone read as a face. They're now off the stone's face, and the lamp swings away from it.
- **LD-25:** the water layers and the storm cloud had hard rectangular edges, and the paddles
  crossed the paddlers' faces. Fixed, and the swell is bigger.
- **LD-27:** the extra houses were drawn over the path stones. They now sit behind them.
- **LD-28:** the memory bubbles clumped. They're now placed one by one, two of them touching the
  ring.

## Your call

1. **No distance on the route map.** I dropped an "about 280 miles" tag because sources differ
   (roughly 250–300 miles, depending on which island). The narration says "hundreds of miles".
   Say if you want a number.
2. **Small things that should settle in motion:**
   - the market cobbles are still a little regular;
   - the flower pots in the shop front read a bit like fruit;
   - the background stones sit close to heads in LD-23 and LD-26 (they're soft-focus).
3. **The kid's empty hand (LD-28)** uses Sam's exact pose, as the callback. At the kid's size it
   can read as a wave; in motion it comes up on "hold", which should make it clear.
