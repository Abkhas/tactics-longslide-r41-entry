# LONGSLIDE: slide until something stops you — Mother Walrus slides 7 for 14 and Pell 13 dies unless Mira becomes the wall (lance 12 + recoil 6, walrus 46 to 28) or Bram anchors her at 2 tiles for 4; 4 lakes, 48 maps, 16 classes, 72 skills, 36 relics, 9 bosses, 18 terrains, 144 stars

[![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-longslide-r41-entry/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-longslide-r41-entry/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)

One law: **slide until something stops you**. Collision damage is
**tiles slid x 2**, and the struck unit slides too — one shove chains
the whole lane. No hit%, no dice: distance is damage, counted tile by
tile on the board before you confirm.

- **1 END TURN (blind)** — Mother Walrus slides 7 tiles for 14.
  Pell at 13 HP is **DEAD**. Blind pressing is negative-EV.
- **2 MIRA BECOMES THE WALL** — Mira slides north 3, the snowdrift
  stops her in the walrus lane with lance braced: 2x2+8=12, the
  walrus recoils 3x2=6 into the ice edge, 46->28, Pell lives.
  Price: walrus collision 4 + seal pup slides 3 for 6, Mira 22->12.
- **3 DROP ANCHOR** — Bram's anchor stops her after 2 tiles for 4,
  Pell lives at 13. Price: Bram pays 5 (18->13) and the lane is
  blocked for your own slides too.

Six verbs interlock — SLIDE, BRACE, ANCHOR, HOOK, CRACK, MELT:
cracked ice breaks on the third slide over it, thaw shrinks every
lane by 1 each round, snowdrifts and anchors are stoppers you place
or become. The board is a calm labelled grid with turn rail, intent
arrows, numbered slide paths and distinct animal silhouettes.

4 lakes, 48 maps, 16 classes, 72 skills, 36 relics, 9 bosses,
18 terrains, 144 stars — every count is an array in
`game/src/data.js`, every number on the sheet comes from
`game/src/sim.js`.

## Play

Open `game/index.html` in desktop Chrome (static, offline, no
network). **1/2/3** decide the priced options, **E** ends the turn,
**C** codex, **M** campaign ledger, **R** reset, **Esc** battle.

MIT licensed. Built for the make.fun turn-based tactics bounty above.
