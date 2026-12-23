import { useId, useState } from "react";
import { Link } from "wouter";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";
import "./ReturnLedger.css";
import "./TraiCoinObservatory.css";
import TraiCoinAtlas from "./TraiCoinAtlas";

const evidence = [
  { label: "IP milestone", icon: "◇", example: "Filing receipt", proves: "A dated filing and matching applicant record establish that a submission occurred.", limits: "A filing number is not a granted patent or proof the invention works.", source: "USPTO serial + filing record", venture: "Tamerian Materials", route: "/materials" },
  { label: "Infrastructure", icon: "↗", example: "Public URL", proves: "An independently reached URL and timestamped checks establish the observed published page or service.", limits: "A reachable page does not establish full operation, performance or autonomy.", source: "Live URL + independently reproduced check", venture: "Queen Califia", route: "/queen-califia" },
  { label: "Operations", icon: "⌂", example: "Facility access", proves: "An applicable agreement and recorded operating hours can establish the documented operation.", limits: "An agreement alone is not proof of active facilities, customers or revenue.", source: "Lease or host agreement + operating hours", venture: "Mela Nation", route: "/mela-nation" },
  { label: "Education", icon: "∩", example: "Learning completion", proves: "Authorized aggregate enrollment and completion records can establish participation and the defined milestone.", limits: "Attendance alone does not establish competence or employment. Private learner details stay private.", source: "Enrollment + completion record", venture: "TechBridge", route: "/community" },
  { label: "Financial record", icon: "≋", example: "Reviewed accounts", proves: "Reviewed financial records can establish a specific recorded event within the scope of that review.", limits: "A recorded transaction is not profit, future revenue, token value or guaranteed return.", source: "Reviewed financials", venture: "True Mélange Φ", route: "/true-melange" },
  { label: "External award", icon: "✧", example: "Award letter", proves: "An independently authenticated award letter can establish the stated award and its conditions.", limits: "An award letter is not proof of disbursement, future funding or Foundation approval.", source: "Official award letter + conditions", venture: "The Peoples Foundation", route: "/peoples-foundation" },
] as const;

const organs = [
  ["01", "Skeleton", "Tamerian Materials", "/materials"],
  ["02", "Heart", "True Mélange Φ", "/true-melange"],
  ["03", "Brain", "Queen Califia", "/queen-califia"],
  ["04", "Vessels", "Mela Nation", "/mela-nation"],
  ["05", "Skin", "MeLaNiNa", "/melanina"],
  ["06", "Hands", "TechBridge", "/community"],
  ["07", "Lymphatic", "The Peoples Foundation", "/peoples-foundation"],
] as const;

const docket = [
  { button: "Propose", title: "01 / Put it on the record", copy: "Example only: TechBridge proposes digital-skills workshops. Define the intended community need, budget and evidence of completion before requesting an allocation." },
  { button: "Review", title: "02 / Decide who can decide", copy: "Proposed governing rules would identify eligible reviewers, record conflicts and preserve an independent decision. A verified milestone is not itself approval to spend; the ventures remain separate entities." },
  { button: "Account", title: "03 / Follow the decision", copy: "If the allocation were authorized under applicable agreements and funded, link the decision, amount and subsequently reported outcome. No allocation, payment or community credit is issued in this illustration." },
] as const;

type Review = "pending" | "missing" | "verified";

