import { AtelierOpening } from "@/components/VentureOpenings";
import { SourceStudies } from "@/components/SourceStudies";
import { MeLaNiNaSeamStudy } from "@/components/MeLaNiNaSeamStudy";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";
import "./MeLaNiNaEditorial.css";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { IdentityTextileVisual } from "@/components/OrganVisuals";
import { PROVENANCE_LABEL, VIDEO } from "@/lib/media";

const SKIN = "#d98758";
const GOLD = "#d6b66a";

const LOOKS = [
  {
    id: "01",
    name: "The Column",
    note: "Architectural tailoring",
    position: "51% 50%",
    alt: "Ivory tailored silhouette with a raised collar, sharply shaped waist and long vertical seams.",
    detail: "A narrow shoulder and a long seam make the waist the point of tension.",
    copy: "Long, controlled lines translate hemp into a formal silhouette: restrained shoulders, sculpted waist, deliberate negative space, and surface detail used as structure rather than ornament.",
  },
  {
    id: "02",
    name: "The Mantle",
    note: "Protective volume",
    position: "88% 50%",
    alt: "Charcoal mantle with a wide, folded shoulder and dense textured cloth falling in deep layers.",
    detail: "Broad shoulders carry the weight. The rest of the garment drops away.",
    copy: "A ceremonial outer layer treats clothing as interface and shelter. Volume concentrates at the shoulder and back while texture and restrained cultural geometry carry presence without visual noise.",
  },
  {
    id: "03",
    name: "The Fold",
    note: "Soft structure",
    position: "10% 50%",
    alt: "Earth-toned wrap with stepped pleats crossing one shoulder and opening into a soft drape.",
    detail: "Pleats fan out from the shoulder, then release into the skirt.",
    copy: "Pleat, wrap, and engineered drape soften the architecture without abandoning discipline. The material language stays tactile, adult, and formal rather than costume-like.",
  },
] as const;

const HOUSE = [
  [
    "HEMP",
    "Primary textile direction",
    "A durable natural-fiber foundation for elevated tailoring, woven texture, and lower-impact material development.",
  ],
  [
    "SURFACE",
    "Identity carried through craft",
    "Embroidery, restrained geometry, woven relief, and tonal contrast act as memory-bearing detail rather than decorative overlay.",
  ],
  [
    "FORM",
    "Silhouette before spectacle",
    "Proportion, drape, shoulder, waist, and negative space establish the house language before embellishment is introduced.",
  ],
  [
    "RETURN",
    "Value through the organism",
    "The venture architecture is designed around ethical production, community reinvestment, and wider participation in the value created.",
  ],
] as const;

const PYRAMID_LANGUAGE = [
  [
    "PYRAMID",
    "A recurring structural silhouette",
    "Stacked, fractured, inverted, and nested triangular forms establish the collection architecture.",
  ],
  [
    "MOLECULE",
    "Melanin rendered as visual system",
    "Molecular nodes and bonds move through the geometry as an identity motif rather than a scientific claim.",
  ],
  [
    "PRISM",
    "Color released from a dark ground",
    "Black, bronze, clay, blush, teal, and spectral accents break through controlled fields of ebony and warm metal.",
  ],
  [
    "NO SCHEME",
    "The declaration",
    "Keep the pyramid legible. Refuse the hidden scheme.",
  ],
] as const;

const fashionMedia = import.meta.env.BASE_URL + "media/melanina/";

const EDITION = [
  ["edition-jacket", "01 / Geometry", "Geometric jacket", "Jacket design with copper and slate geometry across a cream ground."],
  ["edition-dress", "02 / Drape", "One-shoulder dress", "One-shoulder dress design in earth tones with sculptural asymmetric draping."],
  ["edition-low", "03 / Pattern", "Patterned low-top", "Cream low-top sneakers with a dark layered geometric pattern."],
] as const;

