/**
 * The example figures each calculator opens with, labelled on the page as
 * examples to replace. Shared with the homepage previews, so a preview shows
 * exactly what the tool shows on arrival. They describe no real business.
 */
import type { BusinessLoanInput, WorkingCapitalInput } from "./calculators.ts";

export const BUSINESS_LOAN_EXAMPLE = {
  turnover: 10_00_00_000,
  cashProfit: 1_30_00_000,
  existingRepayments: 40_00_000,
  tenureYears: 5,
} as const satisfies Partial<BusinessLoanInput>;

export const EMI_EXAMPLE = { principal: 25_00_000, ratePct: 9, tenureYears: 10 } as const;

export const HOME_LOAN_EXAMPLE = {
  netMonthlyIncome: 1_50_000,
  existingEmis: 10_000,
  age: 35,
  propertyValue: 1_00_00_000,
  tenureYears: 20,
} as const;

export const WORKING_CAPITAL_EXAMPLE = {
  revenue: 36_50_00_000,
  cogs: 25_00_00_000,
  debtors: 6_00_00_000,
  inventory: 4_00_00_000,
  creditors: 3_00_00_000,
} as const satisfies Partial<WorkingCapitalInput>;
