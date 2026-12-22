import { useEffect, useId, useState } from "react";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";

/** Public constituent roles only. These five classes are the provisional
 * composite taxonomy, not the separate Tamerian Engine research array. */
const constituents = [
  {
    id: "hemp-carbon",
    name: "Hemp-derived carbon",
    label: "Matrix",
    accent: "#e9b479",
    role: "The proposed structural backbone is a bio-derived carbon matrix carrying the other constituent classes. Electrical conduction is a candidate function.",
    limit: "Bio-derived feedstock alone does not establish lifecycle carbon benefit or the electrical performance of the integrated composite.",
  },
  {
    id: "quartz",
    name: "Quartz",
    label: "Piezoelectric phase",
    accent: "#9de6ed",
    role: "Quartz is a proposed piezoelectric constituent and crystalline host. Its established stress-linked electrical response motivates its role in the composite proposal.",
    limit: "A known property of quartz is not measured output from the integrated Tamerian composite.",
  },
  {
    id: "tourmaline",
    name: "Tourmaline",
    label: "Pressure and temperature",
    accent: "#e6aadc",
    role: "Tourmaline is considered for pressure-linked and temperature-linked electrical response. Piezoelectric and pyroelectric effects are distinct mechanisms.",
    limit: "The proposal does not establish a combined response, achieved conversion efficiency or integrated performance.",
  },
  {
    id: "magnetite",
    name: "Magnetite",
    label: "Magnetic phase",
    accent: "#a3dd9b",
    role: "Magnetite is the proposed magnetic constituent. Its known magnetic behavior motivates the investigation of spin-related thermal signals.",
    limit: "The presence of magnetite is not confirmation of a useful spin-related signal from the proposed composite.",
  },
  {
    id: "rare-earth",
    name: "Rare-earth phase",
    label: "Functional crystal phase",
    accent: "#ffb3ce",
    role: "Rare-earth-doped crystalline phases are proposed for a quantum-sensing research direction. They are one constituent class within the composite taxonomy.",
    limit: "Integrated-composite quantum coherence and self-powered sensing are research hypotheses, not independently validated performance.",
  },
] as const;

function readConstituentFragment() {
  if (typeof window === "undefined") return -1;
  return constituents.findIndex(entry => window.location.hash === `#constituent-${entry.id}`);
}

