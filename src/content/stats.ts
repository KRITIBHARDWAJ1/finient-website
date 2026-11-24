/**
 * The seven numbers the brief approves for publication (p.24, "Numbers to
 * publish"; PRF-01, GEN-20). All are pending until the client supplies them
 * from the stated source of truth.
 *
 * Proof rule (p.24): publish only what can be shown from the client's own
 * records, round down, and date-stamp it. A confirmed figure therefore cannot
 * exist without its as-of date and a reference to the record it came from.
 */
import { pending } from "../lib/content/field.ts";
import type { Field, InternalHref, IsoDate } from "./types/common.ts";

export type StatId =
  | "years-arranging-loans"
  | "businesses-served"
  | "loans-arranged"
  | "lending-partners"
  | "filings-last-fy"
  | "on-time-filing-rate"
  | "us-returns-last-season";

/** A figure confirmed by the client. All three parts are required together. */
export interface StatFigure {
  /** Rounded down, per the proof rule. For "since-year", the year itself. */
  readonly value: number;
  readonly asOf: IsoDate;
  /** The specific record the client supplied the figure from, e.g. which tracker export. */
  readonly sourceRef: string;
}

export interface SiteStat {
  readonly id: StatId;
  /** Row label from the brief's "Numbers to publish" table (p.24). */
  readonly label: string;
  readonly figure: Field<StatFigure>;
  readonly format: "since-year" | "count" | "crore" | "percent";
  /** "Source of truth" column from the brief (p.24). */
  readonly sourceOfTruth: string;
  /** "Where it appears" column (p.24), plus the homepage trust strip where p.5 lists the counter. */
  readonly usedOn: readonly InternalHref[];
}

export const STATS: readonly SiteStat[] = [
  {
    // Brief row: "Years arranging loans (since [2014])". The bracketed year is the pending figure, not label text.
    id: "years-arranging-loans",
    label: "Years arranging loans",
    figure: pending("B1", "[2014]"),
    format: "since-year",
    sourceOfTruth: "Finient Capital records",
    usedOn: ["/", "/about"],
  },
  {
    id: "businesses-served",
    label: "Businesses served",
    figure: pending("B2", "[X]"),
    format: "count",
    sourceOfTruth: "Client master list",
    usedOn: ["/", "/cfo-services"],
  },
  {
    // The brief's text layer has no ₹ glyph; its homepage counter reads "[X Cr] loans arranged" (p.5).
    id: "loans-arranged",
    label: "Cr of loans arranged",
    figure: pending("B3", "[X Cr]"),
    format: "crore",
    sourceOfTruth: "Sanction letters / lender payout statements",
    usedOn: ["/", "/capital-advisory"],
  },
  {
    id: "lending-partners",
    label: "Lending partners",
    figure: pending("B4", "[25+]"),
    format: "count",
    sourceOfTruth: "Active DSA or tie-up agreements",
    usedOn: ["/", "/capital-advisory"],
  },
  {
    // Homepage counter "[X] filings a year" (p.5) uses the same figure (pending-data.md B5).
    id: "filings-last-fy",
    label: "Filings handled last FY",
    figure: pending("B5", "[X]"),
    format: "count",
    sourceOfTruth: "Compliance tracker",
    usedOn: ["/", "/compliance"],
  },
  {
    id: "on-time-filing-rate",
    label: "On-time filing rate",
    figure: pending("B6", "[X%]"),
    format: "percent",
    sourceOfTruth: "Compliance tracker",
    usedOn: ["/compliance"],
  },
  {
    id: "us-returns-last-season",
    label: "US returns prepared last season",
    figure: pending("B7", "[X]"),
    format: "count",
    sourceOfTruth: "Tax software reports",
    usedOn: ["/us-tax-outsourcing"],
  },
];
