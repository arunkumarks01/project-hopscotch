# Audio library (Epidemic Sound)

The engine places music and sound effects automatically. It only needs files in the slots below and
one line each in `library.json`. Until then it uses synthesised **placeholders** (`placeholder/`).

## How to add files
1. Download from Epidemic (your login, your channels linked).
2. Put them under `public/audio-lib/epidemic/` (`music/`, `sfx/`).
3. Edit `library.json`: point each slot at the files. Several files per effect are fine; they rotate so repeats don't sound identical.
4. `npm run render:spec -- specs/<video>.json`

Don't commit/publish `epidemic/` anywhere public: the licence covers use inside your videos, not redistributing the files.

## Shopping list: sound effects (short, dry, no music in them)
| Slot | Used for | Epidemic search terms | Length |
|---|---|---|---|
| `whoosh` | swoosh / blob transitions | "whoosh", "swish fast", "air swoosh" | 0.4–0.8 s |
| `whoosh-soft` | slide/fade, objects sliding in | "soft whoosh", "light swipe", "cloth swish" | 0.3–0.6 s |
| `splash` | drop / wave transitions | "water drop", "water splash small", "bubble pop" | 0.4–0.8 s |
| `pop` | props popping in | "pop", "bubble pop", "cartoon pop", "cork pop" | < 0.3 s |
| `thud` | props dropping onto the scene | "soft thud", "cartoon bounce", "box drop" | 0.3–0.5 s |
| `tick` | checklist ticks | "tick", "click ui", "check mark", "positive blip" | < 0.2 s |
| `ding` | fact card highlight | "ding", "notification chime", "bell soft", "success chime" | 0.6–1.2 s |

Get 2–3 variants of each (see "rotation" above). Prefer short, clean, not too bright.

## Shopping list: music
One bed per video, instrumental, plays under the voice at low volume.
- Mood: curious, playful, light, quirky, documentary-explainer.
- Search: "curious", "playful pizzicato", "light quirky", "inquisitive", "documentary explainer".
- Tempo about 90–110 BPM, 1.5–3 minutes (it loops if shorter than the video).
- **Download the stems version** when offered (e.g. "no drums" or "bass + melody"): sparse stems sit under narration better.
- Add it as `"music": {"main": "epidemic/music/<file>.mp3"}`, then pick per video with `"music": {"track": "main"}` in the spec.

Music level is set per video: `"music": {"track": "main", "volume": 0.18, "duckTo": 0.07}`.
It ducks automatically to `duckTo` while the host speaks and fades in/out.
