import { BlueprintChapter } from "@/components/BlueprintChapter";
import { RouteOpening } from "@/components/route-openings/RouteOpening";
import { SourceStudies } from "@/components/SourceStudies";
import { Link } from "wouter";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";
import "./ReturnLedger.css";

export default function PeoplesFoundation() {
  useArtworkFragment("community-return");
  useArtworkFragment("foundation-entity");
  useArtworkFragment("foundation-purpose");
  useArtworkFragment("foundation-governance");
  useArtworkFragment("foundation-evidence");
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
      <section id="community-return" tabIndex={-1} aria-label="Trace community return">
        <RouteOpening name="foundation" />
      </section>
      <section id="foundation-status" className="return-ledger-case" aria-labelledby="status-title">
        <p className="ceremonial-label">Entity and funding status</p>
        <h2 id="status-title">Separate affiliate. Proposed funding.</h2>
        <dl className="return-ledger-status">
          <div><dt id="foundation-entity" tabIndex={-1}>Entity and tax status</dt><dd>Separate regenerative-beneficiary affiliate · EIN obtained. Tax-exempt status pending counsel confirmation. No tax-exempt determination or recognition is represented.</dd></div>
          <div><dt id="foundation-purpose" tabIndex={-1}>Intended program areas</dt><dd>Bereavement, violence interruption, youth athletics and community wellbeing are intended areas. Digital navigation coordination with TechBridge is planned, not a delivered service.</dd></div>
          <div><dt id="foundation-governance" tabIndex={-1}>Community return</dt><dd>Not adopted or automatic. Any allocation depends on funded revenue, governing documents, agreements, applicable law and counsel review. No grant or allocation is shown.</dd></div>
          <div><dt id="foundation-evidence" tabIndex={-1}>Intended accountability</dt><dd>The proposed safeguard is a public record of how value is allocated. No funded program, grant award or measured impact is represented by this exhibit.</dd></div>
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
