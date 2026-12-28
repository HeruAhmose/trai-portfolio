const subjects = {
  ridge: "Mountain ridges at dusk",
  daybreak: "Sunrise colors above a forested ridge",
  study: "A reading room in natural light",
  access: "Hands at a laptop keyboard",
  stacks: "A library reading room",
  optic: "Microscope objective lenses",
  quartz: "Close view of quartz crystals",
  milling: "A milling tool cutting metal",
  systems: "Solar panels and wind turbines",
  sun: "Solar panels at sunset",
  saffron: "Saffron threads in a wooden spoon",
  loom: "A hand at a loom",
  weave: "Light across a gold textile",
  mobility: "Traffic at night in a long exposure",
  charlotte: "Charlotte, North Carolina, at night",
  board: "Detail of a computer motherboard",
  network: "Traffic moving through a city after dark",
  servers: "Cables inside server racks",
} as const;
const studies = {
  engine: [
    "03",
    "Tamerian Engine",
    "Two crystalline rings and a central crystal focal point above a dark linked-loop lattice, with an empty seat and a loose crystal on the workshop table.",
  ],
  tamerian: [
    "01",
    "Tamerian Materials",
    "A dark layered sample held on a brass microscope stage, its torn edge lit from the side.",
  ],
  helm: [
    "02",
    "Tamerian Helm",
    "The imagined Helm with green crystal points and a V-shaped brass rim on a workbench.",
  ],
  califia: [
    "03",
    "Queen Califia",
    "An operator reviews Queen Califia on a monitor.",
  ],
  bridge: [
    "04",
    "TechBridge",
    "An imagined library session with a woman using a laptop and a navigator seated beside her.",
  ],
  melange: [
    "05",
    "True Mélange Φ",
    "Blue and gold packaging concept beside an amber drink and saffron threads in window light.",
  ],
  melanina: [
    "06",
    "MeLaNiNa",
    "Three models in a folded clay wrap, an ivory column and a charcoal mantle in a sunlit stone gallery.",
  ],
  mobility: [
    "07",
    "Mela Nation",
    "A shopkeeper hands a parcel to a courier on a rain-darkened street beside a delivery truck.",
  ],
  nutameri: [
    "08",
    "Nu Ta Meri",
    "A pedestrian bridge follows the river past timber terraces and planted balconies in an imagined mountain city at dusk.",
  ],
} as const;
type Study = keyof typeof studies;
const openingArt: Partial<Record<Study, [string, string]>> = {
  califia: ["crown", "Queen Califia personified in gold against the glass of a server cabinet."],
  nutameri: ["meridian", "Waterfalls and a train viaduct below the glass pyramid in an imagined garden city."],
  melanina: ["couture", "A turning model opens the pleats of a copper gown."],
};
const edition =
  "https://heruahmose.github.io/trai-portfolio/studio/index.html#";
export function StudioPlate({
  id,
  lazy = false,
}: {
  id: Study;
  lazy?: boolean;
}) {
  const [number, title, description] = studies[id];
  const [file, alt] = openingArt[id] ?? [id, description];
  const native4k = id === "engine" || id === "tamerian";
  return (
    <a
      className="studio-plate"
      href={edition + id}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src={import.meta.env.BASE_URL + "studio/" + file + ".webp"}
        data-studio={id}
        srcSet={`${native4k ? import.meta.env.BASE_URL + "studio/" + file + "-960.webp 960w, " : ""}${import.meta.env.BASE_URL}studio/${file}.webp 1672w, ${import.meta.env.BASE_URL}studio/${file}-uhd.webp 3840w`}
        sizes="(min-width: 1024px) 55vw, 100vw"
        width={1672}
        height={941}
        loading={lazy ? "lazy" : "eager"}
        decoding="async"
        alt={alt}
      />
      <span className="studio-meta">
        <span>
          {number} / {title} · {native4k ? "Native 4K concept" : "AI concept"}
        </span>
        <b>View story ↗</b>
      </span>
    </a>
  );
}
type Plate = keyof typeof subjects;
type Props = {
  study?: Study;
  name: Plate;
  mode?: "still" | "backdrop";
  lazy?: boolean;
};

export function Photo({ name, study, mode = "still", lazy = false }: Props) {
  const root = import.meta.env.BASE_URL + "photography/";
  const file = (width: number) => root + name + "-" + width + ".webp";
  // Route still-photo references to their related study, or the full index.
  // A generic photo must never default to the unrelated Helm scene.
  const studyRoutes: Partial<Record<Plate, Study>> = {
    charlotte: "nutameri",
    milling: "tamerian",
  };
  const relatedStudy = studyRoutes[name];
  const designStudiesHref =
    import.meta.env.BASE_URL + "studio/studies.html" +
    (relatedStudy ? "#" + relatedStudy : "");
  return (
    <figure
      className={
        "editorial-photo photo-" + mode + (study ? " studio-reference" : "")
      }
    >
      {study && <StudioPlate id={study} lazy={lazy} />}
      <img
        data-photo={name}
        width={3840}
        height={2160}
        alt=""
        src={file(1920)}
        srcSet={[960, 1920, 3840].map(w => file(w) + " " + w + "w").join(", ")}
        sizes={
          study
            ? "74px"
            : mode === "backdrop"
              ? name === "ridge"
                ? "(max-width: 767px) 3000px, max(100vw, 178vh)"
                : "max(100vw, 178vh, 1100px)"
              : "100vw"
        }
        loading={lazy ? "lazy" : "eager"}
        fetchPriority={lazy ? "auto" : "high"}
        decoding="async"
      />
      <figcaption>
        {subjects[name]} ·{" "}
        <a
          href={root + "credits.html#" + name}
          target="_blank"
          rel="noopener noreferrer"
        >
          Photo credit
        </a>
        {" · "}
        <a
          href={root + "story.html#" + name}
          target="_blank"
          rel="noopener noreferrer"
        >
          4K story
        </a>
        {!study && mode === "still" && (
          <>
            {" · "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={designStudiesHref}
            >
              Design studies
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}
