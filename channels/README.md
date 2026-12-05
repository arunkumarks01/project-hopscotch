# Channels

Each channel is a folder. The engine (`engine/`) and voice tools (`voice/`) are shared; everything
that makes a channel *that channel* lives here.

```
channels/<channel>/
  channel.json            name, handles, THEME (palette + font), cast, voice config, audio library,
                          content standards (tone), publish defaults
  voice/                  the channel's locked voice: host_voice.json, reference clip, anchor clips, anchor.npy
                          (cast channels such as Flex Wars: voices.json in "speakers" mode, one locked clip per
                          character in refs/, designs.json for new candidates; see flex-wars/PRODUCTION.md)
  videos/<video>/
    script.json           spoken lines (+ optional sources, listed in the description)
    spec.json             scenes (no cast needed: it comes from channel.json)
    voice/                generated narration + timings.json   (generated)
    .resolved/spec.json   fully resolved spec the renderer uses (generated)
```

## Commands (run in `engine/`)
```bash
npm run voice -- the-logic-behind/milk-at-the-back          # narration + word timings
npm run render:spec -- the-logic-behind/milk-at-the-back    # render 16:9 + 9:16 -> out/<channel>/
npm run studio                                              # preview (the-logic-behind)
node scripts/use-channel.mjs <channel>                      # switch the theme Studio uses
```

## Adding a channel
1. Copy `channels/_template` to `channels/<id>` and fill in `channel.json` (theme palette, font, cast, content standards).
2. Design its voice: put `voice/host_voice.json` + a reference clip in `channels/<id>/voice/`
   (see the-logic-behind for the format; the voice must be locked to a reference clip).
3. Point `audio.library` at a library file (shared Epidemic files live in `engine/public/audio-lib/`).
4. Add videos under `channels/<id>/videos/`.

## Limits (known)
- **One channel theme per bundle.** The palette is baked in at bundle time, so renders run with
  `--bundle-cache=false` (a little slower). Rendering two channels at once from one checkout isn't supported.
- Sets, the host rig and templates are shared code for now; a channel that needs a different art style
  (Flex Wars, Vindhya Explains) adds its own rig/templates to the engine.
- Palette-derived colours in `sets.tsx` / `outfits.tsx` follow the active theme, but the sets' hand-picked
  structure (supermarket, street, ...) is Logic Behind content.

## Publish pack (per video)
```bash
cd engine
node scripts/publish.mjs <channel>/<video>               # scaffold publish.json (first run) + rebuild PUBLISH.md
node scripts/publish.mjs <channel>/<video> --thumbnail   # also render thumbnail.png (1280x720) + vertical cover frame
node scripts/check-publish.mjs <channel>/<video>         # publish checks (exit 1 if not ready)
node scripts/publish.mjs <channel>/<video> --status ready --note "..."   # 'ready'/'published' require the publish checks to pass
```
`publish.json` is yours to edit (titles, description intro, tags, captions, thumbnail text, manual checklist, links);
`PUBLISH.md` is generated (copy-paste blocks, sources, audio credits, checklist, history). Status flow:
draft -> rendered -> reviewed -> ready -> published. Platform limits in `publish-lib.mjs` are from
memory of current rules; verify before relying on them. No auto-upload yet (YouTube API keeps unverified projects' uploads private).

## Running commands
From the project root (`project-hopscotch/`) or from `engine/`:
`npm run studio` · `npm run voice -- <channel>/<video>` · `npm run render -- <channel>/<video>` (in `engine/` it is `render:spec`)
· `npm run publish:pack -- <channel>/<video>` · `npm run check:publish -- <channel>/<video>`

## Publish Desk (local site)
`npm run site` → http://localhost:4100. Lists every video of every channel, plays both renders, and shows the YouTube /
Instagram / Facebook details with Copy buttons. **Editable in the page**: title (choose/add/edit options), description intro,
tags, hashtags, visibility, playlist, schedule, captions, manual checklist, links, owner, notes, and status. Edits go to the
video's publish.json (allow-listed, validated fields only) and PUBLISH.md is rebuilt. "ready"/"published" need the publish checks to pass.
Safety: listens on 127.0.0.1 only; writes need the page's own header + same Host/Origin + JSON body.
