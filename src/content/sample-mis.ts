/**
 * Interactive sample MIS data (/sample-mis, brief p.29–33; Addendum 2 §7).
 *
 * FICTIONAL COMPANIES, ILLUSTRATIVE NUMBERS. Never a client's figures.
 *
 * - Manufacturing: "Demo Manufacturing Co." (Addendum 2 §7). The twelve
 *   monthly figures below are a DRAFT, calibrated so the year adds up exactly
 *   to Addendum 2's FY 2025-26 totals: sales ₹4,822 lakh, material consumed
 *   65.9%, overheads 21.3%, EBITDA ₹617 lakh (12.8%), finance cost ₹84 lakh,
 *   EBTDA ₹533 lakh, CC ₹722 of ₹800 lakh used and bank ₹62 lakh at 31 March,
 *   ₹59 lakh past 90 days (Customers C and E). Tests check every total.
 * - Logistics: a DRAFT company and dataset; Addendum 2 supplies none. Its name
 *   is pending (F1).
 *
 * The brief: "We can draft a dataset for Finient to correct. Finient must
 * approve every number and note" (F2). The page marks the data as a draft
 * awaiting approval, and a launch build fails until F2 is settled (TD-23).
 * Chart notes are drafted from the numbers by rule (`notes`), so they always
 * match the data shown; Finient replaces them with its own wording.
 *
 * All amounts in ₹ lakh (Addendum 2 §7: "figures in ₹ lakh").
 */
import { pending } from "../lib/content/field.ts";
import type { Copy, Cta } from "./types/common.ts";

export const MONTHS = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"] as const;
export const MONTH_LABELS = [
  "April 2025", "May 2025", "June 2025", "July 2025", "August 2025", "September 2025",
  "October 2025", "November 2025", "December 2025", "January 2026", "February 2026", "March 2026",
] as const;

export type IndustryId = "manufacturing" | "logistics";
export type FilingStatus = "Filed" | "Due" | "Overdue";

/** Monthly inputs per industry (the brief's field list, p.32). */
interface Seeds {
  readonly revenue: readonly number[];
  readonly target: readonly number[];
  /** Cost of goods sold (manufacturing: material consumed) as a share of revenue, per month. */
  readonly cogsShare: readonly number[];
  readonly overheads: readonly number[];
  readonly financeCost: readonly number[];
  /** Month-end balances. */
  readonly cash: readonly number[];
  readonly ccUsed: readonly number[];
  readonly debtorsBuckets: readonly (readonly [number, number, number, number])[]; // 0-30, 31-60, 61-90, 90+
  readonly creditorsBuckets: readonly (readonly [number, number, number, number])[];
  readonly inventory: readonly number[];
}

export interface IndustryPanelMetric {
  readonly label: string;
  readonly value: string;
}

