// Resolve a video's spec against its channel and voiceover:
//   node scripts/build-spec.mjs <channel>/<video>   ->  channels/<channel>/videos/<video>/.resolved/spec.json
//  - the channel's cast is merged into the spec (the spec may override it)
//  - each scene whose id matches a script line gets `voice` (audio file + delay + word timings)
//  - scene duration = delay + audio length + tail, so nothing is cut off
//  - time anchors become seconds:  "@milk"  "@milk#2" (2nd time said)  "@end"  "@start"
//    optional offset:  "@milk-0.2"  "@carton+0.1"
// Anchors work in any `at`, `exitAt`, `revealAt[]` or `moveTo.at` (host cues, camera, props, checklist ticks).
import {copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
import {ENGINE, loadChannel, parseTarget} from './channel.mjs';

const TAIL = 0.7;

export function buildSpec(target) {
  const {channel, video, dir} = target;
  const ch = loadChannel(channel);
  const spec = JSON.parse(readFileSync(target.spec, 'utf8'));
  spec.cast = {...ch.cast, ...(spec.cast ?? {})};
  if (!spec.music && ch.audio?.defaultMusic) spec.music = {track: ch.audio.defaultMusic};
  const timingsPath = join(target.voice, 'timings.json');
  if (!existsSync(target.script) || !existsSync(timingsPath)) {
    console.warn(`(no voice for "${channel}/${video}": need script.json and voice/timings.json) — building silent spec`);
  } else {
    const script = JSON.parse(readFileSync(target.script, 'utf8'));
    const timings = JSON.parse(readFileSync(timingsPath, 'utf8')).lines;
    const audioDir = join(ENGINE, 'public', 'audio', channel, video);
    mkdirSync(audioDir, {recursive: true});
    spec.scenes.forEach((scene, i) => {
      const sceneLines = script.lines.filter((l) => l.scene === scene.id && timings[l.id]);
      const hasTransition = i > 0 && scene.transition && scene.transition.type !== 'cut';
      const delay = scene.lead ?? (hasTransition ? scene.transition.duration + 0.15 : 0.35);
      delete scene.lead;
      if (sceneLines.length > 1) {
        // A scene with several spoken lines (a dialogue beat): lines play one after another; words/anchors are scene-wide.
        const GAP = 0.3;
        let offset = delay;
        const words = [];
        scene.voices = sceneLines.map((l) => {
          const lt = timings[l.id];
          copyFileSync(join(target.voice, `${l.id}.wav`), join(audioDir, `${l.id}.wav`));
          const start = offset;
          offset += lt.duration + (l.gapAfter ?? GAP);
          const entry = {src: `audio/${channel}/${video}/${l.id}.wav`, delay: round(start), speaker: l.speaker, name: script.cast?.[l.speaker]?.name, line: l.id, accent: script.cast?.[l.speaker]?.color, words: lt.words.map((w) => ({w: w.word, start: w.start, end: w.end}))};
          voiceLength.set(entry.src, lt.duration);
          lt.words.forEach((w) => words.push({word: w.word, start: round(start - delay + w.start), end: round(start - delay + w.end), line: l.id}));
          return entry;
        });
        const total = offset - (sceneLines.at(-1).gapAfter ?? GAP) - delay;
        scene.duration = round(Math.max(scene.minDuration ?? 0, delay + total + (scene.tail ?? TAIL)));
        delete scene.minDuration;
        delete scene.tail;
        const bounds = Object.fromEntries(scene.voices.map((v, k) => [v.line, {start: v.delay - delay, end: v.delay - delay + timings[sceneLines[k].id].duration}]));
        if (scene.template === 'dialogue') {
          // Every speaker's ball talks while their line plays (speaker id = actor id), and an "auto" camera follows the speaker.
          const ids = new Set(scene.actors.map((a) => a.id));
          const moves = [{at: 0, target: 'actors', zoom: scene.wideZoom ?? 1.0, speed: 'cut'}];
          const followSpeaker = scene.speakerZoom !== undefined && scene.speakerZoom > 1;
          scene.voices.forEach((v, k) => {
            const actor = scene.actors.find((a) => a.id === v.speaker);
            if (!actor) return;
            actor.cues = [...(actor.cues ?? []), {at: v.delay, do: 'say', dur: round(timings[sceneLines[k].id].duration), env: envelope(join(target.voice, `${sceneLines[k].id}.wav`))}];
            if (followSpeaker && ids.has(v.speaker) && moves.at(-1).target !== `actor:${v.speaker}`) moves.push({at: round(Math.max(0, v.delay - 0.15)), target: `actor:${v.speaker}`, zoom: scene.speakerZoom ?? 1.3, speed: 'fast'});
          });
          if (scene.camera === 'auto') scene.camera = [...moves, ...(scene.cameraExtra ?? [])];
          delete scene.cameraExtra;
        }
        resolveAnchors(scene, {duration: total, words, bounds}, delay, scene.id);
        return;
      }
      const line = sceneLines[0];
      const t = line && timings[line.id];
      if (!t) return;
      copyFileSync(join(target.voice, `${line.id}.wav`), join(audioDir, `${line.id}.wav`));
      scene.voice = {src: `audio/${channel}/${video}/${line.id}.wav`, delay: round(delay), words: t.words.map((w) => ({w: w.word, start: w.start, end: w.end}))};
      voiceLength.set(scene.voice.src, t.duration);
      scene.duration = round(Math.max(scene.minDuration ?? 0, delay + t.duration + TAIL));
      delete scene.minDuration;
      resolveAnchors(scene, t, delay, scene.id);
    });
  }
  planAudio(spec, join(ENGINE, 'public', ch.audio?.library ?? 'audio-lib/library.json'));
  const outDir = join(dir, '.resolved');
  mkdirSync(outDir, {recursive: true});
  const out = join(outDir, 'spec.json');
  writeFileSync(out, JSON.stringify(spec, null, 2));
  // Remotion Studio opens with this as its default props.
  writeFileSync(join(ENGINE, 'src', 'brand', 'studio-spec.json'), JSON.stringify(spec));
  return out;
}

const round = (n) => Math.round(n * 1000) / 1000;

/** Per-frame loudness (0..1, 30 fps) of a wav: drives lip-sync, so mouths open exactly when the voice is loud. */
function envelope(wav, fps = 30) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], {maxBuffer: 1 << 28});
  const buf = r.stdout;
  if (!buf?.length) return undefined;
  const n = buf.length / 2;
  const hop = Math.round(16000 / fps);
  const raw = [];
  for (let i = 0; i < n; i += hop) {
    let sum = 0, c = 0;
    for (let k = i; k < Math.min(n, i + hop); k++) { const v = buf.readInt16LE(k * 2) / 32768; sum += v * v; c++; }
    raw.push(Math.sqrt(sum / Math.max(1, c)));
  }
  const p95 = [...raw].sort((a, b) => a - b)[Math.floor(raw.length * 0.95)] || 1;
  const norm = raw.map((v) => Math.min(1, v / p95));
  return norm.map((v, i) => {
    const x = 0.25 * (norm[i - 1] ?? v) + 0.5 * v + 0.25 * (norm[i + 1] ?? v);
    return x < 0.1 ? 0 : round(Math.pow(x, 0.7));
  });
}

