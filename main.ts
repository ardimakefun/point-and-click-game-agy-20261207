import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyDirectoryClean(src: string, dest: string): void {
  if (existsSync(dest)) {
    rmSync(dest, { recursive: true, force: true });
  }
  mkdirSync(dest, { recursive: true });
  cpSync(src, dest, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyDirectoryClean(join(rootDir, 'game'), join(outDir, 'game'));

const shotsSrc = join(rootDir, 'screenshots');
const shotsDest = join(outDir, 'screenshots');
if (existsSync(shotsSrc)) {
  copyDirectoryClean(shotsSrc, shotsDest);
} else {
  mkdirSync(shotsDest, { recursive: true });
}

try {
  const dossierBytes = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossierBytes);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: buildDossier refused (${err.limit ?? 'rule'}): ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
