/**
 * Sample MIS data (/sample-mis). The manufacturing year must add up to the
 * FY 2025-26 totals that Addendum 2 §7 gives for Demo Manufacturing Co.
 */
import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { INDUSTRIES, MONTHS, ebitdaBridge, monthView, notes, yearView } from "../src/content/sample-mis.ts";

const near = (actual: number, expected: number, tolerance: number, label: string) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${label}: expected ≈${expected}, got ${actual}`);

describe("sample MIS: Demo Manufacturing Co. ties to Addendum 2 §7", () => {
  const months = yearView("manufacturing").months;
  const total = (k: keyof (typeof months)[number]) => months.reduce((s, m) => s + m[k], 0);

  it("sales ₹4,822 lakh; material 65.9%; overheads 21.3%; EBITDA ₹617 lakh (12.8%)", () => {
    assert.equal(total("revenue"), 4822);
    near(total("cogs"), 4822 * 0.659, 0.01, "material consumed");
    near(total("overheads"), 4822 * 0.213, 0.01, "overheads");
    near(total("ebitda"), 617, 0.5, "EBITDA");
    near((total("ebitda") / 4822) * 100, 12.8, 0.05, "EBITDA %");
  });
  it("finance cost ₹84 lakh, EBTDA ₹533 lakh", () => {
    near(total("financeCost"), 84, 0.001, "finance cost");
    near(total("ebitda") - total("financeCost"), 533, 0.5, "EBTDA");
  });
  it("31 March: CC ₹722 of ₹800 lakh, bank ₹62 lakh, ₹59 lakh past 90 days with Customers C and E", () => {
    const march = monthView("manufacturing", 11);
    assert.equal(march.ccUsed, 722);
    assert.equal(march.ccLimit, 800);
    assert.equal(march.cash, 62);
    assert.equal(march.debtors[3], 59);
    assert.deepEqual(march.topDebtors.filter((d) => d.over90 > 0).map((d) => d.name), ["Customer C", "Customer E"]);
  });
  it("customer concentration: A 34%, B 21%, C 15%, D 12%, E 9%, others 9%", () => {
    assert.deepEqual(INDUSTRIES[0].customerShare, [34, 21, 15, 12, 9, 9]);
  });
});

describe("sample MIS: every month and industry is internally consistent", () => {
  for (const industry of INDUSTRIES) {
    it(`${industry.label}: P&L arithmetic, balances and notes`, () => {
      assert.equal(industry.customerShare.reduce((a, b) => a + b, 0), 100);
      MONTHS.forEach((_, m) => {
        const v = monthView(industry.id, m);
        near(v.grossProfit, v.revenue - v.cogs, 0.01, "gross profit");
        near(v.ebitda, v.grossProfit - v.overheads, 0.01, "EBITDA");
        near(v.ebtda, v.ebitda - v.financeCost, 0.01, "EBTDA");
        near(v.cashCycle, v.debtorDays + v.inventoryDays - v.creditorDays, 1e-9, "cash cycle");
        assert.ok(v.ccUsed <= v.ccLimit, "CC used within limit");
        assert.equal(v.cashFlow13.length, 13);
        assert.ok(v.cashFlow13.every((b) => b >= 0));
        assert.ok(v.topDebtors.reduce((s, d) => s + d.amount, 0) <= v.debtorsTotal);
        assert.equal(v.ytdRevenue, yearView(industry.id).months.slice(0, m + 1).reduce((s, x) => s + x.revenue, 0));
        const n = notes(v, industry);
        for (const text of Object.values(n)) assert.ok(text.length > 40 && !/NaN|undefined|Infinity/.test(text), text);
      });
    });
  }
  it("EBITDA waterfall: budget + volume + margin + overheads = actual, every month", () => {
    for (const industry of INDUSTRIES)
      MONTHS.forEach((_, m) => {
        const v = monthView(industry.id, m);
        const [budget, volume, margin, overheads, actual] = ebitdaBridge(v);
        near(budget.value + volume.value + margin.value + overheads.value, actual.value, 1e-6, "bridge");
        assert.equal(actual.value, v.ebitda);
      });
  });
  it("notes change with the month (selector updates the commentary)", () => {
    const ind = INDUSTRIES[0];
    assert.notEqual(notes(monthView("manufacturing", 0), ind).revenue, notes(monthView("manufacturing", 11), ind).revenue);
  });
});
