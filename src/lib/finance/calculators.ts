/**
 * Calculator maths for the free tools (brief p.26–28, CALC-01…09).
 * Pure functions, erasable TypeScript only, so the tests run them directly.
 * Every formula is the brief's; nothing here is a lender's or RBI's actual
 * assessment. Inputs are validated: a function returns `null` (or a
 * structured error) rather than NaN or Infinity when an input can't produce a
 * meaningful number.
 */

/** Monthly rate from an annual percentage, e.g. 10.5 → 0.00875. */
export const monthlyRate = (annualPct: number): number => annualPct / 100 / 12;

/**
 * EMI = P r (1+r)^n / ((1+r)^n − 1), brief p.27. With a 0% rate the EMI is
 * simply P / n. Returns null for a non-positive principal or tenure.
 */
export function emi(principal: number, annualPct: number, months: number): number | null {
  if (!(principal > 0) || !(months >= 1) || !(annualPct >= 0) || !Number.isFinite(principal + annualPct + months)) return null;
  const r = monthlyRate(annualPct);
  if (r === 0) return principal / months;
  const f = (1 + r) ** months;
  return (principal * r * f) / (f - 1);
}

/**
 * The loan a monthly instalment can service: EMI × ((1+r)^n − 1) / (r(1+r)^n),
 * the present value of an annuity (brief p.27, used by both eligibility tools).
 */
export function loanFromInstalment(monthlyInstalment: number, annualPct: number, months: number): number {
  if (!(monthlyInstalment > 0) || !(months >= 1) || !(annualPct >= 0)) return 0;
  const r = monthlyRate(annualPct);
  if (r === 0) return monthlyInstalment * months;
  const f = (1 + r) ** months;
  return (monthlyInstalment * (f - 1)) / (r * f);
}

export interface AmortisationYear {
  readonly year: number;
  readonly opening: number;
  readonly principal: number;
  readonly interest: number;
  readonly closing: number;
}

/** Year-wise amortisation (brief p.27: "a year-wise amortisation table"). */
export function amortisation(principal: number, annualPct: number, months: number): AmortisationYear[] {
  const instalment = emi(principal, annualPct, months);
  if (instalment === null) return [];
  const r = monthlyRate(annualPct);
  const years: AmortisationYear[] = [];
  let balance = principal;
  for (let m = 1; m <= months; m++) {
    const yearIndex = Math.ceil(m / 12) - 1;
    if (!years[yearIndex]) years[yearIndex] = { year: yearIndex + 1, opening: balance, principal: 0, interest: 0, closing: balance };
    const interest = balance * r;
    // The last instalment clears any rounding remainder.
    const principalPart = m === months ? balance : instalment - interest;
    balance = Math.max(0, balance - principalPart);
    const y = years[yearIndex];
    years[yearIndex] = { ...y, principal: y.principal + principalPart, interest: y.interest + interest, closing: balance };
  }
  return years;
}

// ---------------------------------------------------------------------------
// Business loan eligibility (brief p.26–27)
// ---------------------------------------------------------------------------

export interface BusinessLoanInput {
  readonly turnover: number;
  /** Net profit + depreciation + interest, per year. */
  readonly cashProfit: number;
  /** Principal + interest, per year. */
  readonly existingRepayments: number;
  readonly tenureYears: number;
  readonly ratePct: number;
  readonly targetDscr: number;
}

export interface BusinessLoanResult {
  /** A = Cash profit ÷ target DSCR − existing annual repayments. */
  readonly annualCapacity: number;
  readonly monthlyCapacity: number;
  /** Loan = A/12 × ((1+r)^n − 1) / (r(1+r)^n); 0 when there is no capacity. */
  readonly termLoan: number;
  /** 20% of projected annual turnover (Nayak Committee turnover method). */
  readonly workingCapital: number;
  /** The turnover method applies to limits up to ₹5 Cr. */
  readonly workingCapitalWithinTurnoverMethod: boolean;
}

/** Limits up to ₹5 Cr: the ceiling for the turnover method the brief cites. */
export const TURNOVER_METHOD_CEILING = 5_00_00_000;

