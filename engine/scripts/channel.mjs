// Shared helpers: channels live in <project>/channels/<id>/, videos in channels/<id>/videos/<video>/.
// Every script takes a target "<channel>/<video>", e.g. the-logic-behind/milk-at-the-back.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';

export const ENGINE = resolve(new URL('..', import.meta.url).pathname);
export const PROJECT = resolve(ENGINE, '..');
export const CHANNELS = join(PROJECT, 'channels');
export const VOICE_DIR = join(PROJECT, 'voice');

export function parseTarget(arg) {
  const parts = (arg ?? '').split('/').filter(Boolean);
  if (parts.length !== 2) {
    console.error(`Expected "<channel>/<video>", got "${arg ?? ''}". Example: the-logic-behind/milk-at-the-back`);
    process.exit(1);
  }
  const [channel, video] = parts;
  const dir = join(CHANNELS, channel, 'videos', video);
  if (!existsSync(join(CHANNELS, channel, 'channel.json'))) {
    console.error(`Unknown channel "${channel}" (no ${join(CHANNELS, channel, 'channel.json')})`);
    process.exit(1);
  }
  if (!existsSync(dir)) {
    console.error(`Unknown video "${video}" in channel "${channel}" (no ${dir})`);
    process.exit(1);
  }
  return {channel, video, dir, channelDir: join(CHANNELS, channel), spec: join(dir, 'spec.json'), script: join(dir, 'script.json'), voice: join(dir, 'voice')};
}

export const loadChannel = (id) => JSON.parse(readFileSync(join(CHANNELS, id, 'channel.json'), 'utf8'));

/** Point the engine's theme at a channel (palette + font). Remotion bundles one theme at a time. */
export function activateChannel(id) {
  const ch = loadChannel(id);
  const out = join(ENGINE, 'src', 'brand', 'theme.json');
  const next = JSON.stringify(ch.theme, null, 2);
  if (!existsSync(out) || readFileSync(out, 'utf8') !== next) writeFileSync(out, next);
  return ch;
}
