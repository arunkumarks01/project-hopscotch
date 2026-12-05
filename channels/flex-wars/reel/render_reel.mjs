// Render prototype scenes frame by frame into one MP4 (30 fps, 720x1280).
// Usage: node render_reel.mjs [out.mp4]      (NOVOICE=1 for the old silent cut, SPEED=1.15 voice tempo)
// With voice: each line's wav (channels/<VIDEO>/voice, made by `npm run voice -- <channel>/<video>`) is sped up by SPEED and placed at the
// line's start; if it runs past its slot, only that speaking window of the scene is slowed down to fit. Lip-sync
// (mouth shapes) and caption words come from the real word timings, not from the text estimate.
// Drives Remotion's bundled chrome-headless-shell over the DevTools protocol; each page exposes window.seek().
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, readFileSync, existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');  // this file lives in channels/flex-wars/reel/
const CHROME = path.join(root, 'engine/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/mac-arm64/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const OUT = path.resolve(process.argv[2] || path.join(root, 'out/flex-wars/reel.mp4'));  // out/ is git-ignored

// The cut, in story order. `seek` is evaluated in the page for frame `f`.
// `lines`: caption lines in scene-local frames (same text + timing as the page's lip-sync).
const A2 = (shot, frames, lines = [], sfx) => ({ name: 'Act 2 · ' + shot, file: process.env.ACT2 || 'act2_v2.html', frames, sfx, seek: f => `seek('${shot}',${f})`,
  lines: lines.map(l => ({ ...l, set: (X, W) => `SHOTS.${shot}.TL=${X};` + (W ? `SHOTS.${shot}.WT=${W};` : '') })) });
const SCENES = [
  { name: 'Line 1 · Earth welcome', file: 'earth_v3.html', frames: 165, seek: f => `seek('s1',${f})`,
    lines: [{ id: 'l1', who: 'earth', t: "Welcome to Land Grab! Pick an empty spot, it's yours!", a: 30, b: 130, set: X => `TLS.s1=${X};` }],
    sfx: [[2, 'sting-playful-short', -2], [134, 'celebration-applause-small', -4]] },
  { name: 'Line 2 · Russia, Siberia', file: 'siberia_v1.html', frames: 168, seek: f => `seek(${f})`,
    lines: [{ id: 'l2', who: 'russia', t: 'I take the big frozen one. So cozy!', a: 40, b: 128, set: X => `TL.splice(0,TL.length,...${X});` }],
    sfx: [[5, 'whoosh-fast-hard'], [34, 'impact-heavy-firm'], [36, 'appear-poof', -8], [40, 'foley-fabric-slide', -2]] },
  { name: 'Lines 4+3 · USA rows, reveal UK', file: 'boat_v2.html', frames: 300, seek: f => `seek('reveal',${f})`,
    lines: [{ id: 'l4', who: 'usa', t: 'Big empty continent, here I come!', a: 6, b: 64, set: X => `TL=${X};` },
            { id: 'l3', who: 'uk', t: 'Rainy little island, please. Lovely. Pass the tea.', a: 162, b: 254, side: 'below', set: X => `UKTL.splice(0,UKTL.length,...${X});` }],
    sfx: [[0, 'props-splash', -6], [32, 'props-splash', -6], [64, 'props-splash', -6], [112, 'whoosh-slow-soft', -2], [262, 'foley-glass-touch', -4]] },
  A2('c5', 150, [{ id: 'l5', who: 'usa', t: 'Jackpot! Rivers, forests, gold... and nobody home!', a: 40, b: 118 }],
    [[16, 'impact-light-soft'], [26, 'impact-light-soft'], [36, 'impact-medium-soft'], [56, 'move-zoom-in', -4], [74, 'shimmer-short-sparkle', -4], [124, 'impact-heavy-hard'], [127, 'foley-fabric-slide', -2]]),
  A2('c6', 110, [{ id: 'l6', who: 'usa', t: 'Wait. Why are the lights on?', a: 18, b: 84 }],
    [[18, 'move-spring', -6], [49, 'whoosh-slow-soft', -4]]),
  A2('c7', 132, [{ id: 'l7', who: 'usa', t: 'Uh, Earth? Small issue. Houses. Gardens. Their own flag.', a: 14, b: 124, side: 'right' }],
    [[1, 'phone-vibrate-hand']]),
  A2('c8', 160, [{ id: 'l8', who: 'earth', t: 'OCCUPIED ZONE! Abort! Abort! Row back right now!', a: 24, b: 150, side: 'below' }],
    [[5, 'whoosh-fast-hard'], [14, 'digital-breach', 2], [53, 'move-spin', -4]]),
  A2('c9', 66, [{ who: 'usa', t: '...', a: 6, b: 58 }],
    [[50, 'click-latch-firm', 4]]),
  A2('c10', 96, [{ id: 'l10', who: 'earth', t: 'Hello? America? ...Hello?', a: 14, b: 80, off: true }],
    [[0, 'digital-signal-drop'], [2, 'digital-static', -4], [37, 'digital-glitch-subtle', -4], [74, 'digital-glitch-subtle', -4]]),
  A2('c11', 132, [{ id: 'l11', who: 'usa', t: 'Earth, buddy! Bad signal earlier. Ignore all that.', a: 40, b: 120 }],
    [[21, 'whoosh-medium-soft'], [36, 'shimmer-short-sparkle', -4]]),
  A2('c12', 150, [{ id: 'l12', who: 'usa', t: 'It was completely empty. Always was. Nobody. Ever.', a: 8, b: 112, pop: true }],
    [[P => (P.lines[0].wt ? P.lines[0].wt[2].a : 30) + 2, 'cinematic-drum-big', 2]]),  // punch-in lands on "completely"
  A2('c13', 96, [{ id: 'l13', who: 'earth', t: 'I have the recording.', a: 24, b: 66, dx: -30 }],
    [[20, 'digital-blip-clear'], [72, 'notification-failure-wobble', -2]]),
  A2('end', 150, [], [[4, 'sting-warm-short', -4]]),
];
const PART = process.env.PART; // optional: render only scenes whose name contains this
const RUN = PART ? SCENES.filter(s => s.name.includes(PART)) : SCENES;
// VIDEO=<channel>/<video> picks the voice folder (the SCENES list above is still this video's cut).
const VIDEO = process.env.VIDEO || 'flex-wars/earth-land-grab', [CH, VID] = VIDEO.split('/');
const VDIR = path.join(root, 'channels', CH, 'videos', VID, 'voice'), SPEED = +(process.env.SPEED || 1.15);
const TIM = !process.env.NOVOICE && existsSync(path.join(VDIR, 'timings.json')) ? JSON.parse(readFileSync(path.join(VDIR, 'timings.json'), 'utf8')).lines : null;
// Per scene: stretch each speaking window that the real audio overruns; map output frame -> page frame.
function plan(sc) {
  let off = 0; const segs = [], lines = [];
  for (const l of [...sc.lines].sort((x, y) => x.a - y.a)) {
    const slot = l.b - l.a, T = TIM && l.id && TIM[l.id], aOut = l.a + off;
    if (!T) { segs.push({ a: l.a, slot, ext: 0 }); lines.push({ ...l, aOut, bOut: l.b + off }); continue; }
    const ws = T.words, fr = t => t / SPEED * 30, ext = Math.max(0, Math.ceil(fr(ws.at(-1).end)) + 2 - slot), k = slot / (slot + ext);
    const toks = l.t.split(' '), same = toks.length === ws.length;
    const pg = ws.map(w => ({ word: w.word, a: +(l.a + fr(w.start) * k).toFixed(2), b: +(l.a + fr(w.end) * k).toFixed(2) }));
    lines.push({ ...l, aOut, bOut: aOut + slot + ext, pg,
      words: same ? toks.map((w, i) => ({ w, a: aOut + Math.round(fr(ws[i].start)), b: aOut + Math.round(fr(ws[i].end)) })) : null,
      wt: same ? toks.map((w, i) => ({ w, a: Math.round(pg[i].a), b: Math.round(pg[i].b) })) : null });
    if (!same) console.warn(`${l.id}: ${toks.length} caption tokens vs ${ws.length} timed words, captions use the estimate`);
    segs.push({ a: l.a, slot, ext }); off += ext;
  }
  const pageOf = g => { let o = 0; for (const s of segs) { if (g < s.a + o) return g - o; if (g < s.a + o + s.slot + s.ext) return s.a + (g - s.a - o) * s.slot / (s.slot + s.ext); o += s.ext; } return g - o; };
  // page frame -> output frame (inverse of pageOf), for placing sound effects on page events
  const outOf = p => { let o = 0; for (const s of segs) { if (p < s.a) return p + o; if (p < s.a + s.slot) return s.a + o + (p - s.a) * (s.slot + s.ext) / s.slot; o += s.ext; } return p + o; };
  return { frames: sc.frames + off, pageOf, outOf, lines };
}
for (const sc of RUN) sc.P = plan(sc);
// global caption timeline (a line holds 12 frames after it ends, never past its scene's cut) + audio placements
const LINES = [], AUDIO = []; { let g = 0; for (const sc of RUN) { for (const l of sc.P.lines) {
  LINES.push({ who: l.who, t: l.t, side: l.side, off: l.off, pop: l.pop, a: l.aOut + g, b: l.bOut + g, hold: Math.min(12, sc.P.frames - l.bOut),
    words: l.words ? l.words.map(w => ({ ...w, a: w.a + g, b: w.b + g })) : undefined });
  if (l.pg) AUDIO.push({ file: path.join(VDIR, l.id + '.wav'), at: (l.aOut + g) / 30 }); } g += sc.P.frames; } }
// Sound effects (SFX Kit, CC0, in assets/sfx/sfx-kit; NOSFX=1 to skip). A scene's `sfx` cues are
// [pageFrame, soundId, gainDb?]; pageFrame may be a function of the scene plan (e.g. a word's time). Each sound is
// placed so its own sync point (sounds.json) lands on that frame; it is ducked by its `under_voiceover_db` when it
// overlaps speech. SFX_DB sets the whole SFX bus level (default -3 dB under the voices; owner asked for louder than -6, 2026-12-04).
const KIT = path.join(root, 'assets/sfx/sfx-kit'), SFX = [], SFX_DB = +(process.env.SFX_DB ?? -3);
if (!process.env.NOSFX && RUN.some(sc => sc.sfx)) {
  if (!existsSync(path.join(KIT, 'sounds.json'))) throw new Error('SFX Kit missing: git clone --depth 1 https://github.com/wyzowl/sfx-kit.git assets/sfx/sfx-kit (or NOSFX=1)');
  const KITS = Object.fromEntries(JSON.parse(readFileSync(path.join(KIT, 'sounds.json'), 'utf8')).sounds.map(x => [x.id, x]));
  const speech = LINES.filter(l => l.t !== '...').map(l => [l.a / 30, l.b / 30]);
  let g = 0; for (const sc of RUN) { for (const [at, id, db = 0] of sc.sfx || []) {
    const k = KITS[id]; if (!k) throw new Error(`${sc.name}: unknown sound ${id}`);
    const pf = typeof at === 'function' ? at(sc.P) : at, hit = (g + sc.P.outOf(pf)) / 30, t0 = Math.max(0, hit - k.sync.at), t1 = t0 + k.duration;
    const duck = speech.some(([a, b]) => t0 < b && t1 > a) ? (k.under_voiceover_db || 0) : 0;
    SFX.push({ file: path.join(KIT, k.file), at: t0, db: SFX_DB + db + duck, id, hit });
  } g += sc.P.frames; }
  console.log(`sfx: ${SFX.length} cues`);
}
const VOUT = AUDIO.length || SFX.length ? OUT.replace(/\.mp4$/, '.silent.mp4') : OUT;

const sleep = ms => new Promise(r => setTimeout(r, ms));
const PORT = 9333, prof = path.join(os.tmpdir(), 'flexwars-reel-chrome');
rmSync(prof, { recursive: true, force: true }); mkdirSync(path.dirname(OUT), { recursive: true });
const chrome = spawn(CHROME, ['--headless', `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`,
  '--allow-file-access-from-files', '--hide-scrollbars', '--mute-audio', 'about:blank'], { stdio: 'ignore' });

let ver;
for (let i = 0; i < 50 && !ver; i++) { try { ver = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); } catch { await sleep(200); } }
if (!ver) throw new Error('chrome did not start');