export function businessLoan(input: BusinessLoanInput): BusinessLoanResult | null {
  const { turnover, cashProfit, existingRepayments, tenureYears, ratePct, targetDscr } = input;
  const values = [turnover, cashProfit, existingRepayments, tenureYears, ratePct, targetDscr];
  if (values.some((v) => !Number.isFinite(v))) return null;
  if (turnover < 0 || existingRepayments < 0 || ratePct < 0 || !(tenureYears >= 1) || !(targetDscr > 0)) return null;
  const annualCapacity = cashProfit / targetDscr - existingRepayments;
  const monthlyCapacity = annualCapacity / 12;
  const termLoan = annualCapacity > 0 ? loanFromInstalment(monthlyCapacity, ratePct, Math.round(tenureYears * 12)) : 0;
  const workingCapital = turnover * 0.2;
  return {
    annualCapacity,
    monthlyCapacity,
    termLoan,
    workingCapital,
    workingCapitalWithinTurnoverMethod: workingCapital <= TURNOVER_METHOD_CEILING,
  };
}

/**
 * The brief's result text asks for a range ("Indicative range: ₹[low]–₹[high]").
 * The brief gives no rule for the width, so the range is the computed figure
 * at the target DSCR (high) and at a DSCR 0.25 stricter (low). This is an
 * illustrative assumption, disclosed with every result and awaiting Finient's
 * confirmation (TD-31); it is not an approved or lender-defined method.
 */
export function businessLoanRange(input: BusinessLoanInput): { readonly low: number; readonly high: number } | null {
  const high = businessLoan(input);
  const low = businessLoan({ ...input, targetDscr: input.targetDscr + 0.25 });
  if (!high || !low) return null;
  return { low: Math.max(0, low.termLoan), high: Math.max(0, high.termLoan) };
}

// ---------------------------------------------------------------------------
// Home loan eligibility (brief p.27; LTV bands also Addendum 3 Q25)
// ---------------------------------------------------------------------------

/** RBI loan-to-value bands by loan size (brief p.27). */
export function ltvRatioFor(loanAmount: number): number {
  if (loanAmount <= 30_00_000) return 0.9;
  if (loanAmount <= 75_00_000) return 0.8;
  return 0.75;
}

/**
 * The largest loan the LTV rule allows on a property. The permitted ratio
 * depends on the loan's own size, so each band is checked for the largest
 * loan that both fits the band and stays within that band's share of the
 * property value; the cap is the largest of those.
 *   band 1: loan ≤ ₹30 lakh and ≤ 90% of value
 *   band 2: ₹30 lakh < loan ≤ ₹75 lakh and ≤ 80% of value
 *   band 3: loan > ₹75 lakh and ≤ 75% of value
 */
export function ltvCap(propertyValue: number): { readonly cap: number; readonly ratio: number } {
  if (!(propertyValue > 0)) return { cap: 0, ratio: 0.9 };
  const candidates = [Math.min(propertyValue * 0.9, 30_00_000)];
  if (propertyValue * 0.8 > 30_00_000) candidates.push(Math.min(propertyValue * 0.8, 75_00_000));
  if (propertyValue * 0.75 > 75_00_000) candidates.push(propertyValue * 0.75);
  const cap = Math.max(...candidates);
  return { cap, ratio: ltvRatioFor(cap) };
}

export interface HomeLoanInput {
  readonly netMonthlyIncome: number;
  readonly existingEmis: number;
  readonly age: number;
  readonly propertyValue: number;
  readonly tenureYears: number;
  readonly ratePct: number;
  /** FOIR as a percentage, default 50 (brief). */
  readonly foirPct: number;
  /** Retirement age the tenure is capped at (brief: [60/65], pending A15). */
  readonly ageCap: number;
}

export interface HomeLoanResult {
  /** Net monthly income × FOIR − existing EMIs. */
  readonly emiCapacity: number;
  /** Tenure actually used: min(asked, 30, age cap − age). */
  readonly tenureYearsUsed: number;
  readonly tenureLimitedBy: "requested" | "30-year cap" | "age cap";
  readonly incomeBasedLoan: number;
  readonly ltvCap: number;
  readonly ltvRatio: number;
  /** The lower of the two. */
  readonly eligibleLoan: number;
  readonly limitedBy: "income" | "property value";
  /** EMI on the eligible loan. */
  readonly emiOnEligible: number;
}

export const MAX_HOME_LOAN_TENURE = 30;

