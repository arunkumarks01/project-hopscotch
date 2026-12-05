# Flex Wars: production playbook

How a Flex Wars video is made, and the standards the owner has approved. Editorial rules (topics, script
format, facts) are in `content-rules.md`; this file covers look, voice, sound and the build process.
Settled while making *Earth's Land Grab* (2026-12-02 to 12-04). Change it only when the owner approves a change.

## 1. Process (always in this order)

1. **Script** (`videos/<video>/script.json`, script-writer agent) and an **asset list** (`ASSETS.md`: every
   character, prop, set and effect, with status *to build / prototype / ready*).
   **At the start of every video, ask the owner which caption font pair to use** (the four in section 3;
   show `captions_v2.html` so they can compare) and write it as `fontPair` in `script.json`.
2. **Storyboard first.** Build one shot at a time and show stills before any render. Never build a whole act
   in one go: act 2 v1 was rejected for exactly that.
3. **Owner signs off each shot**, then render the full cut and review it.
4. **Voices** (section 4), then re-time the cut to the real audio (section 5).
5. Before showing any frame, check: detached or floating props, balls sinking into each other, faces
   covered (by props, foreground or other balls), captions clear of faces and props, safe zones.

## 2. Look

**Characters**
- Country balls: eyes high and close together, all emotion from curved lids. Mouths are in and use 9
  lip-sync shapes. The 17-expression set is in `content-rules.md`.
