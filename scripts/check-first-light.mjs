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
for (const id of ["califia","ridge","motion","vow","mirror"]) {
  assert.equal(new URL(scenes.get(id).url).hash,"#"+id);
}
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
assert.deepEqual(studies.sequences,JSON.parse(readFileSync("client/src/components/sourceStudies.json")));
for (const a of Object.values(studies.assets)) {
  for (const size of ["web","uhd"]) {
    assert.equal(createHash("sha256").update(read(a[size+"File"])).digest("hex"),a[size+"SHA256"],a[size+"File"]);
  }
}
console.log("First Light passed",scenes.size,"UHD scenes across",worlds.size,"subjects");
