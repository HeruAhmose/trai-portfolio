import { useId, useState } from "react";

/* Evidence states from the public TRAI Foundation page and canonical
 * Peoples Portfolio organismFacts. A selection explains a safeguard;
 * it never authorizes an allocation or records a grant. */
const GATES = [
  {
    label: "01 · Identity",
    title: "A separate affiliate",
    state: "Entity record",
    note: "EIN obtained. Tax-exempt status remains pending counsel confirmation; an EIN is not evidence of a tax-exempt determination.",
    anchor: "foundation-entity",
  },
  {
    label: "02 · Purpose",
    title: "Intended community benefit",
    state: "Proposed program areas",
    note: "Bereavement, violence interruption, youth athletics and community wellbeing are intended areas. Digital navigation coordination with TechBridge is planned, not a delivered service.",
    anchor: "foundation-purpose",
  },
  {
    label: "03 · Governance",
    title: "Written allocation conditions",
    state: "Not adopted or automatic",
    note: "Any allocation depends on funded revenue, governing documents, agreements, applicable law and counsel review. The design does not establish an allocation or financial right.",
    anchor: "foundation-governance",
  },
  {
    label: "04 · Evidence",
    title: "Make the return visible",
    state: "Intended accountability",
    note: "The proposed safeguard is a public record of how value is allocated. No funded program, grant award, allocation or measured impact is represented here.",
    anchor: "foundation-evidence",
  },
] as const;

const base = import.meta.env.BASE_URL;
const photo = base + "photography/";
const NODES = [70, 223, 377, 530] as const;

