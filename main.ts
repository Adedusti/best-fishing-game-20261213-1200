// Dawn Pier Angler — entry program for the make.fun fishing bounty.
//
// The game itself is the static site under game/ (one self-contained
// index.html, canvas-drawn, no network). This program hands it in: it copies
// game/ and screenshots/ from beside this file into the output directory
// (/output in the grader, $MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json there with the vendored make.fun library, so the judge reads
// exactly the sources and screenshots that ship in this repository.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The platform caps this entry is judged under: at most 4 screenshots of
// 256 KiB each, a bounded game/ tree, and a dossier text budget. Passing
// them to buildDossier makes a local run refuse exactly what the grader
// would refuse, before anything is submitted.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Copy the playable site and its screenshots across untouched: what the
// judge opens is byte-for-byte what is committed in this repository.
mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Build the dossier the judge reads. A refusal here means the entry breaks
// a cap (too many or too large screenshots, an oversized game tree); print
// the library's reason plainly and fail, so it is fixed before submission
// rather than discovered by the grader.
try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('dossier.json written (' + dossier.length + ' bytes) to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: entry refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