// Original scalable editorial diagram. Rings represent workflow states, never
// circulating assets or a deployed blockchain. Nothing is stored or submitted.
function EvidenceDiagram({ review, instance }: { review: Review; instance: string }) {
  const verified = review === "verified";
  const missing = review === "missing";
  return (
    <svg className="coin-evidence-map" viewBox="0 0 720 420" role="img" aria-labelledby={instance + "-diagram-title"} data-review-state={review}>
      <title id={instance + "-diagram-title"}>{verified ? "Illustrative verified path from evidence through independent review to a record" : missing ? "Illustrative evidence gap stops the path before the record" : "Illustrative evidence path awaiting independent review"}</title>
      <defs>
        <radialGradient id={instance + "-field"}>
          <stop offset="0" stopColor="#315a54" stopOpacity=".75" />
          <stop offset="1" stopColor="#06100f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={instance + "-line"}>
          <stop stopColor="#c39855" />
          <stop offset=".5" stopColor="#d4f5e6" />
          <stop offset="1" stopColor="#7baea0" />
        </linearGradient>
        <pattern id={instance + "-grid"} width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M38 0H0V38" fill="none" stroke="#9fbf9d" strokeOpacity=".07"/>
        </pattern>
      </defs>
      <rect width="720" height="420" fill={"url(#" + instance + "-grid)"} />
      <ellipse cx="360" cy="205" rx="300" ry="185" fill={"url(#" + instance + "-field)"} />
      <g fill="none" stroke="#83ac9a" strokeOpacity=".23">
        {[84,114,148,182].map(r => <circle key={r} cx="360" cy="204" r={r} />)}
        <path d="M28 204H692M360 28V392M164 70l392 268M556 70L164 338" strokeDasharray="4 8"/>
        <path d="M360 22 680 204 360 386 40 204Z"/>
      </g>
      <g fill="none" stroke={"url(#" + instance + "-line)"} strokeWidth="2">
        <path className="coin-line-first" pathLength="1" d="M110 204H280" />
        <path className="coin-line-next" d="M440 204H610" opacity={verified ? 1 : .25} strokeDasharray={verified ? undefined : "5 9"} />
        <circle cx="105" cy="204" r="55" strokeOpacity=".75" />
        <circle cx="360" cy="204" r="79" strokeWidth="1.5" />
        <circle cx="615" cy="204" r="55" strokeOpacity={verified ? 1 : .34} />
      </g>
      <g fill="#112923" stroke="#b0d4c1" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M83 170h32l15 15v46H83zM115 170v15h15" />
        <path d="M94 194h25m-25 12h21m-21 12h16" fill="none" />
        <path d="M360 155l42 24v48l-42 24-42-24v-48z" fill={missing ? "#3e2820" : "#163d30"} stroke={missing ? "#f3c785" : "#cdebd9"} />
        {missing ? <path d="M342 187l36 35m0-35-36 35" stroke="#f3c785" strokeWidth="5" fill="none" /> : verified ? <path d="M337 205l15 15 32-35" stroke="#d5fde5" strokeWidth="4" fill="none" /> : <path d="M345 204h30m-15-15v30" stroke="#dcd6a8" strokeWidth="3" />}
        <rect x="590" y="177" width="50" height="55" rx="4" fill={verified ? "#21483b" : "#111c1a"} opacity={verified ? 1 : .44} />
        <path d="M600 190h30m-30 11h30m-30 11h20" fill="none" opacity={verified ? 1 : .35} />
      </g>
      <g fontFamily="ui-monospace,monospace" textAnchor="middle" fontSize="22" letterSpacing="1">
        <text x="105" y="104" fill="#e0bf7c">01</text><text x="105" y="304" fill="#edf6e8">EVIDENCE</text>
        <text x="360" y="94" fill={missing ? "#f3c785" : "#b2e1d1"}>02</text><text x="360" y="318" fill="#edf6e8">REVIEW</text>
        <text x="615" y="104" fill={verified ? "#b2e1d1" : "#b7bcb2"}>03</text><text x="615" y="304" fill={verified ? "#edf6e8" : "#b7bcb2"}>RECORD</text>
        <text x="360" y="368" fill={verified ? "#b2e1d1" : missing ? "#f3c785" : "#e0bf7c"}>{verified ? "HYPOTHETICAL · RECORD ONLY" : missing ? "HOLD · EVIDENCE REQUIRED" : "AWAITING REVIEW"}</text>
      </g>
      <circle className="coin-flow-point" cx="227" cy="204" r="4" fill="#d0f4e0" />
      {verified && <circle cx="546" cy="204" r="4" fill="#d0f4e0" />}
    </svg>
  );
}

