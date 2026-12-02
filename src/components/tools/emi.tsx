"use client";

/**
 * EMI calculator (brief p.27, CALC-09/10): EMI = P·r·(1+r)^n ÷ ((1+r)^n − 1),
 * with totals, a principal-vs-interest chart and a year-wise amortisation
 * table, all updating as the visitor types. A 0% rate is handled (EMI = P/n).
 */
import { amortisation, emi } from "@/lib/finance/calculators";
import { CALCULATOR_DISCLAIMER } from "@/content/tools";
import { formatINR, formatINRShort } from "@/lib/format/inr";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { CHART_GOLD, ChartFigure, NAVY, StackedColumns } from "@/components/charts/chart-kit";
import { CalculatorLayout, NumberField, ResultFigure, ResultPanel, ResultPrompt, ShareOnWhatsApp, useCalculatorFields } from "./tool-ui";

export function EmiCalculator() {
  const f = useCalculatorFields({
    principal: { initial: 25_00_000, rule: { positive: true, max: 1_000_00_00_000 }, unit: "rupees" },
    ratePct: { initial: 9, rule: { max: 40 }, unit: "percent" },
    tenureYears: { initial: 10, rule: { min: 1, max: 40, integer: true }, unit: "years" },
  });
  const months = Math.round(f.values.tenureYears * 12);
  const instalment = f.valid ? emi(f.values.principal, f.values.ratePct, months) : null;
  const years = instalment !== null ? amortisation(f.values.principal, f.values.ratePct, months) : [];
  const totalInterest = years.reduce((s, y) => s + y.interest, 0);
  const total = f.values.principal + totalInterest;
  const shareText =
    instalment !== null
      ? `EMI on ${formatINRShort(f.values.principal)} at ${f.values.ratePct}% for ${f.values.tenureYears} years: ${formatINR(instalment)} a month; total interest ${formatINRShort(totalInterest)}.`
      : "";

  return (
    <>
      <CalculatorLayout
        inputs={
          <div className="grid gap-7 sm:grid-cols-2">
            <p className="text-sm leading-6 text-navy/65 sm:col-span-2">Example figures are filled in. Replace them with yours.</p>
            <NumberField label="Loan amount" value={f.raw.principal} onChange={f.set("principal")} unit="rupees" error={f.errors.principal} />
            <NumberField label="Interest rate (a year)" value={f.raw.ratePct} onChange={f.set("ratePct")} unit="percent" error={f.errors.ratePct} />
            <NumberField label="Tenure" value={f.raw.tenureYears} onChange={f.set("tenureYears")} unit="years" error={f.errors.tenureYears} />
          </div>
        }
        result={
          <ResultPanel>
            {instalment !== null ? (
              <>
                <p className="text-sm text-cream/70">Monthly EMI</p>
                <p className="mt-1 font-display text-[2.5rem] leading-none tabular-nums text-white sm:text-[3rem]">{formatINR(instalment)}</p>
                <div className="mt-6 grid grid-cols-2 gap-x-6">
                  <ResultFigure label="Principal" value={formatINRShort(f.values.principal)} />
                  <ResultFigure label="Total interest" value={formatINRShort(totalInterest)} />
                  <ResultFigure label="Total repayment" value={formatINRShort(total)} note={`${months} instalments`} />
                  <ResultFigure label="Interest share" value={`${((totalInterest / total) * 100).toFixed(1)}%`} note="of everything you repay" />
                </div>
                <p className="mt-4 text-[0.9375rem] leading-7 text-cream/80">{CALCULATOR_DISCLAIMER}</p>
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

      {years.length ? (
        <div className="mt-16 grid gap-12 xl:grid-cols-2">
          <ChartFigure
            title="Principal and interest, year by year"
            legend={[
              { label: "Principal", color: NAVY },
              { label: "Interest", color: CHART_GOLD },
            ]}
          >
            <StackedColumns
              labels={years.map((y) => `Y${y.year}`)}
              series={[
                { label: "Principal", color: NAVY, values: years.map((y) => y.principal) },
                { label: "Interest", color: CHART_GOLD, values: years.map((y) => y.interest) },
              ]}
              format={formatINR}
              ariaLabel={`Principal and interest paid each year over ${years.length} years. Year 1: ${formatINR(years[0].principal)} principal and ${formatINR(years[0].interest)} interest.`}
            />
          </ChartFigure>
          <div className="min-w-0">
            <h2 className="font-sans text-[0.9375rem] font-semibold leading-normal tracking-normal">Year-wise amortisation</h2>
            <div className="mt-4 max-h-[26rem] overflow-auto border-y border-navy/12" tabIndex={0} role="region" aria-label="Year-wise amortisation table">
              <table className="w-full min-w-[32rem] text-right text-sm tabular-nums">
                <thead className="sticky top-0 bg-white">
                  <tr className="border-b border-navy/15 text-navy/65">
                    <th scope="col" className="py-2 pr-3 text-left font-medium">Year</th>
                    <th scope="col" className="py-2 pr-3 font-medium">Opening balance</th>
                    <th scope="col" className="py-2 pr-3 font-medium">Principal</th>
                    <th scope="col" className="py-2 pr-3 font-medium">Interest</th>
                    <th scope="col" className="py-2 font-medium">Closing balance</th>
                  </tr>
                </thead>
                <tbody>
                  {years.map((y) => (
                    <tr key={y.year} className="border-b border-navy/8">
                      <th scope="row" className="py-2 pr-3 text-left font-normal">{y.year}</th>
                      <td className="py-2 pr-3">{formatINR(y.opening)}</td>
                      <td className="py-2 pr-3">{formatINR(y.principal)}</td>
                      <td className="py-2 pr-3">{formatINR(y.interest)}</td>
                      <td className="py-2">{formatINR(Math.abs(y.closing) < 0.5 ? 0 : y.closing)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="font-semibold">
                    <th scope="row" className="py-2 pr-3 text-left">Total</th>
                    <td className="py-2 pr-3" />
                    <td className="py-2 pr-3">{formatINR(f.values.principal)}</td>
                    <td className="py-2 pr-3">{formatINR(totalInterest)}</td>
                    <td className="py-2" />
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
