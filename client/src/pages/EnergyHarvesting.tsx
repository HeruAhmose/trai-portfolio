import { RouteOpening } from "@/components/route-openings/RouteOpening";
import { BlueprintChapter } from "@/components/BlueprintChapter";

const mechanisms = [
  {
    name: "Piezoelectric direction",
    description:
      "Mechanical stress is the proposed input for quartz and tourmaline constituents.",
    targets: [
      ["Application range", "50–500 μW/cm²"],
      ["Quartz d₃₃ reference", "~2.3 pC/N"],
      ["Tourmaline d₃₃ reference", "~5–10 pC/N"],
    ],
  },
  {
    name: "Thermoelectric direction",
    description:
      "A thermal gradient is the proposed input for an integrated conversion pathway.",
    targets: [
      ["Application ZT range", "1.0–2.5"],
      ["Application comparison (not independently verified)", "5–10× vs Bi₂Te₃"],
      ["Integrated result", "Not measured"],
    ],
  },
  {
    name: "Spin-Seebeck direction",
    description:
      "Magnetite is proposed as a magnetic constituent within a coupled thermal pathway.",
    targets: [
      ["Application enhancement", "+40–60%"],
      ["Magnetite fraction", "2–20 vol%"],
      ["Integrated result", "Not measured"],
    ],
  },
];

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
      description="U.S. Provisional Application 63/934,269 describes three proposed conversion pathways. The visible layers in the film are a way to picture the question, not a tested sample. The values below are application ranges or literature references, not results from an integrated TRAI device."
      scene={{ id: "tamerian", label: "The cut edge" }}
      next={{ id: "aether", label: "Project Aether’s standing-wave study" }}
    >
      <p className="mt-4 text-sm font-semibold text-[#f2c78d]">Patent-application targets · not measured data</p>
    </BlueprintChapter>
    <RouteOpening name="energy" />

    <div className="mx-auto w-[91%] max-w-[92rem]">
      <section className="py-12 md:py-20" aria-labelledby="conversion-paths">
        <p className="font-mono text-xs uppercase tracking-[.2em] text-[#f2c78d]">01 / Proposed inputs</p>
        <h2 id="conversion-paths" className="mt-4 mb-8 text-4xl text-[#fff2dc]">Three pathways, three distinct tests.</h2>
        <ol className="border-y border-[#8abbbb]/30">
          {mechanisms.map(({ name, description, targets }, index) => (
            <li key={name} className="grid gap-4 border-b border-[#8abbbb]/25 py-7 last:border-b-0 md:grid-cols-[4rem_1fr_1fr] md:gap-8">
              <span className="font-mono text-sm text-[#f2c78d]" aria-hidden="true">0{index + 1}</span>
              <div>
                <h3 className="text-2xl text-[#fff2dc]">{name}</h3>
                <p className="mt-3 max-w-[52ch] leading-relaxed">{description}</p>
              </div>
              <dl className="divide-y divide-[#8abbbb]/20 text-sm">
                {targets.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[1.45fr_1fr] gap-3 py-2 first:pt-0">
                    <dt className="text-[#bdcbcf]">{label}</dt>
                    <dd className="text-[#b5f3ef]">{value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-[#8abbbb]/30 py-12 md:py-20" aria-labelledby="energy-gate">
        <p className="font-mono text-xs uppercase tracking-[.2em] text-[#f2c78d]">02 / Proposed device path</p>
        <h2 id="energy-gate" className="mt-4 text-4xl text-[#fff2dc]">The evidence gate</h2>
        <p className="mt-5 max-w-[68ch] leading-relaxed">
          The application’s proposed combined output range is 80–800 μW/cm². That range and the constituent targets are not measured integrated performance. A defensible result requires a documented specimen, calibrated inputs, controls, uncertainty, raw data, and reproducible testing.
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
