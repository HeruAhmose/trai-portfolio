import { useEffect, useRef, useState } from "react";

const studio = import.meta.env.BASE_URL + "studio/";
type View = { file: string; label: string; text: string; position?: string };
const city: View[] = [
  {file:"meridian",label:"Above the terraces",text:"The rail viaduct carries the eye into the watershed. This is concept art for an unbuilt city."},
  {file:"city",label:"At the waterline",text:"Drop to the river. Piers and terraces bring the city to the scale of a crossing."},
  {file:"horizon",label:"After the rain",text:"Step back to the skyline. The same valley holds the routes we crossed."},
];
const atelier: View[] = [
  {file:"fashion",label:"The seam",text:"Start with the jacket in the mill. The pattern travels through construction, not a printed emblem.",position:"64% center"},
  {file:"couture",label:"The turn",text:"Move from seam to silhouette. The turn reveals how volume travels across the garment.",position:"52% center"},
  {file:"melanina",label:"The fit room",text:"Study the Column, the Mantle and the Fold as proportion studies, not finished stock.",position:"center"},
];

function FrameRoom({id, title, views, mode}: {id:string; title:string; views:View[]; mode:"city"|"atelier"}) {
  const [arrival, setArrival] = useState(() => mode === "atelier" && document.documentElement.dataset.traiAuthoredEntry === "melanina");
  const [playing, setPlaying] = useState(arrival);
  const room = useRef<HTMLElement>(null);
  const [current,setCurrent] = useState(0);
  const [outgoing,setOutgoing] = useState<number|null>(null);
  const [notice,setNotice] = useState("");
  const serial = useRef(0);
  const timer = useRef<number|null>(null);
  useEffect(() => () => {
    serial.current++;
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);
  function pause() { serial.current++; setNotice(""); setPlaying(false); }
  useEffect(() => {
    if (!arrival) return;
    delete document.documentElement.dataset.traiAuthoredEntry;
    room.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [arrival]);
  useEffect(() => {
    if (!playing) return;
    if (current >= views.length - 1) { setPlaying(false); return; }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) { pause(); return; }
    const stop = () => { if (motion.matches) pause(); };
    motion.addEventListener("change", stop);
    const next = window.setTimeout(() => void reveal(current + 1, true), 3400);
    return () => { window.clearTimeout(next); motion.removeEventListener("change", stop); };
  }, [current, playing, views.length]);
  async function reveal(index:number, automatic=false) {
    const ticket = ++serial.current;
    if (index === current) { setNotice(""); return; }
    setNotice("Preparing the next frame…");
    const next = new Image();
    next.src = studio+views[index].file+".webp";
    try { await next.decode(); }
    catch { if (ticket === serial.current) { if (automatic) setPlaying(false); setNotice("That frame is unavailable. The current view remains."); } return; }
    if (ticket !== serial.current) return;
    if (timer.current !== null) window.clearTimeout(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOutgoing(null);
    } else {
      setOutgoing(current);
      timer.current = window.setTimeout(() => setOutgoing(null), 440);
    }
    setCurrent(index);
    setNotice("");
  }
  function still(index:number, prior=false) {
    const view = views[index];
    return <img key={view.file} src={studio+view.file+".webp"} width={1672} height={941} alt={prior?"":view.label+" — concept artwork"} aria-hidden={prior||undefined}
      className={prior?"opening-outgoing":""} style={{objectPosition:view.position}} />;
  }
  return <section ref={room} className={"scroll-mt-24 venture-opening opening-"+mode} aria-labelledby={id}>
    <div>
      <p className="opening-kicker">{mode==="city"?"Meridian / a city proposal":"Pyramid No Scheme / an atelier study"}</p>
      <h2 id={id}>{title}</h2>
      {arrival && <div role="group" aria-label="Atelier opening playback">
        <button type="button" onClick={() => playing ? pause() : (current === views.length - 1 ? (setCurrent(0), setPlaying(true)) : setPlaying(true))}>{playing ? "Pause opening" : current === views.length - 1 ? "Replay opening" : "Resume opening"}</button>
        <button type="button" onClick={() => { pause(); setArrival(false); }}>Skip opening</button>
      </div>}
      <div role="group" aria-label={mode==="city"?"Choose an approach":"Choose a fitting view"}>{views.map((view,index)=>
        <button type="button" key={view.file} aria-pressed={current===index} onClick={()=>{pause(); void reveal(index);}}>{mode==="city"&&<span aria-hidden="true">0{index+1} / </span>}{view.label}</button>)}</div>
      <p aria-live="polite">{notice||views[current].text}</p>
    </div>
    <figure className="opening-frame">{still(current)}{outgoing!==null&&still(outgoing,true)}</figure>
  </section>;
}
export const MeridianOpening=()=> <FrameRoom id="meridian-opening" title="Approach the city" views={city} mode="city"/>;
export const AtelierOpening=()=> <FrameRoom id="atelier-opening" title="From cut to silhouette" views={atelier} mode="atelier"/>;

const evidence = [
  "This standing-wave illustration is a concept, not a recorded signal.",
  "The highlighted region is where a proposed coupling experiment would look for a response.",
  "A claim would require calibrated readings, controls and uncertainty. None are shown here.",
];
export function AetherOpening() {
  const [stage,setStage]=useState(0);
  return <section className="venture-opening opening-aether" aria-labelledby="aether-opening">
    <div><p className="opening-kicker">Project Aether / evidence study</p><h2 id="aether-opening">Read the instrument</h2>
      <div role="group" aria-label="Evidence boundary">{["Pattern","Proposed coupling","What would count"].map((label,index)=><button key={label} type="button" aria-pressed={stage===index} onClick={()=>setStage(index)}>{label}</button>)}</div>
      <p aria-live="polite">{evidence[stage]}</p></div>
    <figure className="opening-frame opening-instrument">
      <img src={studio+"aether.webp"} width={1672} height={941} alt="" />
      {stage>=1&&<svg viewBox="0 0 490 190" preserveAspectRatio="none" role="img" aria-label={stage===1?"Illustrative probe window":"Illustrative comparison points, not readings"}>
        <rect x="204" y="40" width="82" height="112" fill="#eac28122" stroke="#ffda94" strokeWidth="2" />
        {stage===2&&<g fill="none" stroke="#b5ecfa" strokeWidth="2"><path d="M125 151H365" strokeDasharray="5 6"/><circle cx="125" cy="151" r="9"/><circle cx="365" cy="151" r="9"/></g>}
      </svg>}
    </figure>
  </section>;
}
