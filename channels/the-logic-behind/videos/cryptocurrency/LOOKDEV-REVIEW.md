# Cryptocurrency: look-development review (opening 31 seconds)

Status: **APPROVED by the owner (2026-12-04)**, including the ink outlines and the family's plain t-shirts. This is now the style sheet for the episode. Next approval step: the first moving section (the opening 31 s).

Stills: `out/the-logic-behind/lookdev/` (full size plus a 390 px `.phone.png` of each).
Re-render: `cd engine && node scripts/lookdev.mjs [id filter]`. Source: `engine/src/lookdev/`.

This review checks every still against the frozen standard (`../../VISUAL-DIRECTION.md`), using its
Q1–Q9 checks. Q5 (motion) and Q7 (transition) can't be judged from a still, so for those each row
gives the planned motion, to check in the first moving section.

## The look in one paragraph

Flat-colour cartoon, one ink-navy outline weight, one soft form shadow and a warm rim light on every
character and hero prop (one SVG filter, so everything reads as one hand). Each set has three depth
layers (soft background, sharp subjects, out-of-focus foreground) and a layered camera with real
parallax. Each place has one key light: the classroom has morning windows on the left, Yap has a
golden-hour sun on the right, and underwater has sunlight from the surface. The palette is the
channel's eight colours, mixed. The past is an old printed map, not a sepia filter.

## Stills

