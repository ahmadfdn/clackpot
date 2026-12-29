import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const clackpot = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(output, {recursive: true});
for (const tree of ['game', 'screenshots']) {
  cpSync(join(clackpot, tree), join(output, tree), {recursive: true});
}
// The three-frame heist keeps the two smaller views legible at 382 px.
const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: {max: 4, max_bytes: 262144},
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
});
writeFileSync(join(output, 'dossier.json'), dossier);
