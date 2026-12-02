// Local publish site:  npm run site   ->  http://localhost:4100
// Lists every channel/video, plays the renders, and shows + EDITS the YouTube / Instagram / Facebook details.
// Edits go to the video's publish.json (allow-listed fields only, each validated) and PUBLISH.md is rebuilt.
// Safety: bound to 127.0.0.1; writes need our own page (Host + Origin + custom header + JSON content-type).
import {createReadStream, existsSync, readdirSync, readFileSync, statSync} from 'node:fs';
import http from 'node:http';
import {join} from 'node:path';
import {CHANNELS, ENGINE, loadChannel} from '../scripts/channel.mjs';
import {check, derive, ensurePublishJson, MANUAL_CHECKLIST, readJson, renderPublishMd, setStatus, STATUSES, writeJson} from '../scripts/publish-lib.mjs';

const PORT = Number(process.env.PORT ?? 4100);
const SITE = new URL('.', import.meta.url).pathname;

const dirs = (p) => (existsSync(p) ? readdirSync(p, {withFileTypes: true}).filter((d) => d.isDirectory() && !d.name.startsWith('_') && !d.name.startsWith('.')).map((d) => d.name) : []);

function target(channel, video) {
  const dir = join(CHANNELS, channel, 'videos', video);
  return {channel, video, dir, channelDir: join(CHANNELS, channel), spec: join(dir, 'spec.json'), script: join(dir, 'script.json'), voice: join(dir, 'voice')};
}

function mediaPath(channel, video, kind) {
  const t = target(channel, video);
  const out = join(ENGINE, 'out', channel);
  return {
    '16x9': join(out, `${video}-16x9.mp4`),
    '9x16': join(out, `${video}-9x16.mp4`),
    thumbnail: join(t.dir, 'publish', 'thumbnail.png'),
    cover: join(t.dir, 'publish', 'cover-vertical.jpg'),
  }[kind];
}

function videoItem(channel, video) {
  const ch = loadChannel(channel);
  const t = target(channel, video);
  const d = derive(t);
  const res = check(t, d);
  const pub = d.pub;
  const yt = pub.youtube ?? {};
  const media = (k) => (existsSync(mediaPath(channel, video, k) ?? '') ? `/media/${channel}/${video}/${k}?v=${Math.round(statSync(mediaPath(channel, video, k)).mtimeMs)}` : null);
  return {
    id: `${channel}/${video}`,
    hasPublishJson: existsSync(join(t.dir, 'publish.json')),
    channel: {id: channel, name: ch.name, accent: ch.theme?.palette?.logicAmber ?? '#F2A541', defaultHashtags: ch.publish?.defaultHashtags ?? []},
    video,
    status: pub.status ?? 'no publish.json yet',
    statuses: STATUSES,
    owner: pub.owner ?? '',
    duration: d.duration,
    factGate: d.factGate,
    youtube: {
      title: yt.title ?? '',
      titleOptions: yt.titleOptions ?? [],
      descriptionIntro: yt.descriptionIntro ?? '',
      description: d.ytDescription,
      tags: yt.tags ?? [],
      extraHashtags: yt.hashtags ?? [],
      hashtags: d.ytHashtags,
      kind: yt.kind ?? 'short',
      visibility: yt.visibility || ch.publish?.defaultVisibility || 'unlisted',
      visibilityOverride: yt.visibility ?? '',
      channelVisibility: ch.publish?.defaultVisibility ?? 'unlisted',
      category: ch.publish?.category ?? '',
      language: ch.publish?.language ?? '',
      madeForKids: Boolean(ch.publish?.madeForKids),
      playlist: yt.playlist ?? '',
      scheduledAt: yt.scheduledAt ?? '',
      aiDisclosure: Boolean(ch.publish?.aiDisclosure),
    },
    instagram: {caption: pub.instagram?.caption ?? '', extraHashtags: pub.instagram?.hashtags ?? [], full: d.igCaption},
    facebook: {caption: pub.facebook?.caption ?? '', full: d.fbCaption},
    sources: d.sources,
    credits: d.credits,
    checks: res,
    checklist: MANUAL_CHECKLIST.map(([key, label]) => ({key, label, done: Boolean((pub.checklist ?? {})[key])})),
    links: pub.links ?? {},
    history: pub.history ?? [],
    notes: pub.notes ?? '',
    media: {'16x9': media('16x9'), '9x16': media('9x16'), thumbnail: media('thumbnail'), cover: media('cover')},
  };
}