export function homeLoan(input: HomeLoanInput): HomeLoanResult | { readonly error: string } | null {
  const v = input;
  const values = [v.netMonthlyIncome, v.existingEmis, v.age, v.propertyValue, v.tenureYears, v.ratePct, v.foirPct, v.ageCap];
  if (values.some((x) => !Number.isFinite(x))) return null;
  if (v.netMonthlyIncome <= 0 || v.existingEmis < 0 || v.propertyValue <= 0 || v.ratePct < 0 || !(v.tenureYears >= 1)) return null;
  if (!(v.foirPct > 0 && v.foirPct <= 100)) return null;
  if (!(v.age >= 18 && v.age < 100)) return null;
  const yearsToCap = v.ageCap - v.age;
  if (yearsToCap < 1) return { error: `At age ${v.age}, there is no tenure left before the age cap of ${v.ageCap}.` };

  const tenureYearsUsed = Math.min(v.tenureYears, MAX_HOME_LOAN_TENURE, yearsToCap);
  const tenureLimitedBy =
    tenureYearsUsed === v.tenureYears ? "requested" : tenureYearsUsed === yearsToCap && yearsToCap < MAX_HOME_LOAN_TENURE ? "age cap" : "30-year cap";
  const emiCapacity = (v.netMonthlyIncome * v.foirPct) / 100 - v.existingEmis;
  const months = Math.round(tenureYearsUsed * 12);
  const incomeBasedLoan = emiCapacity > 0 ? loanFromInstalment(emiCapacity, v.ratePct, months) : 0;
  const { cap, ratio } = ltvCap(v.propertyValue);
  const eligibleLoan = Math.max(0, Math.min(incomeBasedLoan, cap));
  const limitedBy = incomeBasedLoan <= cap ? "income" : "property value";
  return {
    emiCapacity,
    tenureYearsUsed,
    tenureLimitedBy,
    incomeBasedLoan,
    ltvCap: cap,
    ltvRatio: eligibleLoan > 0 ? ltvRatioFor(eligibleLoan) : ratio,
    eligibleLoan,
    limitedBy,
    emiOnEligible: eligibleLoan > 0 ? (emi(eligibleLoan, v.ratePct, months) ?? 0) : 0,
  };
}

// ---------------------------------------------------------------------------
// Working capital cycle (brief p.27–28)
// ---------------------------------------------------------------------------

export interface WorkingCapitalInput {
  readonly revenue: number;
  readonly cogs: number;
  readonly debtors: number;
  readonly inventory: number;
  readonly creditors: number;
  readonly ccRatePct: number;
}

export interface WorkingCapitalResult {
  readonly debtorDays: number;
  readonly inventoryDays: number;
  readonly creditorDays: number;
  /** Debtor days + inventory days − creditor days. */
  readonly cashCycle: number;
  /** Revenue ÷ 365 × 10. */
  readonly cashReleasedBy10Days: number;
  /** That cash × CC rate, per year. */
  readonly interestSavedPerYear: number;
}

export function workingCapitalCycle(input: WorkingCapitalInput): WorkingCapitalResult | { readonly error: string } | null {
  const { revenue, cogs, debtors, inventory, creditors, ccRatePct } = input;
  if ([revenue, cogs, debtors, inventory, creditors, ccRatePct].some((x) => !Number.isFinite(x))) return null;
  if (revenue <= 0) return { error: "Annual revenue must be more than zero." };
  if (cogs <= 0) return { error: "Cost of goods sold must be more than zero." };
  if (debtors < 0 || inventory < 0 || creditors < 0 || ccRatePct < 0) return { error: "Balances and the interest rate can't be negative." };
  const debtorDays = (debtors / revenue) * 365;
  const inventoryDays = (inventory / cogs) * 365;
  const creditorDays = (creditors / cogs) * 365;
  const cashReleasedBy10Days = (revenue / 365) * 10;
  return {
    debtorDays,
    inventoryDays,
    creditorDays,
    cashCycle: debtorDays + inventoryDays - creditorDays,
    cashReleasedBy10Days,
    interestSavedPerYear: (cashReleasedBy10Days * ccRatePct) / 100,
  };
}

// ---------------------------------------------------------------------------
// Finance Health Check (brief p.26)
// ---------------------------------------------------------------------------

export type HealthAnswer = "yes" | "partly" | "no";
export const HEALTH_POINTS: Readonly<Record<HealthAnswer, number>> = { yes: 10, partly: 5, no: 0 };

export type HealthBand = "At risk" | "Needs work" | "In control";

/** Score out of 100 = total ÷ 120 × 100 (12 questions × 10 points). */
export function healthScore(answers: readonly HealthAnswer[]): number {
  const total = answers.reduce((sum, a) => sum + HEALTH_POINTS[a], 0);
  return Math.round((total / 120) * 100);
}

/** Bands: 0–49 At risk · 50–74 Needs work · 75–100 In control. */
export function healthBand(score: number): HealthBand {
  if (score >= 75) return "In control";
  if (score >= 50) return "Needs work";
  return "At risk";
}
