/**
 * "What this means": one plain sentence under each calculator result. Every
 * figure in it comes from the visitor's inputs or the calculator's own
 * result; nothing here adds a rule or a benchmark of its own.
 */
import { formatINR, formatINRShort } from "../format/inr.ts";
import type { BusinessLoanInput, BusinessLoanResult, HomeLoanResult, WorkingCapitalResult } from "./calculators.ts";

const days = (n: number) => `${Math.round(n)} days`;

/** Cash profit ÷ DSCR is the repayment it can carry; existing loans take their share first. */
export function businessLoanMeaning(input: BusinessLoanInput, result: BusinessLoanResult): string {
  const carries = input.cashProfit / input.targetDscr;
  const lead = `At a DSCR of ${input.targetDscr}, your cash profit of ${formatINRShort(input.cashProfit)} can carry ${formatINRShort(carries)} of loan repayments a year.`;
  if (input.existingRepayments <= 0) return `${lead} With no existing loans, all of it is free for a new one.`;
  if (result.annualCapacity <= 0) return `${lead} Existing loans already take ${formatINRShort(input.existingRepayments)}, so nothing is left for a new one.`;
  return `${lead} Existing loans take ${formatINRShort(input.existingRepayments)}, leaving ${formatINRShort(result.annualCapacity)} a year for a new loan.`;
}

export function homeLoanMeaning(result: HomeLoanResult): string {
  if (result.eligibleLoan <= 0) return "Your existing EMIs already use the share of income lenders allow, so there is no room for a home loan at these figures.";
  if (result.limitedBy === "income")
    return `Your income is the limit: the EMI you can carry supports ${formatINRShort(result.incomeBasedLoan)}, below the property-value limit of ${formatINRShort(result.ltvCap)}.`;
  return `The property value is the limit: RBI's loan-to-value rule allows ${formatINRShort(result.ltvCap)} on this property, below the ${formatINRShort(result.incomeBasedLoan)} your income supports.`;
}

/** Repayment per rupee borrowed and the cost of each lakh: the two numbers people compare loans on. */
export function emiMeaning(principal: number, instalment: number, months: number): string {
  const perRupee = (instalment * months) / principal;
  const perLakh = (instalment / principal) * 1_00_000;
  return `You repay ₹${perRupee.toFixed(2)} for every ₹1 you borrow. Each ₹1 lakh of the loan costs ${formatINR(perLakh)} a month.`;
}

export function workingCapitalMeaning(result: WorkingCapitalResult): string {
  if (result.cashCycle < 0) return `You collect from customers ${days(-result.cashCycle)} before you pay suppliers, so suppliers fund your cycle.`;
  return `From paying suppliers to collecting from customers, your cash is tied up for ${days(result.cashCycle)}.`;
}

export interface AreaScore {
  readonly label: string;
  readonly value: number;
}

/** Points by area out of 30; names the weakest area, or says all are level. */
export function healthMeaning(areas: readonly AreaScore[]): string {
  const lowest = Math.min(...areas.map((a) => a.value));
  const weakest = areas.filter((a) => a.value === lowest);
  if (weakest.length === areas.length) return `All four areas score ${lowest} of 30.`;
  const names = weakest.map((a) => a.label);
  const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  return `${list} ${names.length === 1 ? "is" : "are"} where you lose most points: ${lowest} of 30.`;
}