function listVideos() {
  const items = [];
  for (const channel of dirs(CHANNELS)) {
    if (!existsSync(join(CHANNELS, channel, 'channel.json'))) continue;
    for (const video of dirs(join(CHANNELS, channel, 'videos'))) if (existsSync(target(channel, video).spec)) items.push(videoItem(channel, video));
  }
  return items;
}

// ---- edit API: allow-list + validation ---------------------------------------------------
const bad = (m) => {
  throw Object.assign(new Error(m), {status: 400});
};
const str = (max) => (v) => (typeof v === 'string' && v.length <= max ? v.replace(/\r\n/g, '\n') : bad(`must be text up to ${max} characters`));
const strArr = (n, max) => (v) => (Array.isArray(v) && v.length <= n && v.every((x) => typeof x === 'string' && x.length > 0 && x.length <= max) ? v : bad(`must be a list of up to ${n} items, each up to ${max} characters`));
const tagArr = (v) => strArr(30, 40)(v).map((x) => (/^#?[\p{L}\p{N}_]+$/u.test(x.trim()) ? (x.trim().startsWith('#') ? x.trim() : '#' + x.trim()) : bad(`"${x}" is not a valid hashtag (letters, numbers, underscore)`)));
const oneOf = (list) => (v) => (list.includes(v) ? v : bad(`must be one of: ${list.map((x) => x || '(default)').join(', ')}`));
const iso = (v) => (v === '' || (typeof v === 'string' && !Number.isNaN(Date.parse(v)) && v.length <= 40) ? v : bad('must be a date/time'));
const link = (v) => (v === '' || (typeof v === 'string' && /^https:\/\/[^\s]+$/.test(v) && v.length <= 500) ? v : bad('must be an https:// link or empty'));
const bool = (v) => (typeof v === 'boolean' ? v : bad('must be true or false'));

const FIELDS = {
  'youtube.title': str(200),
  'youtube.titleOptions': strArr(12, 200),
  'youtube.descriptionIntro': str(4000),
  'youtube.tags': strArr(40, 60),
  'youtube.hashtags': tagArr,
  'youtube.visibility': oneOf(['', 'public', 'unlisted', 'private']),
  'youtube.playlist': str(120),
  'youtube.scheduledAt': iso,
  'instagram.caption': str(2000),
  'instagram.hashtags': tagArr,
  'facebook.caption': str(2000),
  'owner': str(80),
  'notes': str(2000),
  'links.youtube': link,
  'links.instagram': link,
  'links.facebook': link,
  ...Object.fromEntries(MANUAL_CHECKLIST.map(([k]) => [`checklist.${k}`, bool])),
};

function setPath(obj, path, value) {
  const keys = path.split('.');
  let o = obj;
  for (const k of keys.slice(0, -1)) o = o[k] && typeof o[k] === 'object' ? o[k] : (o[k] = {});
  o[keys.at(-1)] = value;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > 200_000) reject(Object.assign(new Error('body too large'), {status: 413}));
      else chunks.push(c);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(Object.assign(new Error('invalid JSON'), {status: 400}));
      }
    });
  });
}

/** Writes are only accepted from this site's own page on this machine. */
function sameOriginWrite(req) {
  const hostOk = [`localhost:${PORT}`, `127.0.0.1:${PORT}`].includes(req.headers.host);
  const origin = req.headers.origin;
  const originOk = !origin || [`http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`].includes(origin);
  const headerOk = req.headers['x-publish-desk'] === '1' && (req.headers['content-type'] ?? '').startsWith('application/json');
  return hostOk && originOk && headerOk;
}