const URBAN_ARCHIVE = [
  ["archive-root-back", "Root & Seam / Back", "Dark crewneck with a branching tree and double helix across the back.", 2048, 2048],
  ["archive-white-crew", "Angular crewneck", "White crewneck with a block of rust, gold and brown geometry on the chest.", 2048, 2048],
  ["archive-hoodie-print", "No Scheme / Surface study", "Coral and black pyramids repeat across the pattern between fragments of lettering.", 1312, 736],
  ["archive-lowtops", "Prism / Low", "Low-top sneakers with cream laces, teal toes and multicolor panels.", 2048, 2048],
  ["archive-hightops", "Spectrum / High", "Black high-tops with bands of yellow, red and teal over geometric fragments.", 2048, 2048],
] as const;

function EditionInspection() {
  const [active, setActive] = useState(0);
  const [overhead, setOverhead] = useState(false);
  const frame = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [key, number, title, alt] = EDITION[active];
  const hasAlternate = key === "edition-low";
  const fromAbove = hasAlternate && overhead;
  const viewKey = fromAbove ? "edition-low-overhead" : key;

  function show(index: number, button: HTMLButtonElement) {
    setOverhead(false);
    setActive(index);
    trigger.current = button;
    frame.current?.showModal();
  }

  function change(offset: number) {
    setOverhead(false);
    setActive(index => (index + offset + EDITION.length) % EDITION.length);
  }

  return (
    <>
      <div className="melanina-edition__plates">
        {EDITION.map(([key, number, title, alt], index) => (
          <figure key={key}>
            <button id={key} type="button" aria-haspopup="dialog" aria-controls="melanina-inspection"
              aria-label={`Inspect ${title}`} onClick={event => show(index, event.currentTarget)}>
              <img src={fashionMedia + key + "-768.webp"}
                srcSet={[768, 1440].map(w => fashionMedia + key + "-" + w + ".webp " + w + "w").join(", ")}
                sizes="(max-width: 679px) 88vw, (max-width: 1399px) 30vw, 490px"
                width={768} height={768} alt={alt}
                fetchPriority={index === 0 ? "high" : "auto"} decoding="async" />
              <span aria-hidden="true">Inspect</span>
            </button>
            <figcaption><span>{number}</span><strong>{title}</strong></figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={frame} id="melanina-inspection" className="melanina-inspection"
        aria-labelledby="melanina-inspection-title"
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            change(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="melanina-inspection__header">
          <div role="status"><p>{number} · Look {active + 1} of {EDITION.length}</p>
            <h2 id="melanina-inspection-title">{title}</h2>
          </div>
          <button type="button" onClick={() => frame.current?.close()}>Close</button>
        </div>
        {hasAlternate && (
          <div className="melanina-inspection__controls" role="group" aria-label="Patterned low-top archive angle">
            <button type="button" aria-pressed={!fromAbove} onClick={() => setOverhead(false)}>Three-quarter</button>
            <button type="button" aria-pressed={fromAbove} onClick={() => setOverhead(true)}>Overhead</button>
          </div>
        )}
        <img key={viewKey} src={fashionMedia + viewKey + "-1440.webp"}
          alt={fromAbove ? "Overhead archive mockup of the same patterned low-tops, showing the triangular toe artwork and cream laces." : alt}
          width={1440} height={1440} loading="lazy" decoding="async" />
        <div className="melanina-inspection__controls">
          <button type="button" onClick={() => change(-1)}>Previous look</button>
          <button type="button" onClick={() => change(1)}>Next look</button>
          <a href={fashionMedia + viewKey + "-2048.webp"} target="_blank" rel="noopener">Full source resolution</a>
        </div>
        <p>Archive design mockup · Not a manufactured sample</p>
        <a className="melanina-inspection__handoff" href={import.meta.env.BASE_URL + "mela-nation/#road"}>
          From garment to delivery: follow the Mela Nation road
        </a>
      </dialog>
    </>
  );
}

function StreetwearArchive() {
  const [selected, setSelected] = useState<number | null>(null);
  const frame = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const piece = selected === null ? null : URBAN_ARCHIVE[selected];

  function move(step: number) {
    setSelected(index => index === null ? null : (index + step + URBAN_ARCHIVE.length) % URBAN_ARCHIVE.length);
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {URBAN_ARCHIVE.map(([key, label, alt, sourceWidth, sourceHeight], index) => (
          <figure key={key} className="m-0 min-w-0 border border-[#d6b66a]/20">
            <button id={key} type="button" aria-haspopup="dialog" aria-controls="melanina-streetwear-inspection"
              aria-label={`Inspect ${label}`}
              className="group relative block w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d7ac]"
              onClick={event => {
                opener.current = event.currentTarget;
                setSelected(index);
                frame.current?.showModal();
              }}>
              <img src={fashionMedia + key + "-640.webp"} loading="lazy" decoding="async" alt={alt}
                className="block aspect-square w-full bg-[#ece6db] object-contain" />
              <span aria-hidden="true" className="absolute bottom-2 right-2 border border-[#b99161] bg-[#211811] px-2 py-1 text-[.65rem] uppercase tracking-wider text-[#fff0dc] group-hover:bg-[#f5d5a4] group-hover:text-[#20170d] group-focus-visible:bg-[#f5d5a4] group-focus-visible:text-[#20170d]">Inspect</span>
            </button>
            <figcaption className="px-3 pt-3 text-sm text-[#eee1cc]">
              <p>{label}</p>
              <a className="inline-flex min-h-11 items-center text-xs text-[#f3d7ac] underline underline-offset-4 focus-visible:outline focus-visible:outline-2"
                href={fashionMedia + key + "-" + sourceWidth + ".webp"} target="_blank" rel="noopener noreferrer"
                aria-label={`View ${label} at ${sourceWidth} by ${sourceHeight} pixels (opens in a new tab)`}>
                View full detail <span aria-hidden="true">↗</span>
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={frame} id="melanina-streetwear-inspection" className="melanina-inspection"
        aria-labelledby="melanina-streetwear-title"
        onClose={() => {
          setSelected(null);
          opener.current?.focus({ preventScroll: true });
        }}
        onKeyDown={event => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="melanina-inspection__header">
          <div role="status" aria-atomic="true">
            <p>Streetwear archive{selected === null ? "" : ` · ${selected + 1} of ${URBAN_ARCHIVE.length}`}</p>
            <h2 id="melanina-streetwear-title">{piece?.[1] ?? "Streetwear archive"}</h2>
          </div>
          <button type="button" onClick={() => frame.current?.close()}>Close</button>
        </div>
        {piece && (
          <>
            <img key={piece[0]} src={fashionMedia + piece[0] + "-" + piece[3] + ".webp"}
              alt={piece[2]} width={piece[3]} height={piece[4]} decoding="async" />
            <div className="melanina-inspection__controls">
              <button type="button" onClick={() => move(-1)}>Previous piece</button>
              <button type="button" onClick={() => move(1)}>Next piece</button>
              <a href={fashionMedia + piece[0] + "-" + piece[3] + ".webp"} target="_blank" rel="noopener noreferrer">
                Open full detail ↗
              </a>
            </div>
            <p>Original archive design · {piece[3]} × {piece[4]} · Not a manufactured sample</p>
          </>
        )}
      </dialog>
    </>
  );
}

export default function MeLaNiNa() {
  useArtworkFragment("atelier-studies");
  useArtworkFragment("pyramid-no-scheme");
  useArtworkFragment("root-and-seam");
  useArtworkFragment("streetwear-archive");
  useArtworkFragment("edition-dress");
  useArtworkFragment("archive-white-crew");
  useArtworkFragment("archive-lowtops");
  return (
    <div className="min-h-screen bg-[#050505] text-[#f3eee4] selection:bg-[#d6b66a] selection:text-black">
      <nav aria-label="Explore the collection" className="relative z-10 mx-auto flex w-[92%] max-w-[1500px] flex-wrap gap-x-5 gap-y-1 border-b border-[#d6b66a]/35 py-2 text-sm text-[#f3d7ac]">
        <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="#pyramid-no-scheme">Pyramid No Scheme</a>
        <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="#root-and-seam">Root &amp; Seam</a>
        <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="#streetwear-archive">Streetwear archive</a>
        <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="#atelier-studies">Three silhouettes</a>
        <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={import.meta.env.BASE_URL + "studio/index.html#fashion"}>Watch the Mill Jacket ↗</a>
      </nav>
      <section className="melanina-edition" aria-labelledby="blueprint-fashion">
        <header>
          <p>05 · Skin · Identity Sovereignty · Collection 001</p>
          <h1 id="blueprint-fashion">MeLaNiNa</h1>
          <p>Pyramid No Scheme.</p>
        </header>
        <EditionInspection />
        <p className="melanina-edition__disclosure">Original MeLaNiNa archive design mockups · Not manufactured samples</p>
      </section>

      <AtelierOpening />
      <MeLaNiNaSeamStudy />

      <section id="pyramid-no-scheme" tabIndex={-1} className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-[#080706] py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_42%,rgba(214,182,106,.10),transparent_28%),radial-gradient(circle_at_22%_60%,rgba(217,135,88,.09),transparent_24%)]" />
        <div className="relative mx-auto grid max-w-[1500px] gap-16 px-6 lg:grid-cols-[.82fr_1.18fr] lg:items-center lg:px-14">
          <div>
            <p
              className="mb-5 text-[10px] uppercase tracking-[.34em]"
              style={{ color: GOLD }}
            >
              Collection 001 · source archive
            </p>
            <h2
              className="text-[clamp(3.4rem,7vw,7.4rem)] leading-[.82]"
              style={{ fontFamily: '"Cormorant Garamond",serif' }}
            >
              Pyramid
              <br />
              <span className="text-white/35">No Scheme.</span>
            </h2>
            <p className="mt-8 max-w-[610px] text-lg leading-8 text-white/52">
              The pyramid is a shape, not a sales pitch. The name inverts the Foundational Black American Mandate of Mistrust: keep the scrutiny, show the structure, and remove the scheme.
            </p>
          </div>
          <section id="root-and-seam" aria-labelledby="root-and-seam-title" tabIndex={-1} className="m-0 scroll-mt-24 border border-[#d6b66a]/30 bg-[#13110d] p-6 md:p-9">
            <h3 id="root-and-seam-title" className="mb-3 font-serif text-3xl">Root &amp; Seam</h3>
            <figure className="m-0">
              <img src={fashionMedia + "root-and-seam-768.webp"}
                srcSet={[768, 1440, 3840].map(w => fashionMedia + "root-and-seam-" + w + ".webp " + w + "w").join(", ")}
                sizes="(min-width: 1024px) 52vw, 88vw" width={3840} height={2160} loading="lazy" decoding="async"
                alt="Design render of a charcoal crewneck with a tree rooted around a double helix."
                className="block h-auto w-full" />
              <figcaption className="mt-3 text-sm text-[#d7c8b4]">Design concept · 3840 × 2160 export; native render provenance unverified. Not a manufactured sample.</figcaption>
            </figure>
            <a className="inline-flex min-h-11 items-center text-[#f3d7ac] underline underline-offset-4" href={fashionMedia + "root-and-seam-3840.webp"}>View 4K concept export ↗</a>
            <figure className="m-0 mt-5 grid grid-cols-[minmax(76px,112px)_minmax(0,1fr)] items-center gap-4 border-t border-[#d6b66a]/25 pt-5">
              <a href={fashionMedia + "archive-root-back-2048.webp"} aria-label="Inspect original Root and Seam back design" className="block focus-visible:outline focus-visible:outline-[#f3d7ac]">
                <img src={fashionMedia + "archive-root-back-640.webp"} width={640} height={640} alt="Original Root and Seam archive mockup showing the branching tree and double helix design." loading="lazy" decoding="async" className="block h-auto w-full" />
              </a>
              <figcaption className="min-w-0">
                <p className="m-0 font-serif text-xl text-[#f3d7ac]">The original back design</p>
                <p className="mt-1 text-sm text-[#d7c8b4]">Owner archive · 2048 × 2048</p>
                <a href={fashionMedia + "archive-root-back-2048.webp"} className="inline-flex min-h-11 items-center text-sm text-[#f3d7ac] underline underline-offset-4">Inspect original artwork ↗</a>
              </figcaption>
            </figure>
          </section>
        </div>

      <section id="streetwear-archive" tabIndex={-1} aria-labelledby="melanina-urban-archive" className="mx-auto my-12 w-[92%] max-w-[1500px] scroll-mt-24">
        <h3 id="melanina-urban-archive" className="mb-5 font-serif text-3xl">Streetwear from the archive</h3>
        <StreetwearArchive />
        <p className="mt-4 text-sm text-[#d7c8b4]">Original archive design artwork and mockups, not product listings.</p>
        <details className="mt-5 border-y border-[#d6b66a]/20 py-3" data-melanina-collection-archive="true">
          <summary className="cursor-pointer text-[#f3d7ac]">Open the earlier collection visual</summary>
          <figure className="my-4 max-w-2xl">
            <img src={VIDEO.melanina.poster} alt="Earlier Pyramid No Scheme collection artwork." loading="lazy" className="block h-auto w-full" />
            <figcaption className="mt-2 text-sm text-[#d7c8b4]">{VIDEO.melanina.caption} · Collection source visual · {PROVENANCE_LABEL[VIDEO.melanina.provenance]}</figcaption>
          </figure>
        </details>
      </section>
      <SourceStudies collection="melanina" />
      <a className="atelier-route" href={import.meta.env.BASE_URL+"mela-nation/#road"}>
        <img src={import.meta.env.BASE_URL+"photography/mobility-960.webp"} srcSet={[960, 1920, 3840].map(width => import.meta.env.BASE_URL+"photography/mobility-"+width+".webp "+width+"w").join(", ")} sizes="100vw" alt="" loading="lazy" />
        <span>From the atelier &nbsp; / &nbsp; Mela Nation</span>
        <strong>Follow the jacket ↗</strong>
      </a>
      <div className="mx-auto flex w-[92%] max-w-[1500px] justify-end">
        <a className="inline-flex min-h-11 items-center text-xs text-[#e4d1ae] underline underline-offset-4 focus-visible:outline focus-visible:outline-2"
          href={import.meta.env.BASE_URL+"photography/credits.html#mobility"}>Road photograph credit ↗</a>
      </div>
        <div className="relative mx-auto mt-20 max-w-[1500px] px-6 lg:px-14">
          <div className="grid border-y border-white/10 md:grid-cols-4">
            {PYRAMID_LANGUAGE.map(([label, title, copy], i) => (
              <motion.article
                key={label}
                className="border-b border-white/10 p-6 md:border-b-0 md:border-r md:last:border-r-0"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <p className="mb-6 text-[9px] tracking-[.25em] text-[#d6b66a]/60">
                  0{i + 1}
                </p>
                <p
                  className="text-[10px] uppercase tracking-[.25em]"
                  style={{ color: SKIN }}
                >
                  {label}
                </p>
                <h3
                  className="mt-3 text-2xl"
                  style={{ fontFamily: '"Cormorant Garamond",serif' }}
                >
                  {title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-white/43">{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#080706] py-28">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-14">
          <div className="mb-14 grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p
                className="mb-4 text-[10px] uppercase tracking-[.3em]"
                style={{ color: SKIN }}
              >
                Atelier studies /// silhouette as memory
              </p>
              <h2
                id="atelier-studies" tabIndex={-1}
                className="scroll-mt-24 text-[clamp(2.6rem,5vw,5rem)] leading-[.94]"
                style={{ fontFamily: '"Cormorant Garamond",serif' }}
              >
                Prestige begins with proportion, not decoration.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-4 lg:gap-6">
            {LOOKS.map(look => (
              <article key={look.id} aria-labelledby={`atelier-look-${look.id}`} data-atelier-look={look.id}>
                <figure className="m-0">
                  <div className="aspect-[3/4] overflow-hidden bg-[#211810] sm:aspect-[3/5]">
                    <img
                      src={import.meta.env.BASE_URL + "studio/melanina.webp"}
                      srcSet={import.meta.env.BASE_URL + "studio/melanina.webp 1672w, " + import.meta.env.BASE_URL + "studio/melanina-uhd.webp 3840w"}
                      sizes="(min-width: 1536px) 1250px, 100vw"
                      width={1672}
                      height={941}
                      style={{ objectPosition: look.position }}
                      alt={look.alt}
                      loading="lazy"
                      decoding="async"
                      className="block h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-4 border-t border-[#d98758]/40 pt-4">
                    <p className="mb-2 text-xs uppercase tracking-[.17em] text-[#edb69e]">
                      {look.id} / {look.note}
                    </p>
                    <h3 id={`atelier-look-${look.id}`} className="text-[clamp(2rem,4vw,4rem)] leading-none" style={{ fontFamily: '"Cormorant Garamond",serif' }}>
                      {look.name}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#dfd3c7]">{look.detail}</p>
                    <details className="mt-4 text-sm leading-relaxed text-[#dfd3c7]">
                      <summary className="w-fit cursor-pointer underline decoration-[#d98758]/60 underline-offset-4">Construction notes</summary>
                      <p className="mt-2">{look.copy}</p>
                    </details>
                  </figcaption>
                </figure>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-[#dfd3c7]">
            Three crops from the original AI-assisted gallery concept. The cloth, lighting and silhouettes are design references, not photographs of produced garments. The UHD source is upscaled.
            <a href={import.meta.env.BASE_URL + "studio/index.html#silhouette"} className="ml-2 inline-block text-[#edb69e] underline underline-offset-4">Living Blueprint: the silhouettes ↗</a>
            <a href={import.meta.env.BASE_URL + "studio/index.html#melanina"} className="ml-2 inline-block text-[#edb69e] underline underline-offset-4">Living Blueprint: the turn ↗</a>
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 py-28">
        <div className="mx-auto grid max-w-[1500px] gap-14 px-6 lg:grid-cols-[.7fr_1.3fr] lg:px-14">
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[.3em] text-[#d6b66a]">
              House architecture
            </p>
            <h2
              className="mb-6 text-[clamp(2.8rem,5vw,4.8rem)] leading-[.95]"
              style={{ fontFamily: '"Cormorant Garamond",serif' }}
            >
              Fiber. Form. Identity. Return.
            </h2>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {HOUSE.map(([label, title, copy], i) => (
              <motion.div
                key={label}
                className="grid gap-5 py-8 md:grid-cols-[70px_1fr_1.4fr]"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="text-[9px] text-[#d6b66a]/55">0{i + 1}</div>
                <div>
                  <p
                    className="text-[9px] uppercase tracking-[.22em]"
                    style={{ color: SKIN }}
                  >
                    {label}
                  </p>
                  <h3
                    className="mt-2 text-2xl"
                    style={{ fontFamily: '"Cormorant Garamond",serif' }}
                  >
                    {title}
                  </h3>
                </div>
                <p className="text-base leading-7 text-white/47">{copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#090806] py-28">
        <div className="absolute inset-0 opacity-32">
          <IdentityTextileVisual />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#090806_0%,rgba(9,8,6,.94)_55%,rgba(9,8,6,.72)_100%)]" />
        <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-14">
          <div className="max-w-[780px]">
            <p
              className="mb-4 text-[10px] uppercase tracking-[.3em]"
              style={{ color: SKIN }}
            >
              The identity organ
            </p>
            <h2
              className="mb-7 text-[clamp(3rem,6vw,6rem)] leading-[.88]"
              style={{ fontFamily: '"Cormorant Garamond",serif' }}
            >
              The organism meets the world through its skin.
            </h2>
            <p className="mb-8 text-lg leading-8 text-white/52">
              MeLaNiNa remains in development. This page presents the house
              architecture, first-collection source language, and design
              direction derived from supplied brand materials; it does not imply
              currently available products.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:aitconsult22@gmail.com?subject=MeLaNiNa%20Partnership"
                className="border border-[#d6b66a] bg-[#d6b66a] px-7 py-3 text-[10px] font-bold uppercase tracking-[.18em] text-black"
              >
                Partnership inquiry
              </a>
              <Link
                href="/nu-ta-meri"
                className="border border-white/15 px-7 py-3 text-[10px] uppercase tracking-[.18em] text-white/60"
              >
                See the city context
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

