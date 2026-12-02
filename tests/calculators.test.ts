/**
 * Calculator maths, checked against independently worked figures (brief
 * p.26–28). Expected values below were computed by hand / spreadsheet, not by
 * the functions under test.
 */
import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import {
  amortisation,
  businessLoan,
  businessLoanRange,
  emi,
  healthBand,
  healthScore,
  homeLoan,
  loanFromInstalment,
  ltvCap,
  workingCapitalCycle,
} from "../src/lib/finance/calculators.ts";

const near = (actual: number, expected: number, tolerance = 1) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ≈${expected}, got ${actual}`);

describe("EMI", () => {
  it("matches the standard formula: ₹10 lakh at 10% for 5 years ≈ ₹21,247", () => {
    near(emi(10_00_000, 10, 60)!, 21_247.04, 0.5);
  });
  it("₹50 lakh at 8.5% for 20 years ≈ ₹43,391", () => {
    near(emi(50_00_000, 8.5, 240)!, 43_391.16, 0.5);
  });
  it("handles a 0% rate and rejects invalid input", () => {
    assert.equal(emi(1_20_000, 0, 12), 10_000);
    assert.equal(emi(0, 10, 12), null);
    assert.equal(emi(100, 10, 0), null);
    assert.equal(emi(100, -1, 12), null);
    assert.equal(emi(Number.NaN, 10, 12), null);
  });
  it("amortisation repays exactly the principal, and interest = total paid − principal", () => {
    const years = amortisation(10_00_000, 10, 60);
    assert.equal(years.length, 5);
    near(years.reduce((s, y) => s + y.principal, 0), 10_00_000, 0.01);
    near(years.at(-1)!.closing, 0, 0.01);
    near(years.reduce((s, y) => s + y.interest, 0), 21_247.04 * 60 - 10_00_000, 1);
    assert.deepEqual(amortisation(1_20_000, 0, 12).map((y) => Math.round(y.interest)), [0]);
  });
  it("loanFromInstalment inverts the EMI", () => {
    near(loanFromInstalment(21_247.04, 10, 60), 10_00_000, 1);
    assert.equal(loanFromInstalment(5_000, 0, 24), 1_20_000);
  });
});

describe("business loan eligibility (A = cash profit ÷ DSCR − existing repayments)", () => {
  const base = { turnover: 10_00_00_000, cashProfit: 1_30_00_000, existingRepayments: 40_00_000, tenureYears: 5, ratePct: 10.5, targetDscr: 1.3 };

  it("A = 1.30 Cr ÷ 1.30 − 40 lakh = 60 lakh a year; loan = PV of ₹5 lakh/month for 60 months at 10.5%", () => {
    const r = businessLoan(base)!;
    near(r.annualCapacity, 60_00_000, 0.01);
    near(r.monthlyCapacity, 5_00_000, 0.01);
    // 5,00,000 × ((1.00875^60 − 1) / (0.00875 × 1.00875^60)) ≈ ₹2,32,62,414 (computed independently).
    near(r.termLoan, 2_32_62_414, 1);
  });
  it("working capital = 20% of turnover, flagged when above the ₹5 Cr turnover-method ceiling", () => {
    const r = businessLoan(base)!;
    assert.equal(r.workingCapital, 2_00_00_000);
    assert.equal(r.workingCapitalWithinTurnoverMethod, true);
    assert.equal(businessLoan({ ...base, turnover: 30_00_00_000 })!.workingCapitalWithinTurnoverMethod, false);
  });
  it("no capacity → no term loan (never negative)", () => {
    const r = businessLoan({ ...base, existingRepayments: 2_00_00_000 })!;
    assert.ok(r.annualCapacity < 0);
    assert.equal(r.termLoan, 0);
  });
  it("range: high at the target DSCR, low at a DSCR 0.25 stricter", () => {
    const range = businessLoanRange(base)!;
    near(range.high, businessLoan(base)!.termLoan, 0.01);
    near(range.low, businessLoan({ ...base, targetDscr: 1.55 })!.termLoan, 0.01);
    assert.ok(range.low < range.high);
  });
  it("rejects invalid input", () => {
    assert.equal(businessLoan({ ...base, targetDscr: 0 }), null);
    assert.equal(businessLoan({ ...base, tenureYears: 0 }), null);
    assert.equal(businessLoan({ ...base, ratePct: Number.NaN }), null);
  });
});

describe("home loan eligibility (EMI capacity, LTV bands, tenure caps)", () => {
  const base = { netMonthlyIncome: 1_00_000, existingEmis: 10_000, age: 35, propertyValue: 1_00_00_000, tenureYears: 20, ratePct: 8.5, foirPct: 50, ageCap: 60 };

  it("EMI capacity = income × FOIR − existing EMIs; loan = PV of that EMI", () => {
    const r = homeLoan(base);
    assert.ok(r && !("error" in r));
    assert.equal(r.emiCapacity, 40_000);
    // 40,000 / 43,391.16 × 50,00,000 (EMI per ₹50 lakh at 8.5%/20y) ≈ 46,09,24x
    near(r.incomeBasedLoan, (40_000 / 43_391.16) * 50_00_000, 50);
    assert.equal(r.limitedBy, "income");
  });
  it("LTV bands: 90% up to ₹30 lakh, 80% up to ₹75 lakh, 75% above", () => {
    assert.deepEqual(ltvCap(20_00_000), { cap: 18_00_000, ratio: 0.9 });
    assert.deepEqual(ltvCap(36_00_000), { cap: 30_00_000, ratio: 0.9 }); // 90% would be 32.4 lakh: not allowed in the 80% band (28.8 lakh)
    assert.deepEqual(ltvCap(50_00_000), { cap: 40_00_000, ratio: 0.8 });
    assert.deepEqual(ltvCap(1_00_00_000), { cap: 75_00_000, ratio: 0.8 }); // 75% = 75 lakh, which itself sits in the 80% band
    assert.deepEqual(ltvCap(2_00_00_000), { cap: 1_50_00_000, ratio: 0.75 });
  });
  it("uses the lower of income-based and LTV limits, and says which applied", () => {
    const r = homeLoan({ ...base, netMonthlyIncome: 5_00_000, propertyValue: 50_00_000 });
    assert.ok(r && !("error" in r));
    assert.equal(r.eligibleLoan, 40_00_000);
    assert.equal(r.limitedBy, "property value");
  });
  it("caps tenure at 30 years and at the age cap", () => {
    const thirty = homeLoan({ ...base, tenureYears: 35, age: 25 });
    assert.ok(thirty && !("error" in thirty));
    assert.equal(thirty.tenureYearsUsed, 30);
    assert.equal(thirty.tenureLimitedBy, "30-year cap");
    const aged = homeLoan({ ...base, tenureYears: 25, age: 50 });
    assert.ok(aged && !("error" in aged));
    assert.equal(aged.tenureYearsUsed, 10);
    assert.equal(aged.tenureLimitedBy, "age cap");
    const past = homeLoan({ ...base, age: 62 });
    assert.ok(past && "error" in past);
  });
  it("rejects invalid input", () => {
    assert.equal(homeLoan({ ...base, netMonthlyIncome: 0 }), null);
    assert.equal(homeLoan({ ...base, foirPct: 0 }), null);
    assert.equal(homeLoan({ ...base, propertyValue: -1 }), null);
  });
});

describe("working capital cycle", () => {
  it("days and cash cycle: revenue 36.5 Cr, COGS 25 Cr, debtors 6 Cr, inventory 4 Cr, creditors 3 Cr", () => {
    const r = workingCapitalCycle({ revenue: 36_50_00_000, cogs: 25_00_00_000, debtors: 6_00_00_000, inventory: 4_00_00_000, creditors: 3_00_00_000, ccRatePct: 10 });
    assert.ok(r && !("error" in r));
    near(r.debtorDays, 60, 0.001); // 6 / 36.5 × 365
    near(r.inventoryDays, 58.4, 0.001); // 4 / 25 × 365
    near(r.creditorDays, 43.8, 0.001); // 3 / 25 × 365
    near(r.cashCycle, 74.6, 0.001);
    near(r.cashReleasedBy10Days, 1_00_00_000, 0.01); // 36.5 Cr ÷ 365 × 10
    near(r.interestSavedPerYear, 10_00_000, 0.01);
  });
  it("guards zero or negative denominators", () => {
    const base = { revenue: 100, cogs: 50, debtors: 1, inventory: 1, creditors: 1, ccRatePct: 10 };
    assert.ok("error" in (workingCapitalCycle({ ...base, revenue: 0 }) as object));
    assert.ok("error" in (workingCapitalCycle({ ...base, cogs: 0 }) as object));
    assert.ok("error" in (workingCapitalCycle({ ...base, debtors: -5 }) as object));
  });
});

describe("Finance Health Check", () => {
  it("scores total ÷ 120 × 100 with Yes/Partly/No = 10/5/0, and bands it", () => {
    assert.equal(healthScore(Array(12).fill("yes")), 100);
    assert.equal(healthScore(Array(12).fill("no")), 0);
    assert.equal(healthScore([...Array(6).fill("yes"), ...Array(6).fill("partly")]), 75); // 90/120
    assert.equal(healthBand(49), "At risk");
    assert.equal(healthBand(50), "Needs work");
    assert.equal(healthBand(74), "Needs work");
    assert.equal(healthBand(75), "In control");
  });
});
