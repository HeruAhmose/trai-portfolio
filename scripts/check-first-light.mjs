// Run from the repo root with node scripts/check-first-light.mjs.
// Also accepts --public=dist/public and --decode (requires FFmpeg).
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const supplied = args.find(arg => arg.startsWith("--public="));
assert(args.every(arg => arg === "--decode" || arg === supplied), "Unknown option");
const publicDir = supplied ? supplied.slice("--public=".length) : "client/public";
assert(publicDir, "Missing --public directory");
const decode = args.includes("--decode");
const read = name => {
  assert(typeof name === "string" && /^[a-z0-9-]+\.(?:html|json|webp)$/.test(name), "Invalid Studio asset filename");
  return readFileSync(join(publicDir, "studio", name));
};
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
const qc = "https://heruahmose.github.io/QueenCalifia-CyberAI/";
const qcClassroom = qc + "?classroom=1";
const materials = "https://tamerian-materials.com/";
const melange = "true-melange/#melange-evidence";
const bluegold = "https://heruahmose.github.io/blue-gold-daily/product.html";
const bridge = "https://techbridge-collective.org/about#crossing-title";
const expected = {
  aether: "research/#aether-resonance-lab", filament: materials + "#filament-study", tamerian: materials + "#tech",
  engine: "research/#engine", helm: "research/#helm",
  melanina: "melanina/#pyramid-no-scheme", silhouette: "melanina/#atelier-studies", fashion: "melanina/#atelier-studies",
  nutameri: "nu-ta-meri/#meridian-arrival", city: "nu-ta-meri/#meridian-arrival",
  walk: "nu-ta-meri/#meridian-arrival", horizon: "nu-ta-meri/#meridian-arrival",
  bridge, melange, foundation: "peoples-foundation/#community-return",
  mobility: "mela-nation/#mobility", road: "mela-nation/#road", arrival: "mela-nation/#arrival",
  califia: qc, ridge: qcClassroom, motion: qcClassroom, vow: qcClassroom, mirror: qcClassroom,
};
const studyExpected = {
  tamerian: expected.tamerian, helm: expected.helm, califia: qcClassroom, bridge, melange,
  melanina: expected.silhouette, mobility: expected.mobility, nutameri: expected.nutameri,
};
function assertRoutes(rows, routes, label) {
  assert.deepEqual(rows.map(x => x.id).sort(), Object.keys(routes).sort(), label);
  for (const row of rows) {
    assert.equal(row.url, new URL(routes[row.id], trai).href, label+" / "+row.id);
  }
}
assertRoutes(film.scenes, expected, "First Light");
assert.equal(scenes.get("califia").cta, "Meet Queen Califia");
for (const id of ["ridge", "motion", "vow", "mirror"]) assert.equal(scenes.get(id).cta, "Try the dispatch exercise");
assert.equal(scenes.get("melange").cta, "Read the product evidence");
assert.equal(scenes.get("filament").cta, "Compare weave and cross-section");
assert.match(page, /el\('#visit'\)\.href=s\.url;el\('#visit'\)\.textContent=s\.cta/);

