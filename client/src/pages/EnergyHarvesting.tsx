import { RouteOpening } from "@/components/route-openings/RouteOpening";
import { BlueprintChapter } from "@/components/BlueprintChapter";

// Public scientific evidence belongs beside, not inside, the proposed design.
const mechanisms = [
  {
    name: "Piezoelectric direction",
    description:
      "Mechanical stress is the proposed input for quartz and tourmaline constituents. Their known piezoelectric behavior motivates the hypothesis, but does not establish the response of the integrated composite.",
    evidence: [
      ["Public quartz measurement", "d₁₁ = 2.315(25) pC/N"],
      ["Tourmaline literature", "Species- and chemistry-dependent response"],
      ["Integrated result", "Not measured"],
    ],
    references: [
      ["Toroń et al. · Measurement (2023), quartz measurement", "https://doi.org/10.1016/j.measurement.2022.112274"],
      ["Lu et al. · Electrical effect and influence factors of tourmaline", "https://doi.org/10.1002/9781119263722.ch10"],
    ],
  },
  {
    name: "Thermoelectric direction",
    description:
      "A temperature gradient is the proposed input for an integrated conversion pathway. The material metric zT does not by itself establish actual device efficiency.",
    evidence: [
      ["Public scientific metric", "zT · dimensionless figure of merit"],
      ["Device comparison", "Not independently verified"],
      ["Integrated result", "Not measured"],
    ],
    references: [
      ["Relationship between thermoelectric figure of merit and energy conversion efficiency", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4500231/"],
    ],
  },
  {
    name: "Spin-Seebeck direction",
    description:
      "Magnetite is proposed as a magnetic constituent within a coupled thermal pathway. Published work on iron-oxide thin films illustrates why the effect must be evaluated in its own material and measurement context.",
    evidence: [
      ["Public related experiment", "Spin-Seebeck response in iron-oxide films"],
      ["Proposed composite role", "Magnetic constituent"],
      ["Integrated result", "Not measured"],
    ],
    references: [
      ["Chanda et al. · Spin Seebeck Effect in Iron Oxide Thin Films (2022)", "https://doi.org/10.1021/acsami.1c23284"],
    ],
  },
] as const;

const stages = [
  ["Input", "Calibrate the applied mechanical, thermal, or magnetic perturbation."],
  ["Coupling", "Test whether the proposed constituents respond together, using controls to isolate each pathway."],
  ["Readout", "Record the electrical or optical response against baseline and report uncertainty."],
  ["Verification", "Repeat the test and retain the raw measurements and specimen record."],
] as const;

export const EnergyHarvesting = () => (
  <article className="bg-[#0b1017] pb-12 text-[#e7edf1]">
    <BlueprintChapter
      index="03 · Matter · Research"
      title="Energy-Harvesting Research Directions"
      line="Start with the input. Prove the output."
      frame="tamerian"
      alt="A fictional layered specimen held on a brass microscope stage, with light striking its torn edge."
      focus="55% center"
      tone="matter"
      description="U.S. Provisional Application 63/934,269 describes three proposed conversion pathways. The visible layers in the film are a way to picture the question, not a tested sample. The published constituent studies below are evidence from other material systems, not results from an integrated TRAI device. Exact proposed design targets are not reproduced in this public overview."
      scene={{ id: "tamerian", label: "The cut edge" }}
      next={{ id: "aether", label: "Project Aether’s standing-wave study" }}
    >
      <p className="mt-4 text-sm font-semibold text-[#f2c78d]">Patent-application targets · not measured data. The published constituent studies below are separate evidence, not TRAI results.</p>
    </BlueprintChapter>
    <RouteOpening name="energy" />

    <div className="mx-auto w-[91%] max-w-[92rem]">
      <section className="py-12 md:py-20" aria-labelledby="conversion-paths">
        <p className="font-mono text-xs uppercase tracking-[.2em] text-[#f2c78d]">01 / Proposed inputs</p>
        <h2 id="conversion-paths" className="mt-4 mb-8 text-4xl text-[#fff2dc]">Three pathways, three distinct tests.</h2>
        <ol className="border-y border-[#8abbbb]/30">
          {mechanisms.map(({ name, description, evidence, references }, index) => (
            <li key={name} className="grid gap-4 border-b border-[#8abbbb]/25 py-7 last:border-b-0 md:grid-cols-[4rem_1fr_1fr] md:gap-8">
              <span className="font-mono text-sm text-[#f2c78d]" aria-hidden="true">0{index + 1}</span>
              <div>
                <h3 className="text-2xl text-[#fff2dc]">{name}</h3>
                <p className="mt-3 max-w-[52ch] leading-relaxed">{description}</p>
              </div>
              <div className="min-w-0">
                <dl className="divide-y divide-[#8abbbb]/20 text-sm" data-energy-evidence={index}>
                  {evidence.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[1.1fr_1fr] gap-3 py-2 first:pt-0">
                      <dt className="min-w-0 break-words text-[#bdcbcf]">{label}</dt>
                      <dd className="min-w-0 break-words text-[#b5f3ef]">{value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-3 border-t border-[#8abbbb]/20 pt-2" aria-label={name + " public scientific sources"}>
                  {references.map(([label, url]) => (
                    <li key={url}><a data-energy-reference className="inline-flex min-h-12 items-center break-words text-sm text-[#b5f3ef] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2" href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-[#8abbbb]/30 py-12 md:py-20" aria-labelledby="energy-gate">
        <p className="font-mono text-xs uppercase tracking-[.2em] text-[#f2c78d]">02 / Proposed device path</p>
        <h2 id="energy-gate" className="mt-4 text-4xl text-[#fff2dc]">The evidence gate</h2>
        <p className="mt-5 max-w-[68ch] leading-relaxed">
          The combined response is a research hypothesis. Exact owner-specific output targets and formulation parameters are not reproduced here, and integrated performance has not been measured. A defensible result requires a documented specimen, calibrated inputs, controls, uncertainty, raw data, and reproducible testing.
        </p>
        <ol className="mt-10 grid border-y border-[#8abbbb]/30 md:grid-cols-4">
          {stages.map(([stage, action], index) => (
            <li key={stage} className="border-b border-[#8abbbb]/25 py-6 last:border-b-0 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
              <p className="font-mono text-xs text-[#f2c78d]">0{index + 1}</p>
              <h3 className="mt-2 text-xl text-[#fff2dc]">{stage}</h3>
              <p className="mt-2 max-w-[40ch] text-sm leading-relaxed">{action}</p>
            </li>
          ))}
        </ol>
      </section>
      <nav aria-label="Continue the materials research" className="flex flex-wrap gap-x-8 gap-y-2 border-t border-[#8abbbb]/30 pt-5 text-[#b5f3ef]">
        <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={import.meta.env.BASE_URL + "materials/"}>Explore the composite proposal</a>
        <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={import.meta.env.BASE_URL + "research/"}>See the wider validation plan</a>
      </nav>
    </div>
  </article>
);
