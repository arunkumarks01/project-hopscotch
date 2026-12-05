# Cryptocurrency (long-form): status

"The Logic Behind Cryptocurrency — Explained Like You're 10". Process: `../../PRODUCTION.md`.

Updated 2026-12-05.

| Section | Time (s) | Storyboard | Stills | Picture | Sound | Review file |
|---|---|---|---|---|---|---|
| Opening | 0–31.53 | ✓ | ✓ | ✓ | ✓ | `OPENING-REVIEW.md` |
| Chapter 1, "Before money" | 31.53–93.99 | ✓ | ✓ | ✓ | ✓ | `CH1-STILLS-REVIEW.md`, `CH1-REVIEW.md` |
| Chapter 2, "Who Needs a Bank?" | 93.99–153.25 | ✓ | ✓ | ✓ (2026-12-05) | ✓ (2026-12-05) | `CH2-STILLS-REVIEW.md`, `CH2-REVIEW.md` |
| Chapter 3, "A notebook everyone checks" | 153.25–245.34 | ✓ | ✓ (2026-12-05) | ✓ (2026-12-05) | ✓ (2026-12-05) | `CH3-STILLS-REVIEW.md`, `CH3-REVIEW.md` |
| Chapter 4 onward | from 245.34 | see `STORYBOARD.md` | — | — | — | — |

- **Script and voice:** `script.json` / `script.md` (v3.1, approved). The voice is `voice/episode.wav`, with
  word times in `timing.json`. Don't change either.
- **Renders:** `out/the-logic-behind/cryptocurrency/opening.mp4`, `chapter1.mp4`, `chapter2.mp4`,
  `chapter3.mp4` (picture and sound).
- **Code:** `engine/src/episodes/cryptocurrency/`. Compositions: `TLB-Crypto-Opening`, `TLB-Crypto-Ch1`,
  `TLB-Crypto-Ch2`, `TLB-Crypto-Ch3`.

## Next step: chapter 4

1. **Chapter 3 picture:** APPROVED by the owner on 2026-12-05, with both "Your call" items as proposed.
2. **Chapter 3 sound:** APPROVED by the owner on 2026-12-05 (`Chapter3Sound.tsx`, last section of
   `CH3-REVIEW.md`). Chapter 3 is done.
   - Music for chapter 4: a third copy of "Backwards Walk" started on the bar line at episode frame 7200
     (240.0 s) and is still playing at 245.34 s. Chapter 4 should pick it up at file frame
     `START − 7200` (the way chapter 3 picks up the second copy), and start a fourth at frame 10800
     (360.0 s) if it runs that long. The market bed (`amb-market-1`, from 240.7 s) carries on into
     chapter 4's first shots.
3. **Then chapter 4** (from 245.34), split by model (see `PRODUCTION.md` §1):
   - ⚠️ Opus: storyboard check, stills, then `CH4-ANIM-PLAN.md`;
   - ✅ Sonnet: the animation code and render;
   - ⚠️ Opus: the review and fix list;
   - ✅ Sonnet: the fixes, the write-up and the sound.
   - Careful: `node scripts/lookdev.mjs LD-4` also re-renders the approved LD-40 to LD-49 stills; render
     ids one by one.
