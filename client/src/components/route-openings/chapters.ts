type Image = Readonly<{
  kind: "photo" | "plate" | "archive";
  path: string;
  focus?: string;
}>;
const photo = (path: string, focus?: string): Image => ({
  kind: "photo",
  path,
  focus,
});
const plate = (path: string, focus?: string): Image => ({
  kind: "plate",
  path,
  focus,
});
const archive = (path: string, focus?: string): Image => ({
  kind: "archive",
  path,
  focus,
});

export type OpeningFrame = Readonly<{
  action: string;
  heading: string;
  caption: string;
  image: Image;
}>;

type Chapter = Readonly<{
  kicker: string;
  title: string;
  boundary: string;
  photoCredit?: string;
  frames: readonly OpeningFrame[];
}>;

export const chapters = {
  cases: {
    kicker: "Validation plans / The evidence room",
    title: "What can this record prove?",
    boundary: "A validation plan is not a customer result.",
    photoCredit: "access",
    frames: [
      {
        action: "Open the record",
        heading: "What exists",
        caption: "Start with an artifact somebody else can inspect.",
        image: photo("access", "52% 52%"),
      },
      {
        action: "Mark the gap",
        heading: "What is missing",
        caption:
          "An interface or a proposal cannot establish a completed outcome.",
        image: photo("board", "67% 53%"),
      },
      {
        action: "Require a test",
        heading: "What would count",
        caption:
          "An independent check must support the specific claim before the record advances.",
        image: photo("optic", "53% 48%"),
      },
    ],
  },
  materials: {
    kicker: "Matter / From constituent to composite",
    title: "Read the cut edge",
    boundary:
      "Reference photograph and concept study. No tested specimen is pictured.",
    photoCredit: "quartz",
    frames: [
      {
        action: "Find the constituent",
        heading: "Quartz",
        caption: "A reference photograph of the proposed mineral constituent.",
        image: photo("quartz", "43% 45%"),
      },
      {
        action: "Trace the matrix",
        heading: "Carbon matrix",
        caption: "The application proposes a hemp-derived carbon matrix.",
        image: plate("tamerian", "48% 52%"),
      },
      {
        action: "Inspect the interface",
        heading: "The cut edge",
        caption:
          "The interface is where coupling must be tested, not inferred from the image.",
        image: plate("tamerian", "76% 55%"),
      },
    ],
  },
  community: {
    kicker: "Access / The proposed Concord pilot",
    title: "Build the crossing",
    boundary:
      "Illustrative scene · no operating hub, confirmed host, or reported outcome.",
    photoCredit: "access",
    frames: [
      {
        action: "Start with a task",
        heading: "A resident brings a task",
        caption: "The work starts with the person, not the portal.",
        image: photo("access", "49% 58%"),
      },
      {
        action: "Place the guide",
        heading: "A navigator sits alongside",
        caption: "The resident still controls the keyboard.",
        image: plate("bridge", "61% 51%"),
      },
      {
        action: "Record the outcome",
        heading: "The resident crosses",
        caption:
          "Completion, a referral, and an unresolved case are separate records.",
        image: plate("bridge", "71% 51%"),
      },
    ],
  },
  energy: {
    kicker: "Matter / Input to readout",
    title: "Give the specimen an input",
    boundary:
      "Schematic research pathways only. A trace here is not a measured signal.",
    photoCredit: "sun",
    frames: [
      {
        action: "Stress",
        heading: "Mechanical input",
        caption: "Calibrated stress would test a proposed piezoelectric path.",
        image: plate("tamerian", "43% 58%"),
      },
      {
        action: "Heat",
        heading: "A thermal gradient",
        caption:
          "A temperature difference would test a proposed thermoelectric path.",
        image: photo("sun", "63% 57%"),
      },
      {
        action: "Magnetic constituent",
        heading: "Coupled thermal path",
        caption:
          "Separate controls would be required to isolate the proposed magnetic contribution.",
        image: plate("tamerian", "69% 53%"),
      },
    ],
  },
  melange: {
    kicker: "Formulation / Saffron to bench",
    title: "From thread to pour",
    boundary:
      "Editorial study and packaging concept. No health outcomes, trial results, or product availability claimed.",
    photoCredit: "saffron",
    frames: [
      {
        action: "See the thread",
        heading: "Saffron",
        caption:
          "The visual starts with the raw ingredient, not a health claim.",
        image: photo("saffron", "50% 46%"),
      },
      {
        action: "Study the blend",
        heading: "Bench formulation",
        caption:
          "The saffron and hemp formulation remains a development direction.",
        image: photo("saffron", "68% 56%"),
      },
      {
        action: "Reveal the vessel",
        heading: "Blue-Gold Daily",
        caption: "The bottle represents a proposed product experience.",
        image: plate("melange", "62% 47%"),
      },
    ],
  },
  foundation: {
    kicker: "Community return / The first tomato",
    title: "Carry the harvest forward",
    boundary:
      "Visual metaphor and proposed safeguards. No funded program, grant award, or tax-exempt determination represented.",
    photoCredit: "study",
    frames: [
      {
        action: "Keep the seed",
        heading: "A first harvest",
        caption:
          "The scene imagines knowledge kept from one generation to the next.",
        image: plate("harvest", "48% 52%"),
      },
      {
        action: "Name the rule",
        heading: "Write the terms",
        caption: "Community return depends on written, adopted agreements.",
        image: photo("study", "39% 53%"),
      },
      {
        action: "Make it visible",
        heading: "Document the return",
        caption:
          "The intended safeguard is a public record of how value is allocated.",
        image: plate("harvest", "68% 55%"),
      },
    ],
  },
  founder: {
    kicker: "Founder / The archive",
    title: "Pass the baton",
    boundary:
      "Founder archive photographs. No new career or credential claims.",
    frames: [
      {
        action: "On the field",
        heading: "American football",
        caption: "A photograph from the founder’s football archive.",
        image: archive("salisbury-44.jpg", "50% 40%"),
      },
      {
        action: "At the handoff",
        heading: "Track relay",
        caption: "The Kannapolis relay: the work changes hands at speed.",
        image: archive("track-handoff.jpg", "53% 48%"),
      },
      {
        action: "In the present",
        heading: "Jonathan Peoples",
        caption: "The founder’s original archive portrait.",
        image: archive("founder-portrait.jpg", "53% 36%"),
      },
    ],
  },
  timeline: {
    kicker: "Chronology / Read the stages",
    title: "Set the timeline aperture",
    boundary:
      "Navigation through plans and records, not an independent verification of every milestone.",
    photoCredit: "network",
    frames: [
      {
        action: "Origins",
        heading: "The work begins",
        caption:
          "Open the full chronology to read the originating commitments.",
        image: photo("ridge", "56% 44%"),
      },
      {
        action: "Development",
        heading: "Systems take shape",
        caption: "Design and testing are separate stages in the chronology.",
        image: photo("network", "55% 46%"),
      },
      {
        action: "Evidence",
        heading: "What can be examined",
        caption: "Read each milestone against its recorded status.",
        image: photo("board", "64% 49%"),
      },
    ],
  },
  claims: {
    kicker: "Provisional filing / Evidence boundaries",
    title: "Read a claim in layers",
    boundary:
      "Illustration only. A provisional application is not a granted patent or proof of performance.",
    photoCredit: "weave",
    frames: [
      {
        action: "Read the application",
        heading: "The proposed structure",
        caption:
          "Start with the constituents and arrangement described in the filing.",
        image: photo("weave", "42% 56%"),
      },
      {
        action: "Identify the mechanism",
        heading: "The proposed behavior",
        caption:
          "Separate what the architecture proposes from a measured effect.",
        image: plate("tamerian", "49% 52%"),
      },
      {
        action: "Find the test",
        heading: "The missing proof",
        caption:
          "A documented specimen, controls, and repeatable measurements are a separate record.",
        image: photo("optic", "61% 51%"),
      },
    ],
  },
  contact: {
    kicker: "Contact / Choose the conversation",
    title: "Put the right work on the table",
    boundary: "This scene does not send a message or collect information.",
    photoCredit: "daybreak",
    frames: [
      {
        action: "Technical work",
        heading: "Research and evidence",
        caption:
          "Use the contact options to open a discussion about a specific technical question.",
        image: photo("optic", "52% 47%"),
      },
      {
        action: "Community work",
        heading: "Access and pilot planning",
        caption:
          "Use the contact options to discuss a proposed community collaboration.",
        image: photo("stacks", "51% 53%"),
      },
      {
        action: "Other inquiry",
        heading: "Write to the team",
        caption: "Check the contact options before choosing what to share.",
        image: photo("daybreak", "67% 49%"),
      },
    ],
  },
} as const satisfies Record<string, Chapter>;

export type OpeningName = keyof typeof chapters;
