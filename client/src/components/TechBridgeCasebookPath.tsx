import { useId, useState } from "react";

/*
 * Public teaching adaptations only, aligned to the TechBridge Home Navigator
 * Training Casebook (SPAN §5.4). These are not participant/service records.
 * The public casebook's stages are intentionally preserved, without names.
 */
const CASES = [
  {
    label: "School portal",
    domain: "Education",
    outcome: "Resolved digital-access task",
    steps: [
      "A school-portal lockout prevents access to a child’s school information.",
      "Coach the official password reset. The parent enters the new password privately and saves a non-secret recovery checklist.",
      "The parent demonstrates independent sign-in. Log only the issue category, example duration and task resolution.",
      "No follow-up is needed in this exercise; offer the next help desk time.",
    ],
  },
  {
    label: "VA job application",
    domain: "Workforce",
    outcome: "Partial progress · NCWorks referral",
    steps: [
      "Repeated timeouts have interrupted a veteran’s application and lost progress.",
      "Teach draft saving and locating the DD-214 upload step. The applicant signs in and handles documents personally; retain no copies.",
      "The applicant demonstrates a saved draft. Record completed steps only; final application submission is not verified.",
      "Identify NCWorks as the next independent resource. The application remains unconfirmed.",
    ],
  },
  {
    label: "First telehealth visit",
    domain: "Health access",
    outcome: "Resolved digital-access task",
    steps: [
      "A resident has a phone but has not used the health practice’s portal.",
      "Coach official device-account recovery and finding the portal app. The resident enters private information and schedules their own appointment.",
      "The resident demonstrates how to return to the portal without opening medical records. Count access, not a health outcome.",
      "Confirm confidence navigating back to the app and provide the next help desk time.",
    ],
  },
  {
    label: "Housing documents",
    domain: "Housing",
    outcome: "Resolved digital submission · housing result unknown",
    steps: [
      "Housing documents need to be uploaded by the next day; the resident is unsure how to scan from a phone.",
      "Demonstrate scanning, readability checks and uploading. The resident controls their device and retains the confirmation.",
      "Verify the digital submission confirmation with the resident. Do not keep documents or screenshots.",
      "The digital task is resolved in this exercise. The housing application outcome remains unknown.",
    ],
  },
  {
    label: "FAFSA guidance",
    domain: "Education",
    outcome: "Resolved session task · final submission unverified",
    steps: [
      "A student and parent are blocked by contributor account setup and parent income verification.",
      "Teach the contributor account process and timeline. The parent creates the account and enters private information; the Navigator does not enter data.",
      "Confirm the guided-account and form-walkthrough objectives. Final FAFSA submission has not been verified.",
      "Check progress at a later session, including whether submission has been completed.",
    ],
  },
] as const;

const STAGES = ["Listen", "Guide", "Verify", "Follow up"] as const;
const PATHS = ["Barrier", "Resident-guided action", "Confirm and log", "Next step"] as const;
const POSITIONS = [66, 222, 378, 534] as const;
const photo = import.meta.env.BASE_URL + "photography/";
const casebook = "https://techbridge-collective.org/";