const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'png', '-i', '-',
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'slow', '-movflags', '+faststart', VOUT], { stdio: ['pipe', 'inherit', 'inherit'] });

async function openPage(file) {
  const tgt = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURI('file://' + path.join(here, file))}`, { method: 'PUT' })).json();
  const ws = new WebSocket(tgt.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pend = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async expr => { const m = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (m.result?.exceptionDetails) throw new Error(file + ': ' + JSON.stringify(m.result.exceptionDetails).slice(0, 400)); return m.result?.result?.value; };
  for (let i = 0; i < 300; i++) { if (await ev(`typeof ready!=='undefined'&&ready===true`)) break; await sleep(100); }
  if (!(await ev('ready'))) throw new Error(file + ' never became ready');
  // Stop the page's own playback loop so only our seeks draw (keeps springy props deterministic).
  await ev(`window.requestAnimationFrame=()=>0;true`); await sleep(100);
  return { ev, close: async () => { ws.close(); await fetch(`http://127.0.0.1:${PORT}/json/close/${tgt.id}`); } };
}

const cap = await openPage('reel_captions.html');
// Caption font pair: FONTS env, else script.json "fontPair", else 3 (Luckiest Guy + Baloo 2).
const SCRIPT = path.join(root, 'channels', CH, 'videos', VID, 'script.json');
const FONT_PAIR = +(process.env.FONTS || (existsSync(SCRIPT) && JSON.parse(readFileSync(SCRIPT, 'utf8')).fontPair) || 3);
console.log('caption fonts:', await cap.ev(`setFontPair(${FONT_PAIR})`));
await cap.ev(`setLines(${JSON.stringify(LINES)});HOOK_END=${RUN.reduce((g, s) => g + s.P.frames, 0) - (RUN.at(-1).file === 'act2_v1.html' && RUN.at(-1).seek(0).includes('end') ? RUN.at(-1).P.frames : 0)};true`);
let total = 0;
for (const sc of RUN) {
  const pg = await openPage(sc.file);
  // real-voice mouth shapes: one timeVis per word at its (page-frame) time; pauses between words close the mouth
  await pg.ev(`${sc.seek(0)};` + sc.P.lines.filter(l => l.pg).map(l => l.set(`[].concat(...${JSON.stringify(l.pg)}.map(w=>timeVis(w.word,w.a,w.b)))`, l.wt && JSON.stringify(l.wt))).join('') + 'true');
  for (let f = 0; f < sc.P.frames; f++) {
    const r = await pg.ev(`window.ANCS={};${sc.seek(+sc.P.pageOf(f).toFixed(3))};({b:document.getElementById('c').toDataURL('image/png').split(',')[1],a:window.ANCS})`);
    const out = await cap.ev(`compose(${JSON.stringify(r.b)},${total + f},${JSON.stringify(r.a || {})})`);
    if (!ff.stdin.write(Buffer.from(out, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  }
  total += sc.P.frames; console.log(`${sc.name}: ${sc.P.frames} frames${sc.P.frames > sc.frames ? ` (+${sc.P.frames - sc.frames} for the voice)` : ''}`);
  await pg.close();
}
ff.stdin.end(); await new Promise(r => ff.on('close', r));
chrome.kill(); rmSync(prof, { recursive: true, force: true });
if (AUDIO.length || SFX.length) { // mix: voice lines (tempo) + sound effects, each placed in time, summed, limited; padded to the video
  const T = [...AUDIO.map(a => ({ ...a, f: `atempo=${SPEED},` })), ...SFX.map(x => ({ ...x, f: `volume=${x.db.toFixed(1)}dB,` }))];
  const fc = T.map((a, i) => `[${i + 1}:a]aformat=sample_rates=48000:channel_layouts=stereo,${a.f}adelay=${Math.round(a.at * 1000)}:all=1[a${i}]`).join(';') +
    ';' + T.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${T.length}:normalize=0:dropout_transition=0,loudnorm=I=-14:TP=-1.5:LRA=11,apad[aout]`;
  const mx = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-i', VOUT, ...T.flatMap(a => ['-i', a.file]), '-filter_complex', fc,
    '-map', '0:v', '-map', '[aout]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
  await new Promise(r => mx.on('close', r)); rmSync(VOUT, { force: true });
}
console.log(`done: ${total} frames (${(total / 30).toFixed(1)} s) -> ${OUT}`);
