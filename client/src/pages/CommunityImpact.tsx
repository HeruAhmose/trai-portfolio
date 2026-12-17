import { BlueprintChapter } from "@/components/BlueprintChapter";
import { motion } from "framer-motion";
import TechMinutesDashboard from "@/components/TechMinutesDashboard";

const pillars = [
  {
    title: "Proposed Help Desks",
    copy: "The pilot model proposes recurring in-person digital navigation with paid Navigators. No active hub or partner commitment is represented here.",
  },
  {
    title: "Deterministic H.K. Triage",
    copy: "The TechBridge runtime uses bounded in-browser decision logic for step-by-step routing. It does not request credentials or replace a human Navigator.",
  },
  {
    title: "Proposed TechMinutes® Reporting",
    copy: "The measurement design records minutes, issue category, and resolution status without personal information. No live outcome dataset is represented.",
  },
];

const hubPlan = [
  { name: "Concord flagship", stage: "Proposed first pilot", detail: "One host to be selected. No commitment or scheduled hours." },
  { name: "Wider Cabarrus County", stage: "After pilot validation", detail: "Expansion depends on outcomes, funding and partner readiness." },
];

export default function CommunityImpact() {
  return (
    <div className="min-h-screen" style={{ background: "#081016" }}>
      <BlueprintChapter
        index="06 / Access" title="TECHBRIDGE COLLECTIVE"
        line="Her hands stay on the keys." frame="bridge" tone="access" focus="58% center"
        alt="A fictional Digital Navigator points to a laptop while the resident works at the keyboard."
        description="In the film, a Navigator pulls up a chair rather than taking over. TechBridge proposes its first Digital Navigator pilot in Concord, serving Cabarrus County. No hub is open and no host is confirmed."
        scene={{ id: "bridge", label: "Her hands on the keys" }}
        next={{ id: "foundation", label: "The first tomato" }}
      >
        <dl className="blueprint-facts">
          <div><dt>Current state</dt><dd>Designed · not operating</dd></div>
          <div><dt>Achieved outcomes</dt><dd>None reported</dd></div>
          <div><dt>Host commitments</dt><dd>None confirmed</dd></div>
        </dl>
      </BlueprintChapter>
      <div>
        <section className="container mx-auto border-t border-border px-4 py-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="mb-3 text-2xl font-bold text-foreground">
              THREE-PILLAR PILOT MODEL
            </h2>
            <p className="mb-8 max-w-3xl text-foreground/65">
              Every element below is a design commitment or validation target
              until an operating pilot produces verifiable records.
            </p>
            <ol className="blueprint-ledger max-w-4xl">
              {pillars.map(pillar => (
                <li key={pillar.title}>
                  <h3 className="text-lg font-semibold text-foreground">{pillar.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">{pillar.copy}</p>
                </li>
              ))}
            </ol>
          </motion.div>
        </section>

        <section className="container mx-auto border-t border-border px-4 py-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <h2 className="mb-3 text-2xl font-bold text-foreground">
              PILOT PLANNING DASHBOARD
            </h2>
            <p className="mb-8 max-w-3xl text-foreground/65">
              Targets and measurement design only. This is not a live impact
              dashboard.
            </p>
            <TechMinutesDashboard isActive />
          </motion.div>
        </section>

        <section className="container mx-auto border-t border-border px-4 py-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="mb-3 text-2xl font-bold text-foreground">
              PROPOSED HUB SEQUENCE
            </h2>
            <p className="mb-8 max-w-3xl text-foreground/65">
              Geographic targets do not name or imply committed host
              organizations.
            </p>
            <ol className="blueprint-ledger max-w-4xl">
              {hubPlan.map(hub => (
                <li key={hub.name}>
                  <h3 className="text-lg font-semibold text-foreground">{hub.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">{hub.stage}. {hub.detail}</p>
                </li>
              ))}
            </ol>
          </motion.div>
        </section>

        <section className="container mx-auto border-t border-border px-4 py-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="max-w-3xl"
          >
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              H.K. DETERMINISTIC TRIAGE
            </h2>
            <p className="mb-6 text-foreground/80">
              Named for bridge builder Horace King, the TechBridge H.K.
              interface provides bounded routing and guidance between human
              visits. It is not a generative authority and does not claim
              completed service outcomes.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Step-by-step bounded guidance",
                "Portal navigation",
                "Human escalation paths",
                "No credential requests",
              ].map(feature => (
                <div
                  key={feature}
                  className="rounded border border-border bg-card p-4 font-semibold text-foreground"
                >
                  {feature}
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="container mx-auto border-t border-border px-4 py-16 text-center">
          <h2 className="mb-5 text-3xl font-bold text-foreground">
            Review the TechBridge public experience
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-foreground/70">
            The dedicated site carries the current pilot design, H.K. runtime,
            and participation paths.
          </p>
          <a
            href="https://techbridge-collective.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded bg-primary px-8 py-3 font-mono text-sm tracking-widest text-background transition-colors hover:bg-primary/80"
          >
            OPEN TECHBRIDGE
          </a>
        </section>
      </div>
    </div>
  );
}
