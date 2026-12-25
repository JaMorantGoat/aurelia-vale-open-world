# Build & Test Report — Aurelia Vale (open-world entry)

Local build only. Nothing was submitted, no repository was created, no account
was registered, and no packages were installed. No screenshot was generated
here; real-render screenshots are left to the coordinator.

## What was built

`game/index.html` (1,255 lines) is a complete offline open-world game,
**Aurelia Vale**, drawn entirely with Canvas 2D:

- **World:** 4200×3200 map with five regions — Emberfall Town (clock tower,
  inn, market, bakery, stables, fountain plaza), Whisperwood Forest (Elder
  Tree), Mirror Lake (animated water, lighthouse with rotating night beam),
  Frostpeak Mountains (snow peaks, castle ruin, Sky Shrine), Amber Dunes
  (cacti, Sunspill Oasis) — plus farmlands, a turning windmill and a road
  network joining everything.
- **First screen:** title panel over the living world; the hero (ringed,
  labelled “YOU”), Mayor Mara, the fountain, the red car, houses and the road
  are visible beside it, together with health/stamina HUD, shard/clock strip,
  minimap with quest route, quest tracker card and a controls pill.
- **Quests:** a 7-stage chain (mayor → lighthouse parcel → 6 moon herbs →
  herbalist → desert oasis → Sky Shrine bell → free-roam shard hunt) with a
  golden dotted route trail, beacon, distance readout and quest journal (`Q`).
- **Actors:** 8 named wandering NPCs with dialogue; drivable Ember Runabout
  (acceleration, brake/reverse, steering, off-road drag, rain-slick roads,
  headlights); sprinting with stamina; health with hazards/healing/fainting.
- **Systems:** collision (buildings, trees, mountains, lake, world edge),
  smooth camera follow + wheel zoom, click-to-set waypoint, enlarged map
  (`M`) with landmark labels, day–night cycle with lit lamps/windows,
  changing weather (clear/breezy/light rain/golden haze), 20 sun-shard
  collectibles, start screen and help panel (`H`).

`main.ts` is a dependency-free Node static server for `game/index.html`
(plain-JavaScript syntax in a `.ts` file, so type-stripping checks pass).
`README.md` documents play, world, quests and controls; `LICENSE` is the
full MIT text.

## Tests run (Node v24.22.1, local)

| Check | Result |
| --- | --- |
| Extract the single `<script>` block from `game/index.html`, `node --check` on it | OK |
| Parse the same script with `new Function(...)` | OK |
| Scan `index.html` for `http://`, `https://`, `src=`, `href=`, `url(`, `@import`, `fetch(`, `XMLHttpRequest`, `WebSocket` | No matches — zero external resources / network calls |
| Headless smoke run: execute the real game code in Node `vm` with a stub Canvas 2D context, render ~750 frames, send input (Enter to start, WASD walk, Shift sprint, `E` interact, `Q` journal, `M` map, `H` help, `N` time skip, mouse click waypoint) | OK, no exceptions, animation loop kept running |
| `node --experimental-strip-types --check main.ts` | OK |
| Run `node main.ts` (port 18099), request `/` | HTTP 200, 64,906 bytes before the final marker patch; served bytes byte-identical to `game/index.html` (`cmp` clean) at that size |
| Request `/health` | `{"game":"Aurelia Vale","ok":true,"offline":true}` |
| Request an unknown path | HTTP 404 |
| Grep the whole entry directory for `http://` / `https://` strings | No matches |

Note: the served-size check was run before a small final patch that made the
herb/shard quest markers point at the nearest collectible; the syntax,
external-reference and smoke tests were re-run after that patch and passed at
the final size below.

## File inventory

| File | Size |
| --- | --- |
| `game/index.html` | 64,906 bytes |
| `main.ts` | 1,968 bytes |
| `README.md` | 3,637 bytes |
| `LICENSE` | 1,082 bytes |
| `REPORT.md` | this file |

## Known limitations

- No real-browser pixel verification was done in this step (no browser binary
  in the environment, and screenshots are the coordinator's job). The stub-
  canvas smoke run proves the code executes and handles input, but not exact
  visual layout; first-frame composition was arranged by coordinates
  (hero/mayor/fountain/car placed right of the title panel, HUD shifted clear
  of it) and should be confirmed from the coordinator's screenshot.
- Top-down 2D presentation (no 3D), no audio, no save persistence, no touch
  controls — keyboard + mouse on desktop, per the brief.
- Collision is circle/rectangle based; NPCs wander on fixed loops around
  their homes and can visually brush props or the lakeshore.
- The quest route trail is a guiding curve, not road-following pathfinding.

## Addendum — screenshots & kit-spec check (2026-12-24)

This supersedes the "no screenshot / no browser" notes above.

Kit checked: `best-open-world-game-20261224-0000-kit` (`RULES.txt`, `kit.json`,
starter). Spec vs. entry:

- **Screenshots:** 3–4 PNG/JPEG in `screenshots/`, first by name is the cover,
  each ≤256 KiB, long side ≤1280, short side ≥480, real browser renders of the
  game's own code, never edited/composited. Now satisfied by four 1280×720
  JPEGs (below), captured headlessly from the local game via Chrome DevTools
  Protocol `Page.captureScreenshot` (JPEG quality 80, no post-processing).
- **`main.ts` / `vendor/makefun-game.ts`:** byte-identical to the kit starter
  (hand-in program copying `game/` + `screenshots/` and writing
  `dossier.json`); `serve.ts` is the local static server. Earlier text above
  calling `main.ts` the server was wrong and is corrected in `README.md`.
- **`shots.json`:** was missing; added, listing the `?shot=` scene per
  screenshot, as in the starter. The game now stages those scenes
  (`start` title, `drive` Amber Dunes in the car, `map` enlarged map at the
  oasis, `night` Mirror Lake lighthouse after dark) by placing actors, quest
  stage, clock and panels where ordinary play can put them; rendering is the
  normal game loop, with no screenshot-only drawing.
- Two real UI bugs found from the first captures and fixed: quest-card text
  overlapped its distance line, and enlarged-map landmark labels were oversized
  and clipped at the right edge.

| Screenshot | Scene | Size |
| --- | --- | --- |
| `screenshots/1-start.jpg` | Title over Emberfall Town, hero/mayor/car/minimap/quest | 138,543 bytes |
| `screenshots/2-drive.jpg` | Driving the Ember Runabout through the Amber Dunes to Sunspill Oasis | 126,528 bytes |
| `screenshots/3-map.jpg` | Enlarged map, oasis → Sky Shrine route | 77,470 bytes |
| `screenshots/4-night.jpg` | Night at Mirror Lake lighthouse, keeper, parked car | 70,703 bytes |

Verification after the fixes: extracted game script passes `node --check`;
no external references in `game/index.html`; `MAKEFUN_OUTPUT_DIR=<tmp> node
main.ts` exits 0 with no dossier refusals and writes a 621,155-byte
`dossier.json` (cap 1.5 MiB) beside copies of `game/` and all four screenshots.
`game/index.html` is now 66,490 bytes.

Submission note: the kit takes screenshots only from the repository —
`main.ts` copies `screenshots/` out of the entered commit (GitHub repo or
source bundle); there is no separate screenshot upload. The four JPEGs total
413,244 bytes of binary, so the entered commit must be pushed with real git
(or the source-bundle route), not a text-only snapshot push.
