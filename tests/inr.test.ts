import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { financialYearOf, formatFY, formatINR, formatINRShort } from "../src/lib/format/inr.ts";

describe("formatINR (GEN-06)", () => {
  it("uses Indian lakh/crore digit grouping", () => {
    assert.equal(formatINR(1250000), "₹12,50,000");
    assert.equal(formatINR(123456789), "₹12,34,56,789");
    assert.equal(formatINR(999), "₹999");
    assert.equal(formatINR(0), "₹0");
  });

  it("rounds to the nearest rupee and keeps the sign before ₹", () => {
    assert.equal(formatINR(1234.6), "₹1,235");
    assert.equal(formatINR(-250000), "-₹2,50,000");
  });

  it("rejects non-finite input instead of printing NaN", () => {
    assert.throws(() => formatINR(Number.NaN), RangeError);
    assert.throws(() => formatINR(Number.POSITIVE_INFINITY), RangeError);
  });
});

describe("formatINRShort (GEN-06)", () => {
  it("writes lakh and crore in words", () => {
    assert.equal(formatINRShort(2500000), "₹25 lakh");
    assert.equal(formatINRShort(12500000), "₹1.25 Cr");
    assert.equal(formatINRShort(15000000), "₹1.5 Cr");
    assert.equal(formatINRShort(100000), "₹1 lakh");
  });

  it("rounds down, never up (proof rule, brief p.24)", () => {
    assert.equal(formatINRShort(12999999), "₹1.29 Cr");
    assert.equal(formatINRShort(4_00_00_00_000), "₹400 Cr");
  });

  it("shows amounts under 1 lakh in full", () => {
    assert.equal(formatINRShort(85000), "₹85,000");
  });
});

describe("financial year (GEN-06)", () => {
  it('formats as "FY 2026-27"', () => {
    assert.equal(formatFY(2026), "FY 2026-27");
    assert.equal(formatFY(2099), "FY 2099-00");
  });

  it("starts the year on 1 April", () => {
    assert.equal(financialYearOf(new Date(2027, 2, 31)), 2026); // 31 Mar 2027
    assert.equal(financialYearOf(new Date(2027, 3, 1)), 2027); // 1 Apr 2027
  });

  it("rejects invalid years", () => {
    assert.throws(() => formatFY(26), RangeError);
    assert.throws(() => formatFY(2026.5), RangeError);
  });
});

describe("lakh figures and accounting amounts", async () => {
  const { formatLakhFigure, formatIndianAmount } = await import("../src/lib/format/inr.ts");
  it("formats MIS figures in lakh and Tally-style amounts", () => {
    assert.equal(formatLakhFigure(4822), "₹4,822 lakh");
    assert.equal(formatLakhFigure(-14.4), "-₹14 lakh");
    assert.equal(formatLakhFigure(68.6, 1), "₹68.6 lakh");
    assert.equal(formatIndianAmount(45900000), "4,59,00,000.00");
  });
});
