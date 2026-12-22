import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const contracts = [
  {
    file: "client/src/pages/EnergyHarvesting.tsx",
    forbidden: ["d₃₃ =", "d33 =", "Integrated result\", \"Measured"],
    required: [
      "d₁₁ = 2.315(25) pC/N",
      "10.1016/j.measurement.2022.112274",
      "10.1002/9781119263722.ch10",
      "PMC4500231",
      "10.1021/acsami.1c23284",
      "Species- and chemistry-dependent response",
      "does not by itself establish actual device efficiency",
      "not TRAI results",
      "owner-specific output targets and formulation parameters are not reproduced here",
      "data-energy-reference",
    ],
  },
  {
    file: "client/src/pages/ResearchLab.tsx",
    forbidden: ["Integrated performance verified", "Research phase completed"],
    required: [
      "2026 preprint, not peer reviewed",
      "references support individual mechanisms, not integrated performance",
      "Exact owner-specific targets and design parameters are not reproduced",
      "No phase is represented as complete",
      "<AetherPlateLab />",
    ],
  },
  {
    file: "client/src/components/MaterialsConstituentPlate.tsx",
    forbidden: ["Math.random", "setInterval", "AMCVisualization"],
    required: ["hemp-carbon", "quartz", "tourmaline", "magnetite", "rare-earth", "No specimen dimensions, composition ratios, or component arrangement", "data-material-study-link", "not a Tamerian specimen", "quartz-3840.webp", "aria-pressed={selected === i}"],
  },

  {
    file: "client/src/components/FoundationReturnPath.tsx",
    forbidden: ["AMCVisualization", "Math.random", "setInterval"],
    required: ["data-foundation-choice", "aria-pressed={active === index}", "study-3840.webp", "foundation-entity", "foundation-purpose", "foundation-governance", "foundation-evidence", "not a Foundation facility or service record", "not an executed funds pathway"],
  },
  {
    file: "client/src/pages/PeoplesFoundation.tsx",
    forbidden: ["AMCVisualization"],
    required: ['useArtworkFragment("foundation-entity")', 'useArtworkFragment("foundation-purpose")', 'useArtworkFragment("foundation-governance")', 'useArtworkFragment("foundation-evidence")', "Tax-exempt status pending counsel confirmation", "No tax-exempt determination", "Not adopted or automatic"],
  },
  {
    file: "client/src/components/TechBridgeCasebookPath.tsx",
    forbidden: ["BlockchainVisualization", "Math.random", "fetch(", "setInterval"],
    required: ["data-techbridge-case", "data-techbridge-stage", "data-techbridge-result", "SPAN §5.4", "Final FAFSA submission has not been verified", "final application submission is not verified", "Concord, serving Cabarrus County", "access-3840.webp", '"#scenario-"'],
  },
  {
    file: "client/src/components/MelaninaAtelierPortal.tsx",
    forbidden: ["QuantumComputingViz", "Math.random"],
    required: ["interrupted-seam", "archive-root-back", "archive-white-crew", "edition-dress", "archive-lowtops", "not a manufactured sample", "Mandate of Mistrust", "aria-pressed={active === index}"],
  },
  {
    file: "client/src/pages/QueenCalifia.tsx",
    forbidden: ["NeuralNetworkViz", "QuantumComputingViz", "BlockchainVisualization", "Named for the first Black queen of California."],
    required: ["CalifiaEvidencePath", "core={activeCore}", "aria-pressed={activeCore === c.id}", "Named for the legendary queen of California."],
  },
  {
    file: "client/src/pages/HomeSovereign.tsx",
    forbidden: ["NeuralNetworkViz"],
    required: ["<CalifiaEvidencePath showPhoto />"],
  },
  {
    file: "client/src/components/OrganPortal.tsx",
    forbidden: ["NeuralNetworkViz", "QuantumComputingViz", "BlockchainVisualization", "AMCVisualization", "z-[200]"],
    required: ["viz: <CalifiaEvidencePath showPhoto />", "viz: <MelaninaAtelierPortal />", "viz: <TechBridgeCasebookPath />", "viz: <FoundationReturnPath />", "viz: <MaterialsConstituentPlate portal />", "z-[2147482600]", "overflow-visible", "const portalStill = reduceMotion"],
  },
  {
    file: "client/src/components/CalifiaEvidencePath.tsx",
    forbidden: ["Math.random", "setInterval", "trainingMetrics"],
    required: ["No model evaluation, live analysis", "data-califia-choice", "aria-pressed={active === i}", "board-3840.webp"],
  },
  {
    file: "client/src/pages/MelaNation.tsx",
    forbidden: ["/media/tamerian/", "DNAHelix"],
    required: ["VesselNetworkVisual", "04 · Vessels · Mobility Sovereignty", "#1f66ad"],
  },
  {
    file: "client/src/pages/MeLaNiNa.tsx",
    forbidden: ["DNAHelix", "/media/tamerian/"],
    required: ["IdentityTextileVisual", "05 · Skin · Identity Sovereignty", "#d98758", 'useArtworkFragment("edition-dress")', 'useArtworkFragment("archive-white-crew")', 'useArtworkFragment("archive-lowtops")'],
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

// Public evidence is distinct from unpublished design quantities. The one
// numeric constituent result below is sourced from the linked primary quartz
// article; do not use this guard to reproduce private targets or recipes.
const allowedPublicMeasurement = "2.315(25) pC/N";
const numericPhysicalParameter = /\d+(?:[.,]\d+)?(?:\(\d+\))?\s*(?:°\s*C|[µμ]m|nm|S\/m|mV|ns|pC\/N|[µμ]W\/cm)/giu;
for (const file of [
  "client/src/pages/EnergyHarvesting.tsx",
  "client/src/pages/ResearchLab.tsx",
]) {
  const source = readFileSync(file, "utf8").replaceAll(allowedPublicMeasurement, "PUBLIC_QUARTZ_MEASUREMENT");
  if ([...source.matchAll(numericPhysicalParameter)].length) {
    console.error(`PUBLIC_RESEARCH_PARAMETER_CONTRACT=FAIL ${file}: unexpected unit-bearing numeric display`);
    failures += 1;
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

// Full-resolution links must lead to the registered camera-derived masters.
const photoDir = "client/public/photography";
const photoSources = JSON.parse(readFileSync(`${photoDir}/sources.json`, "utf8"));
const photoCredits = readFileSync(`${photoDir}/credits.html`, "utf8");
for (const [name, record] of Object.entries(photoSources)) {
  const filename = `${name}-3840.webp`;
  const digest = createHash("sha256").update(readFileSync(`${photoDir}/${filename}`)).digest("hex");
  if (
    photoCredits.split(`href="${filename}"`).length !== 2 ||
    record.sourcePixels[0] < 3840 ||
    record.sourcePixels[1] < 2160 ||
    digest !== record.delivery[3840].sha256
  ) {
    console.error(`PHOTO_MASTER_CONTRACT=FAIL ${name}`);
    failures += 1;
  }
}

if (failures > 0) {
  process.exit(1);
}

console.log("ORGANISM_VISUAL_CONTRACT=PASS");
