/**
 * Homepage content: the 14 bands in the brief's order (p.5–9, HOME-01…18).
 * Copy is taken word for word from the brief. Bracketed values are pending.
 *
 * `title` is the brief's band title. Where the brief gives an explicit
 * heading ("Heading:" or a quoted heading), it is in `heading`; otherwise the
 * display heading is settled when the homepage is built (T10).
 *
 * Bands that show industries, team members or FAQs read their data from
 * industries.ts, team.ts and faqs/. Case studies and testimonials have no
 * approved content yet, so their bands stay hidden.
 * The homepage page itself is built in T10.
 */
import { pending } from "../lib/content/field.ts";
import type { StatId } from "./stats.ts";
import type { Copy, Cta, InternalHref, PendingValue } from "./types/common.ts";
import type { FaqSetId } from "./types/faq.ts";

export interface Step {
  readonly title: Copy;
  readonly body: Copy;
}

export interface ToolTile {
  readonly label: string;
  readonly href: InternalHref;
  /** Brief phasing (p.45). Phase 2 tiles link to /tools until their tool is live (HOME-14). */
  readonly phase: 1 | 2;
}

export type HomeBand =
  | {
      readonly type: "hero";
      readonly eyebrow: string;
      readonly h1: string;
      readonly subhead: Copy;
      readonly ctas: readonly [Cta, Cta];
      readonly smallPrint: string;
      /** Animated "Sample MIS" card (HOME-03). Illustrative numbers only, from the demo dataset. */
      readonly sampleMisCard: {
        readonly label: string;
        readonly tiles: readonly string[];
        readonly link: { readonly label: string; readonly href: InternalHref };
        readonly data: PendingValue;
      };
    }
  | {
      readonly type: "trustStrip";
      /** Counters read their numbers from stats.ts (PRF-01). */
      readonly counters: readonly { readonly stat: StatId; readonly before?: string; readonly after?: string }[];
      /** Lender logos only where allowed; client logos only with written permission (HOME-05, PRF-05). */
      readonly logoRows: readonly ("lenders" | "clients")[];
    }
  | {
      readonly type: "painCards";
      readonly heading: string;
      readonly cards: readonly string[];
      readonly closingLine: string;
      readonly cta: Cta;
    }
  | { readonly type: "services"; readonly title: string }
  | {
      readonly type: "whyOneFirm";
      readonly title: string;
      readonly heading: string;
      readonly body: string;
      readonly comparison: {
        readonly columns: readonly [string, string];
        readonly rows: readonly { readonly topic: string; readonly typical: string; readonly withFinient: Copy }[];
      };
    }
  | { readonly type: "howWeStart"; readonly title: string; readonly steps: readonly Step[] }
  | {
      readonly type: "monthlyInbox";
      readonly title: string;
      readonly items: readonly Copy[];
      readonly cta: Cta;
    }
  | { readonly type: "results"; readonly title: string; readonly hideWhenEmpty: true }
  | { readonly type: "testimonials"; readonly title: string; readonly hideWhenEmpty: true }
  | { readonly type: "tools"; readonly title: string; readonly tiles: readonly ToolTile[] }
  | { readonly type: "industries"; readonly title: string }
  | {
      readonly type: "people";
      readonly title: string;
      readonly link: { readonly label: string; readonly href: InternalHref };
    }
  | { readonly type: "faq"; readonly title: string; readonly faqSet: FaqSetId }
  | {
      readonly type: "closing";
      readonly heading: string;
      readonly buttonLabel: string;
      readonly smallPrint: string;
    };

const MIS_DAY = pending("A11", "[10th]");