export interface Industry {
  readonly id: IndustryId;
  readonly label: string;
  readonly company: Copy;
  readonly ccLimit: number;
  /** Fictional customers, labelled the way Addendum 2 labels them. */
  readonly customers: readonly string[];
  /** Annual share of revenue by customer (Addendum 2 §7 for manufacturing). */
  readonly customerShare: readonly number[];
  readonly seeds: Seeds;
  /** Industry panel (p.32), per month. */
  readonly panel: (m: number) => readonly IndustryPanelMetric[];
  readonly panelTitle: string;
  readonly tallyCheck: string;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

// --- Manufacturing: Demo Manufacturing Co. ---------------------------------
const MFG_REVENUE = [352, 368, 381, 395, 388, 402, 418, 409, 397, 421, 432, 459];
const MFG_SHARE = [0.664, 0.661, 0.659, 0.657, 0.662, 0.66, 0.658, 0.656, 0.659, 0.657, 0.656, 0.66];
// Overheads sum to 1,027.09 (21.3% of 4,822 = 1,027.086).
const MFG_OVERHEADS = [84.2, 84.5, 84.9, 85.1, 85.3, 85.6, 85.8, 85.9, 85.9, 86.3, 86.6, 86.99];

const manufacturing: Industry = {
  id: "manufacturing",
  label: "Manufacturing",
  company: "Demo Manufacturing Co.",
  ccLimit: 800,
  customers: ["Customer A", "Customer B", "Customer C", "Customer D", "Customer E", "All others"],
  customerShare: [34, 21, 15, 12, 9, 9],
  seeds: {
    revenue: MFG_REVENUE,
    target: [370, 380, 390, 400, 405, 410, 420, 420, 410, 430, 440, 455],
    cogsShare: MFG_SHARE,
    overheads: MFG_OVERHEADS,
    financeCost: [6.5, 6.6, 6.8, 7, 7, 7.1, 7.2, 7.1, 7, 7.1, 7.2, 7.4],
    cash: [88, 74, 69, 81, 77, 70, 66, 72, 79, 68, 64, 62],
    ccUsed: [610, 640, 655, 640, 668, 681, 694, 688, 670, 702, 715, 722],
    debtorsBuckets: [
      [330, 210, 70, 38], [345, 214, 74, 40], [352, 222, 76, 42], [365, 226, 72, 44], [358, 230, 78, 46], [372, 232, 80, 48],
      [386, 238, 78, 50], [378, 244, 82, 52], [368, 236, 84, 54], [390, 240, 80, 55], [400, 246, 82, 57], [430, 250, 80, 59],
    ],
    creditorsBuckets: [
      [180, 110, 22, 8], [186, 112, 24, 8], [190, 116, 22, 9], [196, 118, 24, 9], [192, 120, 25, 10], [199, 121, 24, 10],
      [206, 124, 26, 11], [202, 126, 25, 11], [196, 122, 26, 12], [208, 126, 26, 12], [212, 128, 27, 12], [226, 132, 22, 12],
    ],
    inventory: [610, 622, 630, 641, 650, 655, 662, 668, 660, 671, 668, 653],
  },
  panelTitle: "Manufacturing: product contribution and capacity",
  panel: (m) => {
    const capacity = [72, 74, 76, 78, 77, 79, 81, 80, 78, 82, 83, 86][m];
    const contributionA = [38.2, 38.5, 38.9, 39.1, 38.7, 38.9, 39.3, 39.6, 39.0, 39.4, 39.6, 38.8][m];
    const contributionB = [27.4, 27.8, 28.0, 28.4, 27.9, 28.3, 28.6, 28.9, 28.4, 28.8, 29.1, 28.2][m];
    return [
      { label: "Capacity used", value: `${capacity}%` },
      { label: "Contribution: copper cable", value: `${contributionA}%` },
      { label: "Contribution: control panels", value: `${contributionB}%` },
      { label: "Wastage (target below 3%)", value: `${[2.4, 2.6, 2.3, 2.1, 2.5, 2.7, 2.9, 2.6, 2.4, 2.2, 2.3, 2.5][m]}%` },
    ];
  },
  tallyCheck: "Ties to Tally: MIS agrees with Tally within ₹2,140 on ₹48.22 Cr of sales.",
};

// --- Logistics: draft company (name pending, F1) ---------------------------
const logistics: Industry = {
  id: "logistics",
  label: "Logistics",
  // The fictional company's name comes from Finient (F1, "[Demo Logistics Co.]"); until then a plain label.
  company: "Logistics company",
  ccLimit: 500,
  customers: ["Customer P", "Customer Q", "Customer R", "Customer S", "Customer T", "All others"],
  customerShare: [24, 18, 14, 11, 8, 25],
  seeds: {
    revenue: [268, 274, 281, 290, 286, 296, 312, 318, 305, 320, 326, 342],
    target: [275, 280, 285, 290, 295, 300, 310, 315, 310, 320, 330, 340],
    cogsShare: [0.79, 0.792, 0.788, 0.785, 0.791, 0.787, 0.782, 0.78, 0.786, 0.783, 0.781, 0.779],
    overheads: [31.5, 31.8, 32.0, 32.2, 32.4, 32.6, 33.0, 33.2, 33.1, 33.4, 33.6, 34.0],
    financeCost: [4.1, 4.2, 4.3, 4.4, 4.4, 4.5, 4.6, 4.6, 4.5, 4.6, 4.7, 4.8],
    cash: [54, 48, 45, 51, 47, 43, 41, 46, 52, 44, 40, 39],
    ccUsed: [352, 368, 376, 372, 389, 398, 410, 404, 392, 418, 426, 431],
    debtorsBuckets: [
      [240, 150, 62, 30], [246, 154, 64, 33], [252, 158, 66, 35], [260, 160, 64, 37], [256, 164, 68, 39], [266, 166, 70, 42],
      [280, 172, 72, 44], [286, 178, 74, 46], [274, 170, 76, 48], [288, 176, 74, 49], [294, 180, 76, 51], [308, 184, 74, 52],
    ],
    creditorsBuckets: [
      [120, 70, 18, 6], [124, 72, 18, 6], [127, 74, 19, 7], [131, 76, 19, 7], [129, 77, 20, 7], [134, 79, 20, 8],
      [141, 82, 21, 8], [144, 84, 21, 8], [138, 81, 22, 9], [145, 84, 22, 9], [148, 86, 23, 9], [155, 90, 22, 9],
    ],
    inventory: [42, 43, 44, 45, 44, 46, 47, 48, 46, 48, 49, 50],
  },
  panelTitle: "Logistics: trips, vehicles and unbilled work",
  panel: (m) => [
    { label: "Trip margin (average)", value: `${[11.8, 11.6, 12.0, 12.3, 11.9, 12.2, 12.6, 12.8, 12.4, 12.7, 12.9, 13.1][m]}%` },
    { label: "Vehicle margin (owned fleet)", value: `${[14.2, 14.0, 14.4, 14.7, 14.3, 14.6, 15.0, 15.2, 14.8, 15.1, 15.3, 15.6][m]}%` },
    { label: "Fuel cost per km", value: `₹${[31.4, 31.9, 32.2, 32.0, 31.7, 31.5, 31.8, 32.1, 32.4, 32.6, 32.3, 32.0][m].toFixed(1)}` },
    { label: "Unbilled work at month-end", value: `₹${[22, 25, 27, 24, 29, 31, 34, 30, 28, 33, 35, 38][m]} lakh` },
  ],
  tallyCheck: "Ties to Tally: MIS agrees with Tally branch by branch.",
};

export const INDUSTRIES: readonly Industry[] = [manufacturing, logistics];

/** "Draft dataset awaiting Finient's approval" (F2). Tracked here; not shown on the page (the data is labelled fictional and illustrative). */
export const DATASET_APPROVAL = pending("F2", "[Draft figures and notes, awaiting Finient's approval]");

// ---------------------------------------------------------------------------
// Derived month view
// ---------------------------------------------------------------------------

export interface MonthView {
  readonly industry: IndustryId;
  readonly month: number;
  readonly revenue: number;
  readonly target: number;
  readonly cogs: number;
  readonly grossProfit: number;
  readonly grossMarginPct: number;
  readonly overheads: number;
  readonly ebitda: number;
  readonly ebitdaPct: number;
  readonly budgetEbitda: number;
  readonly financeCost: number;
  readonly ebtda: number;
  readonly ytdRevenue: number;
  readonly ytdTarget: number;
  readonly cash: number;
  readonly ccLimit: number;
  readonly ccUsed: number;
  readonly debtors: readonly [number, number, number, number];
  readonly debtorsTotal: number;
  readonly creditors: readonly [number, number, number, number];
  readonly creditorsTotal: number;
  readonly inventory: number;
  readonly debtorDays: number;
  readonly inventoryDays: number;
  readonly creditorDays: number;
  readonly cashCycle: number;
  /** 13-week projected CC balance from this month-end (draft model, see `cashFlow13`). */
  readonly cashFlow13: readonly number[];
  readonly topDebtors: readonly { readonly name: string; readonly amount: number; readonly over90: number }[];
  readonly compliance: readonly { readonly item: string; readonly status: FilingStatus }[];
}

/** COGS for each month: share × revenue, with the last month absorbing rounding so the year totals exactly. */
function monthlyCogs(ind: Industry): number[] {
  const { revenue, cogsShare } = ind.seeds;
  const raw = revenue.map((r, i) => round2(r * cogsShare[i]));
  if (ind.id === "manufacturing") {
    const total = round2(4822 * 0.659); // Addendum 2: material consumed 65.9% of ₹4,822 lakh
    raw[11] = round2(total - raw.slice(0, 11).reduce((a, b) => a + b, 0));
  }
  return raw;
}

const sum = (a: readonly number[]) => a.reduce((x, y) => x + y, 0);

/**
 * 13-week CC balance after this month-end: draft model. Collections run at a
 * week's revenue less the share tied in debtors growth, payments follow COGS
 * and overheads, plus instalments, capex and advance tax; weeks 3, 7 and 11 carry
 * GST and TDS outflows. Clamped at 0.
 */
function cashFlow13(ind: Industry, m: number, ccUsed: number): number[] {
  const weekRevenue = ind.seeds.revenue[m] / 4.33;
  const out: number[] = [];
  let bal = ccUsed;
  const other = ind.id === "manufacturing" ? 0.08 : 0.02;
  for (let w = 1; w <= 13; w++) {
    const collections = weekRevenue * (w % 4 === 0 ? 1.12 : 0.96);
    // Suppliers and overheads, plus a steady share for loan instalments, capex and advance tax
    // (8% of sales for the manufacturer, 2% for the asset-light logistics draft).
    const payments = weekRevenue * ((ind.seeds.cogsShare[m] + 0.21) * (w === 3 || w === 7 || w === 11 ? 1.18 : 0.98) + other);
    bal = Math.max(0, bal + payments - collections);
    out.push(round2(bal));
  }
  return out;
}

const COMPLIANCE_ITEMS = ["GSTR-1", "GSTR-3B", "TDS deposit", "PF and ESI", "ROC annual filings"] as const;

function complianceFor(m: number): MonthView["compliance"] {
  // Everything for the month is filed; ROC annual filings fall due in Oct–Nov (shown as "Due" in Sep–Oct).
  return COMPLIANCE_ITEMS.map((item) => ({
    item,
    status: item === "ROC annual filings" ? (m === 5 || m === 6 ? "Due" : "Filed") : m === 11 && item === "GSTR-3B" ? "Due" : "Filed",
  }));
}

export function monthView(industry: IndustryId, month: number): MonthView {
  const ind = INDUSTRIES.find((i) => i.id === industry)!;
  const s = ind.seeds;
  const cogsAll = monthlyCogs(ind);
  const revenue = s.revenue[month];
  const cogs = cogsAll[month];
  const grossProfit = round2(revenue - cogs);
  const overheads = s.overheads[month];
  const ebitda = round2(grossProfit - overheads);
  const debtors = s.debtorsBuckets[month];
  const creditors = s.creditorsBuckets[month];
  const debtorsTotal = sum(debtors);
  const creditorsTotal = sum(creditors);
  // Days on the month's annualised figures.
  const annualRevenue = revenue * 12;
  const annualCogs = cogs * 12;
  const debtorDays = (debtorsTotal / annualRevenue) * 365;
  const inventoryDays = (s.inventory[month] / annualCogs) * 365;
  const creditorDays = (creditorsTotal / annualCogs) * 365;
  const shares = ind.customerShare.slice(0, 5);
  const shareTotal = sum(shares);
  // Top 5 debtors: the open balance split by each customer's share of sales; the 90+ bucket sits with the
  // customers Addendum 2 names (C and E for manufacturing), otherwise the two smallest of the five.
  const over90Holders = ind.id === "manufacturing" ? [2, 4] : [3, 4];
  const topDebtors = ind.customers.slice(0, 5).map((name, i) => ({
    name,
    amount: round2((debtorsTotal * 0.82 * shares[i]) / shareTotal),
    over90: over90Holders.includes(i) ? round2(debtors[3] / over90Holders.length) : 0,
  }));
  return {
    industry,
    month,
    revenue,
    target: s.target[month],
    cogs,
    grossProfit,
    grossMarginPct: (grossProfit / revenue) * 100,
    overheads,
    ebitda,
    ebitdaPct: (ebitda / revenue) * 100,
    budgetEbitda: round2(s.target[month] * (ind.id === "manufacturing" ? 0.13 : 0.1)),
    financeCost: s.financeCost[month],
    ebtda: round2(ebitda - s.financeCost[month]),
    ytdRevenue: sum(s.revenue.slice(0, month + 1)),
    ytdTarget: sum(s.target.slice(0, month + 1)),
    cash: s.cash[month],
    ccLimit: ind.ccLimit,
    ccUsed: s.ccUsed[month],
    debtors,
    debtorsTotal,
    creditors,
    creditorsTotal,
    inventory: s.inventory[month],
    debtorDays,
    inventoryDays,
    creditorDays,
    cashCycle: debtorDays + inventoryDays - creditorDays,
    cashFlow13: cashFlow13(ind, month, s.ccUsed[month]),
    topDebtors,
    compliance: complianceFor(month),
  };
}

/** The whole year for an industry (Revenue vs Target chart, Full year view). */
export function yearView(industry: IndustryId) {
  const ind = INDUSTRIES.find((i) => i.id === industry)!;
  const cogs = monthlyCogs(ind);
  const months = MONTHS.map((_, m) => {
    const revenue = ind.seeds.revenue[m];
    const gp = round2(revenue - cogs[m]);
    const ebitda = round2(gp - ind.seeds.overheads[m]);
    return { revenue, target: ind.seeds.target[m], cogs: cogs[m], grossProfit: gp, overheads: ind.seeds.overheads[m], ebitda, financeCost: ind.seeds.financeCost[m] };
  });
  return { industry: ind, months };
}

// ---------------------------------------------------------------------------
// Chart notes: "the finding, then the action" (p.32), drafted from the numbers
// ---------------------------------------------------------------------------

const lakh = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")} lakh`;
const pct = (n: number, d = 1) => `${n.toFixed(d)}%`;

export interface ChartNotes {
  readonly revenue: string;
  readonly debtors: string;
  readonly cashFlow: string;
  readonly ebitda: string;
  readonly creditors: string;
}

export function notes(v: MonthView, industry: Industry): ChartNotes {
  const achieved = (v.revenue / v.target) * 100;
  const ytdAchieved = (v.ytdRevenue / v.ytdTarget) * 100;
  const over90Share = (v.debtors[3] / v.debtorsTotal) * 100;
  const holders = v.topDebtors.filter((d) => d.over90 > 0).map((d) => d.name);
  const peak = Math.max(...v.cashFlow13);
  const peakWeek = v.cashFlow13.indexOf(peak) + 1;
  const headroom = v.ccLimit - peak;
  const ebitdaGap = v.ebitda - v.budgetEbitda;
  const creditor60 = v.creditors[2] + v.creditors[3];
  return {
    revenue:
      achieved >= 100
        ? `Sales of ${lakh(v.revenue)} beat the target by ${pct(achieved - 100)}; the year to date is at ${pct(ytdAchieved)} of target. Lock in the orders that drove it before quarter-end.`
        : `Sales of ${lakh(v.revenue)} reached ${pct(achieved)} of target (year to date ${pct(ytdAchieved)}). Review the order book with sales this week and chase the gap of ${lakh(v.target - v.revenue)}.`,
    debtors: `${lakh(v.debtors[3])} (${pct(over90Share)} of debtors) is past 90 days, held by ${holders.join(" and ")}. Call them this week and hold fresh dispatches to ${holders.at(-1)} until it is cleared.`,
    cashFlow:
      headroom < 0
        ? `The CC balance reaches ${lakh(peak)} in week ${peakWeek}, ${lakh(-headroom)} above the ${lakh(v.ccLimit)} limit. Speak to the bank now about an ad-hoc limit, and bring forward collections.`
        : headroom < v.ccLimit * 0.05
        ? `The CC balance peaks at ${lakh(peak)} in week ${peakWeek}, within ${lakh(headroom)} of the ${lakh(v.ccLimit)} limit. Bring forward collections or ask the bank for an ad-hoc limit now.`
        : `The CC balance peaks at ${lakh(peak)} in week ${peakWeek}, leaving ${lakh(headroom)} of headroom on the ${lakh(v.ccLimit)} limit. No action needed; keep drawing-power statements on time.`,
    ebitda:
      Math.abs(ebitdaGap) < 1
        ? `EBITDA of ${lakh(v.ebitda)} (${pct(v.ebitdaPct)} of sales) is in line with budget. Gross margin was ${pct(v.grossMarginPct)}; keep the cost lines under monthly review.`
        : ebitdaGap >= 0
        ? `EBITDA of ${lakh(v.ebitda)} (${pct(v.ebitdaPct)} of sales) is ${lakh(ebitdaGap)} ahead of budget, driven by gross margin of ${pct(v.grossMarginPct)}. Hold the pricing that produced it.`
        : `EBITDA of ${lakh(v.ebitda)} (${pct(v.ebitdaPct)} of sales) is ${lakh(-ebitdaGap)} behind budget. Gross margin was ${pct(v.grossMarginPct)}; check ${industry.id === "manufacturing" ? "material prices and wastage" : "fuel and hired-truck costs"} first.`,
    creditors: `${lakh(creditor60)} of creditors are older than 60 days. Agree a payment plan with those suppliers before it affects credit terms.`,
  };
}

/** Issues log (Addendum 2 §7): three sample findings with impact and action. */
export const ISSUES: Readonly<Record<IndustryId, readonly { readonly finding: string; readonly impact: string; readonly action: string }[]>> = {
  manufacturing: [
    { finding: "Customers C and E hold ₹59 lakh past 90 days", impact: "Cash tight in mid-June", action: "Weekly follow-up; hold fresh dispatches to Customer E" },
    { finding: "February stock statement reached the bank 4 days late", impact: "Drawing power at risk", action: "Stock statement now prepared by the 5th of each month" },
    { finding: "No copper price clause in Customer B's contract", impact: "Margin exposed when copper rises", action: "Add a price-variation clause at renewal" },
  ],
  logistics: [
    { finding: "Unbilled trips rose to ₹38 lakh at year-end", impact: "Revenue and cash recognised late", action: "Bill within 3 days of proof of delivery" },
    { finding: "Fuel cost per km up on hired-truck routes", impact: "Trip margin squeezed on two lanes", action: "Re-quote the two lanes or move them to the owned fleet" },
    { finding: "Customers S and T hold ₹52 lakh past 90 days", impact: "CC headroom shrinking", action: "Weekly follow-up; hold new bookings for Customer T" },
  ],
};

/** Addendum 2 §7: cost structure (manufacturing), loans and cash. */
export const COST_STRUCTURE_NOTE = "Customer A is a third of sales. Any customer above 30% gets a line in the Issues Log.";
/** Unconfirmed (F2), so the "Term loan outstanding" row is not shown until Finient confirms it. */
export const TERM_LOAN_OUTSTANDING = pending("F2", "[180]");

/**
 * EBITDA bridge, budget to actual (p.32 "EBITDA budget-to-actual waterfall").
 * Draft budget: gross margin 34.5% and EBITDA 13% of target sales
 * (manufacturing), 21.5% and 10% (logistics); budget overheads are the gap.
 * The three steps add up exactly: budget + volume + margin + overheads = actual.
 */
export function ebitdaBridge(v: MonthView) {
  const budgetGm = v.industry === "manufacturing" ? 0.345 : 0.215;
  const budgetOverheads = v.target * budgetGm - v.budgetEbitda;
  const volume = (v.revenue - v.target) * budgetGm;
  const margin = v.revenue * (v.grossMarginPct / 100 - budgetGm);
  const overheads = budgetOverheads - v.overheads;
  return [
    { label: "Budget EBITDA", value: v.budgetEbitda, total: true },
    { label: "Sales volume", value: volume },
    { label: "Gross margin", value: margin },
    { label: "Overheads", value: overheads },
    { label: "Actual EBITDA", value: v.ebitda, total: true },
  ] as const;
}

/** /sample-mis page copy (brief p.30 and p.33), word for word; bracketed parts are pending. */
export const SAMPLE_MIS_PAGE = {
  // Brief: "…on the [10th] of every month" (A11), "a fictional [manufacturing] company" (F3) and the
  // closing sentence "[Clients receive it as an Excel pack, with a review call with a partner.]" (F12)
  // are unconfirmed, so the copy leaves them out until the client confirms them.
  h1: "This is what lands in your inbox every month.",
  subhead:
    "A sample MIS for a fictional company. Switch the industry or the month to see how the numbers and the notes change.",
  getThis: { kind: "enquiry", label: "Get this for your business", service: "cfo-services" },
  downloadLabel: "Download the Excel version",
  /** Downloadable sample pack contents (p.33). The files are pending (F4). */
  pack: {
    excel: "Excel: cover, KPI summary, P&L vs budget, balance sheet summary, cash flow, debtors and creditors ageing, notes and actions. Working formulas, demo data.",
    pdf: "PDF: the same pack, laid out exactly as a client receives it.",
  },
} as const satisfies { h1: Copy; subhead: Copy; getThis: Cta; downloadLabel: string; pack: { excel: string; pdf: string } };
