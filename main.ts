// EMBERFRONT: Ash & Echoes — entry point for the make.fun game kit.
//
// The game itself is the static site in game/ (one self-contained
// index.html, no network requests, works offline in a desktop browser).
// This program stages that folder plus screenshots/ into the output
// directory and writes dossier.json there with the vendored library.
//
// Run it directly:   node main.ts
// Locally, point MAKEFUN_OUTPUT_DIR at a scratch folder instead of /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

// Resolve paths relative to this file, wherever the repo is checked out.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Stage the playable game and its screenshots side by side in the output.
mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "game"), join(outputDir, "game"), { recursive: true });

const shotsDir = join(repoRoot, "screenshots");
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
}

// Caps the scorer enforces; passing them here means a local run refuses
// exactly what the grader would refuse, before anything is submitted.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log("EMBERFRONT staged in " + outputDir + " (dossier.json written).");
} catch (err) {
  if (err instanceof DossierError) {
    console.error("Dossier refused: " + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
