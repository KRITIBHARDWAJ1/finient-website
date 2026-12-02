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
import { AGE_CAP_OPTIONS, CALCULATOR_DEFAULTS, CALCULATOR_DISCLAIMER } from "@/content/tools";
import { formatINR, formatINRShort } from "@/lib/format/inr";
import { PendingMark } from "@/components/content/pending";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { CalculatorLayout, NumberField, ResultFigure, ResultPanel, ResultPrompt, ShareOnWhatsApp, useCalculatorFields } from "./tool-ui";

const D = CALCULATOR_DEFAULTS;

export function HomeLoanCalculator() {
  const f = useCalculatorFields({
    netMonthlyIncome: { initial: 1_50_000, rule: { positive: true }, unit: "rupees" },
    existingEmis: { initial: 10_000, rule: {}, unit: "rupees" },
    age: { initial: 35, rule: { min: 18, max: 75, integer: true }, unit: "age" },
    propertyValue: { initial: 1_00_00_000, rule: { positive: true }, unit: "rupees" },
    tenureYears: { initial: 20, rule: { min: 1, max: 40 }, unit: "years" },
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
      inputs={
        <div className="grid gap-7 sm:grid-cols-2">
          <p className="text-sm leading-6 text-navy/65 sm:col-span-2">Example figures are filled in. Replace them with yours.</p>
          <NumberField label="Net monthly income" hint="Take-home, after tax." value={f.raw.netMonthlyIncome} onChange={f.set("netMonthlyIncome")} unit="rupees" error={f.errors.netMonthlyIncome} />
          <NumberField label="Existing EMIs a month" value={f.raw.existingEmis} onChange={f.set("existingEmis")} unit="rupees" error={f.errors.existingEmis} />
          <NumberField label="Your age" value={f.raw.age} onChange={f.set("age")} unit="age" error={f.errors.age} />
          <NumberField label="Property value" value={f.raw.propertyValue} onChange={f.set("propertyValue")} unit="rupees" error={f.errors.propertyValue} />
          <NumberField label="Tenure you want" hint={`Capped at ${MAX_HOME_LOAN_TENURE} years and at the age cap.`} value={f.raw.tenureYears} onChange={f.set("tenureYears")} unit="years" error={f.errors.tenureYears} />
          <NumberField
            label="Interest rate"
            value={f.raw.ratePct}
            onChange={f.set("ratePct")}
            unit="percent"
            error={f.errors.ratePct}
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
          />
          <fieldset>
            <legend className="text-[0.9375rem] font-medium">Loan must end by age</legend>
            <div className="mt-2 inline-flex rounded-xs border border-navy/20 p-0.5">
              {AGE_CAP_OPTIONS.map((cap) => (
                <label key={cap} className={`flex min-h-11 cursor-pointer items-center rounded-[2px] px-5 text-[0.9375rem] has-focus-visible:outline-2 has-focus-visible:outline-navy ${ageCap === cap ? "bg-navy text-white" : "text-navy/75 hover:bg-cream"}`}>
                  <input type="radio" name={capId} value={cap} checked={ageCap === cap} onChange={() => setAgeCap(cap)} className="sr-only" />
                  {cap}
                </label>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-navy/65">
              Age cap <PendingMark value={D.ageCap.pending} />: lenders differ.
            </p>
          </fieldset>
        </div>
      }
      result={
        <ResultPanel>
          {ok ? (
            <>
              <p className="text-sm text-cream/70">You may be eligible for about</p>
              <p className="mt-1 font-display text-[2.5rem] leading-none text-white sm:text-[3rem]">{formatINRShort(ok.eligibleLoan)}</p>
              <p className="mt-4 border-l-2 border-gold pl-4 text-[0.9375rem] leading-7 text-cream/85">
                {ok.eligibleLoan <= 0
                  ? "Your existing EMIs already use the share of income lenders allow, so there is no room for a home loan at these figures."
                  : ok.limitedBy === "income"
                    ? `Limited by your income: the EMI you can carry supports ${formatINRShort(ok.incomeBasedLoan)}, below the property-value limit of ${formatINRShort(ok.ltvCap)}.`
                    : `Limited by the property value: RBI's loan-to-value limit allows ${formatINRShort(ok.ltvCap)} (${Math.round(ok.ltvRatio * 100)}% of the value), below the ${formatINRShort(ok.incomeBasedLoan)} your income supports.`}
              </p>
              <div className="mt-6">
                <ResultFigure label="EMI on this loan" value={formatINR(ok.emiOnEligible)} note={`EMI you can carry: ${formatINR(Math.max(0, ok.emiCapacity))} a month`} />
                <ResultFigure label="Tenure used" value={`${ok.tenureYearsUsed} years`} note={tenureNote} />
              </div>
              <p className="mt-4 text-[0.9375rem] leading-7 text-cream/80">{CALCULATOR_DISCLAIMER}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <PrimaryCtaLink surface="dark" />
                <CtaButton cta={{ kind: "enquiry", label: "Get a free eligibility review", service: "capital-advisory" }} surface="dark" />
                <ShareOnWhatsApp text={shareText} />
              </div>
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
