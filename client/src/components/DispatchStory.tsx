import { useEffect, useRef, useState } from "react";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";

const chapters = {
  delivery: [
    { id:"mobility", file:"charlotte", name:"Pickup", time:"01 / Plan",
      title:"Collect from a local shop", alt:"Charlotte, North Carolina, at night.",
      body:"Mela Nation proposes local and regional deliveries for small businesses. In this example, a shop confirms the address and hands over a packed order." },
    { id:"road", file:"mobility", name:"In transit", time:"02 / Route",
      title:"Across town", alt:"Traffic at night in a long exposure.",
      body:"The proposed service would group nearby stops into repeat routes. This example follows one parcel from a local seller to a customer in Concord." },
    { id:"arrival", file:"network", name:"Arrival", time:"03 / Confirm",
      title:"Confirm the handoff", alt:"Traffic moving through a city after dark.",
      body:"The example closes when the customer receives the order. The route illustrates the service design, not a recorded delivery." },
  ],
  decision: [
    { id:"califia", file:"crown", name:"Voice", time:"Local engine",
      title:"First contact",alt:"A portrait of the cybersecurity AI beside the glass of a server rack.",
      body:"“I am Queen Califia. I am present, sovereign, and listening.” Her local conversation engine returned those words to a simple hello. What happens when a request could take a computer offline?" },
    { id:"ridge", file:"ridge", name:"Role", time:"Viewer  /  0.96",
      title:"Who can ask?",alt:"A viewer is denied by the role check.",
      body:"A viewer proposes isolating the dispatch workstation. The score is high. The policy refuses the request because only an analyst or higher can ask for containment." },
    { id:"motion", file:"motion", name:"Score", time:"Analyst  /  0.91",
      title:"One hundredth short",alt:"The example score of 0.91 falls below the 0.92 threshold.",
      body:"An analyst makes the request. At 0.91 it stops. At 0.92 it can reach a reviewer. The score is a test input, and the threshold comes from the approval policy." },
    { id:"vow", file:"vow", name:"Audit", time:"Four entries",
      title:"Record two",alt:"Four verified records represented by a continuous orbit.",
      body:"Four requests, four linked records. Verification passes. Alter one score in a copy and the same check points straight to the second entry." },
    { id:"mirror", file:"califia", name:"Review", time:"Analyst  /  0.96",
      title:"The human decision",alt:"A person considers the proposal at a monitor.",
      body:"The analyst clears both checks at 0.96. The policy in approval mode still calls for a human decision. This exercise ends here. The workstation stays online." },
  ],
};

function deliveryIndex() {
  const match = chapters.delivery.findIndex(scene => location.hash === "#" + scene.id);
  return match < 0 ? 1 : match;
}

const base = import.meta.env.BASE_URL;
export function DispatchStory({kind}:{kind:keyof typeof chapters}) {
  const delivery = kind === "delivery";
  const [index, select] = useState(() => delivery ? deliveryIndex() : 0);
  const scenes = chapters[kind];
  const request = useRef(0);
  const [notice,setNotice] = useState("");
  async function openStop(i:number) {
    if (!delivery) { select(i); return; }
    const serial = ++request.current;
    const hash = "#" + scenes[i].id;
    if (i === index) {
      if (location.hash !== hash) history.pushState(history.state, "", hash);
      setNotice("");
      return;
    }
    setNotice("Preparing the next stop…");
    const image = new Image();
    image.srcset = [960, 1920, 3840].map(w => base+"photography/"+scenes[i].file+"-"+w+".webp "+w+"w").join(", ");
    image.sizes = "100vw";
    image.src = base+"photography/"+scenes[i].file+"-960.webp";
    try { await image.decode(); }
    catch { if (serial === request.current) setNotice("That stop is unavailable. The current stop remains."); return; }
    if (serial !== request.current) return;
    history.pushState(history.state, "", hash);
    setNotice("");
    select(i);
  }
  const s = scenes[index];
  useArtworkFragment(delivery ? s.id : "", "mela-delivery");
  useEffect(() => {
    if (!delivery) return;
    const followFragment = () => { request.current++; setNotice(""); select(deliveryIndex()); };
    window.addEventListener("hashchange", followFragment);
    window.addEventListener("popstate", followFragment);
    return () => {
      window.removeEventListener("hashchange", followFragment);
      window.removeEventListener("popstate", followFragment);
    };
  }, [delivery]);
  const src = base+(delivery ? "photography/" : "studio/")+s.file;
  const next = delivery ? ["melanina/","queen-califia/","studio/index.html#arrival"][index] : "";
  return <section id={delivery ? "mela-delivery" : undefined} className="dispatch" data-scene={s.id} aria-label={delivery?"Follow a parcel":"Replay a policy decision"}>
    <img className={delivery ? "dispatch-decoded" : undefined} key={s.id} src={delivery ? src+"-960.webp" : src+".webp"} srcSet={delivery ? [960, 1920, 3840].map(w => src+"-"+w+".webp "+w+"w").join(", ") : src+".webp 1672w, "+src+"-uhd.webp 3840w"}
      sizes="100vw" alt={s.alt} fetchPriority="high" />
    <div className="dispatch-copy" aria-live="polite" aria-atomic="true">
      <p className="dispatch-label">{delivery ? "Mela Nation   /   Delivery concept" : "Queen Califia   /   Cybersecurity AI"}</p>
      <h1 id={delivery ? s.id : undefined} tabIndex={delivery ? -1 : undefined}>{index === (delivery ? 1 : 0)
        ? (delivery?<>Mela <em>Nation</em></>:<>Queen <em>Califia</em></>)
        : s.title}</h1>
      <p>{s.body}</p>
      <div className={delivery ? "dispatch-links" : undefined}>
      {delivery && <a href={base+"photography/credits.html#"+s.file}>Illustrative photo credit ↗</a>}
      <a href={delivery ? base+next : "https://heruahmose.github.io/QueenCalifia-CyberAI/#"+s.id}>
        {delivery ? ["Visit the atelier","Follow the warning","Living Blueprint: unboxing"][index] : "Enter the Queen Califia demo"} ↗
      </a>
      {delivery && index !== 2 && (
        <a href={base+"studio/index.html#"+s.id}>Living Blueprint: {s.name.toLowerCase()} ↗</a>
      )}
      </div>
    </div>
    <nav aria-label={delivery?"Delivery stops":"Decision stages"}>
      <div><span>{delivery ? "Concord, NC  /  Fictional route" : "Recorded demo  /  Synthetic case"}</span><span>{s.time}</span></div>
      <div>{scenes.map((item,i)=>
        <button key={item.id} type="button" aria-pressed={index===i} onClick={()=>void openStop(i)}>
          <b>0{i+1}</b> {item.name}
        </button>)}</div>
      {delivery&&<p role="status" className="text-sm normal-case tracking-normal">{notice}</p>}
    </nav>
  </section>
}
