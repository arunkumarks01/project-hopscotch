// Render a video in both formats:
//   npm run render:spec -- the-logic-behind/milk-at-the-back
// 1. activate the channel's theme  2. resolve cast, voice, word anchors, audio plan
// 3. render into out/<channel>/ (Shorts: 9:16 only; long-form: 16:9 + 9:16)   4. normalise loudness
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, renameSync} from 'node:fs';
import {join} from 'node:path';
import {buildSpec} from './build-spec.mjs';
import {activateChannel, ENGINE, parseTarget} from './channel.mjs';

const t = parseTarget(process.argv[2]);
// A Short is posted once, vertical only -> skip the 16:9 render (saves time). --all-formats forces both.
const kind = (existsSync(join(t.dir, 'publish.json')) ? JSON.parse(readFileSync(join(t.dir, 'publish.json'), 'utf8')).youtube?.kind : null) ?? 'short';
const formats = process.argv.includes('--all-formats') || kind !== 'short' ? [['Video', '16x9'], ['VideoVertical', '9x16']] : [['VideoVertical', '9x16']];
const ch = activateChannel(t.channel);
console.log(`channel: ${ch.name}`);
const resolved = buildSpec(t);
mkdirSync(join(ENGINE, 'out', t.channel), {recursive: true});
for (const [id, suffix] of formats) {
  const out = `out/${t.channel}/${t.video}-${suffix}.mp4`;
  console.log(`\n▶ ${id} → ${out}`);
  // --bundle-cache=false: the theme is baked into the bundle, so never reuse another channel's bundle.
  const r = spawnSync('npx', ['remotion', 'render', 'src/index.ts', id, out, `--props=${resolved}`, '--bundle-cache=false'], {stdio: 'inherit', cwd: ENGINE});
  if (r.status !== 0) process.exit(r.status ?? 1);
  normalizeLoudness(join(ENGINE, out));
}

/** Narration loudness to -16 LUFS (true peak -1.5 dB) so it sits right next to other YouTube videos. Video is copied untouched. */
function normalizeLoudness(file) {
  const tmp = file.replace(/\.mp4$/, '.norm.mp4');
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', file, '-c:v', 'copy', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '192k', tmp], {stdio: 'inherit'});
  if (r.status === 0) renameSync(tmp, file);
  else console.warn('loudness normalisation failed; keeping original audio');
}
