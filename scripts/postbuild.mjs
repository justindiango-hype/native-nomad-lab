// After `next build`: place the page-not-found pages where Cloudflare Pages looks for them.
// Pages serves the nearest 404.html above a missing address, so /ar/... gets the Arabic page
// and everything else gets the English one.
import { copyFileSync, existsSync, writeFileSync } from "node:fs";

for (const [from, to] of [
  ["out/en/404/index.html", "out/en/404.html"],
  ["out/ar/404/index.html", "out/ar/404.html"],
  ["out/en/404/index.html", "out/404.html"],
]) {
  if (!existsSync(from)) throw new Error(`postbuild: ${from} is missing`);
  copyFileSync(from, to);
}

// GitHub Pages: serve the _next folder as is (no Jekyll processing)
writeFileSync("out/.nojekyll", "");
