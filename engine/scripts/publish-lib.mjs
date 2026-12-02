// Shared logic for the publish pack: derive everything we can from the script, channel and renders,
// assemble the per-platform text, and run the publish checks.
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {ENGINE, loadChannel} from './channel.mjs';

// Platform limits as of writing — verify before relying on them (platforms change these).
export const LIMITS = {ytTitle: 100, ytTitleDisplay: 70, ytDescription: 5000, ytTags: 500, ytHashtags: 15, igCaption: 2200, igHashtags: 30, shortsSeconds: 60};

export const readJson = (p, fallback = null) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : fallback);
const tag = (h) => (h.startsWith('#') ? h : `#${h.replace(/\s+/g, '')}`);
const uniq = (a) => [...new Set(a)];
const uniqTags = (a) => {
  const seen = new Set();
  return a.filter((x) => (seen.has(x.toLowerCase()) ? false : seen.add(x.toLowerCase())));
};

export function derive(t) {
  const ch = loadChannel(t.channel);
  const pub = readJson(join(t.dir, 'publish.json'), {});
  const script = readJson(t.script, {claims: [], lines: []});
  const spec = readJson(join(t.dir, '.resolved', 'spec.json'));
  const lib = readJson(join(ENGINE, 'public', ch.audio?.library ?? 'audio-lib/library.json'), {});

  // Sources: only claims actually spoken in the video.
  const usedIds = uniq(script.lines.flatMap((l) => l.claims ?? []));
  const sources = usedIds.flatMap((id) => (script.claims.find((c) => c.id === id)?.sources ?? []).map((s) => ({claim: id, title: s.title, publisher: s.publisher, url: s.url, type: s.type})));

  // Audio credits (music track used, sound effects library).
  const track = spec?.music ? (spec.music.track ?? null) : null;
  const credits = [];
  if (track && lib.musicCredits?.[track]) credits.push(`Music: ${lib.musicCredits[track]}`);
  if (lib.credit) credits.push(lib.credit.replace(/^Music and sound effects: /, 'Sound: '));

  const publish = {...ch.publish, ...pub.channelOverrides};
  const ytHashtags = uniqTags([...(ch.publish?.defaultHashtags ?? []), ...(pub.youtube?.hashtags ?? [])].map(tag));
  const igHashtags = uniqTags([...(ch.publish?.defaultHashtags ?? []), ...(pub.instagram?.hashtags ?? [])].map(tag));

  const ytDescription = [
    pub.youtube?.descriptionIntro?.trim() || '(write youtube.descriptionIntro in publish.json)',
    publish.disclaimer ?? '',
    sources.length ? 'Sources:\n' + sources.map((s) => `• ${s.publisher}: ${s.title} — ${s.url}`).join('\n') : '',
    credits.join('\n'),
    publish.aiDisclosure && publish.syntheticVoiceNote ? publish.syntheticVoiceNote : '',
    publish.descriptionFooter ?? '',
    ytHashtags.join(' '),
  ]
    .filter(Boolean)
    .join('\n\n');
  const igCaption = [pub.instagram?.caption?.trim() || '(write instagram.caption in publish.json)', igHashtags.join(' ')].filter(Boolean).join('\n\n');
  const fbCaption = [pub.facebook?.caption?.trim() || pub.instagram?.caption?.trim() || '(write facebook.caption in publish.json)', ytHashtags.slice(0, 3).join(' ')].filter(Boolean).join('\n\n');

  const out = join(ENGINE, 'out', t.channel);
  const renders = {
    '16x9': existsSync(join(out, `${t.video}-16x9.mp4`)) ? join(out, `${t.video}-16x9.mp4`) : null,
    '9x16': existsSync(join(out, `${t.video}-9x16.mp4`)) ? join(out, `${t.video}-9x16.mp4`) : null,
    draftOnly: !existsSync(join(out, `${t.video}-9x16.mp4`)) && (existsSync(join(out, `${t.video}-DRAFT-9x16.mp4`)) || existsSync(join(out, `${t.video}-DRAFT-16x9.mp4`))),
  };
  const gate = existsSync(t.script) ? spawnSync('node', [join(ENGINE, 'scripts', 'check-script.mjs'), t.script], {encoding: 'utf8'}) : null;

  return {
    channel: ch,
    pub,
    duration: spec?.audio?.total ?? null,
    sources,
    credits,
    ytHashtags,
    igHashtags,
    ytDescription,
    igCaption,
    fbCaption,
    renders,
    factGate: gate ? (gate.status === 0 ? 'pass' : 'FAIL') : 'no script',
    thumbnail: join(t.dir, 'publish', 'thumbnail.png'),
    cover: join(t.dir, 'publish', 'cover-vertical.jpg'),
  };
}

