# Cryptocurrency: chapter 2 key frames (93.99–153.25 s, "Who Needs a Bank?")

Status: **APPROVED (2026-12-05)**, "Approved, animate". The "Your call" items below were accepted as
proposed. Animation: see `CH2-REVIEW.md`; the sound pass follows once the picture is approved.

- **Shot list:** `STORYBOARD.md`, chapter 2, rows C2-01 to C2-31.
  - About 55 timed developments; the longest gap is 1.6 s.
- **Stills:** `out/the-logic-behind/lookdev/LD-29` to `LD-40`, each full size plus a `.phone.png`.
  - `CH2-contact-sheet.png` has all 12 on one page, in ID order: four per row, left to right.
- **Source:**
  - `engine/src/lookdev/Chapter2.tsx` (LD-29 to LD-31): the new cast, the corner shop, the wallet, the
    moth, the bank card and the Satoshi silhouette;
  - `engine/src/lookdev/Chapter2Sets.tsx` (LD-32 to LD-40): the other sets.
  - Nothing approved was changed. All earlier props, sets and cast are imported as they are.
- **Re-render:** `cd engine && node scripts/use-channel.mjs the-logic-behind && node scripts/lookdev.mjs LD-29`
  (or any id prefix).

These are key frames for the beats that need a new set, prop or gag. Some shots reuse an approved look
or a set shown here, so they don't get their own still:

| Shot | Reuses |
|---|---|
| C2-04, the host leans in | the host rig, in the shop from LD-31 |
| C2-05, the globe turns to the UK | the approved globe and pin |
| C2-09, the dive into the laptop screen | lands on the Notebook of names (LD-34) |
| C2-11, the Banker hugs the Notebook | the cast sheet (LD-29) |
| C2-12, the calendar on 2008 | LD-34 |
| C2-17/18, the chair swivels; the shrugs | LD-36 and the shrug in LD-29 |
| C2-21, the coin hits a barrier | still to build (a simple striped barrier) |
| C2-23, Sam rubs his hands | the shop from LD-39 |
| C2-27 to C2-29, the Banker checks, vanishes, the empty desk | the hall and desk (LD-34, LD-40) |
| C2-30, Satoshi raises a finger | in LD-40 |

## Stills (Q1–Q9 from the frozen VISUAL-DIRECTION.md)

Q5 (motion) and Q7 (transitions) can't be judged from a still; for those, see the camera column in the
shot list.

| ID | Shot | What it shows | Q1 focus | Q2 depth | Q3 light | Q4 consistent | Q6 hierarchy | Q8 phone | Q9 original |
|---|---|---|---|---|---|---|---|---|---|
| LD-29 Cast | n/a | The Banker (beaming; hugging the Notebook), the shopkeeper, the Satoshi silhouette with a "?" face behind a desk, the host for scale | ✓ | n/a | ✓ rim + shadow | ✓ same rig as the host | ✓ | ✓ | ✓ |
| LD-30 Chapter card | C2-02 | High angle on the counter: a bank card embossed **WHO NEEDS A BANK?** with a "2" badge, the wallet and a coin; the host's finger taps in | ✓ card | ✓ shop soft behind | ✓ window light | ✓ the same "number + title" card idea as the chapter 1 wheel | ✓ | ✓ | ✓ |
| LD-31 Wallet and moth | C2-01/03 | The host holds an open wallet with one lonely coin; a dull brown-grey moth flutters out; the shopkeeper watches | ✓ wallet → moth | ✓ shop soft | ✓ | ✓ | ✓ | ✓ (the moth is small: C2-03 punches in on it) | ✓ |
| LD-32 Money jar | C2-06/07 | A tall jar labelled **ALL THE MONEY** standing on the UK: a thin 3% layer of notes and coins, glowing digits filling the rest | ✓ the 3% line | ✓ globe curve, stars | ✓ the jar glows | ✓ the globe's space look | ✓ | ✓ | ✓ |
| LD-33 Vault | C2-08 | Through the open round door into a huge empty vault: one tiny laptop on a stool, digits streaming in | ✓ the laptop | ✓ door → room → far wall | ✓ one top light | ✓ | ✓ | ✓ | ✓ |
| LD-34 Banker's desk | C2-10 to C2-12 | The Banker beams behind his desk; the Notebook open on a stand: SAM 12, MIA 30, YOU 5…; a queue watches; the calendar reads **2008** | ✓ Banker + book | ✓ queue, then hall | ✓ cool window light | ✓ the Notebook's cover and pages | ✓ | ✓ | ✓ |
| LD-35 2008 city | C2-13/14 | Dusk, Dutch tilt: banks wobble, the middle one's columns buckle and papers blow out; a life ring flies from the domed government building; the 2008 page blows away | ✓ ring → bank | ✓ skyline, street | ✓ new dusk grade | ✓ | ✓ | ✓ | ✓ |
| LD-36 Satoshi's room | C2-15 to C2-18 | Night room: the screen shows the paper ("Bitcoin: A Peer-to-Peer Electronic Cash System", Satoshi Nakamoto) with a 9/9 counter; pages fan out and fly through the window as paper planes; the chair has turned round to the "?" | ✓ the "?" | ✓ window, city | ✓ screen glow, teal rim | ✓ | ✓ | ✓ (the title is small: C2-16 pushes in) | ✓ |
| LD-37 Straight to anyone | C2-19/20 | Rooftops from above: a coin zips straight from Sam's phone to Mia's; other phones light up; the little bank has stepped aside, offended | ✓ coin | ✓ roofs drop shadows | ✓ | ✓ the same coin | ✓ (the roofs are muted so the actors pop) | ✓ | ✓ |
| LD-38 Copy, paste | C2-22 | Big keycaps (Ctrl and C lit, V next) and a screen with the coin and its exact copy popping out: "coin" / "also coin" | ✓ the copy | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-39 Double spending | C2-24 to C2-26 | The corner shop: the candy pile up to the ceiling with the shopkeeper's hand waving out; two identical coins circled in red with a dotted link; Sam delighted with his phone; Mia deadpan with the **DOUBLE SPENDING** slate | ✓ coins + slate | ✓ | ✓ | ✓ the same shop, Sam and Mia | ✓ | ✓ | ✓ |
| LD-40 Everybody | C2-29 to C2-31 | The empty desk with the Notebook dropped on it, the chair empty; three rows of people behind, each holding their own notebook: the host, Sam, Mia, the shoemaker, the barbers, the fish seller, the Yap family and elders, the shopkeeper, the bank customers; Satoshi's silhouette in the foreground, finger raised | ✓ the crowd | ✓ 3 rows + foreground | ✓ | ✓ the callback cast as approved | ✓ | ✓ | ✓ |

