# Earth's Land Grab: assets to build

Taken from the shot notes in `script.json`. Page names refer to `channels/flex-wars/reel/` (pages marked `_v1` of act 2, landing_v2, boat_v1, earth_v1/v2 are superseded drafts in `.claude/prototypes/`). Status: **ready** = approved and built,
**prototype** = built, waiting for owner approval, **to build** = needs a prototype first.

## Characters

| Asset | Status | Notes |
|---|---|---|
| Earth (host) | ready | LOCKED 2026-12-03: `reel/earth_v3.html`. Soft flat-vector globe (no ink on land, two-tone green, ocean glow and depth patches, shadow under continents, lower-right crescent, pale ice), NO ink outline round the ball (owner's call: Earth is the planet, not a country), Atlantic faces camera, same face system as the cast. |
| USA, UK, Russia balls | ready | Approved face, body motion. Flags: accurate flag-icons set (approved 2026-12-04) on balls from v7, and on poles too from v8 (renders up to v6 show the old hand-drawn flags). Subtle-flat bottom on every country ball (shared `body.js`, synced into each page; Earth stays round). Russia's frosted variant (snow cap, frosty rim, rosy cheeks, shiver, teeth chatter, breath puffs) is a prototype in `siberia_v1.html`. |
| Haudenosaunee flag | prototype | Non-speaking, cloth flag on a pole only (`act2_v1.html`, `clothTex('HAU')`), geometry from the Wikimedia Commons SVG. Line 6 only. |

## Props and vehicles

| Asset | Status | Used in |
|---|---|---|
| Host microphone | ready | Line 1 (floats beside Earth) |
| Teacup | prototype | Line 3 (UK; keeps filling with rain). Drawn in `boat_v2.html` (reveal); no earlier teacup code was found in the prototypes. |
| Flag on a pole (to plant) | prototype | Lines 2, 5. Float beside, lift, slam into the ground, snow burst, unfurl, flap (`siberia_v1.html`) |
| Rowing boat + oars | ready | LOCKED 2026-12-03: `reel/boat_v2.html` (3/4 view, inside visible, planks, rail, oarlocks, white stripe + red bottom under the waterline; oars float beside). Line 4 |
| Phone | prototype | Lines 7, 9, 11, 13 (`act2_v1.html`: call screen, and a REC screen with waveform for line 13) |
| Treasure chest | prototype | Lines 11, 12 (`act2_v2.html`: 3/4 view like the boat, side face, lid top, gold bands, coins) |
| Coffee mug | prototype | Lines 11, 12 (`act2_v1.html`) |

## Sets

| Set | Status | Used in |
|---|---|---|
| Game-show stage + glowing map table | ready | Lines 1, 7, 8 (in `earth_v3.html`) |
| Siberian blizzard, deep snow | prototype | Line 2 (`siberia_v1.html`: soft sky + mountains, pine forest + SIBERIA signpost, sharp snow drifts) |
| Small rainy island with its own rain cloud | prototype | Line 3 (`boat_v2.html`, reveal mode: one continuous shot from the USA rowing, panning across the ocean to the UK on its island) |
| Open ocean (waves, boat, horizon as parallax layers) | ready | LOCKED 2026-12-03: `boat_v2.html` (stepped colour bands, sun + glitter path, gulls, sparkles, two-tone wave rows with whitecaps, hull foam, bow wave, wake; parallax truck). Line 4 |
| Beach and hill with river, forest, gold glint | prototype v2 (`act2_v2.html` c5, c7 top panel, c9): side-on rebuild after owner rejected the map-view v1. Horizon, soft mountains + forested hills, plain with depth-scaled forests, winding river (narrow far, wide near), sharp knoll, beach, live sea + shore wash, gulls, locked boat beached in the river mouth | Line 5 |
| Valley: bark longhouses with lit doorways, roof smoke, garden rows, their flag on a pole | prototype v2 (`act2_v2.html` c6): side-on from the far side of the same knoll; village readable at mid distance; pull-back reveal | Line 6 only. Respectful, no clichés. Never shown again after the cut. |
| Phone-call split screen frame | prototype | Lines 7, 11. Stacked top/bottom for 9:16 (script said left/right) |
| "Technical difficulties. Please stand by." card with colour bars | prototype (`act2_v2.html` c10) | Line 10. Owner: keep as is here; rebuild to the new standard in the NEXT video |
| USA on blue sky, tight framing (valley never shown) | prototype v2 (`act2_v2.html` c11, c12): top of the c5 knoll side-on, clean sky (no grey wash), sun, far blue mountains behind the crest, flag in a dirt mound | Lines 11, 12 |
| Reality-show confessional booth | prototype v2 (`act2_v2.html` c13): warm moody room, lit floor lamp, drape, framed picture, plant (soft); sharp wood floor + rug | Line 13 |
| End card (fact + sources) | prototype (`act2_v2.html` end) | After line 13. Owner: keep as is here; rebuild to the new standard in the NEXT video |

## Effects

| Effect | Status | Notes |
|---|---|---|
| Speed lines (whip pan) | ready | Approved camera move |
| OCCUPIED alert on the big screen | ready | Line 8 (`earth_v3.html`), kept out of the bottom UI zone |
| Sweat drops (panic) | ready | Line 8 |
| Blizzard, rain cloud, roof smoke | prototype | Blizzard: 3 depths of snow + gusts (`siberia_v1.html`). Rain cloud: `boat_v2.html` reveal. Smoke: line 6 (`act2_v1.html`) |
| Punch-in + shake | ready | Line 12 only (the punchline) |

## Captions and full cut

| Item | Status | Notes |
|---|---|---|
| Caption pass (B+A mix) | prototype | `reel_captions.html`: speech bubbles anchored to each speaker (`anc()` in `body.js`), words appear as spoken; bold pop for line 12 only; hook title big for 2.5 s, then a small top label (hidden on the end card) |
| Full cut v10 (voiced, SFX) | prototype | `render_reel.mjs` (act 2 from `act2_v2.html`) -> `out/flex-wars/earth-land-grab_full_v10.mp4`, 68.3 s. Voices: Qwen3-TTS locked refs (Earth g, Russia h with Russian language setting, UK b, USA b), sped up 1.15x, speaking windows stretched where the audio overruns, lip-sync + captions from real word timings. Accurate flags on balls, poles, map pins (v7-v8). 35 SFX Kit cues at SFX_DB -3 (owner approved level, 2026-12-04). Font pair 3. -14 LUFS |
