import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Step {
  id: string;
  number: number;
  title: string;
  description: string;
  details: string[];
}

// Public stage labels only; this is not a fabrication protocol.
const manufacturingSteps: Step[] = [
  {
    "id": "710",
    "number": 710,
    "title": "Fiber Preparation",
    "description": "The proposal identifies a feedstock-preparation stage.",
    "details": [
      "Public scope: bio-derived feedstock.",
      "No preparation parameters or production evidence are represented."
    ]
  },
  {
    "id": "720",
    "number": 720,
    "title": "Pyrolysis",
    "description": "The proposal describes a carbon-matrix research stage.",
    "details": [
      "Public scope: material conversion toward a carbon matrix.",
      "Process conditions and quantitative targets are not reproduced."
    ]
  },
  {
    "id": "730",
    "number": 730,
    "title": "Crystal Synthesis",
    "description": "The proposal recognizes crystalline constituent classes.",
    "details": [
      "Public scope: constituent preparation and integration research.",
      "No recipes, constituent ratios or geometry are reproduced."
    ]
  },
  {
    "id": "740",
    "number": 740,
    "title": "Dispersion",
    "description": "The proposal considers how constituents belong within the material system.",
    "details": [
      "Public scope: composite integration.",
      "No fabrication sequence, measurements or achieved material quality is represented."
    ]
  },
  {
    "id": "750",
    "number": 750,
    "title": "Binder Addition",
    "description": "The proposal identifies a supporting binder architecture.",
    "details": [
      "Public scope: material cohesion and integration.",
      "No formulation or process parameters are reproduced."
    ]
  },
  {
    "id": "760",
    "number": 760,
    "title": "Forming & Curing",
    "description": "The proposal identifies a future material-forming stage.",
    "details": [
      "Public scope: specimen-development research.",
      "No fabrication method or completed manufacturing run is represented."
    ]
  },
  {
    "id": "770",
    "number": 770,
    "title": "QC & Electrodes",
    "description": "The proposal identifies characterization and device integration as research stages.",
    "details": [
      "Public scope: evidence and repeatability.",
      "No qualified product or quality-control result is represented."
    ]
  },
];

export default function ManufacturingProcess() {
  const [activeStep, setActiveStep] = useState<string | null>("710");
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  const currentStep = manufacturingSteps.find(s => s.id === activeStep);

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="rounded-lg border border-yellow-400/30 bg-yellow-400/5 p-4 text-sm leading-relaxed text-foreground/70">
        <span className="font-bold text-yellow-300">Proposed sequence:</span>{" "}
        these public stage labels summarize the provisional application. Exact design parameters are not reproduced.
        They do not report an executed manufacturing run or provide a fabrication protocol.
      </div>
      {/* Process Flow Visualization */}
      <div className="relative">
        {/* Connection Line */}
        <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-primary via-cyan-400 to-primary opacity-30 hidden lg:block" />

        {/* Steps Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {manufacturingSteps.map((step, idx) => {
            const isActive = activeStep === step.id;
            const isHovered = hoveredStep === step.id;

            return (
              <motion.button
                key={step.id}
                type="button"
                aria-pressed={isActive}
                data-manufacturing-stage={step.id}
                style={{ minHeight: 48 }}
                onClick={() => setActiveStep(step.id)}
                onMouseEnter={() => setHoveredStep(step.id)}
                onMouseLeave={() => setHoveredStep(null)}
                className={`relative min-w-0 p-3 rounded border transition-all ${
                  isActive
                    ? "bg-primary text-background border-primary neon-border-glow"
                    : isHovered
                      ? "bg-card border-primary"
                      : "bg-card border-border hover:border-primary"
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="text-center">
                  <div
                    className={`text-sm font-bold font-mono ${isActive ? "text-background" : "text-primary"}`}
                  >
                    {step.number}
                  </div>
                  <div
                    className={`text-xs font-mono mt-2 leading-tight ${isActive ? "text-background" : "text-muted-foreground"}`}
                  >
                    {step.title}
                  </div>
                </div>

                {/* Connection Arrow */}
                {idx < manufacturingSteps.length - 1 && (
                  <div
                    className={`absolute hidden lg:block -right-3 top-1/2 transform -translate-y-1/2 text-lg ${isActive || isHovered ? "text-primary" : "text-border"}`}
                  >
                    →
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Step Details */}
      <AnimatePresence mode="wait">
        {currentStep && (
          <motion.div
            key={currentStep.id}
            data-manufacturing-detail={currentStep.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="p-6 rounded border border-primary bg-card neon-border"
          >
            <div className="grid md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div>
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-4xl font-bold text-primary neon-text">
                    {currentStep.number}
                  </span>
                  <h2 className="text-2xl font-bold text-foreground">
                    {currentStep.title}
                  </h2>
                </div>
                <p className="text-foreground/80 mb-6">
                  {currentStep.description}
                </p>

                {/* Key Details */}
                <div className="space-y-3">
                  {currentStep.details.map((detail, idx) => (
                    <motion.div
                      key={idx}
                      className="flex gap-3 items-start"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm text-foreground/80">
                        {detail}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right Column - Visualization */}
              <motion.div
                className="flex items-center justify-center p-6 rounded border border-border bg-background/50"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4" aria-hidden="true">
                    {currentStep.number === 710 && "🌾"}
                    {currentStep.number === 720 && "🔥"}
                    {currentStep.number === 730 && "💎"}
                    {currentStep.number === 740 && "🌊"}
                    {currentStep.number === 750 && "🧪"}
                    {currentStep.number === 760 && "🔨"}
                    {currentStep.number === 770 && "✓"}
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">
                    Step{" "}
                    {manufacturingSteps.findIndex(
                      s => s.id === currentStep.id
                    ) + 1}{" "}
                    of {manufacturingSteps.length}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Process Summary */}
      <motion.div
        className="p-4 rounded border border-border bg-card text-sm text-foreground/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p className="font-mono text-xs text-muted-foreground mb-2">
          PROCESS SUMMARY
        </p>
        <p>
          The provisional application describes a seven-step path intended to
          transform hemp fibers into a multi-constituent test composite.
          Execution, process control, yield, and system-level performance remain
          to be established experimentally.
        </p>
      </motion.div>
    </motion.div>
  );
}