- Flags wrap on the sphere. Every country ball has the subtle flat bottom.
- **Flags** (approved 2026-12-04) come from **flag-icons** (MIT, all countries) in `reel/flags/4x3/`, at their own
  colours. A page lists its countries on its `// @@FLAGSET NAME=iso ...` line; run `sync_lipsync.py` to embed
  them. Flags with religious text (Saudi Arabia's Shahada, Iraq, Iran, Afghanistan) must not sit under the
  eyes or a joke: turn the ball or frame it so the text stays clear. Flags on poles, banners and name tags
  use the same set (`FLAT[NAME]`, the plain 4:3 flag); a flag that flies left shows its back, so the canton stays at the pole.
- Balls walk (they never roll). The approved moves are waddle, run, stomp, hop, bump, knocked flying and drop-in.
- Props have no hands: they float beside the ball, sit on top, are tucked at its side, or are held in the mouth.
  Each prop is a flat drawing with a 3-unit ink outline.
- **Earth** is the planet, not a country ball. It is a round flat-vector globe with no ink outline, the
  Atlantic faces the camera, and it uses the same face system as the cast.

**Sets**
- Every set is **side-on, with a horizon and depth**: never a map or top-down view.
- Far layers are soft:
  - Content that is only partly drawn: blur plus haze.
  - Layers that fill the frame (sky, walls): blur only, because a haze turns them into a grey band.
  - Avoid desaturated far green ridges; they also read as a grey band.
- Mid layers are scaled by depth. Foreground set pieces are sharp, with full ink outlines.
- Balls are always the brightest and sharpest thing in the frame.
- Nothing in the foreground may cover a talking mouth.

**Quality bar**
- The cookie scene, Siberia and the ocean/boat shot set the standard.
- Each character shot needs a real layered set, characters big and low in the frame, and bold simple
  shapes with ink outlines.
- Each shot also needs blinks, mouth movement, props and an approved camera move.

**Camera** (9:16, 30 fps; all timing is in frames)
- Moves: wide, slow push-in (the default under dialogue), pan, whip pan with speed lines, and parallax truck.
- Punch-in plus shake is used only on the one punchline or on a hit.
- A shot has at most 3 faces that matter; for more, cut or pan between groups.

**Safe zones (9:16, 360x640 units)**
- Faces and text stay above y 512, which keeps them out of the app's bottom 20% of UI.
- Keep faces and text clear of the right-hand icon column, x > 300.
- The OCCUPIED-style alerts and the end card follow the same rule.

## 3. Captions

- **Speech bubbles** are for normal dialogue:
  - White bubble with an ink outline and a tail pointing at the speaker.
  - Words appear as they are spoken; a pause shows as animated dots.
  - A speaker who is off screen gets a bubble with no tail.
  - Nudge a bubble (`dx`) when it touches a prop.
- **Bold pop** is for the punchline only, one line per video (`"pop": true`): big outlined capitals,
  1 to 3 words at a time, with the spoken word in yellow.
- **Hook title:** big for the first 2.5 s, then a small yellow label at the top. It is hidden on the end card.
- **Fonts:** four approved pairs, picked per video (`"fontPair"` in `script.json`; the renderer also takes
  `FONTS=<n>`). The owner chooses at the start of each video. Font sizes are approved as in Earth's Land Grab,
  and each pair is scaled to read at that size.

  | # | Display (hook, bold pop) + bubbles | Feel |
  |---|---|---|
  | 1 | Bangers + Comic Neue | comic book |
  | 2 | Lilita One + Fredoka | round and friendly |
  | 3 | Luckiest Guy + Baloo 2 (**default**, used in Earth's Land Grab) | chunky cartoon |
  | 4 | Montserrat + Nunito | clean Shorts look |

  Fonts are in `engine/public/fonts/` (all OFL / Apache). To compare them on a real frame, open
  `reel/captions_v2.html` and switch the pair buttons.

## 4. Voices

**Model**
- Qwen3-TTS through mlx-audio, run locally under an Apache-2.0 licence. Tools are in `voice/`.
- Every character is **locked to a reference clip**, so it sounds the same in every line and every video.

**The style is funny**
- Comedic, over-the-top cartoon delivery, never straight or polished.
- Adults sound adult: Earth's first pick was rejected for sounding like a child.
- Accents only when the owner asks, and only light and friendly (content-rules rule 5).
  - The best way is to set the model's `language` (for example Russian) and keep the text in English,
    so the model speaks English the way a native of that language would.
  - Describing an accent in words works less well.

**Locked so far** (`voice/voices.json`, clips in `voice/refs/`):

| Character | Clip | Notes |
|---|---|---|
| Earth | earth_g | zany adult woman TV host, fake cheer |
| Russia | russia_h | huge booming cartoon voice, `language: Russian` |
| UK | uk_b | crisp, proper, deadpan |
| USA | usa_b | big, booming swagger |

**Adding a new character**
1. Add 2 to 3 funny designs for it in `voice/designs.json`. Append them at the end of its list: tags
   a, b, c... follow list order, so existing tags keep their meaning.
2. In `voice/`, run `.venv/bin/python candidates.py flex-wars <video> <speaker>`. Clips go to
   `voice/candidates/<video>/`. Existing clips are skipped, so only the new ones are made.
3. Check the text with Whisper, then send the clips to the owner. **The owner picks by ear**; a
   transcript can't judge a voice.
4. Lock the pick:
   - Copy it to `voice/refs/<speaker>.wav`.
   - Add the speaker to `voices.json` with `audio`, `text` (exactly what the clip says), `picked`, and
     `language` if it uses one.

**Making the lines**
- Run `npm run voice -- flex-wars/<video>` (from `engine/` or the project root). It writes one wav per
  line plus `timings.json` with real word times from Whisper.
- **Pronunciation fixes:** the model misreads ALL-CAPS words; OCCUPIED came out as "occupeed".
  - Add `"say"` to that line in `script.json` with the spoken spelling, usually lowercase.
  - The caption keeps `text`, and `say` must have the same number of words.
  - To redo single lines, run the synth with `--only <ids>`; the other lines and their timings are kept.
- Silent beats (`"text": "..."`) get no audio.
- The voice clone copies the tone of the reference clip, and `delivery` notes are not used. A line
  that needs a very different emotion (for example full panic) may need its own pass.

## 5. Timing, lip-sync and sound

- **Speed:** lines are sped up to 1.15× with the pitch kept, which gives a punchy delivery.
- **Placement:** each line starts at its slot in the scene. If it still runs past the slot, only that
  speaking stretch of the scene is slowed to fit; the action before and after keeps its timing.
- **Mouths and caption words** follow the real word timings, not the estimate from the text. Each
  word gets its own mouth shapes, and the mouth closes in pauses.
- **Loudness:** the mix is normalised to −14 LUFS (true peak −1.5 dB).
- **Sound effects** (adopted 2026-12-04, first used in Earth's Land Grab v9) come from **SFX Kit** by Wyzowl
  (CC0: commercial use and monetisation allowed, no credit needed): 320 sounds in `assets/sfx/sfx-kit/`, kept
  out of git. To get it on a new machine: `git clone --depth 1 https://github.com/wyzowl/sfx-kit.git assets/sfx/sfx-kit`.
  - Browse `catalogue.md` there; `sounds.json` has each sound's use, length, loudness and **sync point**.
  - Cues live on each scene in `render_reel.mjs`: `sfx: [[pageFrame, soundId, gainDb?], ...]`. The renderer lands
    the sound's sync point on that frame (following any voice stretching) and ducks it under speech.
  - Use them for actions the eye sees (whip pans, landings, slams, splashes, phone, alerts, the punch-in) and
    keep them sparse: one sound per beat, nothing on top of a punchline word except its hit.
  - `NOSFX=1` renders without them; `SFX_DB=-3` (default; the owner found -6 too quiet) sets the whole effects level under the voices.
  - Not in the kit: ambient beds (wind, rain, ocean, crowds), classic comedy sounds (slide whistle, rimshot, sad
    trombone, record scratch) and music. Add a second CC0 source for those when a video needs them.
- **Music:** none yet. There's no Epidemic Sound licence for Flex Wars, so don't use those tools here; the
  owner adds music in YouTube for now.
- **Length:** 20–45 s is a guide, not a hard limit. The story decides: the owner approved Earth's
  Land Grab at 68 s because the story needed it. Real voices run longer than the text estimate,
  so leave room in the script.

## 6. Where things are

| What | Where | Tracked in git? |
|---|---|---|
| Voice tools | `voice/candidates.py`, `voice/synth.py`, `engine/scripts/voice.mjs` | yes |
| Voice configs and clips | `channels/flex-wars/voice/` (`designs.json`, `voices.json`, `refs/`, `candidates/`) | yes |
| Script, asset list, line audio | `channels/flex-wars/videos/<video>/` | yes |
| Reel kit: renderer, caption pass, shared body and lip-sync code, approved scene pages | `channels/flex-wars/reel/` (see below) | yes |
| Renders | `out/flex-wars/` | no (`out/` is git-ignored: big files) |
| Sound effects (SFX Kit, CC0) | `assets/sfx/sfx-kit/` | no (git-ignored, 120 MB; clone command in section 5) |
| Old drafts and superseded pages | `.claude/prototypes/` | no (scratch only) |

**Reel kit** (`channels/flex-wars/reel/`). Run all commands from the project root.

**Scene pages**
- The cut: `earth_v3.html` (game-show host and stage), `siberia_v1.html`, `boat_v2.html` (ocean, boat,
  UK island) and `act2_v2.html` (landing, valley, call, OCCUPIED, sky, confessional, end card).
- Approved references:
  - `captions_v2.html`: the cookie scene, which is the quality bar.
  - `lipsync_cast.html`: the mouth shapes, where you can type any line.
  - `camera_v3.html`: the camera moves.
  - `war_v1.html`: the war and crowd scene, conditionally approved.
- Every page draws to a 720x1280 canvas and exposes `seek()`.

**Shared code**
- Edit only `body.js` (ball body, speech-bubble anchors) and `lipsync.js` (mouth shapes and timing), then
  run `python3 channels/flex-wars/reel/sync_lipsync.py` to copy them into every page.
- The pages stay self-contained because the browser pane opens each one as a single snapshot.

**Renderer:** `node channels/flex-wars/reel/render_reel.mjs out/flex-wars/<name>.mp4`
- Captions come from `reel_captions.html`, in the video's `fontPair` (default 3).
- `VIDEO=<channel>/<video>` picks the voice folder; `NOVOICE=1` renders the silent cut; `SPEED=1.15`
  sets the voice speed; `FONTS=<n>` overrides the font pair; `PART=<scene>` renders one scene only.
- Its `SCENES` list is still the cut of a single video: for a new video, copy that list and edit it.

**Stills:** `node channels/flex-wars/reel/snap.mjs <page> <outdir> "seek(...)" ...` writes PNG stills for review.

The planned long-term home for the renderer and scene pages is the Remotion engine (`engine/`).
