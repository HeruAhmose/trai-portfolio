import { useId, useState } from "react";

const media = import.meta.env.BASE_URL + "media/melanina/";

const STUDIES = [
  {
    name: "Interrupted Seam",
    key: "interrupted-seam",
    sizes: [480, 768, 1152, 1440, 3840],
    w: 3840, h: 2160,
    label: "Construction",
    disclosure: "Native 3840 × 2160 Blender construction study · not a photograph or production sample",
    alt: "Copper textile panels and dark teal piping meet at visible topstitching and a broken triangular brass pull.",
    note: "Offset seams and the interrupted triangular detail carry the archive’s broken-pyramid motif into garment construction.",
    section: "split-apex-study",
  },
  {
    name: "Root & Seam",
    key: "archive-root-back",
    sizes: [640, 2048],
    w: 2048, h: 2048,
    label: "Back print",
    disclosure: "Original owner archive · 2048 × 2048 design mockup · not a manufactured sample",
    alt: "Original charcoal crewneck mockup with a branching tree, roots and central double helix on the back.",
    note: "The branching tree and double helix stand beside triangular sleeve artwork; preserve the actual source print rather than inventing a new motif.",
    section: "root-and-seam",
  },
  {
    name: "Angular crewneck",
    key: "archive-white-crew",
    sizes: [640, 2048],
    w: 2048, h: 2048,
    label: "Streetwear",
    disclosure: "Original owner archive · 2048 × 2048 design mockup · not a manufactured sample",
    alt: "Original white crewneck mockup with rust, gold and brown angular geometry across the chest.",
    note: "The light ground gives the geometric chest panel a distinct, direct expression within the streetwear archive.",
    section: "archive-white-crew",
  },
  {
    name: "One-shoulder dress",
    key: "edition-dress",
    sizes: [768, 1440, 2048],
    w: 2048, h: 2048,
    label: "Drape",
    disclosure: "Original owner archive · 2048 × 2048 design mockup · not a manufactured sample",
    alt: "One-shoulder dress design with dark pyramid geometry and fine earth-toned patterned panels.",
    note: "An asymmetric neckline and intersecting geometric panels make the silhouette and print a single design study.",
    section: "edition-dress",
  },
  {
    name: "Prism / Low",
    key: "archive-lowtops",
    sizes: [640, 2048],
    w: 2048, h: 2048,
    label: "Footwear",
    disclosure: "Original owner archive · 2048 × 2048 design mockup · not a manufactured sample",
    alt: "Original low-top sneaker design mockup with cream laces, teal toes and multicolor geometric panels.",
    note: "The same prism language shifts to a lower silhouette, where the toe and side panels frame the colored geometry.",
    section: "archive-lowtops",
  },
] as const;

export function MelaninaAtelierPortal() {
  const [active, setActive] = useState(0);
  const id = useId();
  const study = STUDIES[active];
  const full = media + study.key + "-" + study.w + ".webp";
  const route = import.meta.env.BASE_URL + "melanina/#" + study.section;
  return (
    <section data-atelier-portal aria-label="MeLaNiNa owner design and construction archive" className="min-w-0 w-full border border-[#d6b66a]/35 bg-[#14110e] text-[#f5eddf]">
      <div className="px-4 pt-4 sm:px-6 sm:pt-6">
        <p className="text-xs uppercase tracking-[.18em] text-[#e2bf7c]">Collection 001 · Pyramid No Scheme</p>
        <h3 className="mt-2 font-serif text-2xl sm:text-3xl">A language carried in cloth.</h3>
        <p className="mt-2 text-sm text-[#e0cbb2] leading-relaxed">An inversion of the Foundational Black American Mandate of Mistrust: keep the scrutiny, show the structure, remove the scheme.</p>
      </div>
      <figure className="mx-4 sm:mx-6 mt-4 border border-[#d6b66a]/25" data-atelier-image={active}>
        <div className={"w-full relative overflow-hidden flex justify-center items-center " + (active === 0 ? "bg-[#2d221b]" : "bg-[#f5f3f0]")}>
          <img key={study.key} src={media + study.key + "-" + study.sizes[0] + ".webp"} srcSet={study.sizes.map(w => media + study.key + "-" + w + ".webp " + w + "w").join(", ")} sizes="(max-width:1023px) 90vw, 52vw" width={study.w} height={study.h} alt={study.alt} loading="lazy" decoding="async" className={"block max-w-full object-contain " + (active === 0 ? "w-full h-auto aspect-video" : "max-h-[360px] w-auto h-auto")} />
        </div>
        <figcaption className="p-3 sm:p-4 text-sm leading-relaxed text-[#e0cbb2]">
          {study.disclosure}
          <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2">
            <a href={full} target="_blank" rel="noopener noreferrer" className="min-h-12 inline-flex items-center underline text-[#f3d7ac]">{active === 0 ? "View native 4K master" : "Inspect original design"} ↗</a>
            <a href={route} className="min-h-12 inline-flex items-center underline text-[#f3d7ac]">Continue to corresponding study ↗</a>
          </div>
        </figcaption>
      </figure>
      <div className="px-4 sm:px-6 pb-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-4" role="group" aria-label="Explore original MeLaNiNa design studies">
          {STUDIES.map((entry, index) => <button type="button" key={entry.key} data-atelier-choice={index} aria-controls={id + "-atelier-detail"} aria-pressed={active === index} onClick={() => setActive(index)} className={"min-h-12 text-sm px-2 py-2 text-left border rounded-sm focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#f3d7ac] " + (active === index ? "bg-[#e2bf7c] text-[#17120e] border-[#e2bf7c]" : "border-[#d6b66a]/40 text-[#f5eddf]")}><span className="block text-xs uppercase tracking-wide">{entry.label}</span><span className="block font-medium leading-snug">{entry.name}</span></button>)}
        </div>
        <div id={id + "-atelier-detail"} data-atelier-result={active} className="border-l-2 border-[#d6b66a] pl-3" aria-live="polite" aria-atomic="true">
          <p className="font-serif text-xl text-[#f3d7ac]">{study.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-[#e0cbb2]">{study.note}</p>
        </div>
      </div>
    </section>
  );
}
