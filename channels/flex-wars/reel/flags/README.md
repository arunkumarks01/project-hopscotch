# Flags

`4x3/` is the full flag set from **flag-icons 7.6.0** (MIT, Copyright (c) 2013 Panayiotis Lipiridis,
https://github.com/lipis/flag-icons), file names are ISO 3166-1 alpha-2 codes (plus a few extras such as
`gb-eng`, `gb-sct`, `gb-wls`). Licence: `LICENSE-flag-icons.txt` (keep it with the files).

Pages don't load these files directly (the browser pane opens each page as a self-contained snapshot).
`sync_lipsync.py` embeds the SVGs a page lists on its `// @@FLAGSET NAME=iso ...` line into the page's
FLAGS block (master code: `flags.js`). To add a country to a page: add `NAME=iso` to that line and run
`python3 channels/flex-wars/reel/sync_lipsync.py`.
