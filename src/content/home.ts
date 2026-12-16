/**
 * Homepage content: the 14 bands in the brief's order (p.5–9, HOME-01…18).
 * Copy is taken word for word from the brief, updated by Addendum 2 (team,
 * numbers, pricing, testimonials, sample MIS) and Addendum 3 (FAQ), both
 * dated 26 Nov 2026, which take precedence. Bracketed values are pending.
 *
 * `title` is the brief's band title. Where the brief gives an explicit
 * heading ("Heading:" or a quoted heading), it is in `heading`; otherwise the
 * display heading is settled when the homepage is built (T10).
 *
 * Bands that show numbers, industries, team members or FAQs read their data
 * from stats.ts, industries.ts, team.ts and faqs/. Case studies have no
 * approved content yet, so the results band stays hidden; testimonials show
 * grey placeholder blocks until approved text arrives (Addendum 2 §6).
 */
import { LENDER_COUNT, STATS_FOOTNOTE, TRUST_STRIP_STATS, getStat, type StatFigure } from "./stats.ts";
import { TOOLS, type ToolLink } from "./tools.ts";
import type { Copy, Cta, Field, InternalHref } from "./types/common.ts";
import type { FaqSetId } from "./types/faq.ts";

export interface Step {
  readonly title: Copy;
  readonly body: Copy;
}

/** A trust-strip counter (Addendum 2 §2): the figure and the exact label under it, from stats.ts. */
export interface TrustCounter {
  /** Numeric value for the count-up animation, plus how it is written ("₹750 Cr+"). */
  readonly figure: Field<StatFigure>;
  readonly label: string;
}

export interface FilmEncode {
  readonly src: `/videos/${string}.mp4`;
  readonly poster: `/videos/${string}.webp`;
  readonly width: number;
  readonly height: number;
}

/** One tile on the homepage Sample MIS card. */
export interface MisTile {
  readonly label: string;
  readonly value: string;
  readonly note?: string;
  /** Marked in the gold of the overdue customers' bars, which it explains. */
  readonly highlight?: true;
}

export type HomeBand =
  | {
      readonly type: "hero";
      readonly eyebrow: string;
      readonly h1: string;
      readonly subhead: Copy;
      readonly ctas: readonly [Cta, Cta];
      readonly smallPrint: string;
      /**
       * Decorative hero film: web encodes of the watermark-free export
       * (master kept out of Git in docs/), 1280px for desktop and 960px for
       * phones, each with a first-frame poster. Both are 16:9.
       */
      readonly film: { readonly desktop: FilmEncode; readonly mobile: FilmEncode };
      /**
       * "Sample MIS" card (HOME-03). Demonstration data only: Demo Manufacturing
       * Co., supplied by Finient in Addendum 2 §7. Never a real client's numbers.
       */
      readonly sampleMisCard: {
        readonly label: string;
        readonly company: string;
        readonly period: string;
        /** Shown on the card itself (MIS-02). */
        readonly demoNotice: string;
        readonly tiles: readonly MisTile[];
        readonly customerSharesLabel: string;
        readonly customerShares: readonly { readonly name: string; readonly share: number }[];
        /** The customers behind the "Past 90 days" tile; their share bars are picked out in gold. */
        readonly overdueCustomers: readonly string[];
        readonly tallyCheck: string;
        readonly link: { readonly label: string; readonly href: InternalHref };
      };
    }
  | {
      readonly type: "trustStrip";
      /** Accessible name for the band, which has no visible heading. */
      readonly label: string;
      /** Six confirmed counters with their exact labels (Addendum 2 §2). Animate once on first view. */
      readonly counters: readonly TrustCounter[];
      readonly footnote: Copy;
    }
  | {
      readonly type: "painCards";
      readonly heading: string;
      readonly cards: readonly string[];
      readonly closingLine: string;
      readonly cta: Cta;
    }
  /** `linkLabel` leads each row's link to its service page ("Read about CFO Services"). */
  | { readonly type: "services"; readonly title: string; readonly linkLabel: string }
  | {
      readonly type: "whyOneFirm";
      readonly title: string;
      readonly heading: string;
      readonly body: string;
      readonly comparison: {
        readonly columns: readonly [string, string];
        readonly rows: readonly { readonly topic: string; readonly typical: string; readonly withFinient: Copy }[];
      };
      /** HOME-01: the band ends with one action. */
      readonly cta: Cta;
      /** The before-and-after slider shown under the comparison (brief p.29). */
      readonly beforeAfter: { readonly heading: string; readonly link: { readonly label: string; readonly href: InternalHref } };
    }
  | {
      readonly type: "howWeStart";
      readonly title: string;
      /** Shown before each step's number ("Step 1"). */
      readonly stepLabel: string;
      readonly steps: readonly Step[];
      readonly cta: Cta;
    }
  | {
      readonly type: "monthlyInbox";
      readonly title: string;
      readonly items: readonly Copy[];
      readonly cta: Cta;
    }
  | { readonly type: "results"; readonly title: string; readonly hideWhenEmpty: true }
  /**
   * Addendum 2 §6: grey placeholder blocks until Finient confirms in writing
   * that each client approved the exact text. Slots carry only their service
   * tag; never sample quotes or names.
   */
  | {
      readonly type: "testimonials";
      readonly title: string;
      readonly slots: readonly { readonly service: "CFO Services" | "Capital Advisory" }[];
    }
  /** Phase 2 tiles link to /tools until their tool is live (HOME-14). */
  | { readonly type: "tools"; readonly title: string; readonly tiles: readonly ToolLink[] }
  | { readonly type: "industries"; readonly title: string }
  | {
      readonly type: "people";
      readonly title: string;
      readonly link: { readonly label: string; readonly href: InternalHref };
    }
  | {
      readonly type: "faq";
      readonly title: string;
      readonly heading: string;
      /** Line before the primary button that closes the band. */
      readonly followUp: string;
      readonly faqSet: FaqSetId;
    }
  | {
      readonly type: "closing";
      readonly heading: string;
      readonly buttonLabel: string;
      readonly smallPrint: string;
    };