export const HOME_BANDS: readonly HomeBand[] = [
  // 1. Hero (p.5, HOME-02, HOME-03)
  {
    type: "hero",
    eyebrow: "CFO SERVICES · BUSINESS & HOME LOANS · COMPLIANCE",
    h1: "From books to bank to board. One finance partner for your business.",
    subhead: [
      "We run your accounts and monthly MIS, arrange working capital and term loans from ",
      pending("B4", "[25+]"),
      " banks and NBFCs, and keep GST, TDS and ROC filings on time. You get a CFO's view of your business without a CFO's salary.",
    ],
    ctas: [
      { kind: "primary" },
      { kind: "secondary", label: "Check loan eligibility", href: "/tools/business-loan-eligibility" },
    ],
    smallPrint: "A partner calls back within one working day. No obligation.",
    sampleMisCard: {
      label: "Sample MIS",
      tiles: [
        "Revenue vs Target",
        "Gross Margin %",
        "EBITDA",
        "Working capital days",
        "Debtors over 90 days",
        "GST/TDS filed on time",
      ],
      link: { label: "Explore the full sample MIS", href: "/sample-mis" },
      // Illustrative figures come from the client-approved demo dataset (pending-data.md F2).
      data: pending("F2"),
    },
  },

  // 2. Trust strip (p.5, HOME-04, HOME-05)
  {
    type: "trustStrip",
    counters: [
      { stat: "years-arranging-loans", before: "Since " },
      { stat: "businesses-served", after: " businesses served" },
      { stat: "loans-arranged", after: " loans arranged" },
      { stat: "lending-partners", after: " lending partners" },
      { stat: "filings-last-fy", after: " filings a year" },
    ],
    logoRows: ["lenders", "clients"],
  },

  // 3. "Sound familiar?" (p.5, HOME-06)
  {
    type: "painCards",
    heading: "Sound familiar?",
    cards: [
      "Your accountant files the returns, but nobody tells you where the margin went.",
      "The bank wants CMA data and projections, and nobody in the office knows how to prepare them.",
      "Sales are growing, yet cash is short every month-end.",
      "Debtors past 90 days keep piling up.",
      "A GST notice arrived and nobody is sure which return it relates to.",
      "An investor or IPO banker wants clean numbers by next quarter.",
    ],
    closingLine: "If two of these apply to you, we should talk.",
    cta: { kind: "primary" },
  },

  // 4. What we do: six service cards from services/ (p.6, HOME-07)
  { type: "services", title: "What we do" },

  // 5. Why one firm for all three (p.6–7, HOME-08)
  {
    type: "whyOneFirm",
    title: "Why one firm for all three",
    heading:
      "Your accountant, your loan agent and your advisor don't talk to each other. Ours do, because they're the same team.",
    body: "Most businesses use one person for accounts, another for loans and a third for advice, and nobody sees the full picture. At Finient, the team that closes your books every month also prepares your loan file and sits with you in the bank meeting. The numbers in the file match the numbers in the books. Renewals, stock statements and covenant reports don't turn into a scramble.",
    comparison: {
      columns: ["Typical set-up", "With Finient"],
      rows: [
        { topic: "Monthly MIS", typical: "Rarely, or 45+ days late", withFinient: ["By the ", MIS_DAY, " of every month"] },
        {
          topic: "Loan file",
          typical: "Agent collects documents, sends to whichever lender pays most",
          withFinient: "File built from your own MIS, matched to lenders that fit",
        },
        {
          topic: "After sanction",
          typical: "Promoter chases stock statements and renewals",
          withFinient: "We track covenants, stock statements and renewal dates",
        },
        {
          topic: "Compliance",
          typical: "Filed, but no one flags what it means for cash",
          withFinient: "Filing tracker plus cash impact in the monthly review",
        },
        { topic: "Who you deal with", typical: "A different person for each", withFinient: "One partner who knows your numbers" },
      ],
    },
  },

  // 6. How we start (p.7, HOME-10)
  {
    type: "howWeStart",
    title: "How we start",
    steps: [
      { title: "20-minute call.", body: "Tell us what's going on. No preparation needed." },
      {
        title: "Free finance health check.",
        body: "We review the last 12 months of books, GST returns and bank limits, then give you a written list of the three things to fix first.",
      },
      {
        title: ["Proposal in ", pending("A11", "[2]"), " working days."],
        body: "Fixed monthly fee and a clear scope. No hourly billing.",
      },
      {
        title: ["Onboarding in ", pending("A11", "[2]"), " weeks."],
        body: ["Accounting access, compliance calendar set up, first MIS delivered by ", pending("A11", "[date]"), "."],
      },
    ],
  },

  // 7. What lands in your inbox every month (p.7–8, HOME-11)
  {
    type: "monthlyInbox",
    title: "What lands in your inbox every month",
    items: [
      ["MIS pack by the ", MIS_DAY, ": Revenue vs Target, Gross Margin, EBITDA, Working Capital, Debtors and Creditors Ageing"],
      "13-week cash flow forecast",
      "Debtor follow-up list, sorted by amount and age",
      "Compliance tracker: filed, due, pending",
      "Review call with a partner",
      "For borrowers: stock statement, drawing power and covenant check before the bank asks",
    ],
    // Gated: name, email, mobile (p.8).
    cta: { kind: "download", label: "Download a sample MIS pack", download: "sample-mis-pack" },
  },

  // 8. Results: three case-study cards, hidden until approved studies exist (p.8, HOME-12)
  { type: "results", title: "Results", hideWhenEmpty: true },

  // 9. What clients say: named testimonials with written consent, hidden until supplied (p.8, HOME-13)
  { type: "testimonials", title: "What clients say", hideWhenEmpty: true },

  // 10. Free tools: six tiles, each under /tools (p.8, HOME-14)
  {
    type: "tools",
    title: "Free tools",
    tiles: [
      { label: "Finance Health Check", href: "/tools/finance-health-check", phase: 2 },
      { label: "Business Loan Eligibility", href: "/tools/business-loan-eligibility", phase: 1 },
      { label: "Home Loan Eligibility", href: "/tools/home-loan-eligibility", phase: 1 },
      { label: "EMI Calculator", href: "/tools/emi-calculator", phase: 1 },
      { label: "Working Capital Cycle", href: "/tools/working-capital-cycle", phase: 1 },
      { label: "Compliance Calendar", href: "/tools/compliance-calendar", phase: 2 },
    ],
  },

  // 11. Industries we know: chips from industries.ts, linking to /industries (p.8, HOME-15)
  { type: "industries", title: "Industries we know" },

  // 12. The people you'll work with: partners and associates from team.ts (p.8, HOME-16)
  { type: "people", title: "The people you'll work with", link: { label: "Meet the team", href: "/team" } },

  // 13. Homepage FAQ: six questions from faqs/home.ts (p.8–9, HOME-17)
  { type: "faq", title: "Homepage FAQ", faqSet: "home" },

  // 14. Closing band with form; form fields are built in T8 (p.9, HOME-18)
  {
    type: "closing",
    heading: "Tell us where the business is today. We'll tell you the three things to fix first.",
    buttonLabel: "Book my call",
    smallPrint: "A partner calls back within one working day. Your details stay confidential.",
  },
];
