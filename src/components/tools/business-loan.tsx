"use client";

/**
 * Business loan eligibility (brief p.26–27, CALC-01…04).
 * A = cash profit ÷ target DSCR − existing annual repayments; term loan =
 * present value of A/12 a month over the tenure at the rate. Working capital:
 * 20% of turnover (turnover method, limits up to ₹5 Cr).
 * Range: high at the target DSCR, low at a DSCR 0.25 stricter (TD-31).
 */
import { businessLoan, businessLoanRange, TURNOVER_METHOD_CEILING } from "@/lib/finance/calculators";
import { BUSINESS_LOAN_RANGE_ASSUMPTION, CALCULATOR_DEFAULTS, CALCULATOR_DISCLAIMER } from "@/content/tools";
import { formatINRShort } from "@/lib/format/inr";
import { PendingMark } from "@/components/content/pending";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { CalculatorLayout, NumberField, ResultFigure, ResultPanel, ResultPrompt, ShareOnWhatsApp, useCalculatorFields } from "./tool-ui";

const D = CALCULATOR_DEFAULTS;

export function BusinessLoanCalculator() {
  const f = useCalculatorFields({
    turnover: { initial: 10_00_00_000, rule: { positive: true }, unit: "rupees" },
    cashProfit: { initial: 1_30_00_000, rule: { positive: true }, unit: "rupees" },
    existingRepayments: { initial: 40_00_000, rule: {}, unit: "rupees" },
    tenureYears: { initial: 5, rule: { min: 1, max: 30 }, unit: "years" },
    ratePct: { initial: D.businessLoanRate.value, rule: { max: 40 }, unit: "percent" },
    targetDscr: { initial: D.targetDscr.value, rule: { min: 1, max: 3 }, unit: "ratio" },
  });
  const input = f.valid ? f.values : null;
  const result = input ? businessLoan(input) : null;
  const range = input ? businessLoanRange(input) : null;
  const shareText =
    result && range
      ? `Business loan estimate: indicative range ${formatINRShort(range.low)}–${formatINRShort(range.high)}; working capital limit about ${formatINRShort(result.workingCapital)}. An estimate, not a loan offer.`
      : "";

  return (
    <CalculatorLayout
      inputs={
        <div className="grid gap-7 sm:grid-cols-2">
          <p className="text-sm leading-6 text-navy/65 sm:col-span-2">Example figures are filled in. Replace them with yours.</p>
          <NumberField label="Annual turnover" value={f.raw.turnover} onChange={f.set("turnover")} unit="rupees" error={f.errors.turnover} />
          <NumberField
            label="Cash profit"
            hint="Net profit + depreciation + interest, for the year."
            value={f.raw.cashProfit}
            onChange={f.set("cashProfit")}
            unit="rupees"
            error={f.errors.cashProfit}
          />
          <NumberField
            label="Existing annual loan repayments"
            hint="Principal + interest on current loans, for the year."
            value={f.raw.existingRepayments}
            onChange={f.set("existingRepayments")}
            unit="rupees"
            error={f.errors.existingRepayments}
          />
          <NumberField label="Tenure" value={f.raw.tenureYears} onChange={f.set("tenureYears")} unit="years" error={f.errors.tenureYears} />
          <NumberField
            label="Interest rate"
            value={f.raw.ratePct}
            onChange={f.set("ratePct")}
            unit="percent"
            error={f.errors.ratePct}
            aside={
              <>
                Default <PendingMark value={D.businessLoanRate.pending} />, editable.
              </>
            }
          />
          <NumberField
            label="Target DSCR"
            hint="Debt service coverage: how many times cash profit covers repayments."
            value={f.raw.targetDscr}
            onChange={f.set("targetDscr")}
            unit="ratio"
            error={f.errors.targetDscr}
          />
        </div>
      }
      result={
        <ResultPanel>
          {result && range ? (
            <>
              <p className="font-display text-[1.75rem] leading-[1.2] text-white sm:text-[2.125rem]">
                {range.high > 0 ? `Indicative range: ${formatINRShort(range.low)}–${formatINRShort(range.high)}.` : "No room for a new term loan at these figures."}
              </p>
              <p className="mt-3 text-[0.9375rem] leading-7 text-cream/80">{CALCULATOR_DISCLAIMER}</p>
              {range.high > 0 ? (
                <p className="mt-3 text-sm leading-6 text-cream/70">{BUSINESS_LOAN_RANGE_ASSUMPTION}</p>
              ) : null}
              {result.annualCapacity <= 0 ? (
                <p className="mt-4 border-l-2 border-gold pl-4 text-[0.9375rem] leading-7 text-cream/85">
                  At this DSCR, existing repayments already use all of your cash profit, so there is no room for a new term loan.
                </p>
              ) : null}
              <div className="mt-6">
                <ResultFigure
                  label="Amount available for a new loan each year (A)"
                  value={formatINRShort(Math.max(0, result.annualCapacity))}
                  note={`${formatINRShort(Math.max(0, result.monthlyCapacity))} a month`}
                />
                <ResultFigure
                  label="Working capital: indicative bank limit"
                  value={formatINRShort(result.workingCapital)}
                  note={
                    result.workingCapitalWithinTurnoverMethod
                      ? "20% of turnover, the turnover method used for limits up to ₹5 Cr."
                      : `20% of turnover is above ${formatINRShort(TURNOVER_METHOD_CEILING)}, where the turnover method no longer applies; lenders assess larger limits on their own method.`
                  }
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <PrimaryCtaLink surface="dark" />
                <CtaButton cta={{ kind: "enquiry", label: "Get a free eligibility review", service: "capital-advisory" }} surface="dark" />
                <ShareOnWhatsApp text={shareText} />
              </div>
            </>
          ) : (
            <ResultPrompt />
          )}
        </ResultPanel>
      }
    />
  );
}
