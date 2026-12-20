import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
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
  const reduceMotion = useReducedMotion() === true;
  const deliveryPlayback = useRef<HTMLButtonElement>(null);
  const [arrival, setArrival] = useState(() => delivery && document.documentElement.dataset.traiAuthoredEntry === "mela");
  const [playing, setPlaying] = useState(arrival);
  const [index, select] = useState(() => delivery && !arrival ? deliveryIndex() : 0);
  const scenes = chapters[kind];
  const request = useRef(0);
  const [notice,setNotice] = useState("");
  const [opening, setOpening] = useState(false);
  function pauseArrival() { request.current++; setNotice(""); setPlaying(false); }
  function beginDeliveryOpening() {
    request.current++;
    setNotice("");
    select(0);
    setArrival(true);
    setPlaying(!reduceMotion);
  }
  function closeDeliveryOpening() {
    pauseArrival();
    select(deliveryIndex());
    setArrival(false);
    requestAnimationFrame(() => deliveryPlayback.current?.focus({ preventScroll: true }));
  }
  function toggleDeliveryOpening() {
    if (!arrival) beginDeliveryOpening();
    else if (reduceMotion) closeDeliveryOpening();
    else if (playing) pauseArrival();
    else if (index === scenes.length - 1) beginDeliveryOpening();
    else setPlaying(true);
  }
  useEffect(() => {
    if (arrival) delete document.documentElement.dataset.traiAuthoredEntry;
  }, [arrival]);
  useEffect(() => {
    if (!playing) return;
    if (index >= scenes.length - 1) { setPlaying(false); return; }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) { pauseArrival(); return; }
    const stop = () => { if (motion.matches) pauseArrival(); };
    motion.addEventListener("change", stop);
    const next = window.setTimeout(() => void openStop(index + 1, true), 3400);
    return () => { window.clearTimeout(next); motion.removeEventListener("change", stop); };
  }, [index, playing, scenes.length]);
  async function openStop(i:number, automatic=false) {
    const serial = ++request.current;
    const hash = "#" + scenes[i].id;
    if (i === index) {
      if (delivery && !automatic && location.hash !== hash) history.pushState(history.state, "", hash);
      setNotice("");
      return;
    }
    setNotice(delivery ? "Preparing the next stop…" : "Preparing the next scene…");
    const image = new Image();
    const stem = base + (delivery ? "photography/" : "studio/") + scenes[i].file;
    image.srcset = delivery ? [960, 1920, 3840].map(w => stem+"-"+w+".webp "+w+"w").join(", ") : stem+".webp 1672w, "+stem+"-uhd.webp 3840w";
    image.sizes = "100vw";
    image.src = stem + (delivery ? "-960.webp" : ".webp");
    try { await image.decode(); }
    catch { if (serial === request.current) { if (automatic) setPlaying(false); setNotice(delivery ? "That stop is unavailable. The current stop remains." : "That scene is unavailable. The current scene remains."); } return; }
    if (serial !== request.current) return;
    if (delivery && !automatic) history.pushState(history.state, "", hash);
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
    const followFragment = () => { pauseArrival(); select(deliveryIndex()); };
    window.addEventListener("hashchange", followFragment);
    window.addEventListener("popstate", followFragment);
    return () => {
      window.removeEventListener("hashchange", followFragment);
      window.removeEventListener("popstate", followFragment);
    };
  }, [delivery]);
  const src = base+(delivery ? "photography/" : "studio/")+s.file;
  const next = delivery ? ["melanina/","queen-califia/","studio/index.html#arrival"][index] : "";
  return <section id={delivery ? "mela-delivery" : undefined} className={delivery ? "dispatch" : "dispatch dispatch-decision"} data-scene={s.id} aria-label={delivery?"Follow a parcel":"Replay a policy decision"}>
    <img className="dispatch-decoded" key={s.id} src={delivery ? src+"-960.webp" : src+".webp"} srcSet={delivery ? [960, 1920, 3840].map(w => src+"-"+w+".webp "+w+"w").join(", ") : src+".webp 1672w, "+src+"-uhd.webp 3840w"}
      sizes="100vw" alt={s.alt} fetchPriority="high" />
    <div className="dispatch-copy" aria-live={delivery ? "polite" : undefined} aria-atomic={delivery || undefined}>
      <p className="dispatch-label">{delivery ? "Mela Nation   /   Delivery concept" : "Queen Califia   /   Cybersecurity AI"}</p>
      <h1 id={delivery ? s.id : undefined} tabIndex={delivery ? -1 : undefined}>{index === (delivery ? 1 : 0)
        ? (delivery?<>Mela <em>Nation</em></>:<>Queen <em>Califia</em></>)
        : s.title}</h1>
      {delivery && <div className="dispatch-opening-controls" role="group" aria-label="Delivery opening playback">
        <button ref={deliveryPlayback} type="button" onClick={toggleDeliveryOpening}>
          {!arrival ? (reduceMotion ? "Open delivery sequence" : "Play delivery opening")
            : reduceMotion ? "Close opening"
            : playing ? "Pause opening" : index === scenes.length - 1 ? "Replay opening" : "Resume opening"}
        </button>
        {arrival && !reduceMotion && <button type="button" onClick={closeDeliveryOpening}>Skip opening</button>}
      </div>}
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
        <button key={item.id} type="button" aria-pressed={index===i} onClick={()=>{pauseArrival(); void openStop(i);}}>
          <b>0{i+1}</b> {item.name}
        </button>)}</div>
      <p role="status" className="text-sm normal-case tracking-normal">{notice}</p>
    </nav>
  </section>
}
