import { BlueprintChapter } from "@/components/BlueprintChapter";
import { RouteOpening } from "@/components/route-openings/RouteOpening";
import { SourceStudies } from "@/components/SourceStudies";
import { Link } from "wouter";
import "./ReturnLedger.css";

export default function PeoplesFoundation() {
  return (
    <main className="return-ledger return-ledger--foundation">
      <BlueprintChapter
        index="07 / Return" title="The Peoples Foundation"
        line="Who keeps the seed?" frame="harvest" tone="return" focus="52% center"
        alt="Two women sharing a ripe tomato in a fictional community garden."
        description="The Peoples Foundation is a separate TRAI affiliate intended to support community benefit. EIN obtained; tax-exempt status pending counsel confirmation. The garden is a fictional scene, not a funded program."
        scene={{ id: "foundation", label: "The first tomato" }}
        next={{ id: "bridge", label: "Her hands on the keys" }}
      >
        <nav className="return-ledger-actions" aria-label="Explore the Foundation">
          <a href="#community-return">Trace community return ↓</a>
          <a href="#foundation-status">Entity status ↓</a>
        </nav>
      </BlueprintChapter>
      <section id="community-return" aria-label="Trace community return">
        <RouteOpening name="foundation" />
      </section>
      <section id="foundation-status" className="return-ledger-case" aria-labelledby="status-title">
        <p className="ceremonial-label">Entity and funding status</p>
        <h2 id="status-title">Separate affiliate. Proposed funding.</h2>
        <dl className="return-ledger-status">
          <div><dt>Entity</dt><dd>Separate regenerative-beneficiary affiliate · EIN obtained</dd></div>
          <div><dt>Tax status</dt><dd>Tax-exempt status pending counsel confirmation. No tax-exempt determination or recognition is represented.</dd></div>
          <div><dt>Community return</dt><dd>Not adopted or automatic. Any allocation depends on funded revenue, governing documents, agreements and applicable law. No grant or allocation is shown.</dd></div>
        </dl>
        <nav className="return-ledger-actions" aria-label="Continue exploring">
          <a href="https://calendly.com/aitconsult22/30min" target="_blank" rel="noopener noreferrer">Book a conversation ↗</a>
          <a href="mailto:aitconsult22@gmail.com">Email AIT Consulting ↗</a>
          <Link href="/trai-coin">Compare TRAI Coin ↗</Link>
        </nav>
      </section>
      <SourceStudies collection="foundation" />
    </main>
  );
}
