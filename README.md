# Moonlit Tackle — make.fun entry

[![make.fun bounty](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Adedusti/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Adedusti/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

Entry for the make.fun bounty [Make the best fishing game](https://make.fun/bounty/best-fishing-game-20261213-1200).

**Moonlit Tackle** is a complete fishing game in the browser: static files under
`game/`, no build step, no network. Open `game/index.html` in desktop Chrome, or
serve the folder with any static HTTP server.

Cast from a lantern-lit dock into a dusk lake, watch fish shadows circle your
bobber, strike when it dips, then fight the fish on a tension line — reel with
Space or the mouse, ease off when it runs, and land it before the line snaps.
Every catch is counted in the creel, weighed, priced and entered in the day
log; spend the coins at the tackle shop on better bait, a stronger line and a
luckier lantern, then fish the next day against a rising coin target.

Played with keyboard and mouse: mouse aims and casts, A/D or arrow keys walk
the dock, Space reels, L opens the log, B opens the shop, P pauses, M mutes.

`main.ts` at the root hands the game in: it copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-game.ts`.
