# The Logic Behind: visual direction

> **FROZEN: the permanent visual production standard for The Logic Behind.** Approved by the
> owner on 2026-12-04. Change it only when the owner asks, and record each change here with its date.

Permanent rules for every TLB video, long-form and Short: **continuous visual engagement** and
**visual quality standards**. Whoever storyboards, builds or reviews a TLB video follows this file,
the same way scripts follow `content-rules.md`.

## Core principle: continuous visual engagement (owner, 2026-12-04)

The video must never feel like a static presentation or a slideshow with narration over it.

- Keep meaningful visual activity going through the whole video.
- Aim for a new visual development every **3–4 seconds**.
- Keep it engaging with camera moves, character reactions, object animation, things happening in the
  environment, progressive reveals and scene transitions.
- Animate the **foreground, middle ground and background independently**.
- Use cinematic camera moves: **orbit, dolly, crane, tracking, parallax, zoom and reveal**.
- Prefer **continuous visual storytelling** over unnecessary cuts.
- Sync important visual developments with the narration and the comic beats.
- Even when the camera is still, characters or objects should generally stay active.
- Brief, intentional stillness is allowed for comic timing, suspense or dramatic emphasis.
- Avoid repetitive camera moves, distracting particles, and animation that adds no visual value.

### Every shot answers three questions

1. **Look:** what should the viewer be looking at?
2. **Change:** what is changing on screen?
3. **Next:** what keeps the viewer interested for the next few seconds?

A shot that can't answer all three gets redesigned, not just decorated.

## How to apply it

### Layers

Every shot has three layers that move on their own:

| Layer | What's in it | Typical life |
|---|---|---|
| **Background** | Sky, far walls, distant scenery (soft, lower contrast) | Slow: clouds drift, light shifts, distant figures |
| **Middle ground** | The subject: characters and hero props | The action: acting, reveals, props entering |
| **Foreground** | Edge props, desk corners, leaves (sharp or slightly blurred, partly out of frame) | Parallax against camera moves; occasional sway |

The parallax between layers is what makes a camera move feel cinematic rather than a flat zoom.

### Camera vocabulary

Pick the move for what the moment means, never by default.

| Move | Use it for |
|---|---|
| **Orbit** | Showing something precious or important from all sides (the stone, the Notebook) |
| **Dolly** (in or out) | Steady attention toward or away from a subject; a slow dolly-in on questions and tension |
| **Crane** (up or down) | Changing worlds vertically: sinking to the sea floor, rising to an overhead view |
| **Tracking** | Following something that moves (a coin flying, a canoe, a character walking) |
| **Parallax truck** | Sliding sideways through a world (a line of barbers, rows of desks) |
| **Zoom / punch-in** | Gag hits and emphasis, with a short shake only on an impact |
| **Reveal** (pull back) | Scale jokes and payoffs (a vault turns out to hold one laptop) |
| **Whip pan** | A fast switch between speakers or ideas |
| **Globe dive** | From space down to a real place on Earth, through the clouds into the set |

- **Don't repeat moves:** never the same move on two consecutive shots, and no move used so often
  that it becomes wallpaper. Vary speed and direction too.
- **Prefer continuous storytelling:** move the camera through the world, or match-cut on a shape
  (stone ring → coin), instead of hard cutting. Hard cuts are for comic timing, or when the
  location really changes.
- **The camera is never frozen**, except in intentional stillness (below). When it holds, use a
  barely visible drift.

### Rhythm and sync

- **Timing comes from data.** Visual beats are timed to word times in the video's
  `voice/timeline.json`. Gags and pauses come from `gag_cue` and `pause` events, so the picture
  lands exactly on the word or the beat.
- **One new development every 3–4 seconds.** Any of these counts: a camera move, a reaction, a prop
  entering or changing, a reveal, or a transition.
- **Intentional stillness:** mark it in the storyboard (for example, Sam's proud empty hand during
  the 500 ms pause, or the question hanging after "worth thousands of dollars?"). Keep it short.
  Even then, characters blink and breathe.
- **Listeners stay alive.** Whoever isn't talking reacts (eye roll, grin, slump).

### What not to add

- **Particles must mean something.** Bubbles underwater, dust from a stone hitting the ceiling,
  sparkle on gold. No random floating sparkles to fill the frame.
- **No animation without value:** nothing that bobs just to move. A movement should draw the eye to
  the subject, carry the joke or show the idea.
- **No slideshow layouts:** no static title-and-bullets frames. Text appears inside the world
  (a chalkboard, a poster, a sign, a notebook page) and builds progressively.

## Visual quality standards (owner, 2026-12-04)

- **Composition:** establish a clear focal point in every shot. Guide the viewer's attention using
  framing, lighting, contrast and movement.
- **Depth:** create a convincing sense of space through perspective, layering, shadows and parallax.
- **Lighting:** use intentional lighting to establish mood, highlight subjects and separate
  characters from their surroundings.
- **Consistency:** keep character proportions, materials, colour palettes, outlines and
  environmental styling consistent across scenes.
