import { useId, useState } from "react";

type Core = "cyber" | "identity" | "markets";

const STUDIES = {
  cyber: {
    heading: "Evidence before action",
    color: "#66d8ef",
    stages: [
      { title: "Unreviewed report", short: "Report", result: "Hold for review", description: "A report is a candidate record, not a conclusion. Its source, scope and relevance must be checked." },
      { title: "Reviewed evidence", short: "Review", result: "Ready for a decision", description: "A reviewed record may support a proposal. Evidence does not by itself give a system authority to act." },
      { title: "Human decision", short: "Decision", result: "Authority stays with people", description: "The accountable person decides whether an action is appropriate. The decision record captures who reviewed it and why." },
    ],
  },
  identity: {
    heading: "Identity is not permission",
    color: "#e2bf7c",
    stages: [
      { title: "Identity asserted", short: "Identity", result: "Assertion unverified", description: "A claimed identity is not a verified credential. Cultural identity and authentication evidence serve different purposes." },
      { title: "Credential reviewed", short: "Evidence", result: "Evidence is scoped", description: "A verified credential supports only the specific fact it establishes; other permissions still require independent review." },
      { title: "Permission considered", short: "Authority", result: "Limited, accountable permission", description: "Authority is a separate decision about who may do what. A credential is not unrestricted access." },
    ],
  },
  markets: {
    heading: "Evidence before commitment",
    color: "#a9dc83",
    stages: [
      { title: "Planning hypothesis", short: "Option", result: "Proposed, not committed", description: "A planning option can organize goals and assumptions. It is not a transaction, award or validated market result." },
      { title: "Evidence compared", short: "Compare", result: "Tradeoffs for review", description: "Comparable evidence can clarify costs, dependencies and uncertainties. Missing evidence remains unknown." },
      { title: "Decision recorded", short: "Decision", result: "Human approval remains separate", description: "The accountable person chooses whether to proceed. No investment, purchase or commitment is made by this study." },
    ],
  },
} as const;

const photo = import.meta.env.BASE_URL + "photography/";

export function CalifiaEvidencePath({ core = "cyber", showPhoto = false }: { core?: Core; showPhoto?: boolean }) {
  const [active, setActive] = useState(0);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const study = STUDIES[core];
  const stage = study.stages[active];

  return (
    <section data-califia-evidence={core} aria-label={study.heading} className="w-full min-w-0 border border-[#31566b] bg-[#08131c] text-[#e8f3f7]">
      {showPhoto && (
        <figure className="m-0">
          <div className="relative">
            <img src={photo + "board-960.webp"} srcSet={[960, 1920, 3840].map(w => photo + "board-" + w + ".webp " + w + "w").join(", ")} sizes="(max-width:1023px) 90vw, 55vw" width={3840} height={2160} loading="lazy" className="block w-full aspect-video object-cover" alt="A detailed black-and-white photograph of computer motherboard circuitry." />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#08131c] via-transparent to-transparent pointer-events-none" />
          </div>
          <figcaption className="flex flex-wrap gap-x-4 gap-y-1 px-4 py-2 border-b border-[#31566b] text-xs text-[#b8d3df]">
            <span className="min-h-12 inline-flex items-center">Editorial hardware photograph · not QC hardware evidence</span>
            <a className="min-h-12 inline-flex items-center underline text-[#9ce5f2]" href={photo + "credits.html#board"} target="_blank" rel="noopener noreferrer">Photo credit ↗</a>
            <a className="min-h-12 inline-flex items-center underline text-[#9ce5f2]" href={photo + "board-3840.webp"} target="_blank" rel="noopener noreferrer">4K photo ↗</a>
          </figcaption>
        </figure>
      )}
      <div className="p-4 sm:p-6">
        <p className="text-xs uppercase tracking-[.16em] text-[#b8d3df]">Public architecture study · illustrative only</p>
        <h3 className="mt-2 mb-4 font-semibold text-xl sm:text-2xl" style={{ color: study.color }}>{study.heading}</h3>
        <svg viewBox="0 0 600 178" role="img" aria-label={study.stages.map(s => s.short).join(" to ") + "; selected: " + stage.title} className="block w-full h-auto mb-2">
          <defs>
            <linearGradient id={id + "-path"} gradientUnits="userSpaceOnUse" x1="85" y1="76" x2="515" y2="76"><stop stopColor="#e2bf7c" /><stop offset="1" stopColor={study.color} /></linearGradient>
          </defs>
          <path d="M 85 76 H 515" stroke="#31566b" strokeWidth="3" fill="none" strokeDasharray="6 8" />
          {active > 0 && <path d={"M85 76 H" + ([85, 300, 515][active])} stroke={"url(#" + id + "-path)"} strokeWidth="4" fill="none" />}
          {[85, 300, 515].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="76" r="49" fill={i === active ? "#183846" : "#0c1d29"} stroke={i === active ? study.color : "#638797"} strokeWidth={i === active ? "4" : "2"} />
              <circle cx={x} cy="76" r="39" fill="none" stroke={study.color} strokeDasharray="3 6" opacity={i === active ? "0.7" : "0.25"} />
              <g fill="none" stroke={i === active ? study.color : "#c5d8de"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                {i === 0 && <><path d={`M${x-17} 52h24l11 11v35h-35z`} /><path d={`M${x+7} 52v11h11 M${x-9} 75h18 M${x-9} 85h14`} /></>}
                {i === 1 && <><circle cx={x-4} cy="72" r="15" /><path d={`M${x+7} 83l13 13 M${x-11} 72l5 5 9-10`} /></>}
                {i === 2 && <><path d={`M${x-23} 76l23-20 23 20-23 20z`} /><path d={`M${x-10} 76l7 7 13-15`} /></>}
              </g>
              <text x={x} y="151" textAnchor="middle" fontSize="20" fill="#e8f3f7" fontFamily="sans-serif">{i+1}</text>
            </g>
          ))}
        </svg>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="group" aria-label={"Explore " + study.heading.toLowerCase()}>
          {study.stages.map((item, i) => (
            <button key={item.title} type="button" data-califia-choice={i} aria-controls={id + "-stage"} aria-pressed={active === i}
              className="min-h-12 rounded-sm border px-3 py-2 text-left text-sm leading-snug break-words focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ borderColor: active === i ? study.color : "#45677a", background: active === i ? study.color : "#0d2231", color: active === i ? "#08131c" : "#e8f3f7", outlineColor: study.color }}
              onClick={() => setActive(i)}>{i+1}. {item.title}</button>
          ))}
        </div>
        <div id={id + "-stage"} data-califia-result={active} className="mt-4 border-l-2 pl-3" style={{ borderColor: study.color }} aria-live="polite" aria-atomic="true">
          <p className="font-semibold" style={{ color: study.color }}>{stage.result}</p>
          <p className="mt-1 text-sm leading-relaxed text-[#d2e4e9]">{stage.description}</p>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#b8d3df]">Conceptual learning example. No model evaluation, live analysis, authorization, deployment or transaction occurs.</p>
      </div>
    </section>
  );
}
