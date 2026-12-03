"use client";

/**
 * Business loan eligibility (brief p.26–27, CALC-01…04).
 * A = cash profit ÷ target DSCR − existing annual repayments; term loan =
 * present value of A/12 a month over the tenure at the rate. Working capital:
 * 20% of turnover (turnover method, limits up to ₹5 Cr).
 * Range: high at the target DSCR, low at a DSCR 0.25 stricter (TD-31).
 */
import { businessLoan, businessLoanRange, TURNOVER_METHOD_CEILING } from "@/lib/finance/calculators";
import { businessLoanMeaning } from "@/lib/finance/explain";
import { BUSINESS_LOAN_EXAMPLE } from "@/lib/finance/examples";
import { BUSINESS_LOAN_RANGE_ASSUMPTION, CALCULATOR_DEFAULTS } from "@/content/tools";
import { formatINRShort } from "@/lib/format/inr";
import { PendingMark } from "@/components/content/pending";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { SplitBar } from "./result-visuals";
import {
  CalculatorLayout,
  Disclaimer,
  Meaning,
  NumberField,
  ResultActions,
  ResultFigure,
  ResultHero,
  ResultPanel,
  ResultPrompt,
  ShareOnWhatsApp,
  useCalculatorFields,
} from "./tool-ui";

const D = CALCULATOR_DEFAULTS;
const E = BUSINESS_LOAN_EXAMPLE;
const AMOUNT = { min: 10_00_000, max: 1000_00_00_000, log: true } as const;

export function BusinessLoanCalculator() {
  const f = useCalculatorFields({
    turnover: { initial: E.turnover, rule: { positive: true }, unit: "rupees" },
    cashProfit: { initial: E.cashProfit, rule: { positive: true }, unit: "rupees" },
    existingRepayments: { initial: E.existingRepayments, rule: {}, unit: "rupees" },
    tenureYears: { initial: E.tenureYears, rule: { min: 1, max: 30 }, unit: "years" },
    ratePct: { initial: D.businessLoanRate.value, rule: { max: 40 }, unit: "percent" },
    targetDscr: { initial: D.targetDscr.value, rule: { min: 1, max: 3 }, unit: "ratio" },
  });
  const input = f.valid ? f.values : null;
  const result = input ? businessLoan(input) : null;
  const range = input ? businessLoanRange(input) : null;
  const rangeText = range && range.high > 0 ? `${formatINRShort(range.low)}–${formatINRShort(range.high)}` : null;
  // Where the cash profit goes: repayments it can carry (existing first, then new) and the cushion the DSCR keeps back.
  const carries = input ? input.cashProfit / input.targetDscr : 0;
  const existing = input ? Math.min(input.existingRepayments, carries) : 0;
  const parts = input
    ? [
        { label: "Existing loans", value: existing, tone: "bg-cream/45" },
        { label: "Free for a new loan", value: carries - existing, tone: "bg-gold" },
        { label: "DSCR cushion", value: input.cashProfit - carries, tone: "bg-cream/15" },
      ].map((p) => ({ ...p, display: formatINRShort(p.value) }))
    : [];
  const shareText =
    result && range
      ? `Business loan estimate: indicative range ${formatINRShort(range.low)}–${formatINRShort(range.high)}; working capital limit about ${formatINRShort(result.workingCapital)}. An estimate, not a loan offer.`
      : "";

  return (
    <CalculatorLayout
      ticker={rangeText ? { label: "Indicative range", value: rangeText } : null}
      inputs={
        <div className="grid gap-9">
          <p className="text-[0.9375rem] leading-6 text-graphite">Example figures. Drag, tap or type your own.</p>
          <NumberField label="Annual turnover" value={f.raw.turnover} onChange={f.set("turnover")} unit="rupees" error={f.errors.turnover} scale={AMOUNT} />
          <NumberField
            label="Cash profit"
            hint="Net profit + depreciation + interest, for the year."
            value={f.raw.cashProfit}
            onChange={f.set("cashProfit")}
            unit="rupees"
            error={f.errors.cashProfit}
            scale={{ min: 1_00_000, max: 200_00_00_000, log: true }}
          />
          <NumberField
            label="Existing annual loan repayments"
            hint="Principal + interest on current loans, for the year."
            value={f.raw.existingRepayments}
            onChange={f.set("existingRepayments")}
            unit="rupees"
            error={f.errors.existingRepayments}
            scale={{ min: 1_00_000, max: 200_00_00_000, log: true, allowZero: true }}
          />
          <div className="grid gap-9 sm:grid-cols-2">
            <NumberField
              label="Tenure"
              value={f.raw.tenureYears}
              onChange={f.set("tenureYears")}
              unit="years"
              error={f.errors.tenureYears}
              presets={[3, 5, 7, 10].map((y) => ({ label: `${y} yrs`, value: y }))}
            />
            <NumberField
              label="Target DSCR"
              hint="How many times cash profit covers repayments."
              value={f.raw.targetDscr}
              onChange={f.set("targetDscr")}
              unit="ratio"
              error={f.errors.targetDscr}
              presets={[1.25, 1.3, 1.5].map((x) => ({ label: `${x}×`, value: x }))}
            />
          </div>
          <NumberField
            label="Interest rate"
            value={f.raw.ratePct}
            onChange={f.set("ratePct")}
            unit="percent"
            error={f.errors.ratePct}
            scale={{ min: 6, max: 24, step: 0.25 }}
            aside={
              <>
                Default <PendingMark value={D.businessLoanRate.pending} />, editable.
              </>
            }
          />
        </div>
      }
      result={
        <ResultPanel>
          {input && result && range ? (
            <>
              <ResultHero
                label={rangeText ? "Indicative range: term loan" : "Term loan"}
                value={rangeText ?? "No room yet"}
                sub={rangeText ? `Over ${input.tenureYears} years at ${input.ratePct}%.` : "for a new term loan at these figures."}
              />
              <SplitBar
                summary={`Cash profit of ${formatINRShort(input.cashProfit)}: ${parts.map((p) => `${p.label.toLowerCase()} ${p.display}`).join(", ")}.`}
                segments={parts}
              />
              <Meaning>{businessLoanMeaning(input, result)}</Meaning>
              <Disclaimer />
              {rangeText ? <p className="mt-2 text-[0.9375rem] leading-6 text-cream/70">{BUSINESS_LOAN_RANGE_ASSUMPTION}</p> : null}
              <div className="mt-5">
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
              <ResultActions>
                <PrimaryCtaLink surface="dark" />
                <CtaButton cta={{ kind: "enquiry", label: "Get a free eligibility review", service: "capital-advisory" }} surface="dark" />
                <ShareOnWhatsApp text={shareText} />
              </ResultActions>
            </>
          ) : (
            <ResultPrompt />
          )}
        </ResultPanel>
      }
    />
  );
}
