# Aurelia Vale — Open World Adventure

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/JaMorantGoat/aurelia-vale-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/JaMorantGoat/aurelia-vale-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)


## Run it

```sh
{run}
```

---

<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>

A complete, playable open-world game in **one static HTML file**. No build step,
no dependencies, no network requests, no external assets — every tree, roof,
wave and character is drawn live with Canvas 2D. Built as an entry for the
make.fun bounty **“Make the best open world game”**
(`best-open-world-game-20261224-0000`).

## Play

- **Simplest:** open `game/index.html` in any desktop browser. It works fully offline.
- **Or serve it:** `node serve.ts` (Node 22+), then visit the printed local address.

## The world

One hand-laid-out valley, 4200 × 3200 world units, with five distinct lands
joined by a real road network:

| Land | What is there |
| --- | --- |
| **Emberfall Town** | Clock tower, inn, market, bakery, stables, tiled fountain plaza, wandering townsfolk, your car |
| **Whisperwood Forest** | Hundreds of trees, the glowing Elder Tree, silver moon herbs |
| **Mirror Lake** | Animated water, sandy shores, a striped lighthouse with a rotating night beam |
| **Frostpeak Mountains** | Snow-capped peaks, pine slopes, a castle ruin, the Sky Shrine |
| **Amber Dunes** | Dune fields, cacti, palm-ringed Sunspill Oasis, trading post |

Plus golden farmlands, a turning windmill, farm plots, flower meadows,
street lamps that light at dusk, drifting cloud shadows, a full
**day–night cycle** and changing **weather** (clear, breezy, light rain,
golden haze).

## Story — a 7-quest chain

1. **A Hero Arrives** — speak with Mayor Mara by the fountain.
2. **The Lighthouse Parcel** — carry her parcel east to Keeper Finn.
3. **Silver Moon Herbs** — gather 6 glowing herbs in Whisperwood.
4. **The Herbalist's Cure** — return them to Herbalist Ivy.
5. **Across the Amber Dunes** — reach Sunspill Oasis (the car helps!).
6. **The Sky Shrine** — climb the Frostpeaks and ring the shrine bell.
7. **Legend of Aurelia Vale** — free roam: collect all 20 sun shards.

A golden dotted route, a beacon and star marker, a distance readout, and a
live **minimap** (terrain, roads, landmarks, quest route, car and player)
always show where to go. Eight named NPCs wander, greet you with dialogue,
and advance the story.

## Controls

| Input | Action |
| --- | --- |
| `W A S D` / Arrow keys | Walk — or drive when in the car |
| `Shift` | Sprint (drains stamina) |
| `E` | Talk · enter/exit the Ember Runabout · ring the bell · heal at the fountain |
| Mouse click | Set a blue waypoint |
| Mouse wheel | Zoom the camera |
| `M` | Enlarged map with landmark labels |
| `Q` | Quest journal |
| `H` | Help panel |
| `N` | Skip time of day |
| `X` | Clear waypoint |
| `R` | Wake up at the fountain after fainting |
| `Enter` / click | Start from the title screen |

## Systems

- **Health & stamina** HUD bars; desert heat and icy peaks drain health,
  the fountain and oasis restore it; fainting respawns you safely.
- **Driving:** acceleration, braking/reverse, speed-sensitive steering,
  off-road drag, slick roads in rain, headlights at night.
- **Collision** with buildings, trees, mountains, landmarks, the lake and
  the world edge, with axis-separated sliding.
- **Collectibles:** 20 sun shards and 6 quest moon herbs, both marked and counted.
- **Camera:** smooth follow with mouse-wheel zoom; the title screen keeps the
  living world, HUD, minimap and first quest visible behind the panel.

## Files

- `game/index.html` — the entire game (HTML + CSS + JS, zero external resources).
- `main.ts` — the make.fun hand-in program: copies `game/` and `screenshots/` to
  the output directory and writes `dossier.json` (kit starter, unchanged).
- `serve.ts` — dependency-free Node static server for playing locally.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.
- `screenshots/` — four real renders of the game (see `shots.json` for the
  `?shot=` scene each one was taken from).
- `LICENSE` — MIT.
- `REPORT.md` — local build & test report.

## License

MIT — see `LICENSE`.
