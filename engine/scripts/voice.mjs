// Generate the host voiceover + word timings for a video:
//   npm run voice -- the-logic-behind/milk-at-the-back
// Runs the Python synth with the CHANNEL's locked voice.
// Output: channels/<channel>/videos/<video>/voice/<line>.wav + timings.json
import {spawnSync} from 'node:child_process';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {ENGINE, parseTarget, VOICE_DIR} from './channel.mjs';

const t = parseTarget(process.argv[2]);

const script = JSON.parse(readFileSync(t.script, 'utf8'));
mkdirSync(t.voice, {recursive: true});
const linesPath = join(t.voice, 'lines.json');
writeFileSync(linesPath, JSON.stringify({lines: script.lines.map(({id, speaker, delivery, text, say}) => ({id, speaker, delivery, text, ...(say ? {say} : {})}))}, null, 2));

const r = spawnSync(join(VOICE_DIR, '.venv', 'bin', 'python'), [join(VOICE_DIR, 'synth.py'), linesPath, '--channel', t.channel, '--out', t.voice], {cwd: VOICE_DIR, stdio: 'inherit'});
process.exit(r.status ?? 1);
