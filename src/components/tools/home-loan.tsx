"use client";

/**
 * Home loan eligibility (brief p.27, CALC-05…07).
 * EMI capacity = net monthly income × FOIR − existing EMIs; loan = present
 * value of that EMI; capped at RBI's loan-to-value bands (90% up to ₹30 lakh,
 * 80% for ₹30–75 lakh, 75% above). Shows the lower figure and which limit
 * applied. Tenure is capped at 30 years and at the retirement age cap, which
 * Finient has not yet confirmed ("[60/65]", A15): the visitor can switch it,
 * and the default is marked pending.
 */
import { useId, useState } from "react";
import { homeLoan, MAX_HOME_LOAN_TENURE } from "@/lib/finance/calculators";
import { homeLoanMeaning } from "@/lib/finance/explain";
import { HOME_LOAN_EXAMPLE } from "@/lib/finance/examples";
import { AGE_CAP_OPTIONS, CALCULATOR_DEFAULTS } from "@/content/tools";
import { formatINR, formatINRShort } from "@/lib/format/inr";
import { PendingMark } from "@/components/content/pending";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { LimitBars } from "./result-visuals";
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
const E = HOME_LOAN_EXAMPLE;

export function HomeLoanCalculator() {
  const f = useCalculatorFields({
    netMonthlyIncome: { initial: E.netMonthlyIncome, rule: { positive: true }, unit: "rupees" },
    existingEmis: { initial: E.existingEmis, rule: {}, unit: "rupees" },
    age: { initial: E.age, rule: { min: 18, max: 75, integer: true }, unit: "age" },
    propertyValue: { initial: E.propertyValue, rule: { positive: true }, unit: "rupees" },
    tenureYears: { initial: E.tenureYears, rule: { min: 1, max: 40 }, unit: "years" },
    ratePct: { initial: D.homeLoanRate.value, rule: { max: 30 }, unit: "percent" },
    foirPct: { initial: D.foir.value, rule: { positive: true, max: 100 }, unit: "percent" },
  });
  const [ageCap, setAgeCap] = useState<number>(D.ageCap.value);
  const capId = useId();
  const result = f.valid ? homeLoan({ ...f.values, ageCap }) : null;
  const ok = result && !("error" in result) ? result : null;

  const tenureNote = ok
    ? ok.tenureLimitedBy === "requested"
      ? `${ok.tenureYearsUsed} years, as entered.`
      : ok.tenureLimitedBy === "age cap"
        ? `${ok.tenureYearsUsed} years: capped so the loan ends by age ${ageCap}.`
        : `${ok.tenureYearsUsed} years: capped at the ${MAX_HOME_LOAN_TENURE}-year maximum.`
    : "";
  const shareText = ok
    ? `Home loan estimate: about ${formatINRShort(ok.eligibleLoan)} (limited by ${ok.limitedBy}), EMI about ${formatINR(ok.emiOnEligible)} over ${ok.tenureYearsUsed} years. An estimate, not a loan offer.`
    : "";

  return (
    <CalculatorLayout
      ticker={ok ? { label: "You may be eligible for", value: formatINRShort(ok.eligibleLoan) } : null}
      inputs={
        <div className="grid gap-9">
          <p className="text-[0.9375rem] leading-6 text-graphite">Example figures. Drag, tap or type your own.</p>
          <NumberField
            label="Net monthly income"
            hint="Take-home, after tax."
            value={f.raw.netMonthlyIncome}
            onChange={f.set("netMonthlyIncome")}
            unit="rupees"
            error={f.errors.netMonthlyIncome}
            scale={{ min: 20_000, max: 50_00_000, log: true }}
          />
          <NumberField
            label="Existing EMIs a month"
            value={f.raw.existingEmis}
            onChange={f.set("existingEmis")}
            unit="rupees"
            error={f.errors.existingEmis}
            scale={{ min: 1_000, max: 20_00_000, log: true, allowZero: true }}
          />
          <NumberField
            label="Property value"
            value={f.raw.propertyValue}
            onChange={f.set("propertyValue")}
            unit="rupees"
            error={f.errors.propertyValue}
            scale={{ min: 10_00_000, max: 50_00_00_000, log: true }}
          />
          <div className="grid gap-9 sm:grid-cols-2">
            <NumberField label="Your age" value={f.raw.age} onChange={f.set("age")} unit="age" error={f.errors.age} scale={{ min: 21, max: 70, step: 1 }} />
            <NumberField
              label="Tenure you want"
              hint={`Capped at ${MAX_HOME_LOAN_TENURE} years and at the age cap.`}
              value={f.raw.tenureYears}
              onChange={f.set("tenureYears")}
              unit="years"
              error={f.errors.tenureYears}
              presets={[15, 20, 25, 30].map((y) => ({ label: `${y} yrs`, value: y }))}
            />
            <NumberField
              label="Interest rate"
              value={f.raw.ratePct}
              onChange={f.set("ratePct")}
              unit="percent"
              error={f.errors.ratePct}
              scale={{ min: 6, max: 15, step: 0.05 }}
              aside={
                <>
                  Default <PendingMark value={D.homeLoanRate.pending} />, editable.
                </>
              }
            />
            <NumberField
              label="FOIR"
              hint="Share of income all EMIs may take. 50% by default."
              value={f.raw.foirPct}
              onChange={f.set("foirPct")}
              unit="percent"
              error={f.errors.foirPct}
              presets={[40, 50, 60].map((x) => ({ label: `${x}%`, value: x }))}
            />
          </div>
          <fieldset>
            <legend className="text-base font-semibold">Loan must end by age</legend>
            <div className="mt-2 inline-flex rounded-full border border-navy/20 p-1">
              {AGE_CAP_OPTIONS.map((cap) => (
                <label key={cap} className={`flex min-h-12 min-w-20 cursor-pointer items-center justify-center rounded-full px-5 text-base has-focus-visible:outline-2 has-focus-visible:outline-navy ${ageCap === cap ? "bg-navy text-white" : "text-navy/80 hover:bg-cream"}`}>
                  <input type="radio" name={capId} value={cap} checked={ageCap === cap} onChange={() => setAgeCap(cap)} className="sr-only" />
                  {cap}
                </label>
              ))}
            </div>
            <p className="mt-1.5 text-[0.9375rem] leading-6 text-graphite">
              Age cap <PendingMark value={D.ageCap.pending} />: lenders differ.
            </p>
          </fieldset>
        </div>
      }
      result={
        <ResultPanel>
          {ok ? (
            <>
              <ResultHero label="You may be eligible for about" value={formatINRShort(ok.eligibleLoan)} sub={ok.eligibleLoan > 0 ? `EMI ${formatINR(ok.emiOnEligible)} a month over ${ok.tenureYearsUsed} years.` : undefined} />
              <LimitBars
                summary={`Your income supports ${formatINRShort(ok.incomeBasedLoan)}; the loan-to-value limit is ${formatINRShort(ok.ltvCap)}. The lower, ${ok.limitedBy}, applies.`}
                rows={[
                  { label: "What your income supports", value: ok.incomeBasedLoan, display: formatINRShort(ok.incomeBasedLoan), applies: ok.limitedBy === "income" },
                  { label: "RBI loan-to-value limit", value: ok.ltvCap, display: formatINRShort(ok.ltvCap), applies: ok.limitedBy === "property value" },
                ]}
              />
              <Meaning>{homeLoanMeaning(ok)}</Meaning>
              <Disclaimer />
              <div className="mt-5">
                <ResultFigure label="EMI you can carry" value={`${formatINR(Math.max(0, ok.emiCapacity))} a month`} note="Net income × FOIR, less existing EMIs." />
                <ResultFigure label="Tenure used" value={`${ok.tenureYearsUsed} years`} note={tenureNote} />
              </div>
              <ResultActions>
                <PrimaryCtaLink surface="dark" />
                <CtaButton cta={{ kind: "enquiry", label: "Get a free eligibility review", service: "capital-advisory" }} surface="dark" />
                <ShareOnWhatsApp text={shareText} />
              </ResultActions>
            </>
          ) : result && "error" in result ? (
            <ResultPrompt>
              {result.error} {ageCap < AGE_CAP_OPTIONS[AGE_CAP_OPTIONS.length - 1] ? "Some lenders allow a later age; try the other cap." : "Talk to us about other options."}
            </ResultPrompt>
          ) : (
            <ResultPrompt />
          )}
        </ResultPanel>
      }
    />
  );
}