- **Animation quality:** use natural acceleration, deceleration, anticipation, follow-through and
  appropriate easing. Avoid mechanical movement.
- **Visual hierarchy:** supporting animations must never compete with the primary subject.
- **Transitions:** prefer motivated transitions that connect ideas, objects or environments.
- **Readability:** important visual information must stay understandable on mobile screens.
- **Originality:** avoid generic presentation templates, repetitive icon animations and
  stock-explainer aesthetics.

**Every rendered shot is evaluated for both visual engagement and visual quality.** Passing the
movement and timing checks alone is not sufficient.

### What these mean in a TLB frame

| Standard | In practice |
|---|---|
| **Composition** | One subject per moment, placed on a thirds line or framed by the set (a doorway, a window, desk edges). It's the brightest, highest-contrast, sharpest thing in frame, and the thing that moves first. Everything else is calmer. |
| **Depth** | Perspective in every set (a horizon, converging floor lines, objects smaller with distance). Back layers are softer, hazier and lower in contrast. Every character and grounded prop casts a contact shadow. Layers move at different parallax speeds. |
| **Lighting** | Each set has a key-light direction and a mood (morning classroom, golden Yap, blue sea floor, dusk 2008 city). Subjects get a rim or bounce light that separates them from the background, and the set darkens slightly toward the edges (vignette). Light changes carry meaning (sepia for "the past", darker water as we sink). |
| **Consistency** | One rig and one set of proportions per character, the same in every scene. A recurring prop looks the same everywhere. One outline weight in ink navy (#14213D), the channel palette only, and one material language (flat fills with a single shade and one highlight). A per-video **style sheet** of stills (characters, signature props, set swatches) is approved before building, and every shot is checked against it. |
| **Animation quality** | Ease every move: nothing starts or stops at full speed. Character actions get anticipation (a squash before a jump, a wind-up before a point), follow-through and overlap (hair, hoodie strings, a tie settling), and settle. Camera moves accelerate and decelerate. Springs are tuned so nothing jitters. Linear motion only for mechanical things that really are mechanical (a ticking clock). |
| **Visual hierarchy** | Supporting motion (background drift, idle sway, ambient life) is slower, smaller and lower in contrast than the subject's action. When the subject acts, the support calms down. No two strong motions at once, unless the joke is the chaos. |
| **Transitions** | Motivated: the camera travels (out of a window, under the water), a shape match-cuts (stone ring → coin), an object carries us (the coin flies into the next scene), or a character walks through. Generic wipes and fades only as a last resort. Chapter cards are part of the world (a stone rolls in carrying the title). |
| **Readability** | Check every frame at phone size (16:9 shown about 390 px wide). Words on screen are a few short words, large and high contrast, and stay up long enough to read twice. Key props and faces read as silhouettes. Nothing important sits near the edges or under the captions. |
| **Originality** | No title-and-bullets slides, no icons floating on a flat background, no "pop in with a bounce" on every prop. Props enter through the world: placed by a hand, rolled in, dropped with weight, revealed by the camera. Icon-library props are only small set dressing, restyled into the channel look (outline, shading, contact shadow). Hero props are drawn for the channel. |

## Storyboard format

Every storyboard shot row has: **Time | Line(s) | Look | Change | Next | Camera**, with times taken
from `timeline.json`. Mark intentional stillness with ⏸. Mark recurring gags, props and characters,
so callbacks look the same each time.

## Checks: engagement AND quality (both must pass)

### Before building (storyboard and stills)

1. **Three-question check.** Every shot row has its Look, Change and Next filled in.
2. **Style sheet approved.** Characters, signature props and set swatches, so every shot can be checked
   for consistency.
3. **Stills review.** Each key shot as a still, checked against the quality review below and at
   phone size.

### Every rendered shot

**Engagement**
1. **Gap check.** On the timeline, flag any stretch longer than 4 s with no visual development,
   unless it's marked ⏸.
2. **Repeat check.** Flag the same camera move on consecutive shots.

**Quality review** (each item: pass, or fix and re-render)

| # | Question |
|---|---|
| Q1 | **Focal point:** in the first half-second, is it obvious where to look? |
| Q2 | **Depth:** three layers, perspective, contact shadows, parallax? No empty lower half? |
| Q3 | **Lighting:** a clear mood and key light? Is the subject separated from the background? |
| Q4 | **Consistency:** does it match the style sheet (proportions, outline, palette, materials)? |
| Q5 | **Motion:** eased, with anticipation and follow-through? Nothing linear or jittery that shouldn't be? |
| Q6 | **Hierarchy:** does any supporting motion compete with the subject? |
| Q7 | **Transition:** is it motivated, connecting an idea, an object or a place? |
| Q8 | **Mobile:** is everything important readable at about 390 px wide? |
| Q9 | **Originality:** could this frame be mistaken for a stock explainer or slide template? If so, it fails. |

A shot that passes the engagement checks but fails any quality question is **not done**. Write the
review down for each shot, so the owner sees what was checked.

### Approvals in order

Storyboard → style sheet and look stills → first section rendered → one chapter at a time, with
stills first.
