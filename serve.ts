// Aurelia Vale — entry point.
// Serves the static game in ./game with Node's built-in http module only.
// No dependencies, no build step. Run:  node serve.ts   (Node 22+ strips types;
// this file intentionally uses plain-JavaScript syntax so it also passes
// `node --experimental-strip-types --check serve.ts` style validation.)
// main.ts is the separate make.fun hand-in program, not a server.
// Then open the printed local address, or simply open game/index.html directly.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const indexPath = join(here, "game", "index.html");
const port = Number(process.env.PORT || 8080);

const server = createServer(async (req, res) => {
  const url = (req.url || "/").split("?")[0];
  if (url === "/" || url === "/index.html" || url === "/game" || url === "/game/") {
    try {
      const html = await readFile(indexPath);
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end(html);
    } catch {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("game/index.html not found next to serve.ts\n");
    }
    return;
  }
  if (url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ game: "Aurelia Vale", ok: true, offline: true }));
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found. Aurelia Vale is a single static page at /\n");
});

server.listen(port, () => {
  console.log("Aurelia Vale — open-world adventure");
  console.log("Serving game/index.html on localhost port " + port + " (path /)");
  console.log("Quest: help Mayor Mara, cross Mirror Lake and the Amber Dunes,");
  console.log("then ring the bell of the Sky Shrine. WASD move, E interact/drive.");
});
