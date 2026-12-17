import { SourceStudies } from "@/components/SourceStudies";
import { BlueprintChapter } from "@/components/BlueprintChapter";
import React from "react";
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
    "The phrase interrupts the pyramid as a graphic refusal: a first-collection statement carried through surface, placement, and scale.",
  ],
] as const;

function PyramidMark() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="absolute inset-[7%] rotate-45 border border-[#d6b66a]/20" />
      {[0, 1, 2, 3].map(i => (
        <motion.div
          key={i}
          className="absolute left-1/2 border border-[#d6b66a]/60 bg-black/70"
          style={{
            width: `${72 - i * 13}%`,
            height: `${24 - i * 2}%`,
            bottom: `${12 + i * 17}%`,
            clipPath: "polygon(50% 0,100% 100%,0 100%)",
            x: "-50%",
          }}
          animate={{ opacity: [0.38, 0.9, 0.38], y: [0, -3, 0] }}
          transition={{
            duration: 5 + i * 0.7,
            repeat: Infinity,
            delay: i * 0.25,
          }}
        />
      ))}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-[#d6b66a]"
          style={{
            left: `${14 + ((i * 17) % 72)}%`,
            top: `${18 + ((i * 23) % 65)}%`,
          }}
          animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.7, 1.25, 0.7] }}
          transition={{
            duration: 3 + i * 0.08,
            repeat: Infinity,
            delay: i * 0.11,
          }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-[3%] text-center text-[10px] uppercase tracking-[.42em] text-[#d6b66a]/60">
        Pyramid · molecule · prism
      </div>
    </div>
  );
}

