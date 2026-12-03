"use client";

/**
 * Working capital cycle (brief p.27–28, CALC-11/12).
 * Cash cycle = debtor days + inventory days − creditor days, with debtor days
 * on revenue and the other two on cost of goods sold. Also: cash released if
 * debtor days fall by 10 (revenue ÷ 365 × 10) and the yearly interest saved
 * at the CC rate. The hook: "Cutting 10 debtor days frees ₹X."
 */
import { workingCapitalCycle } from "@/lib/finance/calculators";
import { CALCULATOR_DEFAULTS } from "@/content/tools";
import { formatINRShort } from "@/lib/format/inr";
import { PendingMark } from "@/components/content/pending";
import { PrimaryCtaLink } from "@/components/ui/button";
import { CHART_GOLD, NAVY, SLATE, Legend } from "@/components/charts/chart-kit";
import { CalculatorLayout, NumberField, ResultFigure, ResultPanel, ResultPrompt, ShareOnWhatsApp, useCalculatorFields } from "./tool-ui";

const D = CALCULATOR_DEFAULTS;
const days = (n: number) => `${Math.round(n)} days`;

export function WorkingCapitalCalculator() {
  const f = useCalculatorFields({
    revenue: { initial: 36_50_00_000, rule: { positive: true }, unit: "rupees" },
    cogs: { initial: 25_00_00_000, rule: { positive: true }, unit: "rupees" },
    debtors: { initial: 6_00_00_000, rule: {}, unit: "rupees" },
    inventory: { initial: 4_00_00_000, rule: {}, unit: "rupees" },
    creditors: { initial: 3_00_00_000, rule: {}, unit: "rupees" },
    ccRatePct: { initial: D.ccRate.value, rule: { max: 40 }, unit: "percent" },
  });
  const result = f.valid ? workingCapitalCycle(f.values) : null;
  const ok = result && !("error" in result) ? result : null;
  const hook = ok ? `Cutting 10 debtor days frees ${formatINRShort(ok.cashReleasedBy10Days)}.` : "";

  return (
    <>
      <CalculatorLayout
        inputs={
          <div className="grid gap-7 sm:grid-cols-2">
            <p className="text-sm leading-6 text-navy/65 sm:col-span-2">Example figures are filled in. Replace them with yours (annual figures; balances at year-end).</p>
            <NumberField label="Annual revenue" value={f.raw.revenue} onChange={f.set("revenue")} unit="rupees" error={f.errors.revenue} />
            <NumberField label="Cost of goods sold" value={f.raw.cogs} onChange={f.set("cogs")} unit="rupees" error={f.errors.cogs} />
            <NumberField label="Debtors" hint="What customers owe you." value={f.raw.debtors} onChange={f.set("debtors")} unit="rupees" error={f.errors.debtors} />
            <NumberField label="Inventory" value={f.raw.inventory} onChange={f.set("inventory")} unit="rupees" error={f.errors.inventory} />
            <NumberField label="Creditors" hint="What you owe suppliers." value={f.raw.creditors} onChange={f.set("creditors")} unit="rupees" error={f.errors.creditors} />
            <NumberField
              label="CC interest rate"
              value={f.raw.ccRatePct}
              onChange={f.set("ccRatePct")}
              unit="percent"
              error={f.errors.ccRatePct}
              aside={
                <>
                  Default <PendingMark value={D.ccRate.pending} />, editable.
                </>
              }
            />
          </div>
        }
        result={
          <ResultPanel>
            {ok ? (
              <>
                <p className="font-display text-[1.75rem] leading-[1.2] text-white sm:text-[2.125rem]">{hook}</p>
                <p className="mt-2 text-[0.9375rem] leading-7 text-cream/80">
                  That saves about {formatINRShort(ok.interestSavedPerYear)} a year in interest at {f.values.ccRatePct}% on your CC.
                </p>
                <div className="mt-6">
                  <ResultFigure
                    label="Cash cycle"
                    value={days(ok.cashCycle)}
                    note={
                      ok.cashCycle < 0
                        ? "Suppliers fund your cycle: you collect before you pay."
                        : `${days(ok.debtorDays)} to collect + ${days(ok.inventoryDays)} in stock − ${days(ok.creditorDays)} of supplier credit`
                    }
                  />
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <PrimaryCtaLink surface="dark" />
                  <ShareOnWhatsApp text={`${hook} Cash cycle: ${days(ok.cashCycle)}.`} />
                </div>
              </>
            ) : result && "error" in result ? (
              <ResultPrompt>{result.error}</ResultPrompt>
            ) : (
              <ResultPrompt />
            )}
          </ResultPanel>
        }
      />
      {ok ? <CycleBreakdown debtor={ok.debtorDays} inventory={ok.inventoryDays} creditor={ok.creditorDays} cycle={ok.cashCycle} /> : null}
    </>
  );
}

/**
 * The cycle as two timelines on one day scale: money out (stock, then
 * debtors) against supplier credit; the gap is the cash cycle.
 */
function CycleBreakdown({ debtor, inventory, creditor, cycle }: { debtor: number; inventory: number; creditor: number; cycle: number }) {
  const span = Math.max(inventory + debtor, creditor, 1);
  const pct = (d: number) => `${(d / span) * 100}%`;
  return (
    <figure className="mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <figcaption className="text-[0.9375rem] font-semibold">Your cycle, in days</figcaption>
        <Legend
          items={[
            { label: "Inventory days", color: NAVY },
            { label: "Debtor days", color: CHART_GOLD },
            { label: "Creditor days", color: SLATE },
          ]}
        />
      </div>
      <div className="mt-6 space-y-5" role="img" aria-label={`Inventory ${Math.round(inventory)} days plus debtors ${Math.round(debtor)} days, less creditors ${Math.round(creditor)} days, gives a cash cycle of ${Math.round(cycle)} days.`}>
        <div>
          <p className="text-sm text-navy/70">Cash tied up: stock, then customers</p>
          <div className="mt-2 flex h-6 gap-0.5">
            <div className="rounded-l-[3px] bg-navy" style={{ width: pct(inventory) }} />
            <div className="rounded-r-[4px] bg-[#a67b28]" style={{ width: pct(debtor) }} />
          </div>
          <div className="mt-1 flex text-xs tabular-nums text-navy/70">
            <span style={{ width: pct(inventory) }}>{days(inventory)}</span>
            <span>{days(debtor)}</span>
          </div>
        </div>
        <div>
          <p className="text-sm text-navy/70">Supplier credit</p>
          <div className="mt-2 flex h-6">
            <div className="rounded-r-[4px] bg-[#7a8794]" style={{ width: pct(creditor) }} />
          </div>
          <p className="mt-1 text-xs tabular-nums text-navy/70">{days(creditor)}</p>
        </div>
        <p className="border-t border-navy/12 pt-4 text-[1.0625rem]">
          Cash cycle: <span className="font-semibold tabular-nums">{days(cycle)}</span>
          <span className="text-navy/70"> = {days(inventory)} + {days(debtor)} − {days(creditor)}</span>
        </p>
      </div>
    </figure>
  );
}
