# STUDIO 45: The Groove Between



[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ardimakefun/point-and-click-game-agy-20261207/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ardimakefun/point-and-click-game-agy-20261207/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original, offline single-file-tree point-and-click adventure built for the [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000) bounty.

**Hook:** Switching the booth's master turntable between `33 RPM` (1968 Dusk), `45 RPM` (1974 Noon), and `78 RPM` (1999 Night) re-times both painted rooms — transforming hotspots, aging saxophonist Oskar (who remembers what you did), and letting you carry objects between eras to press `3/3` master tracks.

## Features

- **3-Speed Vinyl Time-Shift (`33 · 45 · 78 RPM`):** Two connected painted rooms (`BOOTH 45` and `REEL VAULT`) rendered across three distinct eras and palettes.
- **Causal Cross-Era Puzzles & Inventory Combining:** Combine `Ruby Stylus + Copper Wire → Lathe Head`, `Torn Reel + Splicing Tape → Master Reel`, and warm the Tube Amp to press `Gold Stamp #45`.
- **NPC Memory & 3 Endings:** Oskar visibly ages across `1968`, `1974`, and `1999`, remembers your actions (`1968 Poster`, `Espresso`, `Lathe Repair`, `Skylight Note`), and changes dialogue branches and epilogue endings.
- **100% Offline Static Web App:** Zero external network calls, pure Canvas 2D gouache-inspired rendering, WebAudio synthesizer SFX, keyboard + mouse controls, instant restart.

## Controls

- **Mouse:** Click floor to walk, click hotspots to inspect/take/talk/use, click two inventory items to combine, right-click to deselect.
- **Keyboard:** `1` / `2` / `3` shift `33` / `45` / `78 RPM`, `Tab` switches rooms, `A`/`D` or `←`/`→` walks Nadia, `4`–`9` or `Q`/`E` picks inventory slots, `J` opens Studio Notes, `H` opens How to Play, `M` mutes audio, `R` restarts immediately.

## Run it

```sh
node serve.ts
```

Open `http://127.0.0.1:8080/` in desktop Chrome.

To generate the dossier output locally:

```sh
mkdir out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
