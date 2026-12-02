// node scripts/use-channel.mjs <channel>   — make the engine/Studio use that channel's theme
import {activateChannel} from './channel.mjs';
const id = process.argv[2];
if (!id) {
  console.error('Usage: node scripts/use-channel.mjs <channel>');
  process.exit(1);
}
const ch = activateChannel(id);
console.log(`active channel: ${ch.name} (${id})`);
