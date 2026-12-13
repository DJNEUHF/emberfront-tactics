# EMBERFRONT: Ash & Echoes

A turn-based tactics game set on a floating volcanic island. Four
ember-knights cross shattered furnace-city plateaus to reignite the beacons
before the ash storm consumes what's left of their home — across three
battles: **Bridge of Cinders**, **Sunken Foundry**, and **Crown of Embers**.

![EMBERFRONT gameplay](screenshots/2-play.jpg)

## How to play

Open `game/index.html` in any desktop browser — it is a single self-contained
file, works fully offline, and makes no network requests. The stage is
1280×720 and scales to fit your window.

Each round, every knight may **move once and attack once** (in either order
for the Lancer). When you're done, end the turn and the ash-things act:
Stalkers flank your weakest knight, Slagbrutes charge in armoured, and
Cinder Wards heal their allies. Their intent icons (⚔ attack · ✚ heal ·
➜ advance) telegraph what they're planning.

| Knight | HP | Move | Range | Damage | Armour | Ability |
|---|---|---|---|---|---|---|
| ♞ Ser Kael, Vanguard | 28 | 5 | 1 | 7 | 2 | **Cleave** — also hits a second adjacent enemy |
| ♜ Mira Vale, Lancer | 22 | 4 | 2 | 8 | 1 | **Skirmisher** — may move after attacking |
| ♝ Ashka Ren, Pyromancer | 18 | 3 | 3 | 9 🔥 | 0 | **Ember Bolt** — fire ignores armour (+2 beside magma) |
| ♟ Old Bram, Sentinel | 32 | 3 | 1 | 5 | 3 | **Aegis** — adjacent allies take 2 less damage |

### Terrain

- **Beacon 🔥** — stand on it to ignite it; +1 armour while you hold it.
- **Magma** — impassable; fire attacks deal +2 to targets beside it.
- **Obsidian** — blocks movement and line of sight.
- **Ruin cover** — +1 armour, and ranged attacks can't target you there.
- **Ember vent ▲** — entering costs 1 HP. Sometimes the shortcut is worth it.

### Controls

- **Click** a knight to select, a cyan tile to move, a reticle-marked enemy
  to attack. Hovering previews paths and damage forecasts.
- **WASD / arrow keys** move the cursor, **Enter** confirms the tile,
  **Space** ends the turn, **Tab** cycles knights, **1–4** select directly,
  **Esc** cancels.

### Objectives

1. **Bridge of Cinders** — defeat all 4 enemies and ignite the beacon.
2. **Sunken Foundry** — ignite all 3 beacons while 7 ash-things hunt you.
3. **Crown of Embers** — slay the Cinder Warden and ignite all 3 beacons
   before round 16 ends.

Sound is synthesised live with WebAudio (toggle in the top bar). Demo scenes
for screenshots: `game/index.html?demo=title|play|ability|win`.

## Development

`node main.ts` stages `game/` and `screenshots/` into the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) and writes `dossier.json` using the
vendored `vendor/makefun-game.ts`.

## License

MIT — see [LICENSE](LICENSE).

[![make.fun](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/DJNEUHF/emberfront-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/DJNEUHF/emberfront-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