// The venture directory is distinct from the local scene index and cannot drift
// from already verified source routes.
const registry = JSON.parse(readFileSync(join(publicDir, "trai-ecosystem.json")));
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
  bluegold,
  melanina: scenes.get("silhouette").url,
  mela: scenes.get("mobility").url,
  foundation: new URL("peoples-foundation/", trai).href,
  aether: scenes.get("aether").url,
  nutameri: scenes.get("nutameri").url,
});
assert.match(page, /id="visit-ventures" href="#ventures">Visit the ventures/);
assert.match(page, /id="worlds" aria-label="Choose a scene"/);
assert.match(page, /frameGo\.href=shot\?'#'\+shot\.id:'#cover'/);
assert.match(page, /isPrimarySceneLink\(event, link\)\) scenePick = link\.hash/);
assert.match(page, /frameGo\.onclick=event=>\{\s*if\(!isPrimarySceneLink\(event,frameGo\)\)return;/);
assert.match(page, /scenePick=frameGo\.hash/);
assert.match(page, /function isPrimarySceneLink\(event, link\) \{\s*return !event\.defaultPrevented && event\.button === 0 &&\s*!event\.ctrlKey && !event\.metaKey && !event\.shiftKey && !event\.altKey &&\s*\(!link\.target \|\| link\.target === "_self"\);\s*\}/);
assert.match(page, /frameVisit\.href=shot\?shot\.url:'#ventures'/);
assert.ok(page.includes("frameVisit.textContent=shot?(shot.world==='Queen Califia'?shot.cta:"));

for (const s of scenes.values()) assert.equal(new URL(s.url).protocol, "https:");

// Validate each responsive pair once, including scenes that also have a separate
// in-page responsive photograph. This proves the registered bytes, not camera
// or authoring resolution. --decode also exercises the actual bitstream.
const activeAssetNames = [...new Set(film.scenes.map(scene => scene.name))].sort();
// The source portrait remains a separately registered Design Studies archive.
const archivedStudyAssets = ["califia", "bridge", "harvest"];
const assetNames = [...activeAssetNames, ...archivedStudyAssets].sort();
assert(!activeAssetNames.includes("califia"));
assert(!activeAssetNames.includes("bridge"));
assert.equal(scenes.get("bridge").name,"bridge-mentor");
assert(!activeAssetNames.includes("harvest"));
assert.equal(scenes.get("foundation").name, "foundation-handoff");
assert.equal(scenes.get("mirror").name, "mirror");
assert.equal(scenes.get("mirror").text,
  "At 0.96, the analyst clears both checks. In approval mode, the last decision belongs to a person. This exercise ends before anyone acts. Outside, the driver still has a promise to keep.");
assert.deepEqual(Object.keys(film.assets).sort(), assetNames, "First Light active and archived asset coverage");
const isHash = value => typeof value === "string" && /^[0-9a-f]{64}$/.test(value);

function webpSize(data, label) {
  assert(data.length >= 30, label);
  assert.equal(data.toString("ascii", 0, 4), "RIFF", label);
  assert.equal(data.readUInt32LE(4) + 8, data.length, label);
  assert.equal(data.toString("ascii", 8, 12), "WEBP", label);
  const codec = data.toString("ascii", 12, 16);
  if (codec === "VP8X") return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
  if (codec === "VP8L") {
    assert.equal(data[20], 0x2f, label);
    const packed = data.readUInt32LE(21);
    return [(packed & 0x3fff) + 1, ((packed >>> 14) & 0x3fff) + 1];
  }
  assert.equal(codec, "VP8 ", label);
  assert.equal(data.readUIntLE(23, 3), 0x2a019d, label);
  return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
}
function verifyDecode(data, pixels, label) {
  const child = spawnSync("ffmpeg", [
    "-nostdin", "-v", "error", "-xerror", "-threads", "1", "-i", "pipe:0",
    "-map", "0:v:0", "-f", "framehash", "-",
  ], { input: data, encoding: "utf8", timeout: 15000 });
  assert.ifError(child.error);
  assert.equal(child.status, 0, `${label}: ${child.stderr}`);
  const outputLines = child.stdout.split(/\r?\n/);
  assert(outputLines.includes(`#dimensions 0: ${pixels[0]}x${pixels[1]}`), label);
  assert.equal(child.stdout.split("\n").filter(line => /^0,/.test(line)).length, 1, label);
}
for (const name of assetNames) {
  assert.match(name, /^[a-z][a-z0-9-]*$/);
  const row = film.assets[name];
  if (row.provenance?.status === "original-unverified") {
    assert.equal(row.sourcePixels, null, name);
    assert.equal(row.sourceSHA256, null, name);
    assert.match(row.provenance.introducedIn, /^https:\/\/github\.com\/HeruAhmose\/trai-portfolio\/pull\/\d+$/, name);
    assert.match(row.provenance.commit, /^https:\/\/github\.com\/HeruAhmose\/trai-portfolio\/commit\/[0-9a-f]{40}$/, name);
  } else {
    if (row.provenance?.status === "native-blender") {
      assert(["aether", "filament", "tamerian", "engine"].includes(name), name);
      assert.deepEqual(row.sourcePixels, [3840, 2160]);
      assert.equal(row.sourceSHA256, row.provenance.nativeMasterSHA256);
      assert(isHash(row.provenance.sceneSHA256), name);
      assert.equal(row.provenance.masterBitDepth, 16);
      const archive = row.provenance.archive;
      assert.deepEqual(archive.sourcePixels, [1672, 941]);
      assert.equal(archive.webFile, name + "-original.webp");
      assert.equal(archive.uhdFile, name + "-original-uhd.webp");
      for (const [kind, size] of [["web", archive.sourcePixels], ["uhd", archive.deliveryPixels]]) {
        const bytes = read(archive[kind + "File"]);
        assert.equal(createHash("sha256").update(bytes).digest("hex"), archive[kind + "SHA256"]);
        assert.deepEqual(webpSize(bytes, archive[kind + "File"]), size);
        if (decode) verifyDecode(bytes, size, archive[kind + "File"]);
      }
    }
    if (row.provenance?.status === "camera-derived-editorial") {
      assert.equal(name, "foundation-handoff");
      assert.deepEqual(row.sourcePixels, [6000,4000]);
      assert.equal(row.sourceSHA256,row.provenance.sourceSHA256);
      assert.equal(row.provenance.source,"https://www.pexels.com/photo/crop-ethnic-women-harvesting-vegetables-in-green-garden-5529760/");
      assert.equal(row.provenance.credit,"Zen Chung / Pexels 5529760");
      assert.equal(row.provenance.terms,"https://www.pexels.com/license/");
      assert.deepEqual(row.provenance.cropXYXY,[1500,1040,5980,3560]);
      assert.deepEqual(row.provenance.cropPixels,[4480,2520]);
      assert(row.provenance.cropPixels[0]>=row.deliveryPixels[0]&&row.provenance.cropPixels[1]>=row.deliveryPixels[1]);
      assert.equal(row.provenance.archiveAsset,"harvest");
      assert.match(row.provenance.role,/Not Foundation participants/);
      assert.deepEqual(film.assets.harvest.sourcePixels,[1672,941]);
      assert.equal(film.assets.harvest.webSHA256,"ccd0b1602b634623c3606e8b393f4f438e5f7b73f129ff49040c3aee9ace73a9");
      assert.equal(film.assets.harvest.uhdSHA256,"b24958cbd2564f1682c01b442759f9fc0ef3d120ee8b73a054cfb1d2cf81fdf2");
    }
    if (row.provenance?.status === "native-editorial-evidence") {
      assert.equal(name, "mirror");
      assert.deepEqual(row.sourcePixels, [3840, 2160]);
      assert.equal(row.sourceSHA256, row.provenance.nativeMasterSHA256);
      assert.equal(row.provenance.masterBitDepth, 8);
      assert(isHash(row.provenance.compositionSourceSHA256));
      assert.equal(row.provenance.archiveAsset, "califia");
      const {classroom, camera, mobile} = row.provenance;
      assert.equal(classroom.entry, qcClassroom);
      assert.match(classroom.sourceCommit, /^https:\/\/github\.com\/HeruAhmose\/QueenCalifia-CyberAI\/commit\/[a-f0-9]{40}$/);
      assert.equal(classroom.sourceFile, "sources/mirror-classroom.svg");
      assert.deepEqual(classroom.exportPixels, [3840, 2160]);
      assert(isHash(classroom.exportSHA256));
      assert.equal(classroom.role, "analyst");
      assert.equal(classroom.confidence, 0.96);
      assert.equal(classroom.prediction, "Send for human review");
      assert.equal(classroom.referencePolicy, "Send for human review");
      assert.equal(classroom.rule, "R7_CONTAINMENT_GATED");
      assert.equal(classroom.disposition, "A person still decides.");
      assert.equal(classroom.operationalRequests, 0);
      assert.equal(classroom.classification, "Synthetic exercise; no live action");
      const observed = readFileSync(join(publicDir, "studio", classroom.sourceFile));
      assert.equal(createHash("sha256").update(observed).digest("hex"), classroom.sourceSHA256);
      assert.match(observed.toString(), /viewBox="0 0 960 540"/);
      assert.doesNotMatch(observed.toString(), /<script\b|<foreignObject\b|<image\b|\bhref\s*=/i);
      assert.equal(camera.file, "../photography/access-3840.webp");
      const photoLedger=JSON.parse(readFileSync(join(publicDir, "photography", "sources.json")));
      assert.deepEqual(camera.sourcePixels, photoLedger.access.sourcePixels);
      assert.equal(camera.credit,photoLedger.access.credit);
      assert.equal(camera.source,photoLedger.access.source);
      assert.equal(camera.license,photoLedger.access.license);
      assert.equal(camera.sha256,photoLedger.access.delivery[3840].sha256);
      assert.equal(camera.creditURL,trai.href+"photography/credits.html#access");
      const photo=readFileSync(join(publicDir,"photography","access-3840.webp"));
      assert.equal(createHash("sha256").update(photo).digest("hex"),camera.sha256);
      assert.deepEqual(webpSize(photo,"mirror camera source"),[3840,2160]);
      assert.equal(mobile.sourceFile,"sources/mirror-mobile.svg");
      assert.deepEqual(mobile.sourcePixels,[3840,2880]);
      assert(isHash(mobile.nativeMasterSHA256));
      const reflow=readFileSync(join(publicDir,"studio",mobile.sourceFile));
      assert.equal(createHash("sha256").update(reflow).digest("hex"),mobile.sourceSHA256);
      assert.match(reflow.toString(), /width="3840" height="2880" viewBox="0 0 960 720"/);
      assert.doesNotMatch(reflow.toString(), /<script\b|<foreignObject\b|<image\b|\bhref\s*=/i);
      for (const phrase of ["LOCAL PREDICTION","REFERENCE POLICY","ANALYST · CONFIDENCE 0.96","Needs human review","Synthetic exercise · No live action","Even a match does not authorize remediation."]) {
        assert(observed.toString().includes(phrase), phrase);
        assert(reflow.toString().includes(phrase), phrase);
      }
      assert.deepEqual([mobile.preview.file,mobile.master.file],["mirror-mobile-960.webp","mirror-mobile-3840.webp"]);
      for (const [variant,pixels] of [[mobile.preview,[960,720]],[mobile.master,[3840,2880]]]) {
        assert.deepEqual(variant.pixels,pixels);
        const bytes=read(variant.file);
        assert.equal(createHash("sha256").update(bytes).digest("hex"),variant.sha256);
        assert.deepEqual(webpSize(bytes,variant.file),pixels);
        if(decode)verifyDecode(bytes,pixels,variant.file);
      }
    }
    if (row.provenance?.status === "native-camera-editorial") {
      assert.equal(name, "bridge-mentor");
      assert.deepEqual(row.sourcePixels,[3908,2606]);
      const {cropBox, source, credit, license, nativeMasterSHA256, archiveAsset, classification} = row.provenance;
      assert.deepEqual(cropBox,[2,180,3906,2376]);
      assert(cropBox[2]-cropBox[0]>=3840 && cropBox[3]-cropBox[1]>=2160);
      assert(cropBox[2]<=row.sourcePixels[0] && cropBox[3]<=row.sourcePixels[1]);
      assert.equal(source,"https://www.pexels.com/photo/young-ethnic-female-student-doing-assignment-with-tutor-in-university-5940706/");
      assert.equal(credit,"Kampus Production · Pexels 5940706");
      assert.equal(license,"https://www.pexels.com/license/");
      assert(isHash(nativeMasterSHA256));
      assert.equal(archiveAsset,"bridge");
      assert.match(classification,/not a TechBridge participant, pilot service or completion record/);
      assert.deepEqual(film.assets.bridge.sourcePixels,[1672,941]);
      assert.equal(film.assets.bridge.webSHA256,"7de640eb7276de300660bd9c0a2be8de3da6f1f778fe026d0ec6502f94e8fde4");
      assert.equal(film.assets.bridge.uhdSHA256,"3bca0c1edbd47facecf37d064d5188a7dfdaa4ae4108941d4ee0c3e8ced1fbf2");
    }
    if (row.provenance?.status === "native-vector") {
      assert(["ridge", "motion", "vow"].includes(name), name);
      assert.equal(row.provenance.sourceFile, "sources/policy-" + name + ".svg", name);
      const vector = readFileSync(join(publicDir, "studio", row.provenance.sourceFile));
      assert.equal(createHash("sha256").update(vector).digest("hex"), row.sourceSHA256, name);
      assert.match(vector.toString(), /width="3840" height="2160" viewBox="0 0 3840 2160"/, name);
      assert.doesNotMatch(vector.toString(), /<script\b|<foreignObject\b|<image\b|\bhref\s*=/i, name);
      assert.deepEqual(row.sourcePixels, [3840, 2160], name);
      assert(isHash(row.provenance.nativeMasterSHA256), name);
    }
    assert(isHash(row.sourceSHA256), name);
    assert(Array.isArray(row.sourcePixels) && row.sourcePixels.length === 2 &&
      row.sourcePixels.every(value => Number.isInteger(value) && value > 0), name);
  }
  if (["native-vector", "native-blender", "native-editorial-evidence", "native-camera-editorial", "camera-derived-editorial"].includes(row.provenance?.status)) {
    assert.equal(row.previewFile, name + "-960.webp", name);
    assert.deepEqual(row.previewPixels, [960, 540], name);
    assert(isHash(row.previewSHA256), name);
    const preview = read(row.previewFile);
    assert.equal(createHash("sha256").update(preview).digest("hex"), row.previewSHA256, name);
    assert.deepEqual(webpSize(preview, row.previewFile), row.previewPixels, name);
    if (decode) verifyDecode(preview, row.previewPixels, row.previewFile);
  } else {
    assert.equal(row.previewFile, undefined, name);
  }
  for (const [kind, suffix, size] of [
    ["web", ".webp", row.webPixels],
    ["uhd", "-uhd.webp", row.deliveryPixels],
  ]) {
    const file = name + suffix;
    assert.equal(row[kind + "File"], file, name);
    assert(isHash(row[kind + "SHA256"]), file);
    assert.deepEqual(size, kind === "web" ? [1672, 941] : [3840, 2160], file);
    const data = read(file);
    assert.deepEqual(webpSize(data, file), size, file);
    assert.equal(createHash("sha256").update(data).digest("hex"), row[kind + "SHA256"], file);
    if (decode) verifyDecode(data, size, file);
  }
}
assert.deepEqual(assetNames.filter(name => film.assets[name].provenance?.status === "native-vector"), ["motion", "ridge", "vow"]);
assert.match(page, /#view #still:is\(\[data-id=ridge\],\[data-id=motion\],\[data-id=vow\],\[data-id=aether\],\[data-id=filament\],\[data-id=tamerian\],\[data-id=engine\]\)\{object-fit:contain\}/);
console.log("First Light checked", assetNames.length * 2 + assetNames.filter(name=>film.assets[name].previewFile).length + 2, "WebP deliverables", decode ? "(full decode)" : "(exact bytes and dimensions)");
const studies=JSON.parse(read("studies.json"));
const studiesPage = read("studies.html").toString();
const inlineStudies = JSON.parse(studiesPage.split("const scenes=")[1].split(";\nconst media=null;")[0]);
// The manifest has additional provenance fields; compare every browser-visible field.
assert.deepEqual(inlineStudies, studies.scenes.map(({
  sourceSize, sourceSHA256, webSHA256, backdropSize, backdropSHA256, ...visible
}) => visible));
assertRoutes(studies.scenes, studyExpected, "Studies");
// The photo component's contextual study destinations must resolve to real
// study IDs, never a universal Helm scene. Preserve the full index fallback.
const photoComponent = readFileSync("client/src/components/Photo.tsx", "utf8");
const photoRouteBlock = photoComponent.match(/const studyRoutes: Partial<Record<Plate, Study>> = \{([\s\S]*?)\};/);
assert(photoRouteBlock, "Photo contextual study routes missing");
const photoRoutes = Object.fromEntries(Array.from(photoRouteBlock[1].matchAll(/(\w+): "(\w+)"/g), m => [m[1],m[2]]));
assert.deepEqual(photoRoutes, {charlotte: "nutameri", milling: "tamerian"});
for (const id of Object.values(photoRoutes)) assert(studies.scenes.some(scene => scene.id === id), id);
assert.match(photoComponent, /import\.meta\.env\.BASE_URL \+ "studio\/studies\.html" \+\s*\(relatedStudy \? "#" \+ relatedStudy : ""\)/);
assert.match(photoComponent, /href=\{designStudiesHref\}/);
assert.doesNotMatch(photoComponent, /href=\{edition \+ "helm"\}/);

assert.equal(studies.scenes.find(s => s.id === "califia").link, "Try the dispatch exercise");
assert.match(studiesPage, /el\('#visit'\)\.href=s\.url;el\('#visit'\)\.textContent=s\.link/);
console.log("Venture route contracts passed for", film.scenes.length, "First Light and", studies.scenes.length, "Studies scenes");

assert.deepEqual(studies.sequences,JSON.parse(readFileSync("client/src/components/sourceStudies.json")));
assert.deepEqual(studies.assets.aether, film.assets.aether);
assert.deepEqual(studies.assets.filament, film.assets.filament);
assert.deepEqual(studies.assets.tamerian, film.assets.tamerian);
assert.deepEqual(studies.assets.engine, film.assets.engine);
assert.deepEqual(studies.assets["foundation-handoff"], film.assets["foundation-handoff"]);
assert.deepEqual(studies.assets.harvest, film.assets.harvest);
assert.match(studies.sequences.foundation.text,/Editorial photograph, not a Foundation program/);
// Every scene now has source-aligned editorial guidance; preserve the policy
// replay and its separate evidence status rather than falling back to blanks.
assert(film.scenes.every(scene => typeof scene.text === "string" && scene.text.trim().length > 0));
assert.match(studies.sequences.melanina.text, /Foundational Black American Mandate of Mistrust/);
const engineObservatory = read("engine-materials.html").toString();
for (const phrase of [
  "Fibonacci quantum dots", "Flower of Life quantum wells", "Casimir caverns",
  "ZPE research / quantum ground-state energy", "Proprietary measurements",
  "visual-coach", "Pyrite", "BSCCO", "Central crystal focal point",
]) assert(engineObservatory.includes(phrase), "Engine observatory missing " + phrase);
assert.doesNotMatch(engineObservatory, /docs\.google\.com|drive\.google\.com/i);

const nativeBlenderNames=assetNames.filter(name=>film.assets[name].provenance?.status==="native-blender").sort();
assert.deepEqual(JSON.parse(page.split("const nativeBlender=new Set(")[1].split(");")[0]).sort(), nativeBlenderNames);
assert.deepEqual(JSON.parse(studiesPage.split("const nativeArtworkFiles=new Set(")[1].split(");")[0]).sort(), nativeBlenderNames.map(name=>name+"-uhd.webp"));
assert.match(studiesPage, /Native 4K ↓/);
assert.match(studiesPage, /id="original-art"/);
assert.match(studiesPage, /Native 4K optical artwork/);
assert.match(studiesPage, /index\.html#.*id/);
assert.match(studiesPage, /\(id===\x27tamerian\x27\?\x27engine\x27:id\)\+\x27-original\.webp\x27/);
for (const a of Object.values(studies.assets)) {
  for (const size of ["web","uhd"]) {
    assert.equal(createHash("sha256").update(read(a[size+"File"])).digest("hex"),a[size+"SHA256"],a[size+"File"]);
  }
}
// Recovered archive sources must agree across both editorial manifests. A
// 3840 × 2160 delivery file does not make the original 1672 × 941 image native.
for (const name of ["califia", "crown", "road", "arrival"]) {
  const first = film.assets[name];
  const study = studies.assets[name];
  assert.equal(first.provenance.status, "matching-archive-raster", name);
  assert.deepEqual(first.sourcePixels, [1672, 941], name);
  assert.equal(first.sourceSHA256, study.sourceSHA256, name);
}
assert.equal(activeAssetNames.filter(name =>
  film.assets[name].sourcePixels?.join("x") === "1672x941"
).length, 13);
assert.equal(film.assets.califia.sourcePixels.join("x"),"1672x941");
assert.match(page, /if\(isPolicy\|\|isNativeBlender\|\|isNativeEditorial\(s\)\|\|isNativeBridge\(s\)\|\|isCameraEditorial\(s\)\)\{download\.removeAttribute\('download'\);download\.target='_blank'/);
assert.match(page, /else\{download\.download='HeruAhmose-'\+s\.name\+'-UHD\.webp';download\.removeAttribute\('target'\)/);
// Native diagram previews remain separate from their full-resolution masters.
assert.match(page, /hasNativePreview\(s\)&&pixels<=960/);
assert.match(page, /fit==='contain'\?Math\.min\(box\.width,box\.height\*aspect\):Math\.max/);
assert.match(page, /if\(desired\.width<=activeArtwork\.width&&desired\.variant===activeArtwork\.variant\)return/);
assert.match(page, /artwork\(s,scenePixels\(s\),true\)/);
assert.match(page, /download\.textContent='Enlarged UHD ↓'/);
assert.match(page, /isNativeEditorial=s=>s\.name==="mirror"/);
assert.match(page, /"mirror-mobile-"\+width\+"\.webp"/);
assert.match(page, /desired\.variant===activeArtwork\.variant/);
const portraitEvidence = "[data-id=mirror],[data-id=ridge],[data-id=motion],[data-id=vow],[data-id=filament],[data-id=tamerian],[data-id=engine]";
assert(page.includes("#view:not(.clean):has(#still:is("+portraitEvidence+")){height:auto;min-height:100svh;grid-template-rows:auto auto auto auto;overflow:visible}"));
assert(page.includes("#view:not(.clean) #still:is("+portraitEvidence+"){position:relative;inset:auto;grid-row:2;display:block;width:90%;height:auto;aspect-ratio:16/9;"));
assert(page.includes("#view:not(.clean) #still[data-id=mirror]{aspect-ratio:4/3}"));
assert.match(page, /if\(item\.shot\?\.id==='mirror'&&matchMedia\('\(max-aspect-ratio:4\/5\)'\)\.matches\)/);
assert.match(page, /id="mirror-credit" href="\.\.\/photography\/credits\.html#access"/);
assert.match(page, /id="owner-dress-study" href="https:\/\/heruahmose\.github\.io\/trai-portfolio\/melanina\/#edition-dress" hidden>Compare the original one-shoulder/);
assert.match(page, /el\('#owner-dress-study'\)\.hidden=s\.id!==\x27melanina\x27/);
assert.match(scenes.get("melanina").text, /imagined couture study/);
assert.match(page, /id="mirror-archive" href="califia.webp"[^>]+>Original portrait · 1672 × 941/);
assert.match(page, /isCameraEditorial=s=>s\.name==="foundation-handoff"/);
assert.match(page, /id="foundation-archive" href="harvest.webp"[^>]+>Original concept · 1672 × 941/);
assert.match(studiesPage, /Camera-derived 4K ↓/);
console.log("First Light passed",scenes.size,"UHD scenes across",worlds.size,"subjects");

assert.match(page, /id="bridge-archive" href="bridge\.webp"[^>]+>Original concept · 1672 × 941/);
assert.match(page, /id="bridge-casebook" href="https:\/\/techbridge-collective\.org\/#scenario-0"/);
assert.match(page, /id="bridge-disclosure" hidden>Licensed illustrative tutoring photograph; not a TechBridge participant or service record/);
assert.match(page, /const isNativeBridge=s=>s\.name==="bridge-mentor"/);

// Crown’s companion is an offline replay, outside of the film timeline and its asset ledger.
const dispatch = read("dispatch-replay.html").toString();
const dispatchProvenance = JSON.parse(read("dispatch-provenance.json"));
assert.match(page, /id="crown-replay" href="dispatch-replay\.html" hidden>Replay the recorded greeting/);
assert.match(page, /el\('#crown-replay'\)\.hidden=s\.id!==\x27califia\x27/);
assert.match(dispatch, /href="index\.html#califia">← Return to A voice at dispatch/);
assert.equal(dispatch.match(/<blockquote>([^<]+)<\/blockquote>/)?.[1], scenes.get("califia").text.match(/^“([^”]+)”/)?.[1]);
assert.match(dispatch, /replay is silent and does not connect to QC/);
assert(dispatch.includes(dispatchProvenance.credit));
assert(dispatch.includes(dispatchProvenance.sourcePage));
assert(dispatch.includes(dispatchProvenance.licenseURL));
assert.match(dispatchProvenance.classification, /not Queen Califia hardware or evidence of operation/);
assert(isHash(dispatchProvenance.sourceSHA256) && isHash(dispatchProvenance.nativeMasterSHA256));
const [x0,y0,x1,y1] = dispatchProvenance.cropBoxLeftTopRightBottomExclusive;
assert(x0 >= 0 && y0 >= 0 && x1 <= dispatchProvenance.sourcePixels[0] && y1 <= dispatchProvenance.sourcePixels[1]);
assert.deepEqual([x1-x0,y1-y0],[3840,2160]);
const dispatchAssets = {"crown.webp":[1672,941],"dispatch-1280.webp":[1280,720],"dispatch-uhd.webp":[3840,2160]};
assert.deepEqual(Object.keys(dispatchProvenance.files).sort(), Object.keys(dispatchAssets).sort());
for (const [name,pixels] of Object.entries(dispatchAssets)) {
  const bytes = read(name), row = dispatchProvenance.files[name];
  assert.deepEqual(row.pixels,pixels);
  assert.deepEqual(webpSize(bytes,name),pixels);
  assert.equal(createHash("sha256").update(bytes).digest("hex"),row.sha256);
  if (decode) verifyDecode(bytes,pixels,name);
}
console.log("Crown replay: exact archival quote, scene routes and three image contracts passed");

// Walk Home's optional contextual photographic study preserves the exact original concept.
const walkRead = name => {
  assert(typeof name === "string" && /^[a-z0-9-]+\.(?:html|json|webp)$/.test(name), "Invalid Walk Home filename");
  return readFileSync(join(publicDir, "studio", "walk-home", name));
};
const walkStudy = walkRead("index.html").toString();
const walkProvenance = JSON.parse(walkRead("provenance.json"));
assert.match(page, /id="walk-home-study" href="walk-home\/" hidden>Study the architectural reference/);
assert.match(page, /el\('#walk-home-study'\)\.hidden=s\.id!==\x27walk\x27/);
assert.equal(scenes.get("walk").name,"nutameri");
assert.match(walkStudy, /reference photograph is unrelated to Nu Ta Meri/);
assert.match(walkStudy, /https:\/\/heruahmose\.github\.io\/trai-portfolio\/studio\/#walk/);
assert.match(walkStudy, /https:\/\/heruahmose\.github\.io\/trai-portfolio\/nu-ta-meri\/#meridian-arrival/);
assert(walkStudy.includes(walkProvenance.sourcePage) && walkStudy.includes(walkProvenance.licenseURL) && walkStudy.includes(walkProvenance.credit));
assert.match(walkProvenance.classification, /unrelated to Nu Ta Meri; not evidence of a constructed city/);
assert(isHash(walkProvenance.sourceSHA256));
const [wx0,wy0,wx1,wy1]=walkProvenance.cropBoxLeftTopRightBottomExclusive;
assert(wx0>=0 && wy0>=0 && wx1<=walkProvenance.sourcePixels[0] && wy1<=walkProvenance.sourcePixels[1]);
assert.deepEqual([wx1-wx0,wy1-wy0],[6000,3375]);
const walkAssets={"original-walk.webp":[1672,941],"walk-reference-768.webp":[768,432],"walk-reference-1440.webp":[1440,810],"walk-reference-uhd.webp":[3840,2160]};
assert.deepEqual(Object.keys(walkProvenance.files).sort(),Object.keys(walkAssets).sort());
assert.deepEqual(walkRead("original-walk.webp"),read("nutameri.webp"));
for(const [name,pixels] of Object.entries(walkAssets)){
  const bytes=walkRead(name),row=walkProvenance.files[name];
  assert.deepEqual(row.pixels,pixels);
  assert.deepEqual(webpSize(bytes,name),pixels);
  assert.equal(createHash("sha256").update(bytes).digest("hex"),row.sha256);
  if(decode) verifyDecode(bytes,pixels,name);
}
console.log("Walk Home companion: exact original, contextual provenance and four image contracts passed");
