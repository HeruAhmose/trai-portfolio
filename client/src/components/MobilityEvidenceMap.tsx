import { useId, useState } from "react";
import { Link } from "wouter";

export const MOBILITY_STUDIES = [
  {label:"Local delivery",signal:"Pickup to receipt",nodes:["Local shop","Parcel in transit","Customer"],copy:"A proposed last-mile journey for local sellers. A pickup, a handoff and a receipt belong to the same delivery record.",limit:"Illustrative journey only; not a recorded delivery or existing customer."},
  {label:"Recurring service",signal:"Repeat routes",nodes:["Regular pickup","Planned circuit","Repeat delivery"],copy:"The documented plan considers repeat logistics subscriptions. A recurring route would coordinate a sequence of pickups and deliveries.",limit:"No contract, price or service availability is established here."},
  {label:"Route planning",signal:"Compare paths",nodes:["Origin","Route choice","Destination"],copy:"Route-planning software could compare alternatives before a departure, informed by actual mileage, idle time and service constraints.",limit:"The illustrated paths have no scale; no fuel or time savings are measured."},
  {label:"Fleet transition",signal:"Proposed evolution",nodes:["Initial fleet","Evaluation","Future EV"],copy:"The documented plan proposes a small initial fleet and later electric-vehicle expansion, contingent on financing, qualification and operational needs.",limit:"No vehicle ownership, fleet size or transition result is represented."},
] as const;