export default function MeLaNiNa() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f3eee4] selection:bg-[#d6b66a] selection:text-black">
      <BlueprintChapter
        index="05 · Skin · Identity Sovereignty" title="MeLaNiNa"
        line="Pyramid No Scheme." frame="fashion" tone="identity" focus="65% center"
        alt="A model looks over their shoulder in a dark, geometrically seamed jacket inside a textile mill."
        description="Collection 001 takes the pyramid off the print and puts it into the cut. The film’s mill jacket uses facets of copper and indigo across the back; the everyday direction pairs that geometry with a relaxed workwear silhouette. Concept only. The collection remains in development."
        scene={{ id: "fashion", label: "The mill jacket" }}
        next={{ id: "mobility", label: "The Mela Nation pickup" }}
      />

      <section
        aria-labelledby="split-apex-study"
        className="mx-auto grid w-[88%] max-w-[92rem] items-center gap-10 border-y border-[#d6b66a]/25 py-12 md:grid-cols-[1.15fr_1fr] md:py-24"
      >
        <figure className="overflow-hidden bg-[#11151a]">
          <img
            data-interrupted-seam
            src={import.meta.env.BASE_URL + "media/melanina/interrupted-seam-1440.webp"}
            srcSet={[768, 1440, 3840].map(width => `${import.meta.env.BASE_URL}media/melanina/interrupted-seam-${width}.webp ${width}w`).join(", ")}
            sizes="(min-width: 1680px) 774px, (min-width: 768px) 47vw, 88vw"
            width={3840}
            height={2160}
            loading="lazy"
            decoding="async"
            alt="Macro render of a copper-toned panel between dark teal seams, with visible topstitching and an interrupted triangular brass pull."
            className="block h-auto w-full"
          />
          <figcaption className="px-5 py-4 text-xs leading-relaxed text-[#ddd2c0]">
            Interrupted Seam · Blender render from a native 3840 × 2160 master, not a photograph or a production sample.
            <a className="ml-2 inline-flex min-h-11 items-center text-[#efc398] underline underline-offset-4" href={import.meta.env.BASE_URL + "media/melanina/interrupted-seam-3840.webp"}>View full 4K render</a>
          </figcaption>
        </figure>
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-[#e9bd9b]">Collection 001 / Construction study</p>
          <h2 id="split-apex-study" className="mt-3 font-serif text-[clamp(2.4rem,5vw,5.2rem)] leading-[.95]">The split-apex jacket.</h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-[#e4d9ca]">
            The archive’s broken-pyramid prints and bold back panels become two offset seams, a stepped back vent and one teal stitch at the hinge. The close-up shows how a copper panel, teal seam edge and open brass triangle can carry that geometry without putting a graphic on the front.
          </p>
          <a className="mt-5 inline-flex min-h-12 items-center text-[#efc398] underline underline-offset-4" href={import.meta.env.BASE_URL + "studio/index.html#nutameri"}>
            Match cut: from the stepped vent to Nu Ta Meri’s terraces ↗
          </a>
          <details className="mt-4 border-t border-white/15 pt-2">
            <summary className="min-h-11 cursor-pointer py-3 text-sm text-[#efc398] underline underline-offset-4">View the back construction drawing</summary>
          <svg viewBox="0 0 480 340" role="img" aria-label="Concept sketch: two offset diagonal seams meet a stepped back vent on a relaxed jacket." className="mt-4 h-auto w-full max-w-md">
            <rect width="480" height="340" fill="#11151a" />
            <path d="M22 287H458M22 52H458M240 32V309" stroke="#334049" strokeDasharray="3 7" />
            <path d="M204 58Q240 72 276 58L326 83L389 233L355 250L322 182L324 292H155L157 182L124 250L90 233L153 83Z" fill="#282a29" stroke="#ded4bb" strokeWidth="2" />
            <path d="M155 102L229 167L324 103L325 143L229 200L156 142Z" fill="#70513e" stroke="#dfb78e" />
            <path d="M229 167L262 190L262 207L247 207L247 232L229 232V292" fill="none" stroke="#8ed6cd" strokeWidth="3" />
            <path d="M124 250L137 244M355 250L342 244M204 59Q240 87 276 59" fill="none" stroke="#c8bcaa" strokeWidth="2" />
            <path d="M264 206H410M285 132L353 70H442" fill="none" stroke="#c4b39a" strokeWidth="1" />
            <circle cx="264" cy="206" r="3" fill="#8ed6cd" />
            <circle cx="285" cy="132" r="3" fill="#dfb78e" />
          </svg>
          </details>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-white/10 bg-[#080706] py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_42%,rgba(214,182,106,.10),transparent_28%),radial-gradient(circle_at_22%_60%,rgba(217,135,88,.09),transparent_24%)]" />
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
              How much of a pyramid can you take away before its shape disappears? On black cloth, broken lines of gold, clay and teal carry the shape across a moving body. The archive shows the design process. The collection remains in development.
            </p>
            <div className="mt-9 border-l border-[#d6b66a]/30 pl-5 text-[10px] uppercase leading-6 tracking-[.2em] text-white/35">
              black ground · warm metal · clay · blush · teal · spectral
              interruption
            </div>
          </div>
          <figure
            data-melanina-collection-archive="true"
            className="relative overflow-hidden border border-[#d6b66a]/25 bg-black shadow-[0_28px_90px_rgba(0,0,0,.45)]"
          >
            <div className="relative aspect-[5/4] overflow-hidden bg-[#080706]">
              <img
                src={VIDEO.melanina.poster}
                alt="MeLaNiNa Collection 001 — Pyramid No Scheme source rendering"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(5,5,5,.82)_100%),radial-gradient(circle_at_50%_40%,transparent_0%,rgba(5,5,5,.14)_72%)]" />
              <div className="pointer-events-none absolute inset-0 opacity-[.22] mix-blend-screen">
                <PyramidMark />
              </div>
            </div>
            <figcaption className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 text-[9px] uppercase tracking-[.18em] text-white/42 sm:flex-row sm:items-center sm:justify-between">
              <span>{VIDEO.melanina.caption} · Collection source visual</span>
              <span className="text-[#d6b66a]/70">
                {PROVENANCE_LABEL[VIDEO.melanina.provenance]}
              </span>
            </figcaption>
          </figure>
        </div>

      <SourceStudies collection="melanina" />
      <a className="atelier-route" href={import.meta.env.BASE_URL+"mela-nation/"}>
        <img src={import.meta.env.BASE_URL+"studio/road.webp"} srcSet={import.meta.env.BASE_URL+"studio/road.webp 1672w, "+import.meta.env.BASE_URL+"studio/road-uhd.webp 3840w"} sizes="100vw" alt="" loading="lazy" />
        <span>From the atelier &nbsp; / &nbsp; Mela Nation</span>
        <strong>Follow the jacket ↗</strong>
      </a>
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
                className="text-[clamp(2.6rem,5vw,5rem)] leading-[.94]"
                style={{ fontFamily: '"Cormorant Garamond",serif' }}
              >
                Prestige begins with proportion, not decoration.
              </h2>
            </div>
            <p className="max-w-[680px] text-lg leading-8 text-white/48 lg:justify-self-end">
              Monumental rooms, museum light, tactile hemp, controlled geometry,
              and silhouettes that read before embellishment establish the house
              direction. The experience behaves like a private fashion-house
              study rather than a merchandise grid.
            </p>
          </div>
          <div id="atelier-studies" className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-4 lg:gap-6">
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
            <a href={import.meta.env.BASE_URL + "studio/index.html#silhouette"} className="ml-2 inline-block text-[#edb69e] underline underline-offset-4">Open the full gallery scene ↗</a>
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
            <p className="text-base leading-7 text-white/44">
              A fashion system, not a merch layer.
            </p>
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
