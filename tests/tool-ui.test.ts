/**
 * Slider scales and the "What this means" lines under calculator results.
 */
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { SLIDER_STEPS, roundSignificant, sliderPosition, sliderValue } from "../src/lib/ui/slider-scale.ts";
import { businessLoan, homeLoan, workingCapitalCycle, emi } from "../src/lib/finance/calculators.ts";
import { businessLoanMeaning, emiMeaning, healthMeaning, homeLoanMeaning, workingCapitalMeaning } from "../src/lib/finance/explain.ts";
import { BUSINESS_LOAN_EXAMPLE, HOME_LOAN_EXAMPLE } from "../src/lib/finance/examples.ts";

const src = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

describe("slider scales", () => {
  const amount = { min: 10_00_000, max: 1000_00_00_000, log: true } as const;

  it("reaches both ends of a log scale", () => {
    assert.equal(sliderValue(0, amount), 10_00_000);
    assert.equal(sliderValue(SLIDER_STEPS, amount), 1000_00_00_000);
    assert.equal(sliderPosition(10_00_000, amount), 0);
    assert.equal(sliderPosition(1000_00_00_000, amount), SLIDER_STEPS);
  });

  it("puts each tenfold step an equal distance apart", () => {
    // ₹10 lakh to ₹1,000 Cr is four tenfold steps: ₹1 Cr sits at a quarter.
    assert.equal(sliderPosition(1_00_00_000, amount), 250);
    assert.equal(sliderValue(250, amount), 1_00_00_000);
  });

  it("rounds dragged amounts to two significant figures", () => {
    assert.equal(roundSignificant(37_40_000), 37_00_000);
    assert.equal(roundSignificant(1_26_00_000), 1_30_00_000);
    for (let p = 0; p <= SLIDER_STEPS; p += 37) {
      const v = sliderValue(p, amount);
      assert.equal(roundSignificant(v), v, `position ${p}`);
    }
  });

  it("keeps a position for zero when the field allows it", () => {
    const balance = { ...amount, allowZero: true };
    assert.equal(sliderValue(0, balance), 0);
    assert.equal(sliderPosition(0, balance), 0);
    assert.equal(sliderValue(1, balance), 10_00_000);
    assert.equal(sliderValue(SLIDER_STEPS, balance), 1000_00_00_000);
  });

  it("snaps linear scales to their step without float noise", () => {
    const rate = { min: 6, max: 24, step: 0.25 };
    assert.equal(sliderValue(0, rate), 6);
    assert.equal(sliderValue(SLIDER_STEPS, rate), 24);
    for (let p = 0; p <= SLIDER_STEPS; p += 13) {
      const v = sliderValue(p, rate);
      assert.equal(Math.round(v * 4), v * 4, `position ${p}: ${v}`);
    }
    assert.equal(sliderValue(sliderPosition(10.5, rate), rate), 10.5);
  });

  it("clamps values outside the scale and ignores nonsense", () => {
    assert.equal(sliderPosition(1, amount), 0);
    assert.equal(sliderPosition(1e15, amount), SLIDER_STEPS);
    assert.equal(sliderPosition(Number.NaN, amount), 0);
  });
});