export default function TraiCoin() {
  useArtworkFragment("decision-ledger");
  const [selected, setSelected] = useState(0);
  const [review, setReview] = useState<Review>("pending");
  const [step, setStep] = useState(-1);
  const id = useId();
  const frame = docket[step];
  const item = evidence[selected];
  const photo = import.meta.env.BASE_URL + "photography/";
  return (
    <main className="return-ledger return-ledger--coin">
      <section className="return-ledger-mast coin-mast">
        <div className="return-ledger-title">
          <p className="ceremonial-label">Coordination concept · Not issued</p>
          <h1>TRAI Coin</h1>
          <p className="coin-thesis">Proof of progress.<br /><em>Not promised return.</em></p>
          <p>Evidence comes first under the Mandate of Mistrust. TRAI Coin is a proposed means of coordinating participation across the TRAI organism, not an issued asset, funding claim, treasury or public offering. The underlying progress record can exist without a token.</p>
          <nav className="return-ledger-actions" aria-label="Explore the TRAI Coin concept">
            <a href="#decision-ledger">Enter the proof observatory ↓</a>
            <a href="#participation-road">Explore rollout ↓</a>
            <Link href="/peoples-foundation">The Peoples Foundation ↗</Link>
          </nav>
        </div>
        <figure className="coin-hero-plate">
          <div className="coin-photo-frame">
            <img alt="Long-exposure traffic paths crossing through a city at night, an editorial metaphor for connected activity." src={photo + "network-1920.webp"} srcSet={[960,1920,3840].map(w => photo + "network-" + w + ".webp " + w + "w").join(", ")} sizes="(min-width: 760px) 50vw, 92vw" width={3840} height={2160} fetchPriority="high" decoding="async" />
            <svg className="coin-hero-atlas" viewBox="0 0 600 380" aria-hidden="true" fill="none">
              <g stroke="#d8b77a" strokeWidth="1.2" opacity=".82">
                {[76,101,129,159].map(r => <circle key={r} cx="300" cy="190" r={r} />)}
                <path d="M300 27 456 106 480 256 300 346 120 256 144 106Z"/>
                <path d="M300 27V346M144 106 480 256M456 106 120 256" strokeDasharray="3 6"/>
              </g>
              <g stroke="#bde4cf" strokeWidth="2" fill="#11251f">
                {[[300,27],[456,106],[480,256],[300,346],[120,256],[144,106]].map(([x,y]) => <circle key={x+"-"+y} cx={x} cy={y} r="5" />)}
                <path d="M267 158h66v64h-66zM278 173h44m-44 13h35m-35 13h39" />
              </g>
            </svg>
            <span className="coin-hero-label">The record sits at the center</span>
          </div>
          <figcaption>Editorial city photograph with a symbolic evidence diagram; not a live ledger.<span className="coin-photo-links"><a href={photo+"credits.html#network"} target="_blank" rel="noopener noreferrer">Photo credit ↗</a><a href={photo+"network-3840.webp"} target="_blank" rel="noopener noreferrer">4K photo ↗</a></span></figcaption>
        </figure>
      </section>

      <section className="return-ledger-case coin-observatory scroll-mt-24" id="decision-ledger" tabIndex={-1} aria-labelledby="decision-title">
        <p className="ceremonial-label">Proof of progress / Interactive concept · No funds move</p>
        <h2 id="decision-title">The Evidence Observatory</h2>
        <p>Choose a milestone. Follow its evidence through independent review. Change the hypothetical review result to see why a missing record must stop the path. This is a local illustration, not an actual verification, credit or transaction.</p>
        <div className="coin-workbench">
          <div className="coin-evidence-index" id={id+"-choices"} role="group" aria-label="Evidence classes">
            {evidence.map((entry, i) => (
              <button key={entry.label} type="button" data-evidence-choice={i} aria-controls={id+"-evidence"} aria-pressed={i===selected} onClick={event => { setSelected(i); setReview("pending"); if (event.detail > 0 && matchMedia("(max-width: 759px)").matches) document.getElementById(id+"-evidence")?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}>
                <span className="coin-choice-index">0{i + 1}</span><span aria-hidden="true" className="coin-choice-icon">{entry.icon}</span><span>{entry.label}</span>
              </button>
            ))}
          </div>
          <div className="coin-evidence-instrument" id={id+"-evidence"}>
            <div className="coin-map-frame">
              <div className="coin-map-header"><span>{item.label.toUpperCase()} / EVIDENCE PATH</span><span>SIMULATION ONLY</span></div>
              <EvidenceDiagram review={review} instance={id.replace(/[^a-zA-Z0-9_-]/g,"")+"-proof"} />
            </div>
            <div className="coin-review">
              <p>Try a hypothetical review:</p>
              <div className="coin-review-controls" role="group" aria-label="Illustrative evidence review">
                <button type="button" data-review-choice="missing" aria-pressed={review==="missing"} onClick={() => setReview("missing")}>Evidence missing</button>
                <button type="button" data-review-choice="verified" aria-pressed={review==="verified"} onClick={() => setReview("verified")}>Hypothetically verified</button>
              </div>
              <p className="coin-review-result" role="status" data-evidence-result={review}>{review==="missing" ? "HOLD — a gap in evidence prevents recording a verified claim." : review==="verified" ? "RECORD ONLY — this simulated milestone could enter a transparency record. No credit was minted; no spending or ownership is authorized." : "AWAITING REVIEW — an assertion alone is insufficient."}</p>
            </div>
            <div className="coin-evidence-detail" aria-live="polite" aria-atomic="true">
              <p className="coin-micro">Evidence class 0{selected+1} / {item.label}</p>
              <h3>{item.example}</h3>
              <dl>
                <div><dt>What to inspect</dt><dd>{item.source}</dd></div>
                <div><dt>What it could establish</dt><dd>{item.proves}</dd></div>
                <div><dt>What it cannot establish</dt><dd>{item.limits}</dd></div>
              </dl>
              <Link href={item.route}>Explore {item.venture} ↗</Link> <button type="button" className="coin-choose-again" onClick={() => { const control = document.getElementById(id+"-choices")?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]'); control?.focus({ preventScroll: true }); control?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}>Choose another evidence class ↑</button>
            </div>
          </div>
        </div>
      </section>

      <section className="return-ledger-case coin-organism" aria-labelledby="coin-organ-title">
        <p className="ceremonial-label">One organism / Seven distinct organs</p>
        <h2 id="coin-organ-title">Shared evidence, distinct responsibilities</h2>
        <p>The proposed coordination layer would relate each venture’s separately evidenced progress to the whole organism, without collapsing ownership, legal status, approvals or results into one asset.</p>
        <TraiCoinAtlas organs={organs} evidence={evidence} />
        <p className="coin-direct-label">Direct venture links</p>
        <div className="coin-organs">{organs.map(([n, role, name, route]) => <Link key={n} href={route} className="coin-organ"><span className="coin-organ-num">{n}</span><span><small>{role}</small><strong>{name}</strong></span><span aria-hidden="true">↗</span></Link>)}</div>
        <nav className="return-ledger-actions" aria-label="Venture ecosystem"><Link href="/">Return to the organism ↗</Link><a href="https://techbridge-collective.org/">TechBridge site ↗</a><a href="https://tamerian-materials.com/">Tamerian Materials site ↗</a><a href="https://heruahmose.github.io/blue-gold-daily/">Blue-Gold Daily ↗</a></nav>
      </section>

      <section className="return-ledger-case" aria-labelledby="proposal-title">
        <p className="ceremonial-label">Illustrated decision / No funds move</p>
        <h2 id="proposal-title">Follow one proposal</h2>
        <div className="return-ledger-track" role="group" aria-label="Follow the proposal">
          {docket.map((entry, i) => (
            <button key={entry.button} type="button" aria-controls={id+"-proposal"} aria-pressed={i===step} onClick={() => setStep(i)}><small>0{i+1}</small>{entry.button}</button>
          ))}
        </div>
        <div id={id+"-proposal"} className="return-ledger-readout" aria-live="polite" aria-atomic="true">
          {frame ? <><h3>{frame.title}</h3><p>{frame.copy}</p></> : <p>Select a step to see what would go on the record.</p>}
        </div>
        <nav className="return-ledger-actions" aria-label="Community return"><Link href="/peoples-foundation">Explore the independent Foundation ↗</Link><Link href="/queen-califia">Explore Queen Califia’s human-authorized review ↗</Link></nav>
      </section>

      <section className="return-ledger-case coin-rollout" id="participation-road" aria-labelledby="rollout-title">
        <p className="ceremonial-label">Participation before speculation</p>
        <h2 id="rollout-title">Prove necessity before issuance.</h2>
        <ol className="coin-horizons">
          <li><span>01 / FIRST</span><h3>Transparency ledger</h3><p>Proposed public progress record with reviewed evidence and appropriately redacted details. It can stand independently of a token.</p></li>
          <li><span>02 / CONDITIONAL</span><h3>Community credits</h3><p>Consider non-financial recognition only if a demonstrated coordination need, governing rules and safeguards justify it. Any future credit would require independently verified progress with evidence attached. No credits are issued here.</p></li>
          <li><span>03 / DEFERRED</span><h3>Any regulated offering</h3><p>Only after applicable legal, technical and operational review. No classification or clearance is represented, and no offering is open.</p></li>
        </ol>
        <details>
          <summary>What would have to happen before any launch?</summary>
          <p>Independent evidence review, governing documents, participant rights, conflict-of-interest rules and applicable legal, regulatory, security and consumer-protection review. No issued asset, deployed contract, exchange listing, yield, equity, revenue share or ownership right is offered here. The concept is not investment, legal, tax or securities advice.</p>
          <p>General regulatory references: <a href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/transactions-involving-crypto-assets" target="_blank" rel="noopener noreferrer">SEC crypto asset transactions ↗</a> · <a href="https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-persons-administering" target="_blank" rel="noopener noreferrer">FinCEN virtual currency guidance ↗</a>.</p>
        </details>
      </section>
    </main>
  );
}
