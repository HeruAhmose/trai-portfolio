import ExternalMeasuredReference from "@/components/research/ExternalMeasuredReference";
import AetherPlateLab from "@/components/research/AetherPlateLab";
import { BlueprintChapter } from "@/components/BlueprintChapter";
import { SourceStudies } from "@/components/SourceStudies";
import { StudioPlate } from "@/components/Photo";
import { useArtworkFragment } from "@/hooks/useArtworkFragment";
import { motion } from "framer-motion";

export default function ResearchLab() {
  useArtworkFragment("helm");
  useArtworkFragment("engine");
  useArtworkFragment("aether-resonance-lab");
  useArtworkFragment("aether-external-evidence");
  return (
    <div className="min-h-screen">
      <BlueprintChapter
        index="01 / Resonance" title="RESEARCH LAB"
        line="Where the light holds still." frame="aether" tone="matter"
        alt="An artist’s study showing blue and gold waves converging at a luminous center."
        description="2026 preprint, not peer reviewed: Architected Multi-Modal Coupling proposes that arranging constituents inside a hemp-derived carbon composite could produce measurable coupled responses. Its 51 peer-reviewed references support individual mechanisms, not integrated performance."
        scene={{ id: "aether", label: "Where the light holds still" }}
        next={{ id: "tamerian", label: "The cut edge" }}
      />
      <section
        id="aether-resonance-lab"
        tabIndex={-1}
        aria-labelledby="aether-resonance-lab-title"
        className="container mx-auto scroll-mt-24 px-4 pt-12 pb-16"
      >
        <p className="text-xs uppercase tracking-widest text-[#dbbe8e]">
          Project Aether / Research instrument
        </p>
        <h2 id="aether-resonance-lab-title" className="mt-4 font-serif text-4xl">
          Aether Genesis
        </h2>
        <AetherPlateLab />
      </section>
      <ExternalMeasuredReference />
      <SourceStudies collection="aether" />


      <section className="photo-split container mx-auto border-t border-border px-4 py-16 scroll-mt-24" id="helm" tabIndex={-1} aria-labelledby="helm-title">
        <StudioPlate id="helm" lazy />
        <div>
          <p className="text-xs uppercase tracking-widest text-[#dbbe8e]">Design study 02 / Interface</p>
          <h2 id="helm-title" className="my-5 font-serif text-4xl">The Tamerian Helm</h2>
          <p className="max-w-xl text-lg leading-relaxed text-foreground/80">
            How could a wearable interface leave the person in control? Proposed device; neural performance has yet to be demonstrated.
          </p>
        </div>
      </section>
      <section className="photo-split container mx-auto border-t border-border px-4 py-16 scroll-mt-24" id="engine" tabIndex={-1} aria-labelledby="engine-title">
        <StudioPlate id="engine" lazy />
        <div>
          <p className="text-xs uppercase tracking-widest text-[#dbbe8e]">Design study 03 / Form</p>
          <h2 id="engine-title" className="my-5 font-serif text-4xl">The Tamerian Engine</h2>
          <p className="max-w-xl text-lg leading-relaxed text-foreground/80">Proposed form study. Performance remains unverified.</p>
          <a className="mt-5 inline-flex min-h-11 items-center text-[#dbbe8e] underline underline-offset-4" href={import.meta.env.BASE_URL + "studio/engine-materials.html"}>Inspect labeled materials ↗</a>
        </div>
      </section>
      <SourceStudies collection="tamerian" />


      {/* Featured Publication */}
      <section className="container mx-auto px-4 py-16 border-t border-border">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl"
        >
          <h2 className="text-2xl font-bold text-foreground mb-8">
            FEATURED PREPRINT
          </h2>
          <div className="p-8 rounded border border-primary bg-card neon-border space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">
                Architected Multi-Modal Coupling: A Testable Hypothesis for
                Emergent Transduction in Hemp-Carbon Composites
              </h3>
              <p className="text-sm text-muted-foreground font-mono mb-4">
                Jonathan Peoples (2026) · Preprint, not peer reviewed · Historical
                U.S. provisional filing 63/934,269 (25 application claims)
              </p>
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-3">
                CENTRAL HYPOTHESIS
              </h4>
              <p className="text-foreground/80 leading-relaxed">
                A structured composite integrating hemp-derived carbon, quartz,
                tourmaline, magnetite, and rare-earth-doped crystalline
                particles within a polymer binder may exhibit system-level
                multi-modal transduction—converting mechanical, thermal, and
                magnetic perturbations into detectable electrical and/or optical
                output—if the spatial arrangement and mechanical coupling among
                constituents are deliberately engineered to create constructive
                interaction pathways.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-3">
                RESEARCH PHASES
              </h4>
              <div className="space-y-3">
                <div className="p-3 bg-background rounded border border-cyan">
                  <p className="font-mono text-sm text-cyan">
                    Planned Phase 1: Constituent Characterization
                  </p>
                  <p className="text-xs text-foreground/70 mt-1">
                    Baseline properties of hemp carbon, quartz, tourmaline,
                    magnetite, rare-earth dopants
                  </p>
                </div>
                <div className="p-3 bg-background rounded border border-gold">
                  <p className="font-mono text-sm text-gold">
                    Planned Phase 2: Binary Coupling Studies
                  </p>
                  <p className="text-xs text-foreground/70 mt-1">
                    Pairwise interactions: piezo-pyro, piezo-ferri, pyro-optical
                  </p>
                </div>
                <div className="p-3 bg-background rounded border border-lime-500">
                  <p className="font-mono text-sm text-lime-500">
                    Planned Phase 3: Ternary &amp; Quaternary Systems
                  </p>
                  <p className="text-xs text-foreground/70 mt-1">
                    Multi-way coupling tests and comparison with controls
                  </p>
                </div>
                <div className="p-3 bg-background rounded border border-purple-500">
                  <p className="font-mono text-sm text-purple-400">
                    Planned Phase 4: Manufacturing Study
                  </p>
                  <p className="text-xs text-foreground/70 mt-1">
                    Proposed material preparation, integration and qualification research; not a fabrication protocol.
                  </p>
                </div>
                <div className="p-3 bg-background rounded border border-pink-500">
                  <p className="font-mono text-sm text-pink-400">
                    Planned Phase 5: Application Benchmarking
                  </p>
                  <p className="text-xs text-foreground/70 mt-1">
                    Application-specific energy-harvesting and sensing
                    benchmarks after laboratory gates
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-3">
                DOCUMENTED MARKERS &amp; EVIDENCE
              </h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-background rounded border border-cyan/50">
                  <p className="text-cyan font-bold text-lg">25</p>
                  <p className="text-xs text-foreground/70">
                    Application Claims
                  </p>
                </div>
                <div className="p-4 bg-background rounded border border-gold/50">
                  <p className="text-gold font-bold text-lg">4</p>
                  <p className="text-xs text-foreground/70">
                    Proposed Transduction Modes
                  </p>
                </div>
                <div className="p-4 bg-background rounded border border-lime-500/50">
                  <p className="text-lime-500 font-bold text-lg">
                    Unmeasured
                  </p>
                  <p className="text-xs text-foreground/70">
                    Integrated Output · No Result
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-foreground mb-3">
                PROPOSED APPLICATION DIRECTIONS
              </h4>
              <ul className="space-y-2 text-foreground/80 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-cyan">▸</span>
                  <span>
                    <strong>Structural Health Monitoring:</strong> proposed
                    strain, vibration, and damage-sensing research for
                    structures
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold">▸</span>
                  <span>
                    <strong>Wearable Sensors:</strong> proposed harvesting from
                    body motion or heat, subject to safety and performance
                    testing
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lime-500">▸</span>
                  <span>
                    <strong>Ambient Sensors:</strong> a research direction for
                    reduced-battery environmental or industrial monitoring
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">▸</span>
                  <span>
                    <strong>Quantum Sensing:</strong> proposed coherence-time research (T₂), not yet a confirmed integrated-composite measurement
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400">▸</span>
                  <span>
                    <strong>Lifecycle Direction:</strong> hemp-derived carbon
                    supports a carbon-negative design objective; net impact
                    requires a measured lifecycle assessment
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-6 rounded border border-yellow-400/30 bg-yellow-400/5 p-4 text-sm text-foreground/70">
            Exact owner-specific targets and design parameters are not reproduced in this public overview. No phase is represented as complete. No integrated performance,
            lifecycle benefit, biocompatibility result, or field outcome is
            reported.
          </p>
        </motion.div>
      </section>

      {/* Validation Framework */}
      <section className="container mx-auto px-4 py-16 border-t border-border">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-foreground mb-8">
            EXPERIMENTAL VALIDATION FRAMEWORK
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 border border-border rounded-lg bg-card">
              <h3 className="font-bold text-cyan mb-4">
                Characterization Methods
              </h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                <li>• Scanning Electron Microscopy (SEM) for morphology</li>
                <li>• X-ray Diffraction (XRD) for phase identification</li>
                <li>• Raman Spectroscopy for carbon structure</li>
                <li>• Piezoelectric coefficient (d₃₃) measurement</li>
                <li>• Thermal conductivity via laser flash analysis</li>
                <li>• Magnetic susceptibility (SQUID)</li>
              </ul>
            </div>
            <div className="p-6 border border-border rounded-lg bg-card">
              <h3 className="font-bold text-gold mb-4">Performance Testing</h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                <li>• Mechanical stress-strain under controlled load</li>
                <li>• Thermal cycling as a qualification research category</li>
                <li>
                  • Electrical output measurement under multi-modal stimuli
                </li>
                <li>• Quantum coherence time (T₂) via spin echo</li>
                <li>• Durability and fatigue as qualification research categories</li>
                <li>• Environmental stability in humidity/salt spray</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Patent Claims Summary */}
      <section className="container mx-auto px-4 py-16 border-t border-border">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-foreground mb-8">
            PATENT CLAIMS OVERVIEW
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border border-lime-500 rounded-lg bg-card">
              <h3 className="font-bold text-lime-500 mb-3">
                Composition Claims (1-8)
              </h3>
              <p className="text-sm text-foreground/80">
                Material constituents, volume fractions, dopant specifications,
                and binder systems for the multi-modal composite
              </p>
            </div>
            <div className="p-6 border border-cyan rounded-lg bg-card">
              <h3 className="font-bold text-cyan mb-3">
                Manufacturing Claims (9-18)
              </h3>
              <p className="text-sm text-foreground/80">
                Proposed material preparation, integration and characterization stages; design-specific parameters are not reproduced.
              </p>
            </div>
            <div className="p-6 border border-gold rounded-lg bg-card">
              <h3 className="font-bold text-gold mb-3">
                Device Claims (19-25)
              </h3>
              <p className="text-sm text-foreground/80">
                Applications: energy harvesters, sensors, structural monitoring
                devices, wearables, quantum sensing systems
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Contact */}
      <section className="container mx-auto px-4 py-16 border-t border-border">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-2xl"
        >
          <h2 className="text-2xl font-bold text-foreground mb-6">
            RESEARCH INQUIRIES
          </h2>
          <div className="p-6 border border-primary rounded-lg bg-card">
            <p className="text-foreground/80 mb-4">
              Interested in collaboration, licensing, or validation
              partnerships?
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-cyan font-bold">Email:</span>{" "}
                aitconsult22@gmail.com
              </p>
              <p>
                <span className="text-cyan font-bold">Phone:</span> (216)
                307-0174
              </p>
              <p className="text-foreground/70 mt-4">
                Historical filing: U.S. Provisional Application 63/934,269 · Filed
                December 11, 2025. No current patent status is represented.
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
