import { useId, useState } from "react";
import { Link } from "wouter";
import { Photo } from "@/components/Photo";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";
import "./ReturnLedger.css";

const docket = [
  { button: "Propose", title: "01 / Put it on the record", copy: "Example: TechBridge proposes funding digital-skills workshops. The proposal names who would benefit, what it would cost and how to tell whether it helped." },
  { button: "Review", title: "02 / Decide who can decide", copy: "The proposed rules would identify eligible decision-makers, require conflict disclosures and record the result. The ventures would remain separate entities." },
  { button: "Account", title: "03 / Follow the decision", copy: "If an allocation were approved and funded, an auditable record would connect the decision to the amount and the reported outcome. This is an illustration, not an allocation." },
] as const;

export default function TraiCoin() {
  useArtworkFragment("decision-ledger");
  const [step, setStep] = useState(-1);
  const id = useId();
  const frame = docket[step];
  return (
    <main className="return-ledger return-ledger--coin">
      <section className="return-ledger-mast">
        <div className="return-ledger-title">
          <p className="ceremonial-label">Governance concept · Not issued</p>
          <h1>TRAI Coin</h1>
          <p>TRAI Coin is a proposal for how the separate TRAI ventures could make and document shared decisions. It is not a live token, treasury or public offering.</p>
          <nav className="return-ledger-actions" aria-label="Explore the TRAI Coin concept">
            <a href="#decision-ledger">Trace a decision ↓</a>
            <Link href="/peoples-foundation">The Peoples Foundation ↗</Link>
          </nav>
        </div>
        <div className="return-ledger-photo"><Photo name="network" /></div>
      </section>
      <section className="return-ledger-case scroll-mt-24" id="decision-ledger" tabIndex={-1} aria-labelledby="decision-title">
        <p className="ceremonial-label">Illustrated decision · No funds move</p>
        <h2 id="decision-title">Follow one proposal</h2>
        <div className="return-ledger-track" role="group" aria-label="Follow the proposal">
          {docket.map((item, i) => (
            <button key={item.button} type="button" aria-controls={id} aria-pressed={i === step} onClick={() => setStep(i)}>
              <small>0{i + 1}</small>{item.button}
            </button>
          ))}
        </div>
        <div id={id} className="return-ledger-readout" aria-live="polite" aria-atomic="true">
          {frame ? <><h3>{frame.title}</h3><p>{frame.copy}</p></> : <p>Select a step to see what would go on the record.</p>}
        </div>
        <details>
          <summary>What would have to happen before launch?</summary>
          <p>Governing documents, participant rights, counsel and regulatory review, treasury and custody controls, and independent technical review. There is no issued asset, deployed contract, exchange listing, yield, equity, revenue share or ownership right offered here.</p>
        </details>
        <nav className="return-ledger-actions" aria-label="Continue exploring">
          <Link href="/">Return to the organism ↗</Link>
          <Link href="/queen-califia">Explore Queen Califia ↗</Link>
        </nav>
      </section>
    </main>
  );
}