export function TechBridgeCasebookPath() {
  const [selection, setSelection] = useState({ example: 0, step: 0 });
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const example = CASES[selection.example];
  const stage = selection.step;
  return (
    <section data-techbridge-casebook aria-label="TechBridge Navigator casebook" className="w-full min-w-0 border border-[#8ccda8]/35 bg-[#0b1914] text-[#f6f1df]">
      <figure className="m-0">
        <img src={photo + "access-960.webp"} srcSet={[960, 1920, 3840].map(w => photo + "access-" + w + ".webp " + w + "w").join(", ")} sizes="(max-width:1023px) 90vw, 55vw" width={3840} height={2160} loading="lazy" decoding="async" className="block w-full aspect-video object-cover" alt="Editorial photograph of hands working at a laptop keyboard." />
        <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-1 px-3 py-2 border-b border-[#8ccda8]/25 text-xs text-[#c4e1cf]">
          <span>Editorial photograph · not a TechBridge service record</span>
          <a className="min-h-12 inline-flex items-center underline text-[#f3d7ac]" href={photo + "credits.html#access"} target="_blank" rel="noopener noreferrer">Photo credit ↗</a>
          <a data-techbridge-photo className="min-h-12 inline-flex items-center underline text-[#f3d7ac]" href={photo + "access-3840.webp"} target="_blank" rel="noopener noreferrer">4K photo ↗</a>
        </figcaption>
      </figure>
      <div className="p-4 sm:p-6">
        <p className="text-xs uppercase tracking-[.16em] text-[#a7dcb8]">Hands · Navigator training casebook</p>
        <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#f5ecd6]">Every session is a bridge crossed.</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#c9ddd1]">Choose a teaching example, then trace the four spans. The resident remains in control of every private step.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4" role="group" aria-label="Choose a casebook example">
          {CASES.map((item, i) => (
            <button type="button" key={item.label} data-techbridge-case={i} aria-controls={uid + "-study"} aria-pressed={selection.example === i} onClick={() => setSelection({ example: i, step: 0 })} className={"min-h-12 px-2.5 py-2 text-left text-sm border rounded-sm leading-snug break-words focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d7a0] " + (selection.example === i ? "border-[#e7c47d] bg-[#e7c47d] text-[#101d17]" : "border-[#8ccda8]/35 text-[#f6f1df]")}>
              <span className="block text-xs font-mono">{item.domain}</span>
              <span className="block font-medium">{item.label}</span>
            </button>
          ))}
        </div>
        <div className="my-4 bg-[#0d2218] border border-[#8ccda8]/25">
          <svg viewBox="0 0 600 202" className="w-full h-auto block" role="img" aria-label={example.label + ": " + STAGES.join(", ") + ". Highlighted step: " + PATHS[stage]}>
            <defs>
              <linearGradient id={uid + "-span"} gradientUnits="userSpaceOnUse" x1="50" y1="108" x2="550" y2="108">
                <stop stopColor="#edc87e" /><stop offset="1" stopColor="#9cd6af" />
              </linearGradient>
              <linearGradient id={uid + "-dim"} x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#1b3b29" /><stop offset="1" stopColor="#0d2218" />
              </linearGradient>
            </defs>
            <path d="M0 171H600V202H0Z" fill={"url(#" + uid + "-dim)"} />
            <g fill="none" stroke="#79a98b" strokeWidth="1" opacity=".4">
              <path d="M14 174H586 M14 181H586 M14 188H586 M14 195H586"/>
              <path d="M22 148H578 M22 73H578" strokeDasharray="5 8" />
            </g>
            <path d="M39 116H561 M39 127H561 M55 138H545" stroke="#4f785c" strokeWidth="3" fill="none" />
            {POSITIONS.slice(0, -1).map((x, i) => <g key={x} stroke={i < stage ? "url(#" + uid + "-span)" : "#527862"} opacity={i < stage ? 1 : .7} strokeWidth="3" fill="none">
              <path d={"M" + x + " 116 Q" + (x + 78) + " 2 " + POSITIONS[i+1] + " 116"} />
              <path d={"M" + (x + 39) + " 75V116 M" + (x + 78) + " 59V116 M" + (x + 117) + " 75V116 M" + x + " 116H" + POSITIONS[i+1]} />
            </g>)}
            {POSITIONS.map((x,i) => <g key={x}>
              <path d={"M" + (x - 7) + " 128V172H" + (x + 7) + "V128"} fill="#132d20" stroke="#678a69" strokeWidth="2" />
              <circle cx={x} cy="116" r={i === stage ? 24 : 20} fill={i === stage ? "#e7c47d" : "#18372a"} stroke={i <= stage ? "#e7c47d" : "#81ad91"} strokeWidth={i === stage ? 3 : 2} />
              <text x={x} y="122" textAnchor="middle" fontSize="19" fontFamily="sans-serif" fill={i === stage ? "#101d17" : "#f6f1df"}>{i + 1}</text>
              <circle cx={x} cy="116" r="30" fill="none" stroke="#e7c47d" strokeDasharray="3 5" opacity={i === stage ? .8 : .08}/>
            </g>)}
            <path d="M39 164L55 138M561 164L545 138" stroke="#7d9c7c" strokeWidth="2" strokeLinecap="round" fill="none"/>
          </svg>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Trace the four Navigator stages">
          {STAGES.map((item, i) => <button type="button" key={item} data-techbridge-stage={i} aria-controls={uid + "-study"} aria-pressed={stage === i} onClick={() => setSelection(current => ({ ...current, step: i }))} className={"min-h-12 px-2 py-2 text-sm text-center rounded-sm border leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d7a0] " + (stage === i ? "bg-[#a7dcb8] text-[#101d17] border-[#a7dcb8]" : "border-[#8ccda8]/35 text-[#dbe9dd]")}>{i+1}. {item}</button>)}
        </div>
        <div id={uid + "-study"} data-techbridge-result={selection.example + "-" + stage} className="mt-4 border-l-2 border-[#e7c47d] pl-3" aria-live="polite" aria-atomic="true">
          <p className="text-xs font-mono tracking-wide text-[#a7dcb8]">{example.label} · {PATHS[stage]}</p>
          <p className="mt-1 text-sm leading-relaxed text-[#f6f1df]">{example.steps[stage]}</p>
          <p className="mt-3 text-sm font-medium leading-snug text-[#f3d7ac]">Example outcome: {example.outcome}</p>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#c4e1cf]">Public SPAN §5.4 teaching adaptations, not delivered services or measured outcomes. No credentials or private records are entered here. The first proposed pilot is in Concord, serving Cabarrus County; no hub is open and no host is confirmed.</p>
        <a data-techbridge-casebook-link style={{ minHeight: 48 }} href={casebook + "#scenario-" + selection.example} target="_blank" rel="noopener noreferrer" className="mt-4 min-h-12 flex w-full items-center justify-center border border-[#e7c47d]/65 px-3 py-2 text-center text-sm leading-snug underline text-[#f3d7ac] focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#e7c47d]">Read the corresponding TechBridge training example ↗</a>
      </div>
    </section>
  );
}