describe("what this means", () => {
  it("business loan: splits cash profit into existing loans and what is left", () => {
    const input = { ...BUSINESS_LOAN_EXAMPLE, ratePct: 10.5, targetDscr: 1.3 };
    const result = businessLoan(input)!;
    assert.equal(
      businessLoanMeaning(input, result),
      "At a DSCR of 1.3, your cash profit of ₹1.3 Cr can carry ₹1 Cr of loan repayments a year. Existing loans take ₹40 lakh, leaving ₹60 lakh a year for a new loan.",
    );
    const full = { ...input, existingRepayments: 2_00_00_000 };
    assert.match(businessLoanMeaning(full, businessLoan(full)!), /nothing is left for a new one\.$/);
    const none = { ...input, existingRepayments: 0 };
    assert.match(businessLoanMeaning(none, businessLoan(none)!), /all of it is free for a new one\.$/);
  });

  it("home loan: names the limit that applies", () => {
    const r = homeLoan({ ...HOME_LOAN_EXAMPLE, ratePct: 8.5, foirPct: 50, ageCap: 60 });
    assert.ok(r && !("error" in r));
    assert.match(homeLoanMeaning(r), r.limitedBy === "income" ? /^Your income is the limit/ : /^The property value is the limit/);
    const tight = homeLoan({ ...HOME_LOAN_EXAMPLE, netMonthlyIncome: 10_00_000, ratePct: 8.5, foirPct: 50, ageCap: 60 });
    assert.ok(tight && !("error" in tight));
    assert.match(homeLoanMeaning(tight), /^The property value is the limit: RBI's loan-to-value rule allows ₹75 lakh on this property, below the ₹5\.64 Cr your income supports\.$/);
  });

  it("EMI: repayment per rupee and the monthly cost of each lakh", () => {
    // 0% for 100 months: repay exactly what you borrow, ₹1,000 a month per lakh.
    assert.equal(emiMeaning(1_00_000, emi(1_00_000, 0, 100)!, 100), "You repay ₹1.00 for every ₹1 you borrow. Each ₹1 lakh of the loan costs ₹1,000 a month.");
    assert.match(emiMeaning(25_00_000, emi(25_00_000, 9, 120)!, 120), /^You repay ₹1\.52 for every ₹1 you borrow\. Each ₹1 lakh of the loan costs ₹1,267 a month\.$/);
  });

  it("working capital: days tied up, or supplier-funded", () => {
    const base = { revenue: 365, cogs: 365, debtors: 60, inventory: 30, creditors: 45, ccRatePct: 10 };
    const r = workingCapitalCycle(base);
    assert.ok(r && !("error" in r));
    assert.equal(workingCapitalMeaning(r), "From paying suppliers to collecting from customers, your cash is tied up for 45 days.");
    const funded = workingCapitalCycle({ ...base, creditors: 120 });
    assert.ok(funded && !("error" in funded));
    assert.match(workingCapitalMeaning(funded), /^You collect from customers 30 days before you pay suppliers/);
  });

  it("health check: names the weakest area or areas", () => {
    const areas = (v: number[]) => ["Reporting", "Cash", "Compliance", "Control"].map((label, i) => ({ label, value: v[i] }));
    assert.equal(healthMeaning(areas([30, 10, 20, 25])), "Cash is where you lose most points: 10 of 30.");
    assert.equal(healthMeaning(areas([15, 15, 20, 15])), "Reporting, Cash and Control are where you lose most points: 15 of 30.");
    assert.equal(healthMeaning(areas([20, 20, 20, 20])), "All four areas score 20 of 30.");
  });
});

describe("calculator controls", () => {
  it("every calculator keeps the estimate disclaimer beside its result", () => {
    for (const f of ["business-loan", "home-loan", "emi", "working-capital"]) {
      assert.match(src(`src/components/tools/${f}.tsx`), /<Disclaimer/, f);
    }
  });

  it("sliders and quick picks are at least 48px tall", () => {
    assert.match(src("src/app/globals.css"), /\.range-input \{[^}]*height: 3rem;/);
    assert.match(src("src/components/tools/tool-ui.tsx"), /aria-pressed=\{current === p\.value\}[\s\S]*?min-h-12/);
  });

  it("opens each tool on the shared example figures", () => {
    for (const [file, name] of [
      ["business-loan", "BUSINESS_LOAN_EXAMPLE"],
      ["emi", "EMI_EXAMPLE"],
      ["home-loan", "HOME_LOAN_EXAMPLE"],
      ["working-capital", "WORKING_CAPITAL_EXAMPLE"],
    ]) {
      assert.match(src(`src/components/tools/${file}.tsx`), new RegExp(name), file);
    }
  });
});
