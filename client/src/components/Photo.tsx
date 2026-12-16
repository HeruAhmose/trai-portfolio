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
type Plate = keyof typeof subjects;
type Props = { name: Plate; mode?: "still" | "backdrop"; lazy?: boolean };

export function Photo({ name, mode = "still", lazy = false }: Props) {
  const root = import.meta.env.BASE_URL + "photography/";
  const file = (width: number) => root + name + "-" + width + ".webp";
  return (
    <figure className={"editorial-photo photo-" + mode}>
      <img
        data-photo={name}
        width={3840}
        height={2160}
        alt=""
        src={file(1920)}
        srcSet={[960, 1920, 3840].map(w => file(w) + " " + w + "w").join(", ")}
        sizes={
          mode === "backdrop"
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
      </figcaption>
    </figure>
  );
}
