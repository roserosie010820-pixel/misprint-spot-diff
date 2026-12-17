# Misprint

A pair of natural history prints lies open on the desk. Match the errors on either page. Each correct mark repairs the second page and leaves a pair of registration marks. Finish the print to put the clean illustration on the shelf.

## Play

Open `game/index.html` in a desktop browser. Use the mouse, or move with the arrows and press Enter. Shift slows the cursor. L turns on two matched magnifying glasses. H narrows the search for four seconds. P pauses, C opens the collection. Click the music note to toggle synthesized sound. A missed mark costs four seconds. Three uninterrupted finds recover up to five seconds. No mistake or hint earns a gold star. Study mode after a timeout has no clock and awards no record.

The first edition has 56 changes over eight plates. Reprints draw from 81 hand-placed changes. A reprint uses the plate number and completion count, so restarting keeps the same puzzle. The book stores only local records and sound preference. No fonts, images or services are fetched during play.

## Production

The illustrations use original Canvas paths, strokes, gradients, and seeded print texture. `engraving.js` draws plant and insect blocks, `specimens.js` builds the larger subjects, `plates.js` composes the pages, `proofs.js` applies the paired differences, `press.js` runs scoring and timing, and `desk.js` handles interaction. Design, illustration programming and testing were AI-assisted.

## Build

With Node 22.18 or later set `MAKEFUN_OUTPUT_DIR` to an empty directory and run `node main.ts`. The official MIT-licensed make.fun export utilities write `game`, `screenshots` and `dossier.json`. The four JPEGs are direct browser captures of play. No dependencies need to be installed. For optional local HTTP preview use `node serve.ts`.

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/roserosie010820-pixel/misprint-spot-diff/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/roserosie010820-pixel/misprint-spot-diff/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