// ---------------------------------------------------------------------------------------
// Audio plan: music + automatic sound effects, from the library in public/audio-lib/library.json
// ---------------------------------------------------------------------------------------
const SFX_VOLUME = {whoosh: 0.5, 'whoosh-soft': 0.35, splash: 0.5, pop: 0.45, thud: 0.5, tick: 0.35, ding: 0.4};
const TRANSITION_SFX = {wave: 'splash', drop: 'splash', swoosh: 'whoosh', blob: 'whoosh', fade: 'whoosh-soft', slide: 'whoosh-soft', wipe: 'whoosh-soft', iris: 'whoosh-soft'};
const ENTER_SFX = {pop: 'pop', rise: 'pop', drop: 'thud', slideLeft: 'whoosh-soft', slideRight: 'whoosh-soft'};

function planAudio(spec, LIB_PATH) {
  const lib = existsSync(LIB_PATH) ? JSON.parse(readFileSync(LIB_PATH, 'utf8')) : {music: {}, sfx: {}};
  const missing = new Set();
  const pick = (name, i) => {
    const files = lib.sfx?.[name];
    if (!files?.length) return missing.add(name), null;
    return files[i % files.length];
  };

  // Global start of every scene (transitions overlap the previous scene).
  let t = 0;
  const starts = spec.scenes.map((sc, i) => {
    if (i > 0 && sc.transition && sc.transition.type !== 'cut') t -= sc.transition.duration;
    const at = t;
    t += sc.duration;
    return at;
  });
  const total = round(t);

  const events = []; // {name, at, volume?}
  const add = (name, at, volume) => events.push({name, at, volume});
  spec.scenes.forEach((sc, i) => {
    const t0 = starts[i];
    if (i > 0 && sc.transition && sc.transition.type !== 'cut') add(TRANSITION_SFX[sc.transition.type], t0);
    if (sc.template === 'stage') for (const p of sc.props) if (typeof p.at === 'number' && ENTER_SFX[p.enter ?? 'pop']) add(ENTER_SFX[p.enter ?? 'pop'], t0 + p.at);
    if (sc.template === 'checklist') {
      const n = sc.items.length;
      const times = sc.revealAt?.length ? sc.revealAt : Array.from({length: n}, (_, k) => (n === 1 ? 0.7 : 0.7 + ((Math.max(0.8, sc.duration - 1.2) - 0.7) * k) / (n - 1)));
      times.forEach((x) => typeof x === 'number' && add('tick', t0 + x));
    }
    if (sc.template === 'factCard' && sc.highlight) add('ding', t0 + 0.45);
    for (const e of sc.sfx ?? []) add(e.name, t0 + e.at, e.volume);
  });

  const counters = {};
  const sfx = [];
  let last = {};
  events
    .sort((a, b) => a.at - b.at)
    .forEach((e) => {
      if (last[e.name] !== undefined && e.at - last[e.name] < 0.12) return; // no machine-gun repeats
      last[e.name] = e.at;
      counters[e.name] = (counters[e.name] ?? -1) + 1;
      const src = pick(e.name, counters[e.name]);
      if (src && spec.sfx !== false) sfx.push({src: `audio-lib/${src}`, at: round(Math.max(0, e.at)), volume: e.volume ?? SFX_VOLUME[e.name] ?? 0.4});
    });

  let music;
  if (spec.music) {
    const file = lib.music?.[spec.music.track];
    if (!file) console.warn(`⚠ music track "${spec.music.track}" is not in ${LIB_PATH} — no music`);
    else music = {src: `audio-lib/${file}`, volume: spec.music.volume ?? 0.18, duckTo: spec.music.duckTo ?? 0.07, fadeIn: 1, fadeOut: 2};
  }
  if (missing.size && spec.sfx !== false) console.warn(`⚠ no sound for: ${[...missing].join(', ')} (add them to ${LIB_PATH})`);

  const duck = spec.scenes.flatMap((sc, i) =>
    (sc.voices ?? (sc.voice ? [sc.voice] : [])).map((v) => {
      const dur = voiceLength.get(v.src) ?? 0;
      return {from: round(starts[i] + v.delay), to: round(starts[i] + v.delay + dur)};
    }),
  );
  spec.audio = {total, music, duck, sfx};
}
const voiceLength = new Map();
// "@word", "@word#2", "@word-0.2", "@end", "@start"; in multi-line scenes also "@l5.word", "@l5.start", "@l5.end"
const ANCHOR = /^@(?:([a-z0-9_]+)\.)?([a-z0-9']+)(?:#(\d+))?([+-]\d*\.?\d+)?$/i;

function resolveOne(value, t, delay, where) {
  if (typeof value !== 'string') return value;
  const m = value.match(ANCHOR);
  if (!m) throw new Error(`${where}: bad time "${value}" (use a number or an anchor like "@word", "@word#2", "@word-0.2", "@end", "@l5.word")`);
  const [, lineId, word, nth, off] = m;
  const offset = off ? parseFloat(off) : 0;
  const b = lineId && t.bounds?.[lineId];
  if (lineId && !b) throw new Error(`${where}: unknown line "${lineId}" in "${value}" (lines here: ${Object.keys(t.bounds ?? {}).join(', ') || 'none — this scene has one line'})`);
  if (word === 'end') return round(Math.max(0, delay + (b ? b.end : t.duration) + offset));
  if (word === 'start') return round(Math.max(0, delay + (b ? b.start : 0) + offset));
  const pool = lineId ? t.words.filter((w) => w.line === lineId) : t.words;
  const hits = pool.filter((w) => w.word.toLowerCase().replace(/[^a-z0-9']/g, '') === word.toLowerCase());
  const hit = hits[(nth ? parseInt(nth) : 1) - 1];
  if (!hit) throw new Error(`${where}: word "${word}"${nth ? '#' + nth : ''} not found in the voiceover. Words: ${t.words.map((w) => w.word).join(' ')}`);
  return round(Math.max(0, delay + hit.start + offset));
}

function resolveAnchors(node, t, delay, where) {
  if (Array.isArray(node)) {
    node.forEach((n, i) => {
      if (typeof n === 'string' && where.endsWith('revealAt')) node[i] = resolveOne(n, t, delay, `${where}[${i}]`);
      else resolveAnchors(n, t, delay, `${where}[${i}]`);
    });
  } else if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) {
      if ((k === 'at' || k === 'exitAt' || k === 'appearAt' || k === 'disappearAt') && typeof v === 'string') node[k] = resolveOne(v, t, delay, `${where}.${k}`);
      else resolveAnchors(v, t, delay, `${where}.${k}`);
    }
  }
}

if (process.argv[1] && process.argv[1].endsWith('build-spec.mjs')) {
  console.log(buildSpec(parseTarget(process.argv[2])));
}
