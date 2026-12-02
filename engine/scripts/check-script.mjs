// Fact-check gate. A script passes only if every factual line is backed by sources.
//   node scripts/check-script.mjs content/<video>/script.json [--online]
// Exit code 0 = pass, 1 = fail. Also writes FACTSHEET.md next to the script
// (paste its source list into the video description).
//
// Strictness (script.json "strictness"):
//   "friendly" (default) - a friendly-neighbour explainer. One source of any kind is enough, as long as the
//                          line is worded as hedged when the source is weak (Wikipedia-style). Unsourced facts still fail.
//   "strict"             - primary study, or 2 independent non-reference publishers.
//   "comedy"             - jokes: exaggeration is the point, nothing is fact-checked. Lines are declared kind "joke"
//                          (the publish pack adds a "this is a joke" disclaimer instead). Only for comedy channels.
//
// The gate is mechanical: it enforces that evidence EXISTS and is worded honestly. It cannot
// judge whether a source really says what the claim says — a human (or a careful review pass)
// still has to read the `finding` fields. Scene visuals (props, captions) are claims too.
import {readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';

const path = process.argv[2];
const online = process.argv.includes('--online');
if (!path) {
  console.error('Usage: node scripts/check-script.mjs content/<video>/script.json [--online]');
  process.exit(2);
}
const script = JSON.parse(readFileSync(path, 'utf8'));
script.claims ??= [];
const claims = Object.fromEntries(script.claims.map((c) => [c.id, c]));
const chMatch = path.match(/channels\/([^/]+)\//);
let channelStrictness = 'friendly';
try {
  if (chMatch) channelStrictness = JSON.parse(readFileSync(join(dirname(path), '..', '..', 'channel.json'), 'utf8')).content?.strictness ?? 'friendly';
} catch {}
const mode = script.strictness ?? channelStrictness;
const strict = mode === 'strict';
const comedy = mode === 'comedy';
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);
const STALE_DAYS = 180;
const today = new Date();

// --- 1. evaluate each claim's evidence -------------------------------------------------
const verdict = {};
for (const c of script.claims) {
  const s = c.sources ?? [];
  const publishers = new Set(s.map((x) => x.publisher?.trim().toLowerCase()).filter(Boolean));
  const solid = s.filter((x) => x.type !== 'reference'); // Wikipedia-style tertiary sources never carry a claim alone
  const primary = s.some((x) => x.type === 'primary-study' && x.finding);
  let ok = comedy; // comedy mode: nothing is fact-checked
  let why = '';
  const weak = !primary && solid.length === 0; // only reference/Wikipedia-style sources
  if (s.length === 0) why = 'no sources';
  else if (primary) ok = true;
  else if (solid.length >= 1 && publishers.size >= 2) ok = true;
  else if (!strict) ok = true; // friendly: any source will do (hedging is checked per line below)
  else why = solid.length === 0 ? 'only tertiary/reference sources (e.g. Wikipedia)' : 'needs 2 independent publishers or 1 primary study';
  for (const x of s) {
    if (!/^https:\/\//.test(x.url ?? '')) err(`claim "${c.id}": source "${x.title}" needs an https url`);
    if (!x.finding) err(`claim "${c.id}": source "${x.title}" needs a "finding" (what it actually says)`);
    const age = (today - new Date(x.accessed)) / 86400000;
    if (!(age >= 0)) err(`claim "${c.id}": source "${x.title}" has no valid "accessed" date`);
    else if (age > STALE_DAYS) warn(`claim "${c.id}": source "${x.title}" was accessed ${Math.round(age)} days ago — recheck`);
  }
  verdict[c.id] = {ok, why, weak};
}

// --- 2. every spoken line must declare what it is -------------------------------------
const KINDS = ['claim', 'question', 'framing', 'joke'];
for (const l of script.lines) {
  if (!KINDS.includes(l.kind)) {
    err(`line "${l.id}": kind must be one of ${KINDS.join('/')} (undeclared lines are treated as unchecked claims)`);
    continue;
  }
  if (l.kind === 'joke') {
    if (!comedy) err(`line "${l.id}": kind "joke" is only allowed in comedy mode (this script is "${mode}")`);
  } else if (l.kind === 'claim' && !comedy) {
    if (!l.claims?.length) err(`line "${l.id}": kind "claim" but no claims listed`);
    for (const id of l.claims ?? []) {
      if (!claims[id]) err(`line "${l.id}": unknown claim "${id}"`);
      else if (!verdict[id].ok) err(`line "${l.id}": claim "${id}" is not backed — ${verdict[id].why}`);
    }
    if (l.hedge && !l.text.toLowerCase().includes(l.hedge.toLowerCase())) err(`line "${l.id}": text must contain its hedge phrase "${l.hedge}"`);
    const weakClaim = (l.claims ?? []).some((id) => verdict[id]?.weak);
    if (!l.hedge) (weakClaim ? err : warn)(`line "${l.id}": ${weakClaim ? 'weakly sourced claim needs a hedge phrase' : 'no hedge/attribution phrase'} — e.g. "researchers found…" / "one idea is…"`);
  } else {
    if (l.claims?.length) warn(`line "${l.id}": kind "${l.kind}" but lists claims — should it be kind "claim"?`);
    // Cheap tripwire for facts smuggled into framing lines.
    if (/\b\d[\d,.]*\s?(%|percent|million|billion|thousand|times)|\b(always|never|everyone|nobody|all)\b/i.test(l.text) && l.kind === 'framing')
      warn(`line "${l.id}": framing line contains a number or absolute ("always/never/everyone") — is it really just framing?`);
  }
}

// --- 3. optional: are the links alive? ---------------------------------------------------
if (online) {
  for (const c of script.claims)
    for (const x of c.sources ?? []) {
      try {
        const r = await fetch(x.url, {method: 'GET', redirect: 'follow', headers: {'user-agent': 'Mozilla/5.0'}, signal: AbortSignal.timeout(15000)});
        if (r.status === 403) warn(`link blocks automated checks (403), verify by hand: ${x.url}`);
        else if (!r.ok) err(`dead link (${r.status}): ${x.url}`);
      } catch (e) {
        warn(`could not reach ${x.url}: ${e.message}`);
      }
    }
}

// --- 4. fact sheet -----------------------------------------------------------------------
const used = new Set(script.lines.flatMap((l) => l.claims ?? []));
let md = `# Fact sheet — ${script.title}\n\nGenerated by the fact-check gate. Gate result: **${errors.length ? 'FAIL' : 'PASS'}**\n\n## Claims used in the video\n`;
for (const id of used) {
  const c = claims[id];
  if (!c) continue;
  md += `\n### ${c.claim}\n- Evidence: ${verdict[id].ok ? 'OK' : '**NOT SUFFICIENT — ' + verdict[id].why + '**'}\n`;
  for (const x of c.sources ?? []) md += `- ${x.publisher}: [${x.title}](${x.url}) (${x.type}, accessed ${x.accessed})\n  - Says: ${x.finding}\n`;
  if (c.notes) md += `- Notes: ${c.notes}\n`;
}
const open = script.claims.filter((c) => !used.has(c.id));
if (open.length) {
  md += `\n## Open questions (NOT in the video)\n`;
  for (const c of open) md += `- ${c.claim} — ${c.notes ?? ''}\n`;
}
writeFileSync(join(dirname(path), 'FACTSHEET.md'), md);

// --- report ------------------------------------------------------------------------------
for (const w of warns) console.log(`  warn  ${w}`);
for (const e of errors) console.log(`  FAIL  ${e}`);
console.log(errors.length ? `\nGATE: FAIL (${errors.length} problem${errors.length > 1 ? 's' : ''})` : `\nGATE: PASS${warns.length ? ` (${warns.length} warnings)` : ''}`);
process.exit(errors.length ? 1 : 0);
