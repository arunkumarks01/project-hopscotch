// Publish gate: node scripts/check-publish.mjs <channel>/<video>   (exit 1 if not ready)
import {parseTarget} from './channel.mjs';
import {check, derive} from './publish-lib.mjs';

const t = parseTarget(process.argv[2]);
const res = check(t, derive(t));
res.warnings.forEach((w) => console.log('  warn  ' + w));
res.errors.forEach((e) => console.log('  FAIL  ' + e));
console.log(res.ok ? '\nPUBLISH GATE: PASS' : `\nPUBLISH GATE: FAIL (${res.errors.length})`);
process.exit(res.ok ? 0 : 1);
