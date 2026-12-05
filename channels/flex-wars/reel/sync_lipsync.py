#!/usr/bin/env python3
"""Copy the shared blocks (lipsync.js, body.js, flags.js + the SVGs named on each page's @@FLAGSET line) into every prototype page that has their markers.
The browser pane opens each page as a self-contained snapshot, so pages can't load a shared .js file.
A page with the LIPSYNC block but no BODY block gets the BODY block inserted right after it."""
import json, pathlib, re
here = pathlib.Path(__file__).parent

def block(fn, tag):
    s = (here / fn).read_text()
    return s[s.index(f'// @@{tag}-BEGIN'):s.index(f'// @@{tag}-END') + len(f'// @@{tag}-END\n')]

LIP, BODY, FLAGS = block('lipsync.js', 'LIPSYNC'), block('body.js', 'BODY'), block('flags.js', 'FLAGS')

def flags_block(page_text):
    """FLAGS block with only the SVGs named on the page's `// @@FLAGSET NAME=iso ...` line embedded."""
    m = re.search(r'^// @@FLAGSET (.*)$', page_text, re.M)
    data = {}
    for pair in (m.group(1).split() if m else []):
        name, iso = pair.split('=')
        svg = (here / 'flags' / '4x3' / f'{iso}.svg').read_text()
        svg = re.sub(r'\s*\n\s*', ' ', svg).strip().replace('<svg ', '<svg width="640" height="480" ', 1)
        data[name] = svg
    return FLAGS.replace('/*@@FLAGDATA*/{}/*@@FLAGDATA-END*/', '/*@@FLAGDATA*/' + json.dumps(data) + '/*@@FLAGDATA-END*/')
for p in sorted(here.glob('*.html')):
    t = p.read_text(); n = t
    if '// @@LIPSYNC-BEGIN' in n:
        n = re.sub(r'// @@LIPSYNC-BEGIN.*?// @@LIPSYNC-END\n', lambda m: LIP, n, flags=re.S)
        if '// @@BODY-BEGIN' not in n:
            n = n.replace('// @@LIPSYNC-END\n', '// @@LIPSYNC-END\n' + BODY, 1)
    if '// @@BODY-BEGIN' in n:
        n = re.sub(r'// @@BODY-BEGIN.*?// @@BODY-END\n', lambda m: BODY, n, flags=re.S)
    if '// @@FLAGS-BEGIN' in n:
        n = re.sub(r'// @@FLAGS-BEGIN.*?// @@FLAGS-END\n', lambda m: flags_block(n), n, flags=re.S)
    if n != t: p.write_text(n)
    if '// @@LIPSYNC-BEGIN' in n or '// @@BODY-BEGIN' in n or '// @@FLAGS-BEGIN' in n: print('synced', p.name)
