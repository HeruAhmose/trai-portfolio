import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const contracts = [
  {
    file: "client/src/pages/MelaNation.tsx",
    forbidden: ["/media/tamerian/", "DNAHelix"],
    required: ["VesselNetworkVisual", "04 · Vessels · Mobility Sovereignty", "#1f66ad"],
  },
  {
    file: "client/src/pages/MeLaNiNa.tsx",
    forbidden: ["DNAHelix", "/media/tamerian/"],
    required: ["IdentityTextileVisual", "05 · Skin · Identity Sovereignty", "#d98758"],
  },
];

let failures = 0;

for (const contract of contracts) {
  const source = readFileSync(contract.file, "utf8");

  for (const token of contract.forbidden) {
    if (source.includes(token)) {
      console.error(`VISUAL_CONTRACT_FAIL ${contract.file}: forbidden ${JSON.stringify(token)}`);
      failures += 1;
    }
  }

  for (const token of contract.required) {
    if (!source.includes(token)) {
      console.error(`VISUAL_CONTRACT_FAIL ${contract.file}: missing ${JSON.stringify(token)}`);
      failures += 1;
    }
  }
}

// The original vector master has a 4K UHD artboard and exactly seven organ
// symbols. The hero uses the shared deployment-base helper, not an absolute
// root URL. Keep conceptual visual provenance and reduced-motion behavior.
const atlas = readFileSync("client/public/media/cinematic/sovereign-atlas.svg", "utf8");
const hero = readFileSync("client/src/pages/HomeSovereign.tsx", "utf8");
const organIds = [...atlas.matchAll(/id="organ-([1-7])"/g)].map(match => match[1]);
if (
  !atlas.includes('width="3840" height="2160" viewBox="0 0 3840 2160"') ||
  Buffer.byteLength(atlas, "utf8") > 65536 ||
  organIds.length !== 7 ||
  new Set(organIds).size !== 7 ||
  /<script\b|<foreignObject\b|\bhref\s*=/i.test(atlas) ||
  !hero.includes('asset("/media/cinematic/sovereign-atlas.svg")') ||
  !hero.includes("Not a measured or operational system diagram.") ||
  !hero.includes('style={{ y: reduceMotion ? 0 : heroParallax }}') ||
  !hero.includes('aria-label="Explore the seven organs"')
) {
  console.error("CINEMATIC_ATLAS_CONTRACT=FAIL");
  failures += 1;
} else {
  console.log("CINEMATIC_ATLAS_CONTRACT=PASS");
}

const city = readFileSync("client/public/media/cinematic/nu-ta-meri-canopy-city.svg", "utf8");
const cityPage = readFileSync("client/src/pages/NuTaMeri.tsx", "utf8");
const cityArtwork = readFileSync("client/public/media/cinematic/nu-ta-meri-blue-hour-r19.webp");
const cityArtworkSha = createHash("sha256").update(cityArtwork).digest("hex");
if (!city.includes('width="3840" height="2160"') ||
    Buffer.byteLength(city, "utf8") > 65536 ||
    /<script\b|<foreignObject\b|\bhref\s*=/i.test(city) ||
    cityArtwork.length !== 371394 ||
    cityArtwork.toString("ascii", 0, 4) !== "RIFF" ||
    cityArtwork.toString("ascii", 8, 12) !== "WEBP" ||
    cityArtworkSha !== "78e7ccc0b3487ce4c4076b970c3f468d9a89018b7a2dd99c725e1439839d77e4" ||
    !cityPage.includes('asset("/media/cinematic/nu-ta-meri-blue-hour-r19.webp")') ||
    !cityPage.includes("AI-generated architectural concept") ||
    !cityPage.includes("not photographic evidence of constructed infrastructure") ||
    !cityPage.includes("<CityField active={active} />")) {
  console.error("NU_TA_MERI_CONCEPT_ART_CONTRACT=FAIL");
  failures += 1;
} else {
  console.log("NU_TA_MERI_CONCEPT_ART_CONTRACT=PASS");
}

const fashionArtwork = readFileSync("client/public/media/cinematic/melanina-collection-concept-r19.webp");
const fashionPage = readFileSync("client/src/pages/MeLaNiNa.tsx", "utf8");
if (fashionArtwork.length !== 215924 ||
    fashionArtwork.toString("ascii", 0, 4) !== "RIFF" ||
    fashionArtwork.toString("ascii", 8, 12) !== "WEBP" ||
    createHash("sha256").update(fashionArtwork).digest("hex") !== "94e97cd1f3facb42a15499d1890b26076bef133c43fa236f22aed3d030792b59" ||
    !fashionPage.includes('asset("/media/cinematic/melanina-collection-concept-r19.webp")') ||
    !fashionPage.includes("AI-generated campaign concept") ||
    !fashionPage.includes("not photographs of actual models or manufactured garments") ||
    !fashionPage.includes("VIDEO.melanina.poster") ||
    !fashionPage.includes("PyramidMark") ||
    !fashionPage.includes("FashionStudy")) {
  console.error("MELANINA_CAMPAIGN_CONCEPT_CONTRACT=FAIL");
  failures += 1;
} else {
  console.log("MELANINA_CAMPAIGN_CONCEPT_CONTRACT=PASS");
}

const mobilityArtwork = readFileSync("client/public/media/cinematic/mela-nation-movement-r19.webp");
const mobilityPage = readFileSync("client/src/pages/MelaNation.tsx", "utf8");
if (mobilityArtwork.length !== 265450 ||
    mobilityArtwork.toString("ascii", 0, 4) !== "RIFF" ||
    mobilityArtwork.toString("ascii", 8, 12) !== "WEBP" ||
    createHash("sha256").update(mobilityArtwork).digest("hex") !== "750c3bd09909970273e9b4c192cfee234ceda7094a10570ec5dbc10a80bdce9e" ||
    !mobilityPage.includes('asset("/media/cinematic/mela-nation-movement-r19.webp")') ||
    !mobilityPage.includes("AI-generated logistics concept") ||
    !mobilityPage.includes("Not evidence of actual employees, facilities or operating fleet") ||
    !mobilityPage.includes("No current operations are represented") ||
    !mobilityPage.includes("<MobilityField active={active} />")) {
  console.error("MELA_NATION_MOBILITY_CONCEPT_CONTRACT=FAIL");
  failures += 1;
} else {
  console.log("MELA_NATION_MOBILITY_CONCEPT_CONTRACT=PASS");
}

if (failures > 0) {
  process.exit(1);
}

console.log("ORGANISM_VISUAL_CONTRACT=PASS");
