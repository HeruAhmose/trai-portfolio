import { RouteOpening } from "@/components/route-openings/RouteOpening";
import { Photo, StudioPlate } from "@/components/Photo";
import { SovereignNebulaGL } from "@/components/SovereignNebulaGL";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";


const PHI_LAYERS = [
  {
    id: "Φ-1",
    name: "Red-Gold Core",
    color: "#c8502a",
    desc: "Saffron extract is an ingredient under consideration. Extract specifications are part of development, not a finished-beverage label.",
  },
  {
    id: "Φ-0",
    name: "Soma Matrix",
    color: "#6b8c3a",
    desc: "The concept uses hempseed oil and seed protein, not flower or leaf. That ingredient choice is not a batch test.",
  },
  {
    id: "Φ-2",
    name: "Spice Flame",
    color: "#c87a2a",
    desc: "Cinnamon, cardamom, ginger. Sensory ritual — warmth and flavor.",
  },
  {
    id: "Φ-3",
    name: "Mind Lattice",
    color: "#3a8c6b",
    desc: "Green tea and L-theanine are ingredients under consideration. Final serving composition is not established here.",
  },
  {
    id: "Φ-5",
    name: "Longevity Root",
    color: "#8c3a6b",
    desc: "Pomegranate, amla, turmeric, and black seed are portfolio concepts, not ingredients confirmed in Blue-Gold Daily.",
  },
  {
    id: "Φ-8",
    name: "Mito-Fungal Web",
    color: "#5a4a2a",
    desc: "Mushroom and fermented-ingredient concepts sit in separate research lanes; they are not presented as part of Blue-Gold Daily.",
  },
  {
    id: "Φ-13",
    name: "BioDelivery Shell",
    color: "#3a5a8c",
    desc: "Emulsion system for the Daily SKU. Hemp-CNC Pickering emulsion in development for advanced lanes.",
  },
  {
    id: "Blue Veil",
    name: "The Blue Veil",
    color: "#1a5a8c",
    desc: "Galdieria extract blue (21 CFR 73.167) — primary colorant. Butterfly pea flower (21 CFR 73.69) — secondary accent. Gardenia blue excluded (soy allergen, less stable).",
  },
  {
    id: "Φ-21",
    name: "Sovereignty Loop",
    color: "#d8aa43",
    desc: "Not an ingredient. The Sovereignty Covenant: a defined allocation architecture — charitable (Peoples Foundation), independent research-access, and commercial ecosystem reinvestment. To be implemented through written agreements once adopted.",
  },
];

const MILESTONES = [
  {
    months: "1–4",
    label:
      "Formulation lock and analytical method validation (saffron HPLC, caffeine, EGCG, ICP-MS, cannabinoids)",
  },
  {
    months: "2–5",
    label:
      "Regulatory counsel written opinion: beverage category, colorant use, hemp inputs, claims language, label copy",
  },
  {
    months: "2–4",
    label:
      'Trademark counsel on "Melange" — free preliminary knockout search at USPTO first',
  },
  {
    months: "1–2",
    label:
      "Confirm entity, trademark, and filing status separately for each organ; no shared approval or registration status is assumed",
  },
  {
    months: "1–2",
    label:
      "Co-packer outreach: Carolina Beverage Group (Mooresville NC, 704.799.2337) and Niche Beverage Company",
  },
  {
    months: "4–8",
    label:
      "Co-manufacturer qualification, NDA, development batch (bench → pilot 1,000–5,000 units)",
  },
  {
    months: "6–9",
    label: "Soft DTC launch via Shopify + Amazon; NC specialty retail outreach",
  },
  {
    months: "6–10",
    label: "Human pilot study IRB approval and ClinicalTrials.gov registration",
  },
  {
    months: "4–12",
    label:
      "Saffron agronomic pilot trial — Fibonacci spacing, ISO 3632 testing",
  },
  {
    months: "3–9",
    label:
      "Provisional patent filings: Pickering emulsion, Blue-Gold compositions, staged BioReactor process",
  },
];