/** Automatic checks. Returns {errors, warnings, ok}. */
export function check(t, d) {
  const errors = [];
  const warnings = [];
  const yt = d.pub.youtube ?? {};
  const title = yt.title?.trim();
  if (!title) errors.push('youtube.title is not chosen (pick one of titleOptions)');
  else {
    if (title.length > LIMITS.ytTitle) errors.push(`youtube.title is ${title.length} chars (max ${LIMITS.ytTitle})`);
    else if (title.length > LIMITS.ytTitleDisplay) warnings.push(`youtube.title is ${title.length} chars; mobile may truncate after ~${LIMITS.ytTitleDisplay}`);
  }
  if (!yt.descriptionIntro?.trim()) errors.push('youtube.descriptionIntro is empty');
  if (d.ytDescription.length > LIMITS.ytDescription) errors.push(`description is ${d.ytDescription.length} chars (max ${LIMITS.ytDescription})`);
  const tagChars = (yt.tags ?? []).join(',').length;
  if (!(yt.tags ?? []).length) warnings.push('no youtube.tags');
  if (tagChars > LIMITS.ytTags) errors.push(`tags total ${tagChars} chars (max ${LIMITS.ytTags})`);
  if (d.ytHashtags.length > LIMITS.ytHashtags) warnings.push(`${d.ytHashtags.length} hashtags: YouTube ignores all hashtags past ${LIMITS.ytHashtags}`);
  if (!d.pub.instagram?.caption?.trim()) errors.push('instagram.caption is empty');
  else if (d.igCaption.length > LIMITS.igCaption) errors.push(`instagram caption is ${d.igCaption.length} chars (max ${LIMITS.igCaption})`);
  if (d.igHashtags.length > LIMITS.igHashtags) errors.push(`${d.igHashtags.length} instagram hashtags (max ${LIMITS.igHashtags})`);
  if (!d.pub.facebook?.caption?.trim()) warnings.push('facebook.caption is empty (falls back to the instagram caption)');

  if (d.factGate !== 'pass') errors.push(`fact-check gate: ${d.factGate}`);
  if (d.renders.draftOnly) errors.push('only DRAFT renders exist — re-render without --draft after the gate passes');
  const isShort = (yt.kind ?? 'short') === 'short'; // Shorts/Reels are posted once, vertical only
  if (!isShort && !d.renders['16x9']) errors.push('no 16:9 render found');
  if (!d.renders['9x16']) errors.push('no 9:16 render found');
  if (d.duration && d.duration > LIMITS.shortsSeconds) warnings.push(`video is ${d.duration.toFixed(0)} s; check current Shorts/Reels length limits`);
  if (!existsSync(d.thumbnail)) (isShort ? warnings : errors).push('no thumbnail (run: node scripts/publish.mjs <target> --thumbnail)' + (isShort ? ' — optional for a Short' : ''));
  if (!existsSync(d.cover)) warnings.push('no vertical cover frame (run with --thumbnail)');
  // A render is stale if an authored source changed after it was made (not the generated .resolved spec).
  const sources = [t.spec, t.script, join(t.voice, 'timings.json')].filter((p) => existsSync(p));
  const newestSource = Math.max(0, ...sources.map((p) => statSync(p).mtimeMs));
  for (const f of [isShort ? null : d.renders['16x9'], d.renders['9x16']].filter(Boolean)) {
    if (newestSource > statSync(f).mtimeMs + 1000) warnings.push(`${f.split('/').pop()} is older than the script/spec/voice — re-render?`);
  }
  if (d.channel.publish?.aiDisclosure && !(d.pub.checklist ?? {}).syntheticDisclosureSet) warnings.push('remember to set YouTube\'s "altered or synthetic content" answer in Studio (see checklist)');
  return {errors, warnings, ok: errors.length === 0};
}

