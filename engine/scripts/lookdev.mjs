// Render TLB look-dev stills: node scripts/lookdev.mjs [id-substring ...]
// Output: out/the-logic-behind/lookdev/<id>.png (+ a phone-size copy <id>.phone.png, 390 px wide).
import {execFileSync} from 'node:child_process';
import {mkdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {activateChannel} from './channel.mjs';

activateChannel('the-logic-behind');
const src = readFileSync('src/lookdev/registry.tsx', 'utf8');
const ids = [...src.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);
const want = process.argv.slice(2);
const out = join('..', 'out', 'the-logic-behind', 'lookdev');
mkdirSync(out, {recursive: true});
for (const id of ids.filter((i) => !want.length || want.some((w) => i.includes(w)))) {
  const file = join(out, `${id}.png`);
  execFileSync('npx', ['remotion', 'still', 'src/index.ts', id, file, '--log=error'], {stdio: 'inherit'});
  execFileSync('sips', ['--resampleWidth', '390', file, '--out', join(out, `${id}.phone.png`)], {stdio: 'ignore'});
  console.log('still ->', file);
}
