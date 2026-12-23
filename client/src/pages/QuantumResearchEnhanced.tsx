import { InteractiveBlochSphere } from "@/components/InteractiveBlochSphere";

const base = import.meta.env.BASE_URL;
const phase = base + "media/quantum/phase-";

export default function QuantumResearchEnhanced() {
  return (
    <article className="bg-[#0b1019] text-[#e4eaf1]" aria-labelledby="quantum-title">
      <header className="mx-auto w-[91%] max-w-[95rem] border-b border-[#e9b879]/30 pt-14 pb-10 md:pt-24">
        <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#efbd83]">02 / The Living Blueprint / Research</p>
        <h1 id="quantum-title" className="mt-5 max-w-[16ch] font-serif text-[clamp(2.55rem,6.5vw,6.4rem)] leading-[.98] text-[#fff2db]">
          Quantum-Sensing Hypothesis
        </h1>
        <p className="mt-5 max-w-[66ch] text-base leading-relaxed md:text-lg">
          Phase can change a qubit’s readout probabilities. The research question is different: can the proposed quartz-based composite preserve enough coherence to support sensing at room temperature?
        </p>
        <p className="mt-5 text-sm font-semibold text-[#efbd83]">The room-temperature targets are unconfirmed for the integrated composite. No measured coherence data is shown. The phase curves are calculated, not measured.</p>
      </header>
      <figure className="mx-auto mt-7 w-[91%] max-w-[95rem]" aria-labelledby="phase-caption">
        <img
          src={phase + "1920.webp"}
          srcSet={`${phase}960.webp 960w, ${phase}1920.webp 1920w, ${phase}3840.webp 3840w`}
          sizes="(min-width: 1670px) 1520px, 91vw"
          width={3840}
          height={2160}
          alt="Two probability curves compare ideal and reduced-contrast single-qubit interference: the ideal curve falls to zero at phase pi, while the lower-contrast curve falls only to 0.225."
          fetchPriority="high"
          className="block h-auto w-full"
        />
        <figcaption id="phase-caption" className="border-y border-[#78cbc8]/30 py-4 text-sm leading-relaxed text-[#cfdae7]">
          Native UHD diagram · calculated one-qubit phase model, not a photograph, measurement, or Tamerian Circuit benchmark.
          <a className="ml-3 inline-flex min-h-11 items-center text-[#b6f0e7] underline underline-offset-4" href={phase + "3840.webp"}>View full 4K diagram</a>
        </figcaption>
      </figure>

      <div className="mx-auto w-[91%] max-w-[95rem]">
        <section aria-labelledby="phase-reading" className="grid gap-8 border-b border-[#78cbc8]/25 py-12 md:grid-cols-[1fr_1fr] md:py-20">
          <div>
            <p className="font-mono text-xs tracking-[.2em] text-[#efbd83]">01 / Read the plate</p>
            <h2 id="phase-reading" className="mt-4 font-serif text-4xl text-[#fff2db]">Phase changes the odds.</h2>
          </div>
          <div className="max-w-[65ch] space-y-4 leading-relaxed">
            <p>A Hadamard gate prepares the state, a relative phase φ shifts it, and a second Hadamard gate turns that phase difference into a change in readout probabilities.</p>
            <p><span className="font-mono text-[#b6f0e7]">P(0) = [1 + V cos(φ)] / 2.</span> With ideal visibility (V = 1), P(0) at φ = π is zero. With V = 0.55, it is 0.225. These curves describe the teaching model, not device performance.</p>
            <a className="inline-flex min-h-11 items-center text-[#b6f0e7] underline underline-offset-4" href="https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure">Background: IBM Quantum Learning’s phase-estimation lesson</a>
          </div>
        </section>

        <section aria-labelledby="proposal-record" className="grid gap-8 border-b border-[#78cbc8]/25 py-12 md:grid-cols-[1fr_1fr] md:py-20">
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-[.2em] text-[#efbd83]">02 / Proposal record</p>
            <h2 id="proposal-record" className="font-serif text-4xl text-[#fff2db]">What would have to be measured?</h2>
            <p className="max-w-[55ch] leading-relaxed">U.S. Provisional Application 63/934,269, filed December 11, 2025, describes a proposed sensing architecture. A provisional filing is not a grant or measured evidence.</p>
          </div>
          <dl className="divide-y divide-[#78cbc8]/25 border-y border-[#78cbc8]/25 leading-relaxed">
            <div className="py-4"><dt className="font-semibold text-[#efbd83]">Coherence target</dt><dd>Proposed room-temperature coherence objective; not demonstrated for the integrated composite. Numerical design targets are not reproduced in this public summary.</dd></div>
            <div className="py-4"><dt className="font-semibold text-[#efbd83]">Host and dopants (Claim 7)</dt><dd>Proposed quartz (SiO₂) host with Eu³⁺, Nd³⁺, Er³⁺, Yb³⁺, and Ce³⁺. Precise composition ranges are not reproduced in this public summary.</dd></div>
            <div className="py-4"><dt className="font-semibold text-[#efbd83]">Readout and integration</dt><dd>Proposed optical pumping and spin readout for magnetic field, temperature, and strain. The integrated design proposes a power source based on composite energy harvesting. Synthesis, optical characterization, and device-level tests remain open.</dd></div>
          </dl>
        </section>

        <section aria-labelledby="qubit-study" className="py-12 md:py-20">
          <p className="font-mono text-xs tracking-[.2em] text-[#efbd83]">03 / Interactive teaching model</p>
          <h2 id="qubit-study" className="mt-4 font-serif text-4xl text-[#fff2db]">Explore a single qubit</h2>
          <p className="mt-4 mb-8 max-w-[65ch] leading-relaxed">The Bloch sphere shows how an idealized qubit’s state changes. It does not model the proposed composite or measure a time constant.</p>
          <InteractiveBlochSphere />
        </section>
        <nav aria-label="Continue through The Living Blueprint" className="flex flex-wrap gap-x-9 gap-y-2 border-t border-[#78cbc8]/25 py-8">
          <a className="inline-flex min-h-11 items-center text-[#b6f0e7] underline underline-offset-4" href={base + "research/"}>Back to the research lab</a>
          <a className="inline-flex min-h-11 items-center text-[#b6f0e7] underline underline-offset-4" href={base + "studio/index.html#aether"}>See how the film introduces resonance</a>
        </nav>
      </div>
    </article>
  );
}