export const MANUAL_CHECKLIST = [
  ['epidemicChannelsLinked', 'Epidemic Sound: this channel is linked in my Epidemic account (so the music is cleared there)'],
  ['reviewedOnPhone', 'Watched both renders on a phone with sound on (voice, captions, music, safe zones)'],
  ['syntheticDisclosureSet', "YouTube Studio: answered the 'altered or synthetic content' question (AI voice narration)"],
  ['sourcesReadByHuman', 'A human read each source\'s finding and it supports the line that cites it'],
  ['uploadedUnlistedFirst', 'Uploaded as unlisted first and checked it in the real app'],
];


export const STATUSES = ['draft', 'fact-checked', 'rendered', 'reviewed', 'ready', 'published'];
const now = () => new Date().toISOString();

/** Atomic JSON write (temp file + rename) so a crash never leaves half a file. */
export function writeJson(path, data) {
  const tmp = `${path}.tmp`;
  writeFileSync(tmp, JSON.stringify(data, null, 2));
  renameSync(tmp, path);
}

/** Create publish.json for a video if it does not exist yet. */
export function ensurePublishJson(t) {
  const p = join(t.dir, 'publish.json');
  if (existsSync(p)) return false;
  writeJson(p, {
    id: `${t.channel}/${t.video}`,
    status: 'draft',
    owner: '',
    created: now(),
    history: [{at: now(), status: 'draft', note: 'scaffolded'}],
    youtube: {titleOptions: [], title: '', descriptionIntro: '', tags: [], hashtags: [], kind: 'short', visibility: '', playlist: '', scheduledAt: ''},
    instagram: {caption: '', hashtags: []},
    facebook: {caption: ''},
    thumbnail: {headline: '', highlight: '', set: 'supermarket', prop: '', pose: 'point', expression: 'curious', hostSide: 'left'},
    coverTime: 2,
    checklist: {},
    links: {youtube: '', instagram: '', facebook: ''},
    notes: '',
  });
  return true;
}

/** Change status. 'ready' / 'published' need the publish checks to pass. Returns {ok, errors}. */
export function setStatus(t, status, note = '') {
  if (!STATUSES.includes(status)) return {ok: false, errors: [`unknown status "${status}"`]};
  const p = join(t.dir, 'publish.json');
  const pub = readJson(p);
  if (!pub) return {ok: false, errors: ['no publish.json yet']};
  if (['ready', 'published'].includes(status)) {
    const res = check(t, derive(t));
    if (!res.ok) return {ok: false, errors: res.errors};
  }
  pub.status = status;
  pub.updated = now();
  pub.history = [...(pub.history ?? []), {at: now(), status, note}];
  writeJson(p, pub);
  return {ok: true, errors: []};
}

