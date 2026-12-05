# Cryptocurrency: chapter 3 key frames (153.25–245.34 s, "A notebook everyone checks")

Status: **APPROVED (2026-12-05)**, "Approved, animate". The "Your call" items below were accepted as
proposed. Animation: see `CH3-REVIEW.md`; the sound pass follows once the picture is approved.

- **Shot list:** `STORYBOARD.md`, chapter 3 table (rows by time, 153.2 → 240.9).
- **Stills:** `out/the-logic-behind/lookdev/LD-41` to `LD-55b`, each full size plus a `.phone.png`.
  - `CH3-contact-sheet.png` has all 16 on one page, in ID order: four per row, left to right.
- **Source:** `engine/src/lookdev/Chapter3.tsx`, registered in `lookdev/registry.tsx`.
  - It builds on the approved kit as is: `ClassBackdrop`, `Desk`, `Chair` and `KIDS` (classroom), the
    host rig for Sam and Mia, the chapter 2 coin, wallet, hand and `NotebookClosed`, the globe and the
    chapter 1 market square with its cast.
  - Nothing approved was changed. LD-40 was re-rendered along the way and is byte-identical.
- **Re-render:** `cd engine && node scripts/use-channel.mjs the-logic-behind && node scripts/lookdev.mjs LD-41`
  (or any id prefix; note `LD-4` also re-renders the approved LD-40).

Some beats reuse a still shown here or an approved look, so they don't get their own frame:

| Beat | Reuses |
|---|---|
| 170.0 "Until Sam has an idea" (sly grin, the room dims) | LD-44's classroom and dim, Sam's `smug` face |
| 203.2 "a fingerprint of the page before it" | LD-49 (the copied fingerprints and dotted hand-off arcs) |
| 213.1 "stops matching… Busted" | LD-50 (the dominoes are the red stamps turning one by one) |
| 221.6 "There are no coins in them" (empty wallet, echo) | LD-52 before the key glows |
| 235.4 "private… ish" | LD-53 |

## Stills (Q1–Q9 from the frozen VISUAL-DIRECTION.md)

✓ = passes. Q5 (motion) and Q7 (timing) are judged on the animation, not on stills.

| ID | Beat | What it shows | Q1 focus | Q2 depth | Q3 light | Q4 consistent | Q6 hierarchy | Q8 phone | Q9 original |
|---|---|---|---|---|---|---|---|---|---|
| LD-41 Chapter card | 153.25 | Top-down on Sam's desk: the class notebook open, a page mid-turn revealing the title page, **3 · A NOTEBOOK EVERYONE CHECKS** with an amber badge and a fingerprint stamp; Sam's finger flicks the page | ✓ the title | ✓ hand in front, soft blur | ✓ warm desk light | ✓ same badge style as the chapter 2 card | ✓ | ✓ | ✓ |
| LD-42 Every kid's copy | 157.45–164.98 | The full class (Sam, Mia and 12 classmates in three rows), every kid holding up the same little notebook; the snack jar on a stool in the aisle with a crossed-out TREASURER card; the board says **SNACK FUND / no treasurer!** | ✓ Sam and Mia, front | ✓ three planes, back row softer | ✓ window light | ✓ the hook's classroom | ✓ | ✓ | ✓ |
| LD-43 Mia pays | 165.26–169.76 | Closer two-shot: Mia reaches across the aisle, two coins in the air toward Sam's open hand; her bubble **MIA → SAM / 2 coins**; the class behind writes in their copies | ✓ the coins | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-44 "From… the universe" | 170.0–175.74 | Sam on his chair, one arm to the ceiling, the other waving his copy **SAM 100**; the ceiling opens on a starfield; the room dims; the class stares; Mia, close in the corner, gives the flat stare | ✓ Sam | ✓ Mia foreground | ✓ cosmic light on Sam | ✓ | ✓ | ✓ | ✓ |
| LD-45 The rules | 176.34–183.48 | A classroom poster **THE RULES**: 1 Every coin needs a real history (coin → coin → coin); 2 Every move needs its owner's signature (a signed slip); a kid's hand points at rule 1 | ✓ the poster | ✓ heads and hand in front | ✓ | ✓ palette C, signature props | ✓ | ✓ | ✓ |
| LD-46 REJECTED | 183.92–187.87 | Every kid stamps **REJECTED** in their copy at once; Sam's desk jumps and tilts, his face shocked; two big REJECTED marks pop in the air | ✓ Sam | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-47 Decentralized | 188.18–193.55 | Overhead: 15 desks, each with its own open copy, joined to each other by a glowing teal web; the board reads **decentralized**; the teacher's desk empty with the snack jar | ✓ the web | ✓ flat by design (top-down) | ✓ window patch | ✓ | ✓ | ✓ | ✓ |
| LD-48 The world's computers | 194.20–198.98 | The approved globe at night: little lit screens across the Americas, Europe and Africa, linked by arcs; a callout shows one computer with its copy and a tick | ✓ the callout | ✓ | ✓ | ✓ the locked globe | ✓ | ✓ | ✓ |
| LD-49 Pages → blocks | 199.39–208.26 | Payment slips (**MIA → SAM ②**, **TOM → ANA ⑤**…) fly into the open PAGE 45; PAGES 40–44 sit closed as chunky blocks, each with its own fingerprint plus a small copy of the page before's, linked by dotted arcs and chains; a magnified fingerprint reads **7f3a…9c** | ✓ the newest page | ✓ blocks recede | ✓ | ✓ the Notebook's fingerprint and chain | ✓ | ✓ | ✓ |
| LD-50 Busted | 208.54–216.31 | Sam in sunglasses on PAGE 41, a giant eraser rubbing its fingerprint into a pink smudge; every page after it gets a red ✗ fingerprint; alarm lights; a spotlight on Sam | ✓ Sam | ✓ | ✓ spotlight | ✓ | ✓ | ✓ | ✓ |
| LD-51 BLOCKCHAIN | 216.73–221.0 | The same chain, all glowing, under a big **BLOCK** (white) **CHAIN** (amber) title | ✓ the word | ✓ | ✓ glow | ✓ | ✓ | ✓ | ✓ |
| LD-52 Wallet and key | 221.55–229.17 | Sam holds his open wallet toward us: no coins, just a glowing key; the shared Notebook floats over the class with the coins on its page; a dotted line of light joins key → coins | ✓ the key | ✓ | ✓ dimmed room, glow | ✓ the chapter 2 wallet | ✓ | ✓ | ✓ |
| LD-53 Codes, private… ish | 229.40–236.89 | PAGE 41 full of codes (**1A9f…k2 → 3kQ7…pX 2**…); a **PRIVATE** stamp, and a little wooden **…ish** sign wobbling beside it | ✓ the codes | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-54 Trace back | 237.36–240.59 | Pages 43, 42, 41: every **1A9f…k2** highlighted; a sticky note **1A9f…k2 = SAM**; a glowing path runs back through the pages to a magnifier on the oldest one | ✓ the magnifier | ✓ stacked pages | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-55 Mask | 243.06–245.34 | The chapter 1 market square: Sam in a little black eye mask, looking very pleased; the shoemaker, barbers and fisher wave "Hi Sam!" | ✓ Sam | ✓ | ✓ | ✓ the approved market and cast | ✓ | ✓ | ✓ |
| LD-55b Cloak | 241.24–243.06 | The same, with Sam half see-through under a sparkly cloak; they still wave "Hi Sam!" | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

