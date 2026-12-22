import { useId, useState } from "react";

const steps = [
  {
    label: "Ingredient research",
    short: "01 / Literature",
    copy: "Published saffron and tea studies inform the proposed formulation; hempseed-derived inputs have a separate food-ingredient evidence basis.",
    limit: "Evidence for a constituent does not establish an effect of Blue-Gold Daily.",
  },
  {
    label: "Bench development",
    short: "02 / Formulation",
    copy: "Blue-Gold Daily is a proposed saffron tea. Sensory, stability and analytical evaluation must establish a reproducible finished beverage.",
    limit: "Development targets are not an approved recipe, final label or commercial batch.",
  },
  {
    label: "Finished-product verification",
    short: "03 / Release gate",
    copy: "Product-specific analytical and safety validation, qualified process review and counsel review are required before commercial pilot or public claims.",
    limit: "No finished-product test result or consumer health benefit is represented here.",
  },
] as const;

export function MelangeEvidencePath() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const photo = import.meta.env.BASE_URL + "photography/";
  const step = steps[selected];
  return (
    <section data-melange-evidence-path aria-label="True Mélange evidence path" className="relative min-w-0 w-full border border-[#d8aa43]/30 bg-[#0b1114] text-[#f4f0e6] overflow-hidden">
      <figure className="relative overflow-hidden border-b border-[#d8aa43]/25">
        <img data-melange-photo className="block w-full aspect-[16/9] object-cover" src={photo+"saffron-960.webp"} srcSet={[960,1920,3840].map(w=>photo+"saffron-"+w+".webp "+w+"w").join(", ")} sizes="(max-width:1023px) 90vw, 50vw" width={3840} height={2160} loading="lazy" decoding="async" alt="Fine red saffron threads in a wooden spoon, an editorial ingredient photograph." />
        <figcaption className="bg-[#10191b] px-3 py-2 text-xs text-[#f4f0e6]/80 flex flex-wrap gap-x-4 items-center">
          <span>Ingredient photograph · not a product sample</span>
          <a className="inline-flex items-center min-h-12 underline text-[#e8ca85]" href={photo+"credits.html#saffron"} target="_blank" rel="noopener noreferrer">Photo credit ↗</a>
          <a className="inline-flex items-center min-h-12 underline text-[#e8ca85]" href={photo+"saffron-3840.webp"} target="_blank" rel="noopener noreferrer">4K photo ↗</a>
        </figcaption>
      </figure>
      <div className="p-4 sm:p-6">
        <p className="text-xs uppercase tracking-[.18em] text-[#e8ca85] mb-3">From ingredient to evidence</p>
        <svg className="block w-full h-auto mb-4" viewBox="0 0 600 160" role="img" aria-label={"Evidence path: "+step.label+" selected"}>
          <defs><linearGradient id={id+"-track"} gradientUnits="userSpaceOnUse" x1="100" y1="65" x2="500" y2="65"><stop stopColor="#c87a2a"/><stop offset=".55" stopColor="#d8aa43"/><stop offset="1" stopColor="#528fbd"/></linearGradient></defs>
          <path d="M100 65H500" stroke={"url(#"+id+"-track)"} strokeWidth="4" opacity=".7" />
          {[100,300,500].map((x,i)=><g key={x} opacity={i===selected?1:.67}><circle cx={x} cy="65" r="49" fill="#111d20" stroke={i===selected?"#f1da97":"#a68b55"} strokeWidth={i===selected?3:1.4}/><circle cx={x} cy="65" r="39" fill="none" stroke="#d8aa43" strokeDasharray="2 8"/><text x={x} y="73" textAnchor="middle" fill="#f4f0e6" fontSize="27" fontFamily="serif">0{i+1}</text><text x={x} y="138" textAnchor="middle" fill="#f4f0e6" fontSize="15" fontFamily="sans-serif">{["LITERATURE","BENCH","VERIFY"][i]}</text></g>)}
        </svg>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4" role="group" aria-label="Select a development stage">
          {steps.map((item,i)=><button key={item.label} type="button" data-melange-stage={i} aria-pressed={selected===i} aria-controls={id+"-detail"} onClick={()=>setSelected(i)} className={"min-h-12 text-left text-sm p-3 border rounded-sm focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#f0d48c] "+(selected===i?"bg-[#e5c67d] text-[#171c1b] border-[#e5c67d]":"border-[#d8aa43]/35 text-[#f4f0e6] hover:bg-[#d8aa43]/10")}>{item.short}</button>)}
        </div>
        <div id={id+"-detail"} data-melange-result={selected} aria-live="polite" className="border-t border-[#d8aa43]/25 pt-4">
          <h3 className="text-lg font-semibold text-[#f4f0e6] mb-2">{step.label}</h3>
          <p className="text-sm leading-relaxed text-[#f4f0e6]/85">{step.copy}</p>
          <p className="text-sm leading-relaxed mt-3 text-[#e8ca85]">{step.limit}</p>
        </div>
        <a href="https://heruahmose.github.io/blue-gold-daily/layers.html#main" className="inline-flex items-center min-h-12 mt-2 text-sm underline text-[#e8ca85]">Explore the Φ layer atlas ↗</a>
      </div>
    </section>
  );
}
