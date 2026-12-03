"use client";

/**
 * EMI calculator (brief p.27, CALC-09/10): EMI = P·r·(1+r)^n ÷ ((1+r)^n − 1),
 * with totals, a principal-vs-interest chart and a year-wise amortisation
 * table, all updating as the visitor types. A 0% rate is handled (EMI = P/n).
 */
import { amortisation, emi } from "@/lib/finance/calculators";
import { emiMeaning } from "@/lib/finance/explain";
import { EMI_EXAMPLE } from "@/lib/finance/examples";
import { formatINR, formatINRShort } from "@/lib/format/inr";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { CHART_GOLD, ChartFigure, NAVY, StackedColumns } from "@/components/charts/chart-kit";
import { SplitBar } from "./result-visuals";
import {
  CalculatorLayout,
  Disclaimer,
  Meaning,
  NumberField,
  ResultActions,
  ResultHero,
  ResultPanel,
  ResultPrompt,
  ShareOnWhatsApp,
  useCalculatorFields,
} from "./tool-ui";

const LOAN_PRESETS = [10_00_000, 25_00_000, 1_00_00_000, 5_00_00_000].map((value) => ({ label: formatINRShort(value), value }));

export function EmiCalculator() {
  const f = useCalculatorFields({
    principal: { initial: EMI_EXAMPLE.principal, rule: { positive: true, max: 1_000_00_00_000 }, unit: "rupees" },
    ratePct: { initial: EMI_EXAMPLE.ratePct, rule: { max: 40 }, unit: "percent" },
    tenureYears: { initial: EMI_EXAMPLE.tenureYears, rule: { min: 1, max: 40, integer: true }, unit: "years" },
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
        ticker={instalment !== null ? { label: "Monthly EMI", value: formatINR(instalment) } : null}
        inputs={
          <div className="grid gap-9">
            <p className="text-[0.9375rem] leading-6 text-graphite">Example figures. Drag, tap or type your own.</p>
            <NumberField
              label="Loan amount"
              value={f.raw.principal}
              onChange={f.set("principal")}
              unit="rupees"
              error={f.errors.principal}
              scale={{ min: 1_00_000, max: 500_00_00_000, log: true }}
              presets={LOAN_PRESETS}
            />
            <NumberField
              label="Interest rate (a year)"
              value={f.raw.ratePct}
              onChange={f.set("ratePct")}
              unit="percent"
              error={f.errors.ratePct}
              scale={{ min: 5, max: 20, step: 0.25 }}
            />
            <NumberField
              label="Tenure"
              value={f.raw.tenureYears}
              onChange={f.set("tenureYears")}
              unit="years"
              error={f.errors.tenureYears}
              scale={{ min: 1, max: 30, step: 1 }}
              presets={[5, 10, 15, 20].map((y) => ({ label: `${y} yrs`, value: y }))}
            />
          </div>
        }
        result={
          <ResultPanel>
            {instalment !== null ? (
              <>
                <ResultHero label="Monthly EMI" value={formatINR(instalment)} sub={`${months} instalments; ${formatINRShort(total)} repaid in all.`} />
                <SplitBar
                  summary={`Of ${formatINRShort(total)} repaid, ${formatINRShort(f.values.principal)} is principal and ${formatINRShort(totalInterest)} is interest (${((totalInterest / total) * 100).toFixed(1)}%).`}
                  segments={[
                    { label: "Principal", value: f.values.principal, display: formatINRShort(f.values.principal), tone: "bg-cream/70" },
                    { label: "Interest", value: totalInterest, display: `${formatINRShort(totalInterest)} (${((totalInterest / total) * 100).toFixed(1)}%)`, tone: "bg-gold" },
                  ]}
                />
                <Meaning>{emiMeaning(f.values.principal, instalment, months)}</Meaning>
                <Disclaimer />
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
            <h2 className="font-sans text-base font-semibold leading-normal tracking-normal [font-stretch:100%]">Year-wise amortisation</h2>
            <div className="mt-4 max-h-[26rem] overflow-auto border-y border-navy/12" tabIndex={0} role="region" aria-label="Year-wise amortisation table">
              <table className="w-full min-w-[32rem] text-right text-[0.9375rem] tabular-nums">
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
