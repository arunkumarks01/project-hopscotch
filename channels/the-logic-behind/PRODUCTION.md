# The Logic Behind: production playbook

How a TLB video gets made, start to finish. Read this first in a new session, then:

- `VISUAL-DIRECTION.md`: the frozen picture rules (engagement and the Q1–Q9 quality checks);
- `content-rules.md`: the script and narrator rules;
- the episode's own `STATUS.md`: where that video stands right now.

## 1. Owner's standing rules

- **Never commit** unless the owner asks. Never touch, revert or commit another channel's work in progress
  (for example Flex Wars).
- **Never change an approved narration** (`voice/episode.wav`, `timing.json`). Picture and sound fit the
  voice, not the other way round.
- **Ask before every download.** Give the file name, the source and the size.
  - Epidemic Sound files come from the owner's subscription. They're gitignored, listed in
    `engine/public/audio-lib/epidemic/SOURCES.md`, and must never be redistributed.
- **Don't render what isn't needed.** Render stills only for beats that need a new set, prop or gag, and
  test single frames before a full render.
- **Discussion style:** short, honest, step by step. Act as the video editor and producer. When
  something is a judgement call, put it under "Your call" with a recommendation; don't ask open
  questions.

- **Tell the owner which model a step needs, before starting it.** The owner uses Sonnet for routine
  work and switches to Opus for design and review. Put one line at the top of the reply:
  "⚠️ Switch to Opus for this step: …" or "✅ Sonnet is fine from here: …". If the current model is
  wrong for the step, stop and say so.

  The rule (owner, 2026-12-05): **Opus plans and reviews; Sonnet writes the code and does the manual
  work that's already planned.**

  | Opus (plan and review) | Sonnet (build what's planned) |
  |---|---|
  | writing a storyboard | adding opt-in animation params to approved stills (defaults pixel-identical) |
  | designing look-dev stills | writing the animation file and composition from the animation plan |
  | the **animation plan** for a section (`CHn-ANIM-PLAN.md`, see below) | renders and re-renders, contact sheets |
  | self-review of any render (contact sheets, engagement, Q1–Q9), ending in a numbered fix list | applying a fix list, or small fixes the owner has described |
  | judging gags, timing, "does this shot read?" | the sound pass (cue list, mix measurement) |
  | | review write-ups, STATUS.md and hand-over notes |

  The animation plan is what lets Sonnet build without guessing. It sits in the episode folder, one per
  section, and gives for each scene:
  - start and end times;
  - which approved still and which params it uses;
  - camera keys (time, zoom, focus point, easing);
  - every move keyed to a word time (who or what, from where to where, which ease);
  - the gags and their beats.

  Opus's fix list after a review is just as concrete: file, what's wrong, and the change.

  If a Sonnet step turns up something that needs judgement (a shot that reads wrong, a gap in the plan, a
  new gag), Sonnet flags it for Opus instead of guessing.

## 2. Approvals, always in this order

1. Script, then voice and timing.
2. Storyboard (`STORYBOARD.md`): a shot list with Look / Change / Next for every shot, timed to the word
   times in `timing.json`.
3. Key-frame stills for each section (`LD-xx`), with a contact sheet and an `…-STILLS-REVIEW.md`.
4. Animation, one section at a time (`…-REVIEW.md`, an engagement timeline and Q1–Q9).
5. The sound pass for that section (added to the same `…-REVIEW.md`).

Wait for the owner's approval at each step before starting the next. Mark each review file
`APPROVED (date)` when the owner approves.

## 3. Picture

- **Engine:** Remotion in `engine/`.
  - Always run `node scripts/use-channel.mjs the-logic-behind` first.
- **Look-dev stills:**
  - Components live in `engine/src/lookdev/*.tsx` and are registered in `lookdev/registry.tsx`.
  - Render with `node scripts/lookdev.mjs LD-31`, which accepts any id prefix. Output goes to
    `out/the-logic-behind/lookdev/` (`.png` plus `.phone.png`).
- **Episodes:**
  - The code is in `engine/src/episodes/<topic>/`, with one file per section (`Opening.tsx`,
    `Chapter1.tsx`, …) and shared helpers in `anim.ts`.
    - Helpers: `camAt`/`poseAt` keyframes, `seg`/`ease*`/`bounce`/`wobble`/`tri`/`bump`, and `vis('host', frame)`
      for lip-sync.
  - Inside a section, `T` is **episode seconds**, so the numbers match `timing.json` and the storyboard.
  - Each section is its own composition in `engine/src/Root.tsx`.
- **Animate from the approved stills; never redraw them.**
  - Give a set opt-in params (fill, door, swivel, …) whose defaults reproduce the approved still.
  - Then re-render the stills and check they're pixel-identical.
- **Render a section:**
  1. `npx remotion bundle src/index.ts --out-dir <tmp>/bundle`
  2. `npx remotion render <tmp>/bundle <CompositionId> ../out/the-logic-behind/<topic>/<section>.mp4 --codec=h264 --crf=18 --timeout=120000 --concurrency=2`

  Run it in the background; it takes about 5–7 min for 60 s. At `--concurrency=4` the render browser
  has crashed under load ("Target closed").
- **Self-review before showing the owner:**
  - Sample the render every 0.5 s into contact sheets. This machine's ffmpeg has no `drawtext`, so label by
    position: row-major, start + index × 0.5 s.
  - Then pull full-size frames for anything doubtful.
  - Check both:
    - **engagement:** a new development every 3–4 s, and no static stretch longer than about 1.5 s;
    - **Q1–Q9.**
  - Fix, re-render, and verify the fixed frames.
  - Write the review file with these sections:
    - status;
    - render and source paths;
    - re-render command;
    - engagement timeline;
    - Q1–Q9 table;
    - "What self-review caught and fixed";
    - "Your call".

## 4. Rig notes (things that bit before)

- `HostLook.print: 'plain'` replaces the outfit's details (no tie, no apron). Leave `print` unset for
  story characters.
- Two-handed holds (`BACT.hold`) always bring the fists to the middle; size held props to sit on the fists.
- The kid scale is 0.9. The head centre is at feet − 568·s.
- Expressions: neutral, happy, curious, surprised, concerned, smug, deadpan, awkward, proud.

## 5. Sound

- **Source:** a `<Section>Sound.tsx` cue list beside each section, mounted in the section. See
  `Chapter1Sound.tsx` for the format.
  - Rendering with `--props='{"voice":false}'` mutes the narration, so the mix can be measured.
- **Sounds:** prefer the CC0 SFX kit and the files already in the library. When a new Epidemic file
  is needed, search first, then ask the owner before downloading (name, source, size).
- **Whooshes sparingly:** only on the one or two biggest camera moves per section. Other cuts are
  carried by the bed changing under them.
- **Beds:** room tone or ambience per location, plus the episode's music track, ducked under the voice.
- **Verify the mix without hearing it:**
  - Subtract the voice from the render. The voice gain should stay at about 1.0, with no time shift.
  - While someone talks, the voice should be at least about 5 dB over everything else at its
    tightest, with a median of about 15–20 dB.
  - Cue attacks should land within about 0.06 s of their picture event.
  - Report the numbers and anything the owner should judge by ear.
