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
5. Committed and pushed everything (see "Committed, and what is not").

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

**Shared files with changes from both channels, please check these:**
A few shared engine and voice files carry changes from Logic Behind and Flex Wars together (they were in the
first commit because the Logic Behind code needs them to build):
- `engine/src/character/Host.tsx`, `hair.tsx`, `outfits.tsx`, `poses.ts`, `visemes.tsx` (the rig; lip-sync visemes, seated kids)
- `engine/public/audio-lib/library.json`, `engine/scripts/publish-lib.mjs`, `engine/scripts/voice.mjs`
- `voice/synth.py`, `voice/candidates.py`, `voice/profile_ref.py`, `voice/timeline.py`

Check them with `git log --stat -3`. The Flex Wars side of them is work in progress.

## Committed, and what is not

- **Everything in the working tree was committed and pushed on 2026-12-05 at the owner's request**, in two commits:
  the Logic Behind work first, then everything else (the Flex Wars work in progress, `.gitignore` and
  `channels/README.md`). The Flex Wars files are therefore in git as work in progress, not as approved work.
- **Not in git on purpose:**
  - **Renders**: `out/` is gitignored. Re-render with the commands in each `CHn-REVIEW.md`
    (`cd engine && node scripts/use-channel.mjs the-logic-behind`, then `npx remotion render src/index.ts TLB-Crypto-Ch3 ../out/the-logic-behind/cryptocurrency/chapter3.mp4 --codec=h264 --crf=18 --concurrency=2`,
    about 10 min; keep concurrency at 2).
  - **Epidemic Sound files** (`engine/public/audio-lib/epidemic/`): licensed, gitignored, never redistribute. On a
    new machine they have to be fetched again; `SOURCES.md` in that folder lists them.

## Setting up on a new machine (fresh clone)

What a clone has: all code, scripts, fonts, flags, props, the approved narration (`voice/episode.wav`),
word timings, storyboards and reviews.

What it does **not** have, and what to do:
1. **Dependencies:** `cd engine && npm install`. Then, before any render: `node scripts/use-channel.mjs the-logic-behind`.
2. **Narration for the renders.** The chapters play `engine/public/audio/tlb-crypto/episode.wav`, and
   `engine/public/audio/` is gitignored, so copy it in once:
   ```bash
   mkdir -p engine/public/audio/tlb-crypto
   cp channels/the-logic-behind/videos/cryptocurrency/voice/episode.wav engine/public/audio/tlb-crypto/episode.wav
   ```
3. **Epidemic Sound files** (music, effects, ambience): licensed, not in git. The sound passes
   (`Chapter1Sound.tsx` to `Chapter3Sound.tsx`) need them in `engine/public/audio-lib/epidemic/`
   (`music/`, `sfx/`, `amb/`). They have to be fetched again from the owner's Epidemic subscription;
   `SOURCES.md` in that folder (once it exists) lists the exact titles. Without them, a render fails on the
   missing files; picture-only checks still work with the voice alone.
4. **Voice tools (only for making NEW narration, not for rendering):** Apple Silicon only.
   `python -m venv voice/.venv && voice/.venv/bin/pip install mlx-audio faster-whisper soundfile numpy`.
   The Qwen3-TTS model weights download from Hugging Face on first use. Approved narration is already in git,
   so none of this is needed to render chapters 1 to 3.
5. **Not in git:** the reference images (`reference-images/`) and all renders (`out/`). Re-render with the
   commands in each `CHn-REVIEW.md`.

Not yet tested on a clean machine: this list comes from reading the code and the ignore rules, so the first
fresh clone may turn up one more missing piece.

## Gotchas learned

- Run `node scripts/use-channel.mjs the-logic-behind` before any render.
- `node scripts/lookdev.mjs LD-4` also re-renders the approved LD-40 to LD-49 stills; render ids one by one.
- A seated kid's shoulder is about level with the desk top; anything drawn at the hand needs the upper arm at
  105° or more, or it lands on the desk front.
- The chain set's floor ends at world x 2120; pass a floor extension for wider frames or keep zoom at 1 or more.
- The music stem nearly goes silent for about a second at each loop point (119.99 s, 240.0 s, then 360.0 s).
- Never change the approved narration (`voice/episode.wav`, `voice/timeline.json`).
- Downloads need the owner's explicit permission each time (filename, source, size).