export const HOME_BANDS: readonly HomeBand[] = [
  // 1. Hero (p.5, HOME-02, HOME-03)
  {
    type: "hero",
    eyebrow: "CFO SERVICES · BUSINESS & HOME LOANS · COMPLIANCE",
    h1: "From books to bank to board. One finance partner for your business.",
    // Addendum 2 §2: "30+" replaces the brief's "[25+]" (confirmed 9 Dec 2026).
    subhead: [
      "We run your accounts and monthly MIS, arrange working capital and term loans from ",
      LENDER_COUNT,
      " banks and NBFCs, and keep GST, TDS and ROC filings on time. You get a CFO's view of your business without a CFO's salary.",
    ],
    ctas: [
      { kind: "primary" },
      { kind: "secondary", label: "Check loan eligibility", href: "/tools/business-loan-eligibility" },
    ],
    smallPrint: "A partner calls back within one working day. No obligation.",
    film: {
      desktop: { src: "/videos/finient-hero-1280.mp4", poster: "/videos/finient-hero-1280-poster.webp", width: 1280, height: 720 },
      mobile: { src: "/videos/finient-hero-960.mp4", poster: "/videos/finient-hero-960-poster.webp", width: 960, height: 540 },
    },
    // Figures: Addendum 2 §7, Demo Manufacturing Co., FY 2025-26. The brief's other
    // tiles (revenue vs target, working capital days, GST/TDS on time) have no
    // supplied figures yet (F2), so they are not shown rather than invented.
    sampleMisCard: {
      label: "Sample MIS",
      company: "Demo Manufacturing Co.",
      period: "FY 2025-26",
      demoNotice: "Demonstration data · Fictional company, illustrative numbers",
      tiles: [
        { label: "Sales", value: "₹48.22 Cr" },
        { label: "Gross margin", value: "34.1%" },
        { label: "EBITDA", value: "₹617 lakh", note: "12.8% of sales" },
        { label: "EBTDA", value: "₹533 lakh", note: "after ₹84 lakh finance cost" },
        { label: "CC limit used", value: "90%", note: "₹722 of ₹800 lakh" },
        { label: "Past 90 days", value: "₹59 lakh", note: "Customers C and E", highlight: true },
      ],
      customerSharesLabel: "Sales by customer",
      customerShares: [
        { name: "Customer A", share: 34 },
        { name: "Customer B", share: 21 },
        { name: "Customer C", share: 15 },
        { name: "Customer D", share: 12 },
        { name: "Customer E", share: 9 },
        { name: "All others", share: 9 },
      ],
      overdueCustomers: ["Customer C", "Customer E"],
      tallyCheck: "Ties to Tally: MIS agrees with Tally within ₹2,140 on ₹48.22 Cr of sales.",
      link: { label: "Explore the full sample MIS", href: "/sample-mis" },
    },
  },

  // 2. Trust strip (p.5; Addendum 2 §2, exact wording). Figures, labels and the
  // as-of line come from stats.ts, the one source for published numbers. No
  // lender or client logo rows: no logo permissions exist yet (Addendum 2 §4, PRF-05).
  {
    type: "trustStrip",
    label: "Finient in numbers",
    counters: TRUST_STRIP_STATS.map((id) => {
      const { figure, label } = getStat(id);
      return { figure, label };
    }),
    footnote: STATS_FOOTNOTE,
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
  { type: "services", title: "What we do", linkLabel: "Read about" },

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
        // The brief's "By the [10th] of every month": the day is unconfirmed (A11), so no day is named.
        { topic: "Monthly MIS", typical: "Rarely, or 45+ days late", withFinient: "Every month, on an agreed date" },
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
    // The brief gives no button for this band; HOME-01 ("ends every band with one
    // action") and p.5 ("the same primary button text everywhere") give this one.
    cta: { kind: "primary" },
    beforeAfter: {
      heading: "Before and after",
      link: { label: "Explore the full sample MIS", href: "/sample-mis#before-after" },
    },
  },

  // 6. How we start (p.7, HOME-10)
  {
    type: "howWeStart",
    title: "How we start",
    stepLabel: "Step",
    steps: [
      { title: "20-minute call.", body: "Tell us what's going on. No preparation needed." },
      {
        title: "Free finance health check.",
        body: "We review the last 12 months of books, GST returns and bank limits, then give you a written list of the three things to fix first.",
      },
      // The brief's "Proposal in [2] working days", "Onboarding in [2] weeks" and "first MIS delivered
      // by [date]": the timings are unconfirmed (A11), so the steps name none.
      {
        title: "A written proposal.",
        body: "Fixed monthly fee and a clear scope. No hourly billing.",
      },
      {
        title: "Onboarding.",
        body: "Accounting access, compliance calendar set up, and your first MIS delivered.",
      },
    ],
    // Step 1 is the call itself, so the band ends with the primary button (HOME-01).
    cta: { kind: "primary" },
  },

  // 7. What lands in your inbox every month (p.7–8, HOME-11)
  {
    type: "monthlyInbox",
    title: "What lands in your inbox every month",
    items: [
      // The brief's "MIS pack by the [10th]": the day is unconfirmed (A11).
      "Monthly MIS pack: Revenue vs Target, Gross Margin, EBITDA, Working Capital, Debtors and Creditors Ageing",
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

  // 9. What clients say (p.8, HOME-13): grey placeholder blocks, two CFO Services and
  // one loans, until Finient confirms each client's written approval (Addendum 2 §6).
  { type: "testimonials", title: "What clients say", slots: [{ service: "CFO Services" }, { service: "CFO Services" }, { service: "Capital Advisory" }] },

  // 10. Free tools: six tiles from tools.ts, each under /tools (p.8, HOME-14)
  { type: "tools", title: "Free tools", tiles: TOOLS },

  // 11. Industries we know: chips from industries.ts, linking to /industries (p.8, HOME-15)
  { type: "industries", title: "Industries we know" },

  // 12. The people you'll work with: partners and associates from team.ts (p.8, HOME-16)
  { type: "people", title: "The people you'll work with", link: { label: "Meet the team", href: "/team" } },

  // 13. Homepage FAQ: six questions from faqs/home.ts (p.8–9, HOME-17)
  {
    type: "faq",
    title: "Homepage FAQ",
    heading: "Frequently asked questions",
    followUp: "Still have a question?",
    faqSet: "home",
  },

  // 14. Closing band with form; form fields are built in T8 (p.9, HOME-18)
  {
    type: "closing",
    heading: "Tell us where the business is today. We'll tell you the three things to fix first.",
    buttonLabel: "Book my call",
    smallPrint: "A partner calls back within one working day. Your details stay confidential.",
  },
];
