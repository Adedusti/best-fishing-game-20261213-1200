# Dawn Pier Angler — make.fun entry

[![make.fun bounty](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Adedusti/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Adedusti/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

Entry for the make.fun bounty [Make the best fishing game](https://make.fun/bounty/best-fishing-game-20261213-1200).

**Dawn Pier Angler** is a complete fishing game in the browser: static files
under `game/`, no build step, no network. Open `game/index.html` in desktop
Chrome, or serve the folder with any static HTTP server.

From a lantern-lit pier at sunrise, hold to charge the cast and release to
throw the lure into the bay. Watch the bobber, strike the moment it dips,
then fight the fish on a tension line — hold to reel, ease off when it runs,
and land it before the line snaps. Eight species from Harbor Sprat to the
Old Kingfish are weighed, priced and counted in the creel; the day log shows
what the catch is worth against the day's coin target, and the pier shop
sells better bait, braided line, a swifter reel and a lucky brass charm
between days.

Played with keyboard and mouse: hold and release mouse or Space to cast,
click or Space to strike, hold to reel, B opens the shop, L the day log,
P pauses, M mutes.

`main.ts` at the root hands the game in: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with
`buildDossier` from `vendor/makefun-game.ts`.
