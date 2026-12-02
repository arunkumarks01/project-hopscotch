// The publish pack for one video.
//   node scripts/publish.mjs <channel>/<video>                  scaffold publish.json (first run), rebuild PUBLISH.md
//   node scripts/publish.mjs <channel>/<video> --thumbnail      also render the thumbnail + vertical cover frame
//   node scripts/publish.mjs <channel>/<video> --status ready --note "..."   change status (ready needs checks to pass)
// publish.json is yours to edit; PUBLISH.md is generated.
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {activateChannel, ENGINE, parseTarget} from './channel.mjs';
import {ensurePublishJson, readJson, renderPublishMd, setStatus} from './publish-lib.mjs';

const args = process.argv.slice(3);
const t = parseTarget(process.argv[2]);
const pubPath = join(t.dir, 'publish.json');
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);

// 1. scaffold
if (ensurePublishJson(t)) console.log(`created ${pubPath} — fill it in (titles, description intro, tags, captions, thumbnail text)`);

// 2. thumbnail + cover
if (args.includes('--thumbnail')) {
  const pub = readJson(pubPath);
  const th = pub.thumbnail ?? {};
  if (!th.headline) {
    console.error('thumbnail.headline is empty in publish.json');
    process.exit(1);
  }
  const ch = activateChannel(t.channel);
  mkdirSync(join(t.dir, 'publish'), {recursive: true});
  const props = {headline: th.headline, highlight: th.highlight || undefined, set: th.set, prop: th.prop || undefined, look: ch.cast.host, pose: th.pose, expression: th.expression, hostSide: th.hostSide};
  const propsFile = join(t.dir, 'publish', '.thumb-props.json');
  writeFileSync(propsFile, JSON.stringify(props));
  const r = spawnSync('npx', ['remotion', 'still', 'src/index.ts', 'Thumbnail', join(t.dir, 'publish', 'thumbnail.png'), `--props=${propsFile}`, '--bundle-cache=false'], {cwd: ENGINE, stdio: 'inherit'});
  if (r.status !== 0) process.exit(r.status ?? 1);
  const vert = join(ENGINE, 'out', t.channel, `${t.video}-9x16.mp4`);
  if (existsSync(vert)) {
    spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(pub.coverTime ?? 2), '-i', vert, '-frames:v', '1', '-q:v', '2', join(t.dir, 'publish', 'cover-vertical.jpg')], {stdio: 'inherit'});
  } else console.warn('no 9:16 render yet, skipped the vertical cover frame');
}

// 3. status change
const newStatus = flag('--status');
if (newStatus) {
  const r = setStatus(t, newStatus, flag('--note') ?? '');
  if (!r.ok) {
    console.error(`Cannot mark "${newStatus}": ${r.errors.length} problem(s)`);
    r.errors.forEach((e) => console.error('  FAIL ' + e));
    process.exit(1);
  }
}

// 4. PUBLISH.md
const {res} = renderPublishMd(t);
console.log(`PUBLISH.md updated: ${res.ok ? 'READY' : res.errors.length + ' problem(s)'}${res.warnings.length ? `, ${res.warnings.length} warning(s)` : ''}`);
res.errors.forEach((e) => console.log('  FAIL  ' + e));
res.warnings.forEach((w) => console.log('  warn  ' + w));
