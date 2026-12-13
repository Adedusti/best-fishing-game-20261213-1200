// Moonlit Tackle hand-in: copies the static game and its screenshots beside
// this file into the output folder, then asks the vendored make.fun library
// to summarise them as dossier.json for the judge. The game itself is one
// self-contained page (game/index.html): canvas art, WebAudio sound, no
// network, no build step — open it in desktop Chrome and fish.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Caps from this competition's kit: dossier text, screenshot count and size,
// and the game tree limits the gate enforces.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('Moonlit Tackle handed in: dossier.json is ' + dossier.length + ' bytes in ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('hand-in refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
