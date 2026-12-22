/**
 * Public-safe thematic overview of the existing 25 application claims.
 * Numbers, titles and taxonomy are preserved from the original page source.
 * These descriptions are not the complete legal claim text, fabrication
 * parameters or measurements. The original display source is retained separately.
 */
export interface PatentClaim {
  number: number;
  title: string;
  category: "composition" | "manufacturing" | "device";
  type: "apparatus" | "method" | "composition";
  description: string;
  specifications: Record<string, string>;
}
export const PATENT_CLAIMS: PatentClaim[] = [
  {
    "number": 1,
    "title": "Hemp-Carbon Matrix Pyrolysis",
    "category": "composition",
    "type": "composition",
    "description": "The application describes hemp-derived carbon as a proposed constituent of the composite.",
    "specifications": {
      "Research scope": "Matrix architecture and conductive behavior are research directions.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 2,
    "title": "Crystalline Phase Integration",
    "category": "composition",
    "type": "composition",
    "description": "The application describes proposed crystalline constituents within the composite.",
    "specifications": {
      "Research scope": "Quartz, tourmaline, magnetite and a rare-earth phase are distinct candidate classes.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 3,
    "title": "Multi-Modal Harvesting",
    "category": "composition",
    "type": "composition",
    "description": "The application concerns more than one proposed energy-transduction mechanism within a material architecture.",
    "specifications": {
      "Research scope": "Mechanical, thermal and magnetic research directions are described without a combined-output result.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 4,
    "title": "Quantum Sensing",
    "category": "composition",
    "type": "composition",
    "description": "The application identifies a proposed self-powered quantum-sensing direction.",
    "specifications": {
      "Research scope": "Rare-earth crystalline phases are a candidate research interest.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 5,
    "title": "Polymer Binder Architecture",
    "category": "composition",
    "type": "composition",
    "description": "The application describes a polymer-binder architecture for a proposed composite.",
    "specifications": {
      "Research scope": "The binder is a candidate supporting material; the delivered composite is not qualified.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 6,
    "title": "Piezoelectric Coupling",
    "category": "composition",
    "type": "composition",
    "description": "The application addresses piezoelectric coupling in the proposed material system.",
    "specifications": {
      "Research scope": "Stress-linked electrical response is a constituent mechanism, not a measured composite output.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 7,
    "title": "Pyroelectric Response",
    "category": "composition",
    "type": "composition",
    "description": "The application considers pyroelectric response of a candidate crystalline phase.",
    "specifications": {
      "Research scope": "Temperature-linked electrical response is distinguished from piezoelectric response.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 8,
    "title": "Ferrimagnetic Interaction",
    "category": "composition",
    "type": "composition",
    "description": "The application addresses ferrimagnetic interaction through a proposed constituent.",
    "specifications": {
      "Research scope": "Magnetite is a magnetic research direction; integrated signal behavior is unconfirmed.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 9,
    "title": "Rare-Earth Dopant Embedding",
    "category": "composition",
    "type": "composition",
    "description": "The application considers rare-earth dopants in a crystalline host.",
    "specifications": {
      "Research scope": "Quantum-sensing functionality remains proposed.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 10,
    "title": "Electrical Conductivity Control",
    "category": "composition",
    "type": "composition",
    "description": "The application describes electrical-conductivity control as a material research direction.",
    "specifications": {
      "Research scope": "The integrated material's conductive behavior has not been independently validated.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 11,
    "title": "Thermal Stability",
    "category": "composition",
    "type": "composition",
    "description": "The application addresses thermal stability of the proposed architecture.",
    "specifications": {
      "Research scope": "Thermal stability is a qualification objective, not a verified result.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 12,
    "title": "Mechanical Fatigue Resistance",
    "category": "composition",
    "type": "composition",
    "description": "The application identifies mechanical-fatigue resistance as a research objective.",
    "specifications": {
      "Research scope": "Durability and repeatability remain to be established.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 13,
    "title": "Surface Area Optimization",
    "category": "composition",
    "type": "composition",
    "description": "The application describes surface-area optimization as a material-system consideration.",
    "specifications": {
      "Research scope": "No optimized surface geometry or measured improvement is represented.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 14,
    "title": "Biocompatibility",
    "category": "composition",
    "type": "composition",
    "description": "The application identifies biocompatibility as a proposed evaluation direction.",
    "specifications": {
      "Research scope": "No biocompatibility determination, clinical suitability or regulatory clearance is represented.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 15,
    "title": "Scalability",
    "category": "composition",
    "type": "composition",
    "description": "The application identifies scalability as a proposed research objective.",
    "specifications": {
      "Research scope": "No qualified manufacturing line or scalable output is established.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 16,
    "title": "Fiber Preparation Method",
    "category": "manufacturing",
    "type": "method",
    "description": "The application describes preparation of a bio-derived feedstock as a proposed method category.",
    "specifications": {
      "Research scope": "Feedstock preparation is discussed as a research stage, not an operating procedure.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 17,
    "title": "Pyrolysis Process",
    "category": "manufacturing",
    "type": "method",
    "description": "The application describes the conversion of bio-derived material toward a carbon matrix.",
    "specifications": {
      "Research scope": "The public overview does not specify process settings or fabrication instructions.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 18,
    "title": "Crystal Synthesis Integration",
    "category": "manufacturing",
    "type": "method",
    "description": "The application describes integration of crystalline classes into the proposed composite.",
    "specifications": {
      "Research scope": "The public overview identifies the integration theme, without composition or arrangement details.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 19,
    "title": "Multi-Modal Transduction Device",
    "category": "device",
    "type": "apparatus",
    "description": "The application describes a proposed multi-modal transduction device concept.",
    "specifications": {
      "Research scope": "Mechanical, thermal and magnetic mechanisms are research concepts; no working integrated device is asserted.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 20,
    "title": "Mechanical Vibration Harvester",
    "category": "device",
    "type": "apparatus",
    "description": "The application describes a proposed mechanical-vibration harvesting direction.",
    "specifications": {
      "Research scope": "No delivered device or measured output is asserted.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 21,
    "title": "Thermal Energy Harvester",
    "category": "device",
    "type": "apparatus",
    "description": "The application identifies a proposed thermal energy-harvesting direction.",
    "specifications": {
      "Research scope": "Temperature-linked signal conversion remains a research question.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 22,
    "title": "Magnetic Field Sensor",
    "category": "device",
    "type": "apparatus",
    "description": "The application describes a proposed magnetic field-sensing direction.",
    "specifications": {
      "Research scope": "No verified sensing performance or operational device is asserted.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 23,
    "title": "Quantum Sensing Array",
    "category": "device",
    "type": "apparatus",
    "description": "The application identifies a proposed quantum-sensing array direction.",
    "specifications": {
      "Research scope": "Integrated-composite quantum-sensing performance remains unvalidated.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 24,
    "title": "Integrated Signal Conditioning",
    "category": "device",
    "type": "apparatus",
    "description": "The application describes a proposed signal-conditioning direction.",
    "specifications": {
      "Research scope": "Signal handling is a research concept; no operational circuit specification is represented.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
  {
    "number": 25,
    "title": "System-Level Performance Validation",
    "category": "device",
    "type": "apparatus",
    "description": "The application describes system-level performance validation as a research objective.",
    "specifications": {
      "Research scope": "Sensitivity, repeatability and manufacturability remain evidence questions, not established outcomes.",
      "Evidence boundary": "Design-specific parameters are not reproduced in this public overview. Filing does not establish achieved performance."
    }
  },
];