function PhaseGlyph({ kind }: { kind: number }) {
  if (kind === 0) return <g strokeWidth="4" fill="none" strokeLinecap="round">{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-48 ${-31 + i * 12} Q-21 ${-48 + i * 12} 0 ${-29 + i * 12} T48 ${-25 + i * 12}`} />)}</g>;
  if (kind === 1) return <g strokeWidth="2.5"><path d="M0 -56L37 -21L26 43L0 56L-26 43L-37 -21Z" fillOpacity=".14"/><path d="M0 -56V56M-37 -21L0 -5L37 -21M-26 43L0 31L26 43" fill="none" /></g>;
  if (kind === 2) return <g strokeWidth="2.5"><path d="M-35 -42L-7 -55L15 -33L7 34L-21 47L-43 25Z M20 -23L43 -34L54 -15L44 43L22 53L11 34Z" fillOpacity=".14"/><path d="M-7 -55L-15 33M-35 -42L-12 -20L15 -33M-21 47L-15 33L7 34M43 -34L30 40M20 -23L32 -3L54 -15" fill="none" /></g>;
  if (kind === 3) return <g strokeWidth="2.5"><path d="M-43 -16L-12 -49L22 -23L3 26L-28 38Z M14 10L44 -17L57 20L32 46Z" fillOpacity=".2"/><path d="M-12 -49L-9 -10L22 -23M-43 -16L-9 -10L3 26M44 -17L33 22L14 10M57 20L33 22L32 46" fill="none" /></g>;
  return <g strokeWidth="2.5" fill="none"><path d="M0 -52L42 -24L42 24L0 52L-42 24L-42 -24Z M0 -52V52 M-42 -24L42 24 M42 -24L-42 24" strokeOpacity=".5" />{[[-21,-13],[17,-24],[-10,24],[26,16]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="5" fill="currentColor" strokeWidth="1.5"/><path d={`M${x-9} ${y}h18 M${x} ${y-9}v18`} strokeOpacity=".8"/></g>)}</g>;
}

export function MaterialsConstituentPlate({ portal = false }: { portal?: boolean }) {
  const [selected, setSelected] = useState(() => portal ? 0 : Math.max(0, readConstituentFragment()));
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const item = constituents[selected];
  const fragment = `constituent-${item.id}`;
  const photo = import.meta.env.BASE_URL + "photography/";
  const Heading = portal ? "h3" : "h2";
  useArtworkFragment(portal ? "" : "constituent-atlas");
  useArtworkFragment(portal ? "" : fragment);
  useEffect(() => {
    if (portal) return;
    const selectFromHash = () => {
      const index = readConstituentFragment();
      if (index >= 0) setSelected(index);
    };
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, [portal]);

  return (
    <section data-materials-atlas={portal ? "portal" : "study"} aria-labelledby={portal ? id + "-title" : "constituent-atlas"} className="w-full min-w-0 self-start border border-[#c79c6d]/35 bg-[#101719] text-[#f1e7d7]">
      {portal && <figure className="m-0">
        <img data-material-photo src={photo + "quartz-960.webp"} srcSet={[960, 1920, 3840].map(w => photo + `quartz-${w}.webp ${w}w`).join(", ")} sizes="(max-width:1023px) 90vw, 55vw" width={3840} height={2160} loading="lazy" decoding="async" className="block w-full aspect-video object-cover" alt="A documented photograph of natural quartz crystals." />
        <figcaption className="flex flex-wrap gap-x-4 gap-y-1 px-3 py-2 border-b border-[#c79c6d]/25 text-xs text-[#dcc6aa]">
          <span>Natural quartz photograph · not a Tamerian specimen</span>
          <a className="min-h-12 inline-flex items-center underline text-[#eddbb4]" href={photo + "credits.html#quartz"} target="_blank" rel="noopener noreferrer">Photo credit ↗</a>
          <a data-material-photo-master className="min-h-12 inline-flex items-center underline text-[#eddbb4]" href={photo + "quartz-3840.webp"} target="_blank" rel="noopener noreferrer">4K photo ↗</a>
        </figcaption>
      </figure>}
      <div className="p-4 sm:p-6">
        <p className="font-mono text-xs uppercase tracking-[.16em] text-[#e9b479]">Skeleton · public constituent atlas</p>
        <Heading id={portal ? id + "-title" : "constituent-atlas"} tabIndex={portal ? undefined : -1} className="mt-2 font-serif text-2xl sm:text-3xl leading-tight text-[#fff0d9]">What does each material do?</Heading>
        <p className="mt-2 text-sm leading-relaxed text-[#dcc6aa]">The provisional composite describes five proposed constituent classes. Select a class to learn its role; this taxonomy is separate from the Tamerian Engine research concept.</p>
        <figure className="my-4 m-0 border border-[#c79c6d]/25 bg-[#0b1416]">
          <svg viewBox="0 0 620 232" role="img" aria-labelledby={id + "-diagram-title " + id + "-diagram-limit"} className="block w-full h-auto" data-material-diagram={selected}>
            <title id={id + "-diagram-title"}>{item.name} highlighted in the five-class constituent catalogue</title>
            <desc id={id + "-diagram-limit"}>Five independent symbolic material glyphs; no composition ratio, specimen dimensions, arrangement or device geometry is depicted.</desc>
            <defs>
              <radialGradient id={id + "-field"}><stop stopColor="#263b37"/><stop offset="1" stopColor="#0b1416"/></radialGradient>
              <pattern id={id + "-grid"} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b2d1c8" strokeOpacity=".08" /></pattern>
            </defs>
            <rect width="620" height="232" fill={`url(#${id}-field)`} />
            <rect x="15" y="15" width="590" height="202" fill={`url(#${id}-grid)`} stroke="#c79c6d" strokeOpacity=".2" />
            <path d="M35 196H585" stroke="#9a8060" opacity=".5" />
            {constituents.map((entry, index) => {
              const x = 74 + index * 118;
              const chosen = index === selected;
              return <g key={entry.id} transform={`translate(${x} 110)`} opacity={chosen ? 1 : .58} color={entry.accent} stroke={entry.accent} fill={entry.accent}>
                <circle r="51" fill={chosen ? "#203c38" : "#102426"} strokeWidth={chosen ? 3 : 1.5} />
                <circle r="59" fill="none" strokeDasharray="3 7" strokeOpacity={chosen ? .85 : .24} />
                <g transform="scale(.72)"><PhaseGlyph kind={index} /></g>
                <text x="0" y="76" fontSize="20" fontFamily="monospace" fontWeight={chosen ? 700 : 400} textAnchor="middle" stroke="none">{index + 1}</text>
              </g>;
            })}
          </svg>
          <figcaption className="border-t border-[#c79c6d]/25 px-3 py-2 text-xs leading-relaxed text-[#dcc6aa]">Concept symbols, not a micrograph. No specimen dimensions, composition ratios, or component arrangement are represented.</figcaption>
        </figure>
        <div role="group" aria-label="Highlight a constituent" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {constituents.map((entry, i) => <button key={entry.id} id={portal ? undefined : `constituent-${entry.id}`} type="button" aria-controls={id + "-detail"} data-material-choice={entry.id} aria-pressed={selected === i} onClick={() => setSelected(i)} style={{ minHeight: 48, transitionProperty: "none", backgroundColor: selected === i ? "#e9b479" : "#101719", color: selected === i ? "#101719" : "#f1e7d7", borderColor: selected === i ? "#e9b479" : "#8a6749" }} className="min-h-12 border rounded-sm px-3 py-2 text-left text-sm leading-snug break-words focus-visible:outline-2 focus-visible:outline-offset-2"><span className="block text-xs font-mono">{i + 1}. {entry.label}</span><span className="block font-medium">{entry.name}</span></button>)}
        </div>
        <dl aria-live="polite" aria-atomic="true" data-material-result={item.id} id={id + "-detail"} className="mt-4 space-y-3 border-l-2 pl-3 text-sm leading-relaxed" style={{ borderColor: item.accent }}>
          <div><dt className="font-semibold" style={{ color: item.accent }}>Proposed role · {item.name}</dt><dd className="mt-1">{item.role}</dd></div>
          <div><dt className="font-semibold text-[#eccca3]">Evidence boundary</dt><dd className="mt-1 text-[#dcc6aa]">{item.limit}</dd></div>
        </dl>
        {portal && <a data-material-study-link href={import.meta.env.BASE_URL + "materials/#" + fragment} style={{ minHeight: 48 }} className="mt-4 min-h-12 flex w-full items-center justify-center border border-[#e9b479]/65 px-3 py-2 text-center text-sm leading-snug underline text-[#eddbb4] focus-visible:outline-2 focus-visible:outline-offset-2">Read this constituent on the Materials research page ↗</a>}
      </div>
    </section>
  );
}