| ID | Time | What it shows | Q1 focus | Q2 depth | Q3 light | Q4 consistent | Q6 hierarchy | Q8 phone | Q9 original |
|---|---|---|---|---|---|---|---|---|---|
| LD-01 Cast sheet | n/a | Host, Sam, Mia on one floor line + 9 hook expressions + palette | ✓ | n/a | ✓ rim + shadow | sets the standard | ✓ | ✓ | ✓ |
| LD-01b Mouth shapes | n/a | The 9 Flex Wars lip-sync shapes on all three | ✓ | n/a | ✓ | ✓ same model as Flex Wars | ✓ | ✓ | ✓ |
| LD-02 Classroom wide | 0.3 s | Sam up on his chair, Mia reading, class around | ✓ Sam | ✓ 4 layers | ✓ window key, falloff to the door | ✓ | ✓ | ✓ | ✓ |
| LD-03 Empty hand | 4.7 s | Sam's proud empty palm; Mia's eyes slide up | ✓ the palm | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-04 Host in door | 7.6 s | The host leans into the doorway, half smile | ✓ | ✓ | ✓ cool door light | ✓ | ✓ | ✓ | ✓ |
| LD-04b Hologram coin | 10.0–11.7 s | Sam's fist goes straight through the ₿ hologram; "$1,000s" tag | ✓ the coin | ✓ | ✓ the coin glows | ✓ | ✓ | ✓ | ✓ |
| LD-05 Globe, space | 13.9 s | The Earth turning into view | ✓ | ✓ stars, atmosphere, clouds | ✓ top-left key, night side | ✓ | ✓ | ✓ | ✓ |
| LD-06 Globe, past | 16.4 s | Old printed map: water-lined coasts, sea marks, Pacific | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ not a filter |
| LD-07 Pin on Yap | 17.6 s | Amber pin + "YAP", the Philippines and Palau for scale, compass | ✓ pin | ✓ cloud banks frame it | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-08 The dive | 18.8 s | Through the clouds: Yap from above, reef, lagoon, village | ✓ island | ✓ clouds, cloud shadows on the sea | ✓ golden, top right | ✓ | ✓ | ✓ (village too small to read; it isn't the point) | ✓ |
| LD-09 Stone-money path | 18.8–20.5 s | Stone path lined with upright fei, saddle-roofed houses, sea | ✓ the path | ✓ 4 layers + fronds | ✓ golden hour | ✓ | ✓ | ✓ | ✓ |
| LD-10 The family | 20.5 s | Family proud beside their giant stone, glint on the rim | ✓ stone + family | ✓ set defocused behind | ✓ | ✓ | ✓ | ✓ | ✓ |
| LD-11 Descent | 24.8 s | Under the surface: rays, fish school, bubbles, the stone far below | ✓ fish, then the stone | ✓ big fish blurred in front | ✓ light from above, darker with depth | ✓ | ✓ | ✓ | ✓ |
| LD-12 Sunken stone | 26.2 s | The stone, sunk in the sand, mossy; a crab on top, mid-blink | ✓ crab | ✓ far rocks, mid coral, blurred front | ✓ | ✓ same stone as the village | ✓ | ✓ | ✓ |
| LD-13 Props | n/a | Fei, the Notebook (page 42 carries page 41's fingerprint, chained), the Price-Check phone, hologram + tag | ✓ | ✓ contact shadows | ✓ | ✓ | ✓ | ✓ | ✓ |

**Planned motion and transitions (Q5 and Q7, checked in the first moving section):** a continuous
camera from 13.9 s to 31 s. Out of the classroom window → the coin shrinks to a star → the globe
turns → it warms to the old map → the pin bounces in → we dive through the clouds → crane down onto
the path and track along it → orbit the stone → dolly to the shore → crane under the water → hold on
the crab (⏸ 0.5 s) → crane up → match-cut from the round stone to the round ₿ on Sam's hoodie.
Everything is eased, with anticipation on the pin and the crab's blink, and follow-through on the
palms and weed.

## What self-review caught and fixed

- **Globe:** the clouds were flat blobs, so they're now weather clusters. Land is coloured in
  latitude bands, not by country, so no borders show. The past mode was a grey-brown sepia filter
  and is now an old printed map (parchment sea, water-lining, compass). The pin close-up was an
  empty sepia field and is reframed so the Philippines and Palau give scale.
- **The stone** looked like plastic. It's now matte limestone grain, with a softer highlight and
  real see-through in the hole.
- **The dive:** the island was a smooth blob and is now an organic coast with a reef halo. A dashed
  reef read like a film strip, and the speed streaks read like scratches, so both are gone. The
  cloud puffs had ring artefacts and now have a lit top and a shaded underside.
- **The family** wore the channel's tick logo on their t-shirts. A new opt-in `print: 'plain'`
  removes it.
- **The sunken stone** lay flat and read like a cake or a hockey puck. It now stands half-sunk in
  the sand, the same silhouette as in the village.
- **The hologram:** the scan lines turned it into a striped egg. They're faint now, the ₿ is crisp,
  and the coin has a visible edge. The coin is centred on Sam's fist, so his hand reads as passing
  through it.
- **The Notebook:** the chain read like a "010" badge. It's now a real chain from page 41's stamp
  to its copy on page 42.

## Known weaknesses (honest list)

1. **Yap houses:** the saddle roofs are a stylised read of Yapese houses. A quick look at reference
   photos before chapter 2 (where the island returns) would let us match the gable shape better.
2. **The family's clothes:** plain modern t-shirts, as agreed, for respect and simplicity. "Over a
   hundred years ago" would strictly mean other clothing. Say if you'd prefer something else.
3. **The descent:** the open water is a little flat between the rays. In motion, the rising bubbles
   and the turning school should carry it, but I'll check that in the first moving section.
4. **Path flagstones** are a bit regular (paving-like). They could take more variety.
5. **Outlines are back (your call):** in the first rig you rejected limb outlines because arms looked
   like sticks and the seams showed. This look puts one ink outline on each body part, through the
   light filter, with a rim light and form shadow, so the sleeves now overlap the torso cleanly
   (see the classroom stills). It's opt-in per video (the milk video still has none). Approve it or
   reject it as part of the style sheet.
6. **Mobile:** the dive's village is too small to read on a phone. That's intended (the next shot
   is the village), but I'm flagging it.

## Rig and engine changes made for this (opt-in; the milk video is unchanged)

- Kid proportions, new expressions (smug, deadpan, awkward, proud), lids that lift when looking up,
  an exaggerated `palm` hand, chest print `bitcoin` / `plain`, and an outfit colour override.
- Flex Wars lip-sync ported to the TLB rig (`engine/src/character/visemes.tsx`), timed from real
  word times.
- A reusable Globe (Natural Earth 50m, public domain), signature props (`Props.tsx`), sets
  (`Classroom.tsx`, `Yap.tsx`, `Underwater.tsx`) and the ink-and-light kit (`look.tsx`).
