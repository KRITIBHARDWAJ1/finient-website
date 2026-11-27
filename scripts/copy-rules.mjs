// Copy rules from the client brief (docs/content-brief.pdf).
// Each rule: id, requirement IDs it enforces, a regex, a message and
// optional `allow` phrases where the match is legitimate.
//
// Matching is case-insensitive and whole-word. Keep this list in sync with
// the brief; changes need a note in docs/technical-decisions.md (TD-08).

/** GEN-17 (p.3): words that make copy read as templated. Exactly 16 entries. */
export const BANNED_WORDS = [
  "unlock",
  "elevate",
  "seamless",
  "empower",
  "holistic",
  "synergy",
  "cutting-edge",
  "robust",
  "leverage",
  "world-class",
  "one-stop solution",
  "tailor-made",
  "end-to-end",
  "journey",
  "navigate",
  "game-changer",
];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Whole word or phrase, allowing simple inflections (unlocks, navigating, leveraged). */
const word = (w) => {
  const endsInE = w.endsWith("e");
  const stem = escape(endsInE ? w.slice(0, -1) : w).replace(/[- ]/g, "[- ]?");
  const suffix = endsInE ? "(?:e|es|ed|ing)" : "(?:s|es|ed|ing)?";
  return new RegExp(`(?<![\\w-])${stem}${suffix}(?![\\w-])`, "gi");
};

export const RULES = [
  ...BANNED_WORDS.map((w) => ({
    id: `banned-word:${w}`,
    req: "GEN-17",
    pattern: word(w),
    message: `Banned word "${w}" (brief p.3).`,
    // CAP-06 (p.14) requires "Current ratio and leverage" as a financial term.
    allow: w === "leverage" ? [/current ratio and leverage/i] : [],
  })),
  {
    id: "claim:superlative",
    req: "GEN-15",
    pattern: /(?<![\w-])(?:best|leading|no\.?\s?1|number\s+one)(?![\w-])/gi,
    message: 'Unprovable claim ("best", "leading", "No. 1") (brief p.3).',
    allow: [],
  },
  {
    id: "claim:lowest-rate",
    req: "GEN-15",
    pattern: /lowest\s+(?:interest\s+)?rates?/gi,
    message: 'Unprovable claim "lowest rate" (brief p.3, p.43).',
    allow: [],
  },
  {
    id: "loan:guarantee",
    req: "GEN-16",
    pattern: /guarantee(?:d|s)?\s+(?:loan\s+)?(?:approval|sanction)/gi,
    message: 'Loan promise "guaranteed approval/sanction" (brief p.3, p.43).',
    allow: [],
  },
  {
    id: "loan:speed-promise",
    req: "GEN-16",
    pattern:
      /(?:sanction(?:ed)?|approv(?:al|ed)|disburs(?:al|ed|ement))\s+(?:with)?in\s+\d+\s*(?:hours?|hrs?|days?)/gi,
    message: 'Loan speed promise like "sanctioned in 48 hours" (brief p.3, p.43).',
    allow: [],
  },
  {
    id: "loan:instant-approval",
    req: "GEN-16",
    pattern: /instant\s+(?:loan\s+)?(?:approval|sanction)/gi,
    message: 'Loan promise "instant approval" (brief p.3).',
    allow: [],
  },
  {
    id: "ref:one-stop",
    req: "REF-02",
    pattern: /one[- ]?stop(?:[- ]shop)?/gi,
    message: '"One stop" claim (reference sites to avoid, p.47).',
    allow: [],
  },
  {
    id: "ref:affordable",
    req: "REF-02",
    pattern: /(?<![\w-])affordable(?![\w-])/gi,
    message: '"Affordable" claim (reference sites to avoid, p.47).',
    allow: [],
  },
  {
    id: "ref:investment-advisory",
    req: "REF-02",
    pattern: /investment\s+advis(?:ory|er|or)/gi,
    message: '"Investment Advisory" wording (reference sites to avoid, p.47).',
    allow: [],
  },
  {
    id: "ref:placeholder-testimonial",
    req: "REF-02",
    pattern: /customer\s+name|lorem\s+ipsum/gi,
    message: "Placeholder text (reference sites to avoid, p.47). Use the Pending placeholder instead.",
    allow: [],
  },
  {
    id: "ref:hash-link",
    req: "REF-02",
    pattern: /href\s*=\s*\{?\s*["'`]#["'`]/gi,
    message: 'Link to "#" (reference sites to avoid, p.47).',
    allow: [],
  },
  {
    id: "brief:dev-note",
    req: "GEN-19",
    pattern: /dev\s+note\s*:/gi,
    message: '"Dev note:" text must never appear on the site (brief p.1).',
    allow: [],
  },
  {
    id: "entity:chartered-accountants",
    req: "GEN-01",
    pattern: /chartered\s+accountants/gi,
    message:
      '"Chartered Accountants" outside the approved disclaimer (brief p.1, p.43). Finient is not a CA firm.',
    // Footer disclaimer (p.42): "...is not a firm of Chartered Accountants..."
    allow: [
      /not\s+a\s+firm\s+of\s+chartered\s+accountants/i,
      // Addendum 2 §3, Team page associates intro (describes the associates, not the firm).
      /chartered\s+accountants\s+and\s+specialists\s+who\s+work\s+with\s+our\s+team/i,
    ],
  },
];