/** Rebuild PUBLISH.md from publish.json + the script + the renders. Returns {d, res}. */
export function renderPublishMd(t) {
const d = derive(t);
const res = check(t, d);
const pub = d.pub;
const yt = pub.youtube ?? {};
const ch = d.channel;
const fence = (s) => '```text\n' + s + '\n```';
const rel = (p) => (p ? p.replace(join(ENGINE, '..') + '/', '') : '— missing —');
const box = (ok) => (ok ? '[x]' : '[ ]');

const md = `# Publish pack — ${ch.name}: ${pub.youtube?.title || t.video}

> Generated by \`scripts/publish.mjs\` from **publish.json**, the script and the renders. Edit publish.json, not this file.

| | |
|---|---|
| Channel | ${ch.name} |
| Status | **${pub.status ?? 'draft'}** ${pub.owner ? `(owner: ${pub.owner})` : ''} |
| Length | ${d.duration ? d.duration.toFixed(1) + ' s' : 'unknown (render first)'} |
| Fact-check gate | ${d.factGate} |
| 16:9 file | ${(yt.kind ?? 'short') === 'short' ? 'not needed (Short, vertical only)' : rel(d.renders['16x9'])} |
| 9:16 file | ${rel(d.renders['9x16'])} |
| Thumbnail (1280×720) | ${existsSync(d.thumbnail) ? rel(d.thumbnail) : '— not rendered —'} |
| Vertical cover frame | ${existsSync(d.cover) ? rel(d.cover) : '— not rendered —'} |

## Checks: ${res.ok ? '✅ ready to publish' : `❌ ${res.errors.length} problem(s)`}
${res.errors.map((e) => `- ❌ ${e}`).join('\n')}
${res.warnings.map((w) => `- ⚠️ ${w}`).join('\n')}

## YouTube (${yt.kind === 'long' ? 'long-form, use the 16:9 file' : 'Short — upload the 9:16 file'})

**Title options** (limit ${LIMITS.ytTitle}; ~${LIMITS.ytTitleDisplay} shown on mobile):
${(yt.titleOptions ?? []).map((o, i) => `${i + 1}. ${o}  _(${o.length})_${o === yt.title ? ' ← **chosen**' : ''}`).join('\n') || '_none yet_'}

**Chosen title:**
${fence(yt.title || '')}

**Description** (${d.ytDescription.length}/${LIMITS.ytDescription}):
${fence(d.ytDescription)}

**Tags** (${(yt.tags ?? []).join(',').length}/${LIMITS.ytTags} chars):
${fence((yt.tags ?? []).join(', '))}

Settings: visibility **${yt.visibility || ch.publish?.defaultVisibility || 'unlisted'}** · category ${ch.publish?.category ?? '—'} · language ${ch.publish?.language ?? '—'} · made for kids: **${ch.publish?.madeForKids ? 'yes' : 'no'}**${yt.playlist ? ` · playlist: ${yt.playlist}` : ''}${yt.scheduledAt ? ` · schedule: ${yt.scheduledAt}` : ''}

## Instagram Reels (9:16 file)
${fence(d.igCaption)}
Cover frame: ${existsSync(d.cover) ? rel(d.cover) : 'render with --thumbnail'} (at ${pub.coverTime ?? 2}s)

## Facebook Reels (9:16 file)
${fence(d.fbCaption)}

## Sources used in this video
${d.sources.map((s) => `- ${s.publisher}: [${s.title}](${s.url}) _(${s.type})_`).join('\n') || '_none_'}

## Audio credits
${d.credits.map((c) => `- ${c}`).join('\n') || '_none_'}

## Manual checklist
${MANUAL_CHECKLIST.map(([k, label]) => `- ${box((pub.checklist ?? {})[k])} ${label}`).join('\n')}

(Tick items by setting them to true under \`checklist\` in publish.json.)

## After publishing — record links
- YouTube: ${pub.links?.youtube || '—'}
- Instagram: ${pub.links?.instagram || '—'}
- Facebook: ${pub.links?.facebook || '—'}

## History
${(pub.history ?? []).map((h) => `- ${h.at.slice(0, 16).replace('T', ' ')} — **${h.status}** ${h.note ?? ''}`).join('\n')}
`;
writeFileSync(join(t.dir, 'PUBLISH.md'), md);
  return {d, res};
}
