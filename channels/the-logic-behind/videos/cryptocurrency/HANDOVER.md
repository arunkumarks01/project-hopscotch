# Handover: Cryptocurrency (The Logic Behind), written 2026-12-05

Read this first, then `STATUS.md` (the live status table) and `../../PRODUCTION.md` (the process).

## Where things stand

| Section | Time (s) | Picture | Sound |
|---|---|---|---|
| Opening | 0–31.53 | approved | approved |
| Chapter 1, "Before money" | 31.53–93.99 | approved | approved |
| Chapter 2, "Who Needs a Bank?" | 93.99–153.25 | approved | approved |
| Chapter 3, "A notebook everyone checks" | 153.25–245.34 | approved (2026-12-05) | approved (2026-12-05) |
| Chapter 4 onward | from 245.34 | not started | not started |

Chapters 3's storyboard, stills, picture and sound were all approved on 2026-12-05. **Next: chapter 4.**

## What I was doing this session

1. Finished chapter 3's animation: `engine/src/episodes/cryptocurrency/Chapter3.tsx`, composition `TLB-Crypto-Ch3`,
   built on the approved stills (`engine/src/lookdev/Chapter3.tsx`, LD-41 to LD-55b) through opt-in params whose
   defaults redraw the stills pixel-identically.
2. Self-reviewed it on 0.5 s contact sheets, fixed 12 problems and re-rendered (list in `CH3-REVIEW.md`).
3. Wrote and measured chapter 3's sound pass: `Chapter3Sound.tsx`. Voice margin: median 22.7 dB, closest +4.1 dB,
   peak 0.907. No new downloads.
4. Agreed a new model split with the owner (**Opus plans and reviews; Sonnet builds what's planned**) and wrote it
   into `../../PRODUCTION.md` §1.
5. Committed and pushed the Logic Behind work (see the last section).

## Files to check further

**To pick up chapter 4 (start here):**
- `STATUS.md`: the live table and the next steps, including the music hand-off for chapter 4.
- `STORYBOARD.md`: the chapter 4 rows (from 245.34 s). Needs an Opus check before stills.
- `../../PRODUCTION.md` §1 and §2: the model split and the approval order (storyboard → stills → animation → sound).
- `../../VISUAL-DIRECTION.md`: the frozen rules every shot is judged against (Q1–Q9).

**Chapter 3, if you want to look again:**
- `CH3-REVIEW.md`: engagement timeline, Q1–Q9, the 12 fixes, "Your call" items and the sound section with
  its "Notes for your ear" (the music loop at 239–242 s, the BUSTED! alarm at 216.03, the chain snap at 220.3,
  the poof at 242.82, the slam at 187.38).
- `CH3-STILLS-REVIEW.md`: the approved stills.
- Code: `engine/src/episodes/cryptocurrency/Chapter3.tsx`, `Chapter3Sound.tsx`, `engine/src/lookdev/Chapter3.tsx`.

**Shared files mixed with Flex Wars work, please check these:**
The working tree had Flex Wars changes next to the Logic Behind ones. I left the whole of `channels/flex-wars/`
alone, but a few shared engine and voice files carry changes from both sides and went into the commit because
the Logic Behind code needs them to build:
- `engine/src/character/Host.tsx`, `hair.tsx`, `outfits.tsx`, `poses.ts`, `visemes.tsx` (the rig; lip-sync visemes, seated kids)
- `engine/public/audio-lib/library.json`, `engine/scripts/publish-lib.mjs`, `engine/scripts/voice.mjs`
- `voice/synth.py`, `voice/candidates.py`, `voice/profile_ref.py`, `voice/timeline.py`

Check them with `git show --stat HEAD` and make sure nothing in them is Flex Wars work you didn't want
committed. If something is, it can be backed out in a follow-up commit.

## Not committed (still local only)

- **All of `channels/flex-wars/`** (the Flex Wars work in progress, including its voices, ideas, reel and the
  `earth-land-grab` video). Untouched.
- `.gitignore` (a Flex Wars-related `assets/sfx/` line) and `channels/README.md` (a Flex Wars note).
- **Renders**: `out/` is gitignored. Re-render with the commands in each `CHn-REVIEW.md`
  (`cd engine && node scripts/use-channel.mjs the-logic-behind`, then `npx remotion render src/index.ts TLB-Crypto-Ch3 ../out/the-logic-behind/cryptocurrency/chapter3.mp4 --codec=h264 --crf=18 --concurrency=2`,
  about 10 min; keep concurrency at 2).
- **Epidemic Sound files** (`engine/public/audio-lib/epidemic/`): licensed, gitignored, never redistribute. On a
  new machine they have to be fetched again; `SOURCES.md` in that folder lists them.

## Gotchas learned

- Run `node scripts/use-channel.mjs the-logic-behind` before any render.
- `node scripts/lookdev.mjs LD-4` also re-renders the approved LD-40 to LD-49 stills; render ids one by one.
- A seated kid's shoulder is about level with the desk top; anything drawn at the hand needs the upper arm at
  105° or more, or it lands on the desk front.
- The chain set's floor ends at world x 2120; pass a floor extension for wider frames or keep zoom at 1 or more.
- The music stem nearly goes silent for about a second at each loop point (119.99 s, 240.0 s, then 360.0 s).
- Never change the approved narration (`voice/episode.wav`, `voice/timeline.json`).
- Downloads need the owner's explicit permission each time (filename, source, size).
