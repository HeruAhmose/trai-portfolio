import { useState } from "react";

const constituents = [
  {
    name: "Hemp-derived carbon", code: "C", accent: "#e9b479",
    proposed: "A carbon matrix made from hemp would hold the other constituents and provide a candidate path for electrical conduction.",
    check: "Measure the matrix alone first. Compare specimens made under the same conditions before attributing an electrical response to a crystal.",
  },
  {
    name: "Quartz", code: "SiO₂", accent: "#9de6ed",
    proposed: "Quartz is a candidate piezoelectric phase: the proposal asks whether stress can produce a readable electrical response in the composite.",
    check: "Apply the same cyclic load to matched specimens with and without quartz. Control temperature and electrode contact.",
  },
  {
    name: "Tourmaline", code: "TOURMALINE", accent: "#e6aadc",
    proposed: "Tourmaline is considered for both pressure- and temperature-linked responses. Those mechanisms should not be counted as interchangeable.",
    check: "Vary temperature and pressure separately, with an otherwise matching control, to separate the effects.",
  },
  {
    name: "Magnetite", code: "Fe₃O₄", accent: "#a3dd9b",
    proposed: "The proposed magnetite phase is the magnetic constituent. Its presence alone does not demonstrate a usable spin-related signal.",
    check: "Compare specimens with and without magnetite under the same thermal gradient and rule out ordinary thermal voltages.",
  },
] as const;

export function MaterialsConstituentPlate() {
  const [selected, setSelected] = useState(0);
  const item = constituents[selected];
  const fibers = Array.from({ length: 15 }, (_, i) => {
    const y = 95 + i * 13;
    return `M20 ${y} Q182 ${y - 94 + (i % 3) * 18} 364 ${y + 11} T700 ${y - 5}`;
  });
  return (
    <section aria-labelledby="material-plate-title" className="overflow-hidden border border-[#a07a54]/40 bg-[#101518]">
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        <figure className="m-0 min-w-0 bg-[#090f12]">
          <svg viewBox="0 0 720 390" role="img" aria-labelledby="plate-image-title plate-image-limit" className="block h-auto w-full">
            <title id="plate-image-title">Schematic close-up: {item.name} highlighted</title>
            <desc id="plate-image-limit">Illustrative fiber curves and mineral forms. Geometry, sizes, and distribution do not describe an actual specimen.</desc>
            <defs>
              <radialGradient id="materials-field-glow">
                <stop stopColor="#223436" />
                <stop offset="1" stopColor="#090f12" />
              </radialGradient>
              <pattern id="materials-field-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M30 0H0V30" fill="none" stroke="#b2d1c8" strokeOpacity=".11" />
              </pattern>
            </defs>
            <rect width="720" height="390" fill="url(#materials-field-glow)" />
            <rect x="20" y="20" width="680" height="350" fill="url(#materials-field-grid)" />
            <g fill="none" stroke={constituents[0].accent} opacity={selected === 0 ? 0.89 : 0.24}>
              {fibers.map((d, i) => <path key={d} d={d} strokeWidth={i % 3 === 0 ? 3 : 1.1} />)}
            </g>
            {[{x:229,y:124,angle:-18},{x:389,y:210,angle:12},{x:518,y:100,angle:28}].map(({x,y,angle}, index) => (
              <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`} fill={constituents[index+1].accent} fillOpacity={selected === index + 1 ? .43 : .12} stroke={constituents[index+1].accent} strokeOpacity={selected === index+1 ? 1 : .46} strokeWidth="2">
                {index === 0 && <path d="M-40 5L-12 -49L22 -37L45 2L19 45L-20 38Z M-12 -49L9 5L45 2 M9 5L19 45 M-40 5L9 5" />}
                {index === 1 && <path d="M-57 17L-39 -21L31 -22L54 5L36 26L-40 37Z M-39 -21L-25 12L54 5 M-25 12L-40 37 M31 -22L16 9L36 26" />}
                {index === 2 && <path d="M-52 17L-35 -15L-9 13L-30 41Z M-11 -9L11 -43L42 -22L20 13Z M8 34L41 6L59 28L32 57Z" />}
              </g>
            ))}
            <path d="M39 343H681" stroke="#d1a679" strokeOpacity=".42" />
            <text x="40" y="330" fill={item.accent} fontSize="21" letterSpacing="2" fontFamily="monospace">{item.code} / SELECTED</text>
          </svg>
          <figcaption className="border-t border-[#a07a54]/30 px-5 py-3 text-sm text-[#e3d3bd]">
            Proposal schematic, not a micrograph. Shape, scale and distribution are illustrative.
          </figcaption>
        </figure>
        <div className="p-5 md:p-8">
          <p className="font-mono text-xs tracking-widest text-[#e9b479]">PROPOSED COMPOSITE / CONSTITUENT ATLAS</p>
          <h2 id="material-plate-title" className="mt-3 font-serif text-3xl leading-tight text-[#fff0d9]">What does each material do?</h2>
          <div role="group" aria-label="Highlight a constituent" className="mt-4 flex flex-wrap gap-x-4">
            {constituents.map((entry, i) => (
              <button key={entry.name} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)} className="min-h-11 border-b-2 border-transparent text-left text-sm text-[#f2e1c9] aria-pressed:border-[#e9b479] focus-visible:outline-2 focus-visible:outline-offset-2">{entry.name}</button>
            ))}
          </div>
          <dl aria-live="polite" className="mt-5 space-y-4 text-sm leading-relaxed text-[#f0e7d7]">
            <div><dt className="font-semibold" style={{ color: item.accent }}>Proposed role</dt><dd>{item.proposed}</dd></div>
            <div><dt className="font-semibold" style={{ color: item.accent }}>What to test</dt><dd>{item.check}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