export function FoundationReturnPath() {
  const [active, setActive] = useState(0);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gate = GATES[active];

  return (
    <section data-foundation-return aria-label="Foundation community return evidence path" style={{ borderColor: "rgba(211,181,119,.48)" }} className="w-full min-w-0 border border-[#d3b577]/35 bg-[#0d1917] text-[#f6edda]">
      <figure className="m-0">
        <img src={photo + "study-960.webp"} srcSet={[960, 1920, 3840].map(w => photo + "study-" + w + ".webp " + w + "w").join(", ")} sizes="(max-width:1023px) 90vw, 55vw" width={3840} height={2160} loading="lazy" decoding="async" className="block w-full h-auto aspect-video object-cover" alt="Editorial photograph of a library reading room, light across the shelves." />
        <figcaption className="flex flex-wrap gap-x-4 gap-y-1 items-center border-b border-[#d3b577]/25 px-3 py-2 text-xs text-[#d7d8c3]">
          <span>Editorial photograph · not a Foundation facility or service record</span>
          <a className="inline-flex min-h-12 items-center underline text-[#f1d39c]" href={photo + "credits.html#study"} target="_blank" rel="noopener noreferrer">Photo credit ↗</a>
          <a data-foundation-photo className="inline-flex min-h-12 items-center underline text-[#f1d39c]" href={photo + "study-3840.webp"} target="_blank" rel="noopener noreferrer">4K photo ↗</a>
        </figcaption>
      </figure>

      <div className="p-4 sm:p-6">
        <p className="text-xs font-mono uppercase tracking-[.18em] text-[#d8bd87]">Return · Evidence before allocation</p>
        <h3 style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontWeight: 500 }} className="mt-2 text-3xl leading-tight text-[#f5ecd6]">Carry the harvest forward.</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#d6dfd1]">Trace four questions that distinguish an established entity from a proposed return of community benefit.</p>

        <figure style={{ borderColor: "rgba(211,181,119,.4)" }} className="mt-4 border border-[#d3b577]/25 bg-[#102320] m-0">
          <svg viewBox="0 0 600 188" className="w-full block h-auto" role="img" aria-label={"Conceptual return path, not funds movement. Selected question: " + gate.title}>
            <defs>
              <radialGradient id={id + "-ground"}>
                <stop stopColor="#234135" />
                <stop offset="1" stopColor="#102320" />
              </radialGradient>
              <linearGradient id={id + "-path"} x1="0" y1="0" x2="1" y2="0">
                <stop stopColor="#ddc085" />
                <stop offset="1" stopColor="#84ac8e" />
              </linearGradient>
            </defs>
            <rect width="600" height="188" fill={"url(#" + id + "-ground)"} />
            <g stroke="#95ac89" opacity=".22" fill="none">
              <path d="M20 148H580M20 159H580M20 170H580M20 181H580" />
              <path d="M20 22H580M20 35H580" strokeDasharray="3 7" />
            </g>
            <path d="M70 93H530" stroke={"url(#" + id + "-path)"} strokeDasharray="5 7" strokeWidth="2" fill="none" opacity=".65" />
            {NODES.map((x, i) => (
              <g key={x} transform={"translate(" + x + " 93)"} stroke={i === active ? "#f4d69d" : "#9cb29b"} fill="none" strokeWidth={i === active ? 3 : 1.8} opacity={i === active ? 1 : .78}>
                <circle r="38" fill={i === active ? "#294438" : "#172f29"} />
                <circle r="46" strokeDasharray="3 5" opacity={i === active ? 1 : .18} />
                {i === 0 && <path d="M-16-21H16V20H-16Z M-10-12H10 M-10-5H10 M-10 2H5 M-10 9H2" strokeLinecap="round" />}
                {i === 1 && <path d="M0 21V-8M0 3Q-17-19-27-5Q-17 12 0 12 M0 1Q17-19 27-5Q17 12 0 12 M-12 21H12" strokeLinecap="round" strokeLinejoin="round" />}
                {i === 2 && <path d="M-22-21H22V21H-22Z M-22-7H22 M-22 7H22 M-6-21V21 M7-21V21" strokeLinecap="round" />}
                {i === 3 && <path d="M-24 7Q0-22 24 7Q0 27-24 7ZM0-3A10 10 0 1 0 0 17A10 10 0 1 0 0-3Z" strokeLinejoin="round" />}
                <text x="0" y="68" textAnchor="middle" fontFamily="monospace" fontSize="17" fill="#f3ddbb" stroke="none">0{i+1}</text>
              </g>
            ))}
          </svg>
          <figcaption className="px-3 py-2 text-xs text-[#d6dfd1] border-t border-[#d3b577]/25">Conceptual governance questions · not an executed funds pathway</figcaption>
        </figure>

        <div role="group" aria-label="Explore Foundation evidence gates" className="grid grid-cols-2 gap-2 mt-4">
          {GATES.map((item, index) => (
            <button type="button" key={item.anchor} data-foundation-choice={index} aria-controls={id + "-record"} aria-pressed={active === index} onClick={() => setActive(index)} style={{ minHeight: 48, borderColor: active === index ? "#dfbd82" : "rgba(211,181,119,.48)" }} className={"text-left border px-3 py-2 min-w-0 text-sm rounded-sm focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#f5d89d] " + (active === index ? "bg-[#dfbd82] text-[#17251c] border-[#dfbd82]" : "border-[#d3b577]/40 text-[#f6edda]")}>
              <span className="block text-xs uppercase tracking-wide leading-snug">{item.label}</span>
              <span className="block font-medium leading-snug">{item.title}</span>
            </button>
          ))}
        </div>
        <div id={id + "-record"} data-foundation-result={active} aria-live="polite" aria-atomic="true" className="mt-4 border-l-2 border-[#e0c185] pl-3">
          <p className="font-mono text-xs uppercase tracking-[.12em] text-[#d8bd87]">{gate.state}</p>
          <p className="mt-1 font-serif text-2xl text-[#f4e0bc]">{gate.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-[#d6dfd1]">{gate.note}</p>
        </div>
        <a data-foundation-link style={{ minHeight: 48, borderColor: "rgba(211,181,119,.72)" }} className="mt-4 flex w-full items-center justify-center border border-[#d3b577]/65 px-3 py-2 text-sm text-center underline text-[#f1d39c] focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#f1d39c]" href={base + "peoples-foundation/#" + gate.anchor}>Read corresponding Foundation record ↗</a>
        <p className="mt-3 text-xs leading-relaxed text-[#d6dfd1]">No tax-exempt recognition, funded programs, grant awards or automatic distributions are represented. This exhibit does not accept applications or payments.</p>
      </div>
    </section>
  );
}
