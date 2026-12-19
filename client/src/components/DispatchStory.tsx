import { useEffect, useRef, useState } from "react";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";

const chapters = {
  delivery: [
    { id:"mobility", file:"mobility", name:"Pickup", time:"5:55 PM",
      title:"At the door", alt:"The shopkeeper hands a parcel to the courier at dusk.",
      body:"Five minutes before closing, a shopkeeper steps out into the rain. Inside the last box is a MeLaNiNa jacket. The driver checks the address with her." },
    { id:"road", file:"road", name:"In transit", time:"6:08 PM",
      title:"Across town", alt:"A Mela Nation truck passes the lit storefronts at blue hour.",
      body:"One jacket. One promise to get it across Concord before dark. The gold triangle on the truck slips past the shop windows as a warning reaches dispatch." },
    { id:"arrival", file:"arrival", name:"Arrival", time:"6:16 PM",
      title:"The last knock", alt:"A woman opens her parcel and finds a bronze triangle on a folded jacket.",
      body:"The driver waits under the awning until someone answers. At the kitchen table, she finds the same triangle she saw through the window, sewn into the cloth." },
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
  const [opening, setOpening] = useState(false);
  async function openStop(i:number) {
    const serial = ++request.current;
    if (i === index) { setNotice(""); return; }
    setNotice(delivery ? "Preparing the next stop…" : "Preparing the next scene…");
    const image = new Image();
    image.srcset = base+"studio/"+scenes[i].file+".webp 1672w, "+base+"studio/"+scenes[i].file+"-uhd.webp 3840w";
    image.sizes = "100vw";
    image.src = base+"studio/"+scenes[i].file+".webp";
    try { await image.decode(); }
    catch { if (serial === request.current) setNotice(delivery ? "That stop is unavailable. The current stop remains." : "That scene is unavailable. The current scene remains."); return; }
    if (serial !== request.current) return;
    setNotice("");
    select(i);
  }
  function leaveOpening(skip = false) {
    request.current++;
    setNotice("");
    setOpening(false);
    select(0);
    if (skip) requestAnimationFrame(() => {
      const next = document.getElementById("califia-chapter-content");
      next?.focus();
    });
  }
  const s = scenes[index];
  useArtworkFragment(delivery ? s.id : "", "mela-delivery");
  useEffect(() => {
    if (!delivery) return;
    const followFragment = () => { request.current++; setNotice(""); select(deliveryIndex()); };
    window.addEventListener("hashchange", followFragment);
    return () => window.removeEventListener("hashchange", followFragment);
  }, [delivery]);
  const src = base+"studio/"+s.file;
  const next = delivery ? ["melanina/","queen-califia/","studio/index.html#arrival"][index] : "";
  return <section id={delivery ? "mela-delivery" : undefined} className={delivery ? "dispatch" : "dispatch dispatch-decision"} data-scene={s.id} aria-label={delivery?"Follow a parcel":"Replay a policy decision"}>
    <img className="dispatch-decoded" key={s.id} src={src+".webp"} srcSet={src+".webp 1672w, "+src+"-uhd.webp 3840w"}
      sizes="100vw" alt={s.alt} fetchPriority="high" />
    <div className="dispatch-copy" aria-live={delivery ? "polite" : undefined} aria-atomic={delivery || undefined}>
      <p className="dispatch-label">{delivery ? "Mela Nation   /   Delivery concept" : "Queen Califia   /   Cybersecurity AI"}</p>
      <h1 id={delivery ? s.id : undefined} tabIndex={delivery ? -1 : undefined}>{index === (delivery ? 1 : 0)
        ? (delivery?<>Mela <em>Nation</em></>:<>Queen <em>Califia</em></>)
        : s.title}</h1>
      {!delivery && (
        <div className="dispatch-opening-controls">
          <button type="button" aria-controls="califia-opening-caption" onClick={() => {
            if (!opening) { setOpening(true); void openStop(1); }
            else if (index === scenes.length - 1) leaveOpening();
            else void openStop(index + 1);
          }}>
            {opening ? (index === scenes.length - 1 ? "Finish opening" : "Next scene") : "Play cinematic opening"}
          </button>
          {opening ? <button type="button" onClick={() => leaveOpening(true)}>Skip opening</button>
            : <a href="#califia-chapter-content">Skip opening</a>}
        </div>
      )}
      <p id={delivery ? undefined : "califia-opening-caption"} aria-live="polite">{s.body}</p>
      <div className={delivery ? "dispatch-links" : undefined}>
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
      <p role="status" className="text-sm normal-case tracking-normal">{notice}</p>
    </nav>
  </section>
}
