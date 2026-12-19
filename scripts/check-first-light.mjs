// Run from the repo root with node scripts/check-first-light.mjs
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = name => readFileSync("client/public/studio/" + name);
const film = JSON.parse(read("first-light.json"));
const page = read("index.html").toString();
const embedded = (start, end) => JSON.parse(page.split(start)[1].split(end)[0]);
const edit = embedded("const edit=", ".map(([at,name,cut,title]");
assert.deepEqual(embedded("const book=", ",media=null;"), film.scenes);
const scenes = new Map(film.scenes.map(s => [s.id, s]));
assert.equal(scenes.size, 23);
assert.deepEqual(edit.slice(0, -1).map(x => x[1]),film.scenes.map(s=>s.name));
assert.equal(edit.at(-1)[1],"title");
for (let i=1;i<edit.length;i++) assert(edit[i][0]>edit[i-1][0]);
const worlds = new Set(film.scenes.map(s=>s.world));
assert.equal(film.scenes.filter(s=>s.world==="Mela Nation").length,3);
assert.equal(film.scenes.filter(s=>s.world==="Queen Califia").length,5);
// Route contracts intentionally distinguish an owning venture from a related venture.
const trai = new URL("https://heruahmose.github.io/trai-portfolio/");
const qc = "https://heruahmose.github.io/QueenCalifia-CyberAI/#";
const materials = "https://tamerian-materials.com/";
const melange = "https://heruahmose.github.io/blue-gold-daily/product.html";
const bridge = "https://techbridge-collective.org/about#crossing-title";
const expected = {
  aether: "research/", filament: materials + "#filament-study", tamerian: materials,
  engine: "research/#engine", helm: "research/#helm",
  melanina: "melanina/", silhouette: "melanina/#atelier-studies", fashion: "melanina/",
  nutameri: "nu-ta-meri/#meridian-arrival", city: "nu-ta-meri/#meridian-arrival",
  walk: "nu-ta-meri/#meridian-arrival", horizon: "nu-ta-meri/#meridian-arrival",
  bridge, melange, foundation: "peoples-foundation/",
  mobility: "mela-nation/#mobility", road: "mela-nation/#road", arrival: "mela-nation/#arrival",
  califia: qc+"califia", ridge: qc+"ridge", motion: qc+"motion", vow: qc+"vow", mirror: qc+"mirror",
};
const studyExpected = {
  tamerian: materials, helm: expected.helm, califia: qc+"mirror", bridge, melange,
  melanina: expected.silhouette, mobility: expected.mobility, nutameri: expected.nutameri,
};
function assertRoutes(rows, routes, label) {
  assert.deepEqual(rows.map(x => x.id).sort(), Object.keys(routes).sort(), label);
  for (const row of rows) {
    assert.equal(row.url, new URL(routes[row.id], trai).href, label+" / "+row.id);
  }
}
assertRoutes(film.scenes, expected, "First Light");
assert.equal(scenes.get("filament").cta, "Compare weave and cross-section");
assert.match(page, /el\('#visit'\)\.href=s\.url;el\('#visit'\)\.textContent=s\.cta/);

// The venture directory is distinct from the local scene index and cannot drift
// from already verified source routes.
const registry = JSON.parse(readFileSync("client/public/trai-ecosystem.json"));
const home = new Map(registry.properties.map(property => [property.id, property.url]));
const catalog = Object.fromEntries(
  [...page.matchAll(/<a data-venture="([^"]+)" href="([^"]+)"/g)]
    .map(([, id, href]) => [id, href])
);
assert.equal([...page.matchAll(/<a data-venture=/g)].length, 11);
assert.deepEqual(catalog, {
  trai: home.get("trai"),
  peoples: home.get("peoples"),
  califia: scenes.get("califia").url,
  tamerian: scenes.get("filament").url,
  techbridge: scenes.get("bridge").url,
  bluegold: scenes.get("melange").url,
  melanina: scenes.get("silhouette").url,
  mela: scenes.get("mobility").url,
  foundation: scenes.get("foundation").url,
  aether: scenes.get("aether").url,
  nutameri: scenes.get("nutameri").url,
});
assert.match(page, /id="visit-ventures" href="#ventures">Visit the ventures/);
assert.match(page, /id="worlds" aria-label="Choose a scene"/);
assert.match(page, /frameGo\.href=shot\?'#'\+shot\.id:'#cover'/);
assert.match(page, /frameVisit\.href=shot\?shot\.url:'#ventures'/);

for (const s of scenes.values()) {
  assert.equal(new URL(s.url).protocol,"https:");
  const data = read(s.name+"-uhd.webp");
  const codec=data.toString("ascii",12,16);
  assert(["VP8 ","VP8X"].includes(codec));
  const shape = codec==="VP8 " ? [data.readUInt16LE(26)&16383,data.readUInt16LE(28)&16383] :
    [data.readUIntLE(24,3)+1,data.readUIntLE(27,3)+1];
  assert.deepEqual(shape,[3840,2160],s.id);
  assert(read(s.name+".webp").length>0);
}
const studies=JSON.parse(read("studies.json"));
const studiesPage = read("studies.html").toString();
const inlineStudies = JSON.parse(studiesPage.split("const scenes=")[1].split(";\nconst media=null;")[0]);
// The manifest has additional provenance fields; compare every browser-visible field.
assert.deepEqual(inlineStudies, studies.scenes.map(({
  sourceSize, sourceSHA256, webSHA256, backdropSize, backdropSHA256, ...visible
}) => visible));
assertRoutes(studies.scenes, studyExpected, "Studies");
assert.match(studiesPage, /el\('#visit'\)\.href=s\.url;el\('#visit'\)\.textContent=s\.link/);
console.log("Venture route contracts passed for", film.scenes.length, "First Light and", studies.scenes.length, "Studies scenes");

assert.deepEqual(studies.sequences,JSON.parse(readFileSync("client/src/components/sourceStudies.json")));
for (const a of Object.values(studies.assets)) {
  for (const size of ["web","uhd"]) {
    assert.equal(createHash("sha256").update(read(a[size+"File"])).digest("hex"),a[size+"SHA256"],a[size+"File"]);
  }
}
console.log("First Light passed",scenes.size,"UHD scenes across",worlds.size,"subjects");
