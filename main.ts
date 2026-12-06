// FLIPWORDS hand-in program (Node 22, standard library only).
//
// What it does: copies the browser game (game/) and its screenshots
// (screenshots/) into the output directory, then writes dossier.json there
// with the vendored make.fun library, so the judge can open the game and
// read its summary. Run locally with an output dir standing in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this competition: refuse locally whatever the
// scorer would refuse (screenshot count/size, game tree size and paths).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

try {
  const dossierBytes = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossierBytes);
  const summary = JSON.parse(Buffer.from(dossierBytes).toString('utf8')) as { images?: unknown[]; cover?: number };
  console.log(`dossier.json written (${summary.images?.length ?? 0} screenshots, cover #${(summary.cover ?? 0) + 1}); game handed in at ${outDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`no dossier written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