export function MobilityMap({active}: {active:number}) {
  const id=useId().replace(/[^a-zA-Z0-9_-]/g,"");
  const study=MOBILITY_STUDIES[active];
  const photo=import.meta.env.BASE_URL+"photography/";
  return <div data-mobility-map={active} className="min-w-0 overflow-hidden border border-[#7bc4ff]/30 bg-[#09131e]">
    <figure className="relative">
      <img data-mobility-photo src={photo+"mobility-960.webp"} srcSet={[960,1920,3840].map(w=>photo+"mobility-"+w+".webp "+w+"w").join(", ")} sizes="(max-width:1023px) 90vw, 55vw" width={3840} height={2160} className="block aspect-video object-cover w-full" loading="lazy" alt="Long exposure of real roadway traffic at night; editorial mobility photograph." />
      <figcaption className="flex flex-wrap items-center gap-x-4 px-3 py-2 border-t border-[#7bc4ff]/20 text-xs text-white/80"><span>Editorial photo · not Mela Nation operating evidence</span><a className="min-h-12 inline-flex items-center underline text-[#afd9ff]" href={photo+"credits.html#mobility"} target="_blank" rel="noopener noreferrer">Photo credit ↗</a><a className="min-h-12 inline-flex items-center underline text-[#afd9ff]" href={photo+"mobility-3840.webp"} target="_blank" rel="noopener noreferrer">4K photo ↗</a></figcaption>
    </figure>
    <div className="p-4 sm:p-6">
      <p className="text-xs uppercase tracking-[.16em] text-[#afd9ff] mb-3">{study.signal} · Concept model</p>
      <svg viewBox="0 0 600 205" className="w-full h-auto block" role="img" aria-label={study.nodes.join(" to ")}>
        <defs><linearGradient id={id+"-line"} gradientUnits="userSpaceOnUse" x1="90" y1="82" x2="510" y2="82"><stop stopColor="#e2bf7c"/><stop offset="1" stopColor="#7bc4ff"/></linearGradient></defs>
        <g fill="none" strokeWidth="3" stroke={"url(#"+id+"-line)"}>
          {active===0&&<path d="M90 82 H510"/>}
          {active===1&&<><path d="M90 82 C175 22 250 22 300 82 S425 145 510 82"/><path d="M510 94 C440 177 180 177 90 94" strokeDasharray="5 8"/></>}
          {active===2&&<><path d="M90 82 Q300 -30 510 82" strokeDasharray="6 9" opacity=".45"/><path d="M90 82 H510"/><path d="M90 82 Q300 194 510 82" strokeDasharray="6 9" opacity=".45"/></>}
          {active===3&&<><path d="M90 82 H300"/><path d="M300 82 H510" strokeDasharray="9 10"/></>}
        </g>
        {[90,300,510].map((x,i)=><g key={x}><circle cx={x} cy="82" r="46" fill="#0d2231" stroke={i===1?"#e2bf7c":"#7bc4ff"} strokeWidth="2"/><circle cx={x} cy="82" r="37" fill="none" stroke="#7bc4ff" opacity=".4" strokeDasharray="2 6"/>
          {active===3 ? (i===1?<path d={"M"+(x-17)+" 82h34m-17-17v34"} stroke="#e2bf7c" strokeWidth="3"/>:<g stroke="#afd9ff" strokeWidth="2" fill="none"><rect x={x-26} y="68" width="34" height="26" rx="2"/><path d={"M"+(x+8)+" 76h14l7 11v7h-21"}/><circle cx={x-16} cy="95" r="5" fill="#0d2231"/><circle cx={x+19} cy="95" r="5" fill="#0d2231"/>{i===2&&<path d={"M"+(x-9)+" 71l-6 10h10l-6 10"} stroke="#e2bf7c"/>}</g>) : i===0 ? <g stroke="#afd9ff" strokeWidth="2" fill="none"><path d={"M"+(x-24)+" 91v-24h48v24z M"+(x-28)+" 67l7-13h42l7 13 M"+(x-8)+" 91v-13h16v13"}/></g> : i===2 ? <g stroke="#afd9ff" strokeWidth="2" fill="none"><rect x={x-18} y="58" width="36" height="48" rx="3"/><path d={"M"+(x-9)+" 82l7 7 13-16 M"+(x-9)+" 96h18"}/></g> : <g stroke="#e2bf7c" strokeWidth="2" fill="none"><path d={"M"+(x-25)+" 68l25-13 25 13v29l-25 13-25-13z M"+(x-25)+" 68l25 13 25-13 M"+x+" 81v29"}/></g>}
          <text x={x} y="152" textAnchor="middle" fontSize="19" fill="#e6f1fa" fontFamily="sans-serif">{i+1}</text></g>)}
      </svg>
      <ol className="grid grid-cols-3 gap-1 text-center text-xs sm:text-sm text-[#dceaf6]">{study.nodes.map((label,i)=><li key={label} className="min-w-0 break-words"><span className="text-[#e2bf7c] mr-1">{i+1}.</span>{label}</li>)}</ol>
      <p className="mt-4 text-sm leading-relaxed text-[#afd9ff]">{study.limit}</p>
    </div>
  </div>;
}

export function MobilityEvidenceMap(){
 const [active,setActive]=useState(0),id=useId();
 return <section className="w-full min-w-0" aria-label="Mela Nation proposed delivery studies" data-mobility-portal>
   <MobilityMap active={active}/>
   <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-3" role="group" aria-label="Explore logistics models">{MOBILITY_STUDIES.map((m,i)=><button key={m.label} type="button" aria-controls={id+"-mobility"} data-mobility-choice={i} aria-pressed={i===active} className={"min-h-12 text-left px-3 py-2 border rounded-sm text-sm focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#afd9ff] "+(i===active?"border-[#afd9ff] bg-[#afd9ff] text-[#09131e]":"border-[#7bc4ff]/35 text-[#dceaf6]")} onClick={()=>setActive(i)}>{m.label}</button>)}</div>
   <div id={id+"-mobility"} data-mobility-result={active} aria-live="polite"><h3 className="font-semibold text-xl">{MOBILITY_STUDIES[active].label}</h3><p className="text-sm leading-relaxed mt-2 text-white/80">{MOBILITY_STUDIES[active].copy}</p></div>
   <Link href="/mela-nation" className="min-h-12 inline-flex items-center underline text-[#afd9ff] mt-2">Explore the Mela Nation plan ↗</Link>
 </section>
}