## What self-review caught and fixed

1. **The Banker's tie and the shopkeeper's apron didn't draw.** In the rig, `print: 'plain'` replaces
   the outfit's details. Both looks now leave `print` unset (no chest badge, details drawn).
2. **The Satoshi silhouette's shrugging hands floated** off the body. The arms now run shoulder, elbow, open palm.
   - On the cast sheet the silhouette sits as a bust behind a desk, as it does in the story.
   - The "?" is centred on the head.
3. **The card (LD-30):** the "2" collided with "WHO NEEDS", and the teal-on-teal emboss was hard to read.
   The "2" now has its own badge, and the title is cream on a darker teal.
4. **LD-31, the wallet and the moth:**
   - The wallet was as big as the host's torso and hid his hands.
   - The "hold" pose crossed his forearms.
   - The moth read as a butterfly, then as a mosquito.
   - Fixes:
     - the host is closer;
     - the fists meet under a palm-sized wallet;
     - the moth is dull brown-grey, with broad triangular wings and feathery antennae;
     - it flies out of the wallet over the bright window;
     - its path starts at the wallet.
5. **LD-32:** the bottom row of digits sat on the 3% layer, and the coins were hidden under the notes.
6. **LD-34:** "SHOP240" crowded together, "2008" was wider than its calendar, and the pen sat on top of the
   head instead of behind the ear.
7. **LD-35:** the bottom third was empty street. The scene is now framed tighter, with lamp reflections and
   blown-out papers on the road.
8. **LD-36:** the 9/9 counter was hidden by the chair.
9. **LD-37:** the roofs were loud and template-regular. They're now muted and irregular.
10. **LD-39:** Sam's phone floated away from his hand.
11. **LD-40:** Satoshi's raised finger was off-frame. The silhouette moved to the left edge.

## Your call

1. **The paper on Satoshi's screen (LD-36)** shows the real title and author line of the 2008 paper.
   This is factual, but say if you'd rather keep it generic.
2. **Sam's phone in LD-37** is the Price-Check phone's body with a "SENT" screen, not its price chart.
   A price makes no sense for an idea in 2008. The storyboard said the Price-Check phone.
3. **The coin shows ₿ from C2-19 on**, the same mark as the opening's coin. Say if you'd rather keep it
   plain until chapter 3.
4. **The Notebook of names (LD-34)** uses the Notebook's cover and pages, but no fingerprint stamps or chain.
   Those belong to chapter 3's blockchain idea, so they arrive there.
5. **Small things that should settle in motion:**
   - The moth is small in the wide shot (C2-03 punches in on it).
   - The life ring covers the wobbly bank's sign in mid-flight.
   - The host holds the wallet from below: with this rig's arm length the fists always meet in the middle.