**Engagement plan for the animation** (about 3–4 s per development): card page turn → glide to the class →
the jar → copies pop up row by row → coins fly → pencils scribble → Sam's grin and the dim → chair, stars,
SAM 100 → Mia's stare → poster push, hand points at rule 1, then rule 2 → stamps slam → desk jumps → crane
up to the web, lines light desk by desk → "decentralized" chalks itself → globe lights city by city →
callout → slips fly → page closes into a block → fingerprints stamp and copy forward → Sam tiptoes →
erases → red dominoes → alarms and spotlight → pull back, glow, BLOCKCHAIN → empty wallet → key glows →
line to the coins → names turn into codes → PRIVATE stamp → …ish wobbles → magnifier tracks back →
cloak → swap to mask → the neighbours wave.

## What self-review caught and fixed

1. **LD-41:** the turning page covered the title, and the hand read as a pointing glove coming in from
   nowhere. The page now turns over the left page, so the title is fully readable, and Sam's finger
   flicks its corner.
2. **All classroom shots:** the seated kids sat so low that only their heads showed and every hand was
   under the desk. They now sit taller, so shoulders and arms clear the desk top (one shared change).
3. **LD-42:** the snack jar on the teacher's desk was hidden behind the back rows. It now stands on a
   stool in the aisle, between Sam and Mia, with a crossed-out TREASURER card.
4. **LD-43:** Mia's and Sam's reaching arms pointed away from each other (the wrong arm). They now reach
   across the aisle, with the coins between their hands.
5. **LD-44:** Mia's head was cut off by the bottom of the frame. She's raised into frame.
6. **LD-45:** the foreground "pointing arm" read as a stick. It's now a proper hand pointing at rule 1.
7. **Slips (LD-45, LD-49):** the amount ran into the names ("SAM2"). Each amount now sits in its own
   coin badge.
8. **LD-46:** Sam was hidden behind his desk and a big stamp mark. His face is now clear, his book's
   mark is small, and the big marks stay off the board's words.
9. **LD-49:** the "fingerprint of the page before" was too subtle, so dotted arcs now carry each
   fingerprint to its copy on the next page. The code text also overflowed its circle; it now fits.
10. **LD-50:** one alarm beam pointed at nothing. The beams were dropped; the halos and the spotlight
    carry it.
11. **LD-51:** BLOCKCHAIN written one letter per block meant overlapping blocks (with the chain hidden)
    or tiny unreadable ones. It's now a big title over the glowing chain. *(See "Your call".)*
12. **LD-52:** Sam was so big that the wallet and key fell off the bottom of the frame. He's smaller, the
    wallet is bigger, and the room is less dim.
13. **LD-53:** a sparkle sat on the first code like a typo, and the PRIVATE stamp covered an amount. The
    sparkle is gone, and the stamp sits above the rows.
14. **LD-54:** all three pages said PAGE 41, and the magnifier's text clashed with the text under it. The
    pages now count back (43, 42, 41), and the lens is solid glass with the code shown large.
15. **LD-55/55b:** the market goat stood on Sam's shoulder, and one "Hi Sam!" bubble covered the
    shoemaker's face. The goat moved to the right-hand stall, and the bubbles sit above the heads.

## Your call

1. **BLOCKCHAIN as a title, not stamped along the side** (the storyboard said "stamped along its side").
   Recommendation: keep the title (LD-51). In the animation it can still *stamp* in, one half then the
   other, as the camera pulls back.
2. **The snack jar in the aisle** instead of on the teacher's desk (the storyboard said teacher's desk).
   Recommendation: keep the aisle. It's visible in every class shot, and the empty teacher's desk still
   appears in the overhead (LD-47) for "no boss".
3. **Cloak, then mask** (LD-55b at "invisibility cloak", swapping to LD-55 at "mask"). Recommendation:
   yes; the swap is the gag.
4. **"30 pencils scribble"** (LD-43): in the still, the back rows' pencils are small. Recommendation:
   carry it in the animation with heads bobbing and pencils wagging, rather than a new still.
