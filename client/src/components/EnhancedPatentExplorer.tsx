import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Zap } from "lucide-react";
import { PATENT_CLAIMS as PUBLIC_PATENT_CLAIMS } from "@/data/patentClaims";

interface Claim {
  number: number;
  title: string;
  category: "composition" | "manufacturing" | "device";
  summary: string;
  details: string[];
  specifications?: Record<string, string>;
}

// The standalone claims explorer and this tab share one public thematic source.
const PATENT_CLAIMS: Claim[] = PUBLIC_PATENT_CLAIMS.map(claim => ({
  number: claim.number,
  title: claim.title,
  category: claim.category,
  summary: claim.description,
  details: [claim.specifications["Research scope"]],
  specifications: { "Evidence boundary": claim.specifications["Evidence boundary"] },
}));

const CATEGORY_INFO = {
  composition: {
    label: "Composition & Material Claims",
    color: "from-primary to-primary/50",
    icon: "⚗️",
    count: 15,
  },
  manufacturing: {
    label: "Manufacturing Method Claims",
    color: "from-cyan-400 to-cyan-400/50",
    icon: "🏭",
    count: 3,
  },
  device: {
    label: "Device & System Claims",
    color: "from-yellow-400 to-yellow-400/50",
    icon: "⚙️",
    count: 7,
  },
};

export const EnhancedPatentExplorer: React.FC = () => {
  const [expandedClaim, setExpandedClaim] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    "composition" | "manufacturing" | "device" | null
  >(null);

  const filteredClaims = selectedCategory
    ? PATENT_CLAIMS.filter(claim => claim.category === selectedCategory)
    : PATENT_CLAIMS;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const claimVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-background/50 to-background">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary">Application Claims</span>
            <span className="text-foreground/60 mx-2">·</span>
            <span className="text-cyan-400">25 Total Claims</span>
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            U.S. Provisional Application 63/934,269 · filed December 11, 2025.
            Public thematic overview only; complete legal claim text and design parameters are not reproduced. This is not experimental evidence or a granted patent.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-4 mb-12"
        >
          {(
            Object.entries(CATEGORY_INFO) as Array<
              [
                keyof typeof CATEGORY_INFO,
                (typeof CATEGORY_INFO)[keyof typeof CATEGORY_INFO],
              ]
            >
          ).map(([category, info]) => (
            <motion.button
              key={category}
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === category ? null : (category as any)
                )
              }
              aria-pressed={selectedCategory === category}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative p-6 rounded-xl border-2 transition-all duration-300 ${
                selectedCategory === category
                  ? `border-primary bg-gradient-to-r ${info.color} shadow-lg`
                  : "border-primary/30 bg-background/50 hover:border-primary/60"
              }`}
            >
              <div className="text-4xl mb-2">{info.icon}</div>
              <h3 className="font-bold text-foreground mb-1">{info.label}</h3>
              <p className="text-2xl font-bold text-primary">{info.count}</p>
            </motion.button>
          ))}
        </motion.div>

        {/* Claims Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-4"
        >
          <AnimatePresence mode="wait">
            {filteredClaims.map(claim => (
              <motion.div
                key={claim.number}
                variants={claimVariants}
                layout
                className="group"
              >
                <motion.button
                  onClick={() =>
                    setExpandedClaim(
                      expandedClaim === claim.number ? null : claim.number
                    )
                  }
                  aria-expanded={expandedClaim === claim.number}
                  aria-controls={`patent-claim-detail-${claim.number}`}
                  className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-300 ${
                    expandedClaim === claim.number
                      ? "border-primary bg-primary/10 shadow-lg shadow-primary/30"
                      : "border-primary/30 bg-background/50 hover:border-primary/60 hover:bg-background/70"
                  }`}
                  style={{
                    boxShadow:
                      expandedClaim === claim.number
                        ? "0 0 30px rgba(255,215,0,0.4), inset 0 0 20px rgba(255,215,0,0.1)"
                        : "none",
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/20 text-primary font-bold">
                        {claim.number}
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">
                          {claim.title}
                        </h4>
                        <p className="text-xs text-foreground/60 mt-1">
                          {claim.summary}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      animate={{
                        rotate: expandedClaim === claim.number ? 180 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="text-primary flex-shrink-0"
                    >
                      <ChevronDown size={20} />
                    </motion.div>
                  </div>
                </motion.button>

                {/* Expanded Details */}
                <AnimatePresence>
                  {expandedClaim === claim.number && (
                    <motion.div
                      id={`patent-claim-detail-${claim.number}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mt-2"
                    >
                      <div className="p-6 rounded-xl border border-primary/30 bg-background/50 backdrop-blur-sm">
                        {/* Details List */}
                        <div className="mb-4">
                          <h5 className="font-bold text-primary mb-3 flex items-center gap-2">
                            <Zap size={16} />
                            Research scope
                          </h5>
                          <ul className="space-y-2">
                            {claim.details.map((detail, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="flex items-start gap-2 text-foreground/80 text-sm"
                              >
                                <span className="text-primary font-bold mt-1">
                                  ▸
                                </span>
                                <span>{detail}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Specifications Table */}
                        {claim.specifications && (
                          <div>
                            <h5 className="font-bold text-primary mb-3">
                              Evidence boundary · not measured
                            </h5>
                            <div className="grid grid-cols-2 gap-2">
                              {Object.entries(claim.specifications).map(
                                ([key, value]) => (
                                  <div
                                    key={key}
                                    className="p-2 rounded bg-background/50 border border-primary/20"
                                  >
                                    <p className="text-xs text-foreground/60">
                                      {key}
                                    </p>
                                    <p className="text-sm font-semibold text-primary">
                                      {value}
                                    </p>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 p-6 rounded-xl border border-primary/20 bg-background/30"
        >
          <h4 className="font-bold text-primary mb-4">
            Provisional application summary
          </h4>
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-3xl font-bold text-primary">25</p>
              <p className="text-sm text-foreground/70">Total Claims</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">15</p>
              <p className="text-sm text-foreground/70">Material Claims</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-cyan-400">3</p>
              <p className="text-sm text-foreground/70">Manufacturing Claims</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-yellow-400">7</p>
              <p className="text-sm text-foreground/70">Device Claims</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EnhancedPatentExplorer;
