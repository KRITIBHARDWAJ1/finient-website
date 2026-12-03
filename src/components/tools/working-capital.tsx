"use client";

/**
 * Working capital cycle (brief p.27–28, CALC-11/12).
 * Cash cycle = debtor days + inventory days − creditor days, with debtor days
 * on revenue and the other two on cost of goods sold. Also: cash released if
 * debtor days fall by 10 (revenue ÷ 365 × 10) and the yearly interest saved
 * at the CC rate. The hook: "Cutting 10 debtor days frees ₹X."
 */
import { workingCapitalCycle } from "@/lib/finance/calculators";
import { workingCapitalMeaning } from "@/lib/finance/explain";
import { WORKING_CAPITAL_EXAMPLE } from "@/lib/finance/examples";
import { CALCULATOR_DEFAULTS } from "@/content/tools";
import { formatINRShort } from "@/lib/format/inr";
import { PendingMark } from "@/components/content/pending";
import { PrimaryCtaLink } from "@/components/ui/button";
import { CycleTimeline } from "./result-visuals";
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

const D = CALCULATOR_DEFAULTS;
const E = WORKING_CAPITAL_EXAMPLE;
const days = (n: number) => `${Math.round(n)} days`;
const FLOW = { min: 10_00_000, max: 2000_00_00_000, log: true } as const;
const BALANCE = { ...FLOW, allowZero: true } as const;

export function WorkingCapitalCalculator() {
  const f = useCalculatorFields({
    revenue: { initial: E.revenue, rule: { positive: true }, unit: "rupees" },
    cogs: { initial: E.cogs, rule: { positive: true }, unit: "rupees" },
    debtors: { initial: E.debtors, rule: {}, unit: "rupees" },
    inventory: { initial: E.inventory, rule: {}, unit: "rupees" },
    creditors: { initial: E.creditors, rule: {}, unit: "rupees" },
    ccRatePct: { initial: D.ccRate.value, rule: { max: 40 }, unit: "percent" },
  });
  const result = f.valid ? workingCapitalCycle(f.values) : null;
  const ok = result && !("error" in result) ? result : null;
  const hook = ok ? `Cutting 10 debtor days frees ${formatINRShort(ok.cashReleasedBy10Days)}.` : "";

  return (
    <CalculatorLayout
      ticker={ok ? { label: "10 fewer debtor days frees", value: formatINRShort(ok.cashReleasedBy10Days) } : null}
      inputs={
        <div className="grid gap-9">
          <p className="text-[0.9375rem] leading-6 text-graphite">Example figures. Use yearly totals and year-end balances.</p>
          <div className="grid gap-9 sm:grid-cols-2">
            <NumberField label="Annual revenue" value={f.raw.revenue} onChange={f.set("revenue")} unit="rupees" error={f.errors.revenue} scale={FLOW} />
            <NumberField label="Cost of goods sold" value={f.raw.cogs} onChange={f.set("cogs")} unit="rupees" error={f.errors.cogs} scale={FLOW} />
            <NumberField label="Debtors" hint="What customers owe you." value={f.raw.debtors} onChange={f.set("debtors")} unit="rupees" error={f.errors.debtors} scale={BALANCE} />
            <NumberField label="Inventory" hint="Stock at year-end." value={f.raw.inventory} onChange={f.set("inventory")} unit="rupees" error={f.errors.inventory} scale={BALANCE} />
            <NumberField label="Creditors" hint="What you owe suppliers." value={f.raw.creditors} onChange={f.set("creditors")} unit="rupees" error={f.errors.creditors} scale={BALANCE} />
            <NumberField
              label="CC interest rate"
              hint="Rate on your cash credit limit."
              value={f.raw.ccRatePct}
              onChange={f.set("ccRatePct")}
              unit="percent"
              error={f.errors.ccRatePct}
              scale={{ min: 6, max: 20, step: 0.25 }}
              aside={
                <>
                  Default <PendingMark value={D.ccRate.pending} />, editable.
                </>
              }
            />
          </div>
        </div>
      }
      result={
        <ResultPanel>
          {ok ? (
            <>
              <ResultHero
                label="Cutting 10 debtor days frees"
                value={formatINRShort(ok.cashReleasedBy10Days)}
                sub={`About ${formatINRShort(ok.interestSavedPerYear)} a year less interest at ${f.values.ccRatePct}% on your CC.`}
              />
              <CycleTimeline
                inventory={ok.inventoryDays}
                debtor={ok.debtorDays}
                creditor={ok.creditorDays}
                summary={`Inventory ${Math.round(ok.inventoryDays)} days plus debtors ${Math.round(ok.debtorDays)} days, less creditors ${Math.round(ok.creditorDays)} days, gives a cash cycle of ${Math.round(ok.cashCycle)} days.`}
              />
              <Meaning>{workingCapitalMeaning(ok)}</Meaning>
              <Disclaimer>This is an estimate from year-end balances. Lenders decide on their own assessment.</Disclaimer>
              <ResultActions>
                <PrimaryCtaLink surface="dark" />
                <ShareOnWhatsApp text={`${hook} Cash cycle: ${days(ok.cashCycle)}.`} />
              </ResultActions>
            </>
          ) : result && "error" in result ? (
            <ResultPrompt>{result.error}</ResultPrompt>
          ) : (
            <ResultPrompt />
          )}
        </ResultPanel>
      }
    />
  );
}
