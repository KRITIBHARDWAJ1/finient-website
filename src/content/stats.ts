/**
 * Published numbers: one source for every page (PRF-01, GEN-20).
 *
 * Addendum 2 §2 (26 Nov 2026) confirms six figures and their exact labels;
 * they replace the brief's bracketed counters (p.5, p.24) "so the same claim
 * reads the same everywhere". The brief's other numbers (businesses served,
 * filings last FY, US returns) have no figure yet and stay pending for the
 * pages that use them.
 *
 * Proof rule (p.24): publish only what can be shown from the client's own
 * records, round down, and date-stamp it. Every confirmed figure records where
 * the client supplied it, and all of them share one as-of date (STATS_AS_OF),
 * which is still pending (B16). Wherever the figures appear, the as-of line
 * appears too, so a launch build cannot publish them undated (TD-23).
 */
import { fieldPart } from "../lib/content/copy.ts";
import { confirmed, pending } from "../lib/content/field.ts";
import type { Copy, Field, InternalHref, IsoDate, PendingValue } from "./types/common.ts";

export type StatId =
  | "years-arranging-loans"
  | "loans-disbursed"
  | "loans-arranged"
  | "lending-partners"
  | "on-time-filing-rate"
  | "finance-professionals"
  | "businesses-served"
  | "filings-last-fy"
  | "us-returns-last-season";

/** A figure confirmed by the client, as written on the site ("₹750 Cr+" = ₹ + 750 + " Cr+"). */
export interface StatFigure {
  /** Rounded down, per the proof rule. Used for the count-up animation. */
  readonly value: number;
  readonly prefix?: "₹";
  readonly suffix: string;
  /** The client document the figure came from. */
  readonly sourceRef: string;
}

export interface SiteStat {
  readonly id: StatId;
  /** The label shown with the figure. Addendum 2's exact wording where it gives one. */
  readonly label: string;
  readonly figure: Field<StatFigure>;
  /** "Source of truth" column from the brief (p.24). */
  readonly sourceOfTruth: string;
  /** Pages that show the number. */
  readonly usedOn: readonly InternalHref[];
}

const ADDENDUM_2 = "Addendum 2 §2, 26 Nov 2026";
const ADDITIONAL_INFO = "Additional Info §1 (key facts), 9 Dec 2026";

/** "Figures as of [31 October 2026]" (Addendum 2 §2). Shared by all confirmed figures. */
export const STATS_AS_OF: Field<IsoDate> = pending("B16", "[31 October 2026]");

/** Second sentence of the as-of line (Addendum 2 §2). */
export const LOAN_FIGURES_NOTE = "Loan figures cover loans arranged by our partners since 2012.";

function asOfLine(asOf: Field<IsoDate>): Copy {
  return ["Figures as of ", fieldPart(asOf, formatAsOfDate), `. ${LOAN_FIGURES_NOTE}`];
}

/** "2026-10-31" → "31 October 2026", as Addendum 2 writes it. */
export function formatAsOfDate(date: IsoDate): string {
  const [y, m, d] = date.split("-").map(Number);
  const month = new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-IN", { month: "long", timeZone: "UTC" });
  return `${d} ${month} ${y}`;
}

/**
 * The line shown under the figures. Once the as-of date (B16) is confirmed:
 * "Figures as of 31 October 2026. Loan figures cover…". Until then, only the
 * loan-figures sentence, so no unconfirmed date appears on the site.
 */
export const STATS_FOOTNOTE: Copy = STATS_AS_OF.kind === "pending" ? LOAN_FIGURES_NOTE : asOfLine(STATS_AS_OF);

export const STATS: readonly SiteStat[] = [
  {
    // Replaces the brief's "Since [2014]": the lending practice began in 2012 (Addendum 2 §2, About).
    id: "years-arranging-loans",
    label: "years arranging business and home loans",
    figure: confirmed({ value: 14, suffix: "+", sourceRef: ADDENDUM_2 }),
    sourceOfTruth: "Finient Capital records",
    usedOn: ["/", "/about"],
  },
  {
    id: "loans-disbursed",
    label: "in loans disbursed",
    figure: confirmed({ value: 750, prefix: "₹", suffix: " Cr+", sourceRef: ADDENDUM_2 }),
    sourceOfTruth: "Sanction letters / lender payout statements",
    usedOn: ["/", "/capital-advisory"],
  },
  {
    id: "loans-arranged",
    label: "loans arranged",
    figure: confirmed({ value: 500, suffix: "+", sourceRef: ADDENDUM_2 }),
    sourceOfTruth: "Sanction letters / lender payout statements",
    usedOn: ["/", "/capital-advisory"],
  },
  {
    // Addendum 2 bracketed it (B4); the client's key facts (9 Dec 2026) confirm "30+". It must
    // stay consistent with the names on the Lending Partners page (30 today; see lenders.ts).
    id: "lending-partners",
    label: "banks and NBFCs we work with",
    figure: confirmed({ value: 30, suffix: "+", sourceRef: ADDITIONAL_INFO }),
    sourceOfTruth: "Active DSA or tie-up agreements",
    usedOn: ["/", "/capital-advisory", "/lending-partners"],
  },
  {
    id: "on-time-filing-rate",
    label: "filings on time",
    figure: confirmed({ value: 100, suffix: "%", sourceRef: ADDENDUM_2 }),
    sourceOfTruth: "Compliance tracker",
    usedOn: ["/", "/compliance"],
  },
  {
    id: "finance-professionals",
    label: "finance professionals",
    figure: confirmed({ value: 25, suffix: "+", sourceRef: ADDENDUM_2 }),
    sourceOfTruth: "Finient team records",
    usedOn: ["/", "/about"],
  },
  // The brief's numbers that Addendum 2 does not supply; no longer on the homepage.
  {
    id: "businesses-served",
    label: "Businesses served",
    figure: pending("B2", "[X]"),
    sourceOfTruth: "Client master list",
    usedOn: ["/cfo-services"],
  },
  {
    id: "filings-last-fy",
    label: "Filings handled last FY",
    figure: pending("B5", "[X]"),
    sourceOfTruth: "Compliance tracker",
    usedOn: ["/compliance"],
  },
  {
    id: "us-returns-last-season",
    label: "US returns prepared last season",
    figure: pending("B7", "[X]"),
    sourceOfTruth: "Tax software reports",
    usedOn: ["/us-tax-outsourcing"],
  },
];

export function getStat(id: StatId): SiteStat {
  const stat = STATS.find((s) => s.id === id);
  if (!stat) throw new RangeError(`Unknown stat: ${id}`);
  return stat;
}

/** A figure as written on the site, e.g. "₹750 Cr+". */
export function formatStat(figure: StatFigure): string {
  return `${figure.prefix ?? ""}${figure.value}${figure.suffix}`;
}

/** A stat for use inside Copy: the written figure once confirmed, otherwise its pending marker. */
export function statPart(id: StatId): string | PendingValue {
  return fieldPart(getStat(id).figure, formatStat);
}

/**
 * "30+" banks and NBFCs: the hero sub-head, homepage FAQ and SEO
 * descriptions all read this one value, so they always match the counter and
 * the Lending Partners page (Addendum 2 dev note).
 */
export const LENDER_COUNT: string | PendingValue = statPart("lending-partners");

/** Homepage trust strip, in Addendum 2's order. */
export const TRUST_STRIP_STATS: readonly StatId[] = [
  "years-arranging-loans",
  "loans-disbursed",
  "loans-arranged",
  "lending-partners",
  "on-time-filing-rate",
  "finance-professionals",
];
