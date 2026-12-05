# Flex Wars: research and script rules

Read by the `idea-scout` and `script-writer` agents. Channel settings live in `channel.json`;
the visual standard, voices and build process are in `PRODUCTION.md`. This file is the editorial rulebook.

## What the channel is

Country balls argue about who's the best. Nobody wins. Silly, fast, absurd escalation.

## Two formats

Every idea is pitched as a **Short**, a **long-form** video, or both (say which).

- **Short:** vertical 9:16, 20–45 s. One flex-off, one punchline.
- **Long-form:** 16:9 plus a 9:16 cut. A history, war or geopolitics story told as a countryball
  comedy, in scenes and chapters. Length is set by the owner per video (start point: 5–10 min).

## Topics

- Achievements, inventions, food, sport, records and everyday quirks.
- **History, wars and geopolitics:** rivalries, alliances, borders, trade fights, summits, the space
  race, old empires. Countries behave like characters (sulking, showing off, forming gangs).

## Research rules (finding ideas)

1. **Cast size:** any number of countries per video. On screen, max 3 talking faces per shot
   (crowd and war shots can show more balls, but only 3 faces talk). More speakers means more shots.
2. **Real events, absurd telling:** the events, dates and outcomes are TRUE and researched online
   from sources you opened. The comedy comes from how the balls act, never from fake facts a viewer
   might believe. Exaggeration must be obviously absurd.
3. **Punch at countries, not people:** joke about what countries and governments did, as characters.
   A country can be the bad guy: satire of greed, land grabs, empires and cover-ups is the point.
   Never mock victims, casualties, refugees, or people for their ethnicity or religion. Deaths and
   atrocities are never the joke and are never shown as slapstick: cut away, and let the bad guy's
   lie or reaction be the punchline. Peoples who were wronged are shown with respect, no clichés.
4. **Ongoing conflicts:** possible, but flag them in the shortlist for the owner to decide.
5. **Stereotypes:** only light, affectionate ones the country itself jokes about (e.g. loving tea).
   When in doubt, leave it out.
6. **Variety:** rotate countries; don't keep using the same big five. Small countries with a great
   flex are gold.
7. **Visual potential:** think in pictures; every scene needs something to SEE, not just faces
   talking. Note the set and props. Approved:
   - **Props:** sword, pistol, rifle, teacup, crown, top hat, white flag, money bag, rose, phone,
     map, flag on a pole (to plant), treasure chest, telescope, scroll/treaty, broom, coffee mug.
   - **Travel and vehicles:** rowing boat, sailing ship, steam train, car, plane, rocket, hot-air
     balloon, horse.
   - **Set pieces:** planting a flag, a phone call (split screen), a map table, a globe spin, a
     reality-show confessional, a "Technical difficulties" card, a news desk.
   - **War staging:** armies, dust-cloud fight, victory pile.
   New props and vehicles can be suggested; mark them `(new)` so they get built first.
8. **Freshness:** skip premises already used by this channel (see `videos/` and `ideas/`).
   Old videos from before the 2026-12-02 restart are history: don't reuse their jokes.

## Script rules

### Short (20–45 s, 6–14 lines)
Each line is 12 words or fewer, so it fits a two-line speech bubble.
1. **Opening flex**: the hook. Also give a hook title of 6 words or fewer (shown big for the first 2.5 s).
2. **Counter-flex.**
3. **Escalation**: each line tops the last; it gets more absurd.
4. **Punchline**: exactly ONE line marked `"pop": true` (big bold-pop caption and punch-in).
5. **Button**: a reaction, wordless or 4 words or fewer.

### Long-form
1. **Cold open** (first 15 s): the funniest moment or the big question, plus a hook title.
2. **Chapters**, each a scene or a few scenes with its own mini-story and a `pop: true` punchline.
   Each chapter gets a short on-screen title (year or event name).
3. **Finale**: how it really ended, then a button.
Lines stay 12 words or fewer; a narrator line may run to 20.

### Cast
`cast` maps a short id to `flag` (ISO code), `name` and `voice` (a description of how it sounds).
A long-form video may add a `narrator`.

### Caption fonts
`fontPair` (top level): 1 Bangers + Comic Neue, 2 Lilita One + Fredoka, 3 Luckiest Guy + Baloo 2 (default),
4 Montserrat + Nunito. The owner picks it at the start of each video (see `PRODUCTION.md` section 3); if they
haven't picked yet, write 3.

### Per line
`id`, `scene`, `speaker`, `delivery`, `expression`, `text`, and optionally `pop`, `action`, `camera`,
`claims`, `say`. Long-form lines also get `chapter`.
- `say`: the spoken spelling when the voice mispronounces `text` (it misreads ALL-CAPS words), same word
  count; captions keep `text`. Voice, look and build process: see `PRODUCTION.md`.
- `expression` comes from the approved set: neutral, talking, smug, unimpressed, happy, angry, shouting,
  worried, wince, shocked, eye roll, suspicious, smirk, confused, sleepy, crying, embarrassed.
- `action`: an approved body move or prop action (walk, run, stomp, hop, bump, knocked flying,
  sword swing, crown wiggle, top-hat tip, teacup sip, white-flag wave, rowing, sailing, driving,
  flying, planting a flag, phone to ear, sweeping...).
- `camera`: an approved move (wide, slow push-in, punch-in, pan, whip pan, parallax truck, shake).
  Punch-in and shake only on a punchline or a hit.

### Facts
- Real events must be right. List the sources you used in `claims` (each with `sources`) and put the
  claim ids on the lines that use them; they are printed in the video description.
- Never copy jokes or wording from other channels.
