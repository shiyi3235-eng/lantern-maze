# Lantern Maze

[![make.fun](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/shiyi3235-eng/lantern-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/shiyi3235-eng/lantern-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)

Entered in [Make the best maze game](https://make.fun/bounty/best-maze-game-20261212-1200) on [make.fun](https://make.fun).

An original, offline maze game for the desktop browser. Carry a lantern
through a procedurally generated maze: the light reaches only a few tiles,
while the map beside the board fills in everywhere you have explored.
Gather the three brass keys to unlock the gate, pick up gems for score,
and finish against the clock — every run is timed and step-counted.

## Play

Open `game/index.html` in a desktop browser. No network, no build step.

- Move: `W A S D`, arrow keys, or click a neighbouring tile
- Difficulty: 15×15 / 21×21 / 29×29, growing each level
- Hint: traces the next stretch of the true path (3 per maze)
- Score: keys 200, gems 50, plus a time-and-steps bonus at the gate

## Build check

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# Node 22.18+; copies game/ and screenshots/ to out/, validates the game,
# and writes out/dossier.json with vendor/makefun-game.ts
```

## Licence

MIT — see `LICENSE`.
