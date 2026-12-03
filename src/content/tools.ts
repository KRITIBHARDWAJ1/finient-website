/**
 * Free tools and the sample MIS, shared by the homepage "Free tools" band
 * (HOME-14), the Tools menu (NAV-03, NAV-09), the footer and /tools
 * (TOOL-01). One list, so the labels and links can't drift apart.
 *
 * Brief p.25–28: each tool has its own URL under /tools/, runs in the browser,
 * stores nothing unless the visitor asks for a report, and has a "Share on
 * WhatsApp" button for the result. Summaries restate what the brief says each
 * tool does; they make no claims beyond it.
 */
import { pending } from "../lib/content/field.ts";
import type { InternalHref, PendingValue } from "./types/common.ts";

export interface ToolLink {
  readonly label: string;
  readonly href: InternalHref;
  /** Brief phasing (p.45). Phase 2 tools are not linked until they are live. */
  readonly phase: 1 | 2;
  /** One line for /tools and the homepage band. */
  readonly summary: string;
}

/** Tools index page (TOOL-01). */
export const TOOLS_INDEX_HREF: InternalHref = "/tools";

/** Interactive sample MIS: first item in the Tools menu (p.29, NAV-09). */
export const SAMPLE_MIS_LINK: ToolLink = {
  label: "Sample MIS",
  href: "/sample-mis",
  phase: 1,
  summary: "One month's MIS for a fictional demo company: KPI tiles, charts and a note under each chart. Switch industry and month.",
};

/**
 * The six free tools, in the homepage order (p.8). The Finance Health Check
 * and Compliance Calendar are phase 2 in the brief's plan (p.45); both are
 * brought forward at Finient's request (2 Dec 2026). The calendar ships as an
 * interface only until Finient's verified due-date sheet arrives (F7).
 */
export const TOOLS: readonly ToolLink[] = [
  {
    label: "Finance Health Check",
    href: "/tools/finance-health-check",
    phase: 1,
    summary: "Twelve questions on reporting, cash, compliance and control. Your score out of 100, on screen at once.",
  },
  {
    label: "Business Loan Eligibility",
    href: "/tools/business-loan-eligibility",
    phase: 1,
    summary: "An indicative term-loan range from your cash profit and existing repayments, plus a working capital limit.",
  },
  {
    label: "Home Loan Eligibility",
    href: "/tools/home-loan-eligibility",
    phase: 1,
    summary: "What your income supports, checked against RBI's loan-to-value limits. Shows which limit applied.",
  },
  {
    label: "EMI Calculator",
    href: "/tools/emi-calculator",
    phase: 1,
    summary: "Monthly instalment, total interest and a year-wise amortisation table.",
  },
  {
    label: "Working Capital Cycle",
    href: "/tools/working-capital-cycle",
    phase: 1,
    summary: "Debtor, inventory and creditor days, your cash cycle, and the cash freed by cutting 10 debtor days.",
  },
  {
    label: "Compliance Calendar",
    href: "/tools/compliance-calendar",
    phase: 1,
    summary: "The due dates that apply to your entity type, month by month.",
  },
];

/** Disclaimer shown with every calculator result (brief p.42 legal block, p.27 result text). */
export const CALCULATOR_DISCLAIMER = "This is an estimate, not a loan offer. Lenders decide on their own assessment.";

/**
 * How the business-loan range is set (brief p.27 asks for "[low]–[high]" but
 * gives no rule). An illustrative assumption made for this site, shown with
 * every result; not a method Finient or any lender has approved (TD-31).
 */
export const BUSINESS_LOAN_RANGE_ASSUMPTION =
  "How the range is set: the higher figure uses your target DSCR; the lower figure assumes a lender asks for a DSCR 0.25 higher. This is an illustrative assumption, not a lender's rule or an approved method.";

/**
 * Calculator defaults (brief p.26–27). The bracketed values are the brief's
 * own and await Finient's confirmation (A15); each input shows that, and a
 * launch build fails until they are confirmed (TD-23). DSCR 1.30 and FOIR 50%
 * are stated in the brief without brackets, so they are not pending.
 */
export interface CalculatorDefault {
  readonly value: number;
  readonly pending?: PendingValue;
}

export const CALCULATOR_DEFAULTS = {
  businessLoanRate: { value: 10.5, pending: pending("A15", "[10.5]%") },
  targetDscr: { value: 1.3 },
  homeLoanRate: { value: 8.5, pending: pending("A15", "[8.5]%") },
  foir: { value: 50 },
  ccRate: { value: 10, pending: pending("A15", "[10]%") },
  /** "[60/65]": both offered; the visitor picks, and the choice is marked pending. */
  ageCap: { value: 60, pending: pending("A15", "[60 or 65]") },
} as const satisfies Record<string, CalculatorDefault>;

export const AGE_CAP_OPTIONS = [60, 65] as const;

/** Finance Health Check (p.26): 12 questions, four areas, Yes / Partly / No = 10 / 5 / 0. */
export const HEALTH_AREAS: readonly { readonly area: string; readonly questions: readonly string[] }[] = [
  {
    area: "Reporting",
    questions: [
      "Are books closed by the 10th of the next month?",
      "Do you get a monthly MIS?",
      "Do you know margins by product or customer?",
    ],
  },
  {
    area: "Cash",
    questions: [
      "Do you have a cash forecast for the next 13 weeks?",
      "Are debtors over 90 days less than 10% of total debtors?",
      "Do you know month-end cash a week in advance?",
    ],
  },
  {
    area: "Compliance",
    questions: [
      "Is GST input reconciled with GSTR-2B every month?",
      "Were all filings on time in the last 12 months?",
      "Are there zero open tax notices?",
    ],
  },
  {
    area: "Control",
    questions: [
      "Are bank stock statements and renewals filed on time?",
      "Is budget vs actual reviewed monthly?",
      "Does someone other than the owner check payments before release?",
    ],
  },
];

/** Compliance calendar inputs (p.28). Dates come only from Finient's verified sheet (F7). */
export const COMPLIANCE_CALENDAR = {
  entityTypes: ["Private limited company", "LLP", "Partnership", "Proprietorship"],
  gstFrequencies: ["Monthly", "Quarterly"],
  dueDates: pending("F7", "[Due dates from Finient's verified compliance sheet]"),
} as const;