export default function TrueMelangePhi() {
  const evidenceHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (window.location.hash !== "#melange-evidence") return;
    const frame = window.requestAnimationFrame(() => {
      const heading = evidenceHeading.current;
      if (!heading) return;
      // On direct entry the browser sees the fragment before React mounts it.
      if (document.activeElement === document.body) {
        heading.focus({ preventScroll: true });
      }
      heading.scrollIntoView({ behavior: "instant" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="min-h-screen bg-[#050709] text-[#f4f0e6]">
      {/* Hero */}
      <section className="studio-row photo-hero relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <SovereignNebulaGL variant="saffron" />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 70% 50%, rgba(200,80,42,0.12) 0%, transparent 70%)",
          }}
        />
        <Photo name="saffron" mode="backdrop" />
<div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-12 py-24">
          <motion.p
            className="text-xs tracking-[0.22em] uppercase text-[#d8aa43]/70 mb-4 font-sans"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            02 · Metabolism · Biological Sovereignty
          </motion.p>
          <motion.h1
            className="text-[clamp(3rem,7vw,6rem)] font-bold leading-[1.05] mb-6 max-w-[700px]"
            style={{ color: "#f4f0e6", WebkitTextFillColor: "#f4f0e6" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            True Mélange Φ
          </motion.h1>
          <motion.p
            className="text-xl text-[#f4f0e6]/60 max-w-[560px] leading-relaxed font-sans mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            True Mélange Φ is developing saffron and hempseed formulations.
            Blue-Gold Daily, its proposed first product, is a ready-to-drink saffron tea in bench development.
          </motion.p>
          <a
            href="https://heruahmose.github.io/blue-gold-daily/layers.html#main"
            className="mb-5 inline-flex min-h-11 max-w-full items-center rounded-sm text-sm font-medium text-[#e7c776] underline underline-offset-4 focus-visible:outline focus-visible:outline-offset-4"
          >
            Explore the Φ Layer System
          </a>
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {[
              "Bench development",
              "Proposed saffron tea",
              "No finished-product results shown",
            ].map(tag => (
              <span
                key={tag}
                className="text-xs font-sans text-[#d8aa43]/70 border border-[#d8aa43]/20 px-3 py-1.5"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
        <StudioPlate id="melange" />
      </section>

      <RouteOpening name="melange" />

      {/* The Φ Layer System */}
      <section className="py-24 bg-[#070b0f]">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.22em] uppercase text-[#d8aa43]/70 mb-3 font-sans">
              The Φ Layer System
            </p>
            <h2
              className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold mb-4"
              style={{ color: "#d8aa43", WebkitTextFillColor: "#d8aa43" }}
            >
              One architecture for story and science.
            </h2>
            <p className="text-[#f4f0e6]/50 font-sans max-w-2xl">
              The Fibonacci-indexed layers organize the development portfolio.
              They do not describe a tested composition or serve as an
              ingredient list for Blue-Gold Daily.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PHI_LAYERS.map((layer, i) => (
              <motion.div
                key={layer.id}
                className="p-5 border border-[#d8aa43]/10 hover:border-[#d8aa43]/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: layer.color }}
                  />
                  <span className="text-xs font-mono text-[#d8aa43]/60">
                    {layer.id}
                  </span>
                </div>
                <h3
                  className="font-bold text-[#f4f0e6] mb-2"
                  style={{ WebkitTextFillColor: "#f4f0e6" }}
                >
                  {layer.name}
                </h3>
                <p className="text-sm text-[#f4f0e6]/50 font-sans leading-relaxed">
                  {layer.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence Basis */}
      <section
        aria-labelledby="melange-evidence"
        className="py-24 max-w-[1380px] mx-auto px-6 lg:px-12"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="min-w-0">
            <p className="mb-4 font-sans text-xs uppercase tracking-[0.22em] text-[#d8aa43]/80">
              Evidence Basis
            </p>
            <h2
              id="melange-evidence"
              ref={evidenceHeading}
              tabIndex={-1}
              className="scroll-mt-28 mb-4 text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold"
              style={{ color: "#d8aa43", WebkitTextFillColor: "#d8aa43" }}
            >
              Ingredient research is not product evidence.
            </h2>
            <p className="mb-6 max-w-prose font-sans leading-relaxed text-[#f4f0e6]/80">
              Published studies inform what to investigate. They do not establish
              a health benefit for Blue-Gold Daily.
            </p>
            <dl className="divide-y divide-[#d8aa43]/20 border-y border-[#d8aa43]/20">
              <div className="grid gap-2 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-5">
                <dt className="font-sans text-sm font-semibold text-[#f4f0e6]">
                  Ingredient studies
                </dt>
                <dd className="m-0 font-sans text-sm leading-relaxed text-[#f4f0e6]/75">
                  Saffron and tea-related studies examined specific ingredients
                  or preparations, not the proposed finished beverage.
                </dd>
              </div>
              <div className="grid gap-2 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-5">
                <dt className="font-sans text-sm font-semibold text-[#f4f0e6]">
                  Hempseed inputs
                </dt>
                <dd className="m-0 font-sans text-sm leading-relaxed text-[#f4f0e6]/75">
                  The{" "}
                  <a
                    href="https://www.fda.gov/food/hfp-constituent-updates/fda-responds-three-gras-notices-hemp-seed-derived-ingredients-use-human-food"
                    className="text-[#e7c776] underline underline-offset-4 focus-visible:outline focus-visible:outline-offset-4"
                  >
                    FDA’s responses to three hempseed ingredient notices
                  </a>{" "}
                  concern their stated uses. They are not approval or a lab
                  result for Blue-Gold Daily.
                </dd>
              </div>
              <div className="grid gap-2 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-5">
                <dt className="font-sans text-sm font-semibold text-[#f4f0e6]">
                  Finished beverage
                </dt>
                <dd className="m-0 font-sans text-sm leading-relaxed text-[#f4f0e6]/75">
                  Still in bench development. This page presents no verified
                  batch result for CBD or THC, no finished-product health
                  results, and no final product label. Label language remains
                  pending counsel review.
                </dd>
              </div>
            </dl>
          </div>

          <figure className="self-start overflow-hidden border border-[#d8aa43]/25 bg-[#0d1117]">
            <img
              className="block w-full h-auto"
              src={import.meta.env.BASE_URL + "studio/melange.webp"}
              srcSet={`${import.meta.env.BASE_URL}studio/melange.webp 1672w, ${import.meta.env.BASE_URL}studio/melange-uhd.webp 3840w`}
              sizes="(max-width: 1023px) 90vw, 45vw"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
              alt="Blue-to-gold can concept beside amber tea and saffron threads."
            />
            <figcaption className="p-5 text-sm leading-relaxed text-[#f4f0e6]/80">
              Blue-Gold Daily packaging study. AI-generated concept artwork, not a photograph of a manufactured product or validated formulation.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 12–18 Month Milestones */}
      <section className="py-24 bg-[#070b0f]">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.22em] uppercase text-[#d8aa43]/70 mb-3 font-sans">
              12–18 Month Roadmap
            </p>
            <h2
              className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold"
              style={{ color: "#d8aa43", WebkitTextFillColor: "#d8aa43" }}
            >
              From bench to market.
            </h2>
          </motion.div>
          <div className="space-y-3 max-w-2xl">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={i}
                className="flex gap-6 items-start p-4 border border-[#d8aa43]/10 hover:border-[#d8aa43]/25 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="text-xs font-mono text-[#d8aa43]/60 w-16 flex-shrink-0 pt-0.5">
                  Mo. {m.months}
                </span>
                <p className="text-sm text-[#f4f0e6]/70 font-sans">{m.label}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-6 text-[#f4f0e6]/45">
            This is a forward-looking roadmap. Prospective co-manufacturers are
            outreach targets only; no manufacturing agreement is represented.
            Dates remain contingent on formulation, counsel, qualification,
            financing, and validation gates.
          </p>
        </div>
      </section>

      {/* IP Architecture */}
      <section className="py-24 max-w-[1380px] mx-auto px-6 lg:px-12">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-[0.22em] uppercase text-[#d8aa43]/70 mb-3 font-sans">
            IP Architecture
          </p>
          <h2
            className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold"
            style={{ color: "#d8aa43", WebkitTextFillColor: "#d8aa43" }}
          >
            Provisional filing targets.
          </h2>
          <p className="text-[#f4f0e6]/40 font-sans text-sm mt-2">
            Provisional filings in preparation — not yet filed.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
          {[
            "Hemp-CNC Pickering emulsion compositions for saffron lipid extracts",
            "Blue-Gold saffron-apocarotenoid beverage compositions using FDA-listed natural blue colorants",
            "Staged apocarotenoid biomanufacturing using Crocus sativus, Gardenia jasminoides, and Nyctanthes arbor-tristis genetic modules",
            "Circular fermentation of saffron residue, hemp seed cake, and pomegranate husk into postbiotic co-products",
            "Chronobiological dawn/midday/nocturne dosing architecture",
          ].map((ip, i) => (
            <motion.div
              key={i}
              className="p-4 border border-[#d8aa43]/10 text-sm text-[#f4f0e6]/60 font-sans"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              {ip}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#070b0f] text-center">
        <motion.div
          className="max-w-xl mx-auto px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-2xl font-bold mb-4"
            style={{ color: "#f4f0e6", WebkitTextFillColor: "#f4f0e6" }}
          >
            Partner or fund the platform.
          </h2>
          <p className="text-[#f4f0e6]/50 font-sans mb-8">
            Companion documents available on request: Blue-Gold Daily Production
            Packet v1.3, Scientific Strengthening Brief, and Tamerian Materials
            patent documentation (App 63/934,269).
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <a
              href="mailto:aitconsult22@gmail.com?subject=True%20Melange%20Phi%20Inquiry"
              className="inline-block px-8 py-3.5 font-sans font-bold text-sm tracking-[0.12em] uppercase text-[#050709]"
              style={{ background: "#d8aa43" }}
            >
              Contact Jon Peoples
            </a>
            <a
              href="https://calendly.com/aitconsult22/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3.5 font-sans font-bold text-sm tracking-[0.12em] uppercase text-[#d8aa43] border border-[#d8aa43]/40 hover:border-[#d8aa43] transition-colors"
            >
              Book a Call
            </a>
          </div>
          <p className="text-xs font-mono text-[#f4f0e6]/30">
            (216) 307-0174 · aitconsult22@gmail.com · Concord, NC
          </p>
        </motion.div>
      </section>
    </div>
  );
}
