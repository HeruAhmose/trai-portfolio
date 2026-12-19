// Public GitHub Pages discovery only. The allowlist is the workflow's
// materialized public pages plus the home and authored Living Blueprint Studio.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = file =>
  readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const canonical = "https://heruahmose.github.io/trai-portfolio/";
const manifest = JSON.parse(read("client/public/trai-organism-v5.json"));
assert.equal(
  manifest.worlds.find(world => world.id === "trai")?.url,
  canonical
);

const workflow = read(".github/workflows/deploy.yml");
const routeBlock = workflow.match(/SPA_ROUTES="([a-z\s-]+)"/)?.[1].trim();
assert.ok(routeBlock, "Could not find the public Pages route allowlist");
const routes = routeBlock.split(/\s+/);
assert.equal(
  new Set(routes).size,
  routes.length,
  "Duplicate public Pages route"
);

const app = read("client/src/App.tsx");
const appRoutes = new Set(
  Array.from(app.matchAll(/<Route\s+path="\/([a-z-]+)"/g), match => match[1])
);
for (const route of routes) {
  assert.ok(
    appRoutes.has(route),
    `No app route for materialized Pages path: ${route}`
  );
  assert.notEqual(route, "404", "A not-found page is not an indexed route");
}
assert.ok(
  routes.includes("patent-claims"),
  "The active patent route is absent"
);

const pages = ["", ...routes.map(route => `${route}/`), "studio/index.html"];
const expected = pages.map(page => new URL(page, canonical).href);
const xml = read("client/public/sitemap.xml");
const robots = read("client/public/robots.txt");
const found = Array.from(
  xml.matchAll(/^\s*<url><loc>([^<]+)<\/loc><\/url>\s*$/gm),
  match => match[1]
);
assert.equal(new Set(found).size, found.length, "Duplicate sitemap URL");
assert.equal(
  Array.from(xml.matchAll(/<loc\b/g)).length,
  found.length,
  "Unexpected sitemap location entry format"
);

assert.deepEqual(
  [...found].sort(),
  [...expected].sort(),
  "Unexpected public sitemap routes"
);
assert.match(
  xml,
  /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/
);
assert.equal(
  robots.match(/^Sitemap: .*$/gm)?.join("\n"),
  `Sitemap: ${new URL("sitemap.xml", canonical).href}`
);
assert.ok(
  existsSync(new URL("../client/public/studio/index.html", import.meta.url))
);
if (process.argv.includes("--sitemap-dist")) {
  assert.equal(read("dist/public/sitemap.xml"), xml, "Built sitemap differs");
  assert.equal(
    read("dist/public/robots.txt"),
    robots,
    "Built robots.txt differs"
  );
  for (const page of pages) {
    const entry = page.endsWith(".html") ? page : `${page}index.html`;
    assert.ok(
      existsSync(new URL(`../dist/public/${entry}`, import.meta.url)),
      `Sitemap points to an unmaterialized HTML route: ${entry}`
    );
  }
}
console.log(`TRAI_SITEMAP=PASS (${found.length} canonical Pages entries)`);