async function handleWrite(req, res, m) {
  if (!sameOriginWrite(req)) return json(res, 403, {error: 'forbidden'});
  const [, channel, video, action] = m;
  const t = target(channel, video);
  if (!existsSync(t.spec)) return json(res, 404, {error: 'unknown video'});
  const body = await readBody(req);

  if (action === 'init') {
    ensurePublishJson(t);
  } else if (action === 'status') {
    const r = setStatus(t, String(body.status), typeof body.note === 'string' ? body.note.slice(0, 300) : '');
    if (!r.ok) return json(res, 409, {error: `Cannot set “${body.status}”`, problems: r.errors});
  } else {
    ensurePublishJson(t);
    const p = join(t.dir, 'publish.json');
    const pub = readJson(p);
    const changes = body.changes && typeof body.changes === 'object' ? body.changes : {};
    for (const [path, value] of Object.entries(changes)) {
      if (!FIELDS[path]) return json(res, 400, {error: `field "${path}" is not editable here`});
      try {
        setPath(pub, path, FIELDS[path](value));
      } catch (e) {
        return json(res, 400, {error: `${path}: ${e.message}`});
      }
    }
    pub.updated = new Date().toISOString();
    writeJson(p, pub);
  }
  try {
    renderPublishMd(t);
  } catch (e) {
    console.warn('PUBLISH.md rebuild failed:', e.message);
  }
  return json(res, 200, videoItem(channel, video));
}

const json = (res, status, data) => res.writeHead(status, {'Content-Type': 'application/json', 'Cache-Control': 'no-cache'}).end(JSON.stringify(data));

const TYPES = {'.mp4': 'video/mp4', '.png': 'image/png', '.jpg': 'image/jpeg', '.html': 'text/html; charset=utf-8'};

function serveFile(req, res, file) {
  if (!file || !existsSync(file)) {
    res.writeHead(404).end('not found');
    return;
  }
  const size = statSync(file).size;
  const type = TYPES[file.slice(file.lastIndexOf('.'))] ?? 'application/octet-stream';
  const range = req.headers.range?.match(/bytes=(\d*)-(\d*)/);
  if (range) {
    const start = range[1] ? parseInt(range[1]) : 0;
    const end = range[2] ? Math.min(parseInt(range[2]), size - 1) : size - 1;
    res.writeHead(206, {'Content-Range': `bytes ${start}-${end}/${size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1, 'Content-Type': type});
    createReadStream(file, {start, end}).pipe(res);
  } else {
    res.writeHead(200, {'Content-Length': size, 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache'});
    createReadStream(file).pipe(res);
  }
}

http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (req.method === 'POST') {
        const m = url.pathname.match(/^\/api\/video\/([a-z0-9-]+)\/([a-z0-9-]+)(?:\/(status|init))?$/);
        if (m) return await handleWrite(req, res, [m[0], m[1], m[2], m[3] ?? 'edit']);
        return json(res, 404, {error: 'not found'});
      }
      if (url.pathname === '/') return res.writeHead(200, {'Content-Type': TYPES['.html'], 'Cache-Control': 'no-cache'}).end(readFileSync(join(SITE, 'index.html')));
      if (url.pathname === '/api/videos') return json(res, 200, listVideos());
      const m = url.pathname.match(/^\/media\/([a-z0-9-]+)\/([a-z0-9-]+)\/(16x9|9x16|thumbnail|cover)$/);
      if (m) return serveFile(req, res, mediaPath(m[1], m[2], m[3]));
      res.writeHead(404).end('not found');
    } catch (e) {
      json(res, e.status ?? 500, {error: String(e?.message ?? e)});
    }
  })
  .listen(PORT, '127.0.0.1', () => console.log(`Publish site: http://localhost:${PORT}`));
