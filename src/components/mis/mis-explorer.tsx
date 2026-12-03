"use client";

/**
 * Interactive sample MIS (/sample-mis; brief p.29–33, Addendum 2 §7).
 *
 * Switch industry, month and view; every tile, chart, note, panel and table
 * is recomputed from the sample data (src/content/sample-mis.ts), so the
 * notes always describe the numbers on screen. Views (p.32 and Addendum 2):
 * Promoter view (6 tiles, 4 charts), Full MIS (everything, plus P&L,
 * balance sheet lines and creditors ageing) and Full year.
 *
 * The server renders the default state (Manufacturing, March 2026, Promoter
 * view) in full, so the page reads completely before hydration.
 */
import { useId, useState, type ReactNode } from "react";
import {
  COST_STRUCTURE_NOTE,
  DATASET_APPROVAL,
  INDUSTRIES,
  ISSUES,
  MONTHS,
  MONTH_LABELS,
  TERM_LOAN_OUTSTANDING,
  ebitdaBridge,
  monthView,
  notes,
  yearView,
  type IndustryId,
} from "@/content/sample-mis";
import { formatLakhFigure } from "@/lib/format/inr";
import { CopyText, PendingMark } from "@/components/content/pending";
import { CheckIcon } from "@/components/ui/icons";
import { CHART_GOLD, ChartFigure, ColumnsVsTarget, HorizontalBars, LineVsLimit, NAVY, SLATE, Waterfall } from "@/components/charts/chart-kit";
import { BeforeAfter } from "./before-after";

type View = "promoter" | "full" | "year";
const VIEWS: readonly { id: View; label: string }[] = [
  { id: "promoter", label: "Promoter view" },
  { id: "full", label: "Full MIS" },
  { id: "year", label: "Full year" },
];

const lakh = (n: number) => formatLakhFigure(n);
const lakh1 = (n: number) => formatLakhFigure(n, 1);
const pct = (n: number) => `${n.toFixed(1)}%`;
const signedLakh = (n: number, signed?: boolean) => (signed && n > 0 ? `+${lakh(n)}` : lakh(n));
const BUCKETS = ["0–30 days", "31–60 days", "61–90 days", "90+ days"] as const;

export function MisExplorer({ initialIndustry = "manufacturing" as IndustryId }) {
  const [industryId, setIndustryId] = useState<IndustryId>(initialIndustry);
  const [month, setMonth] = useState(11);
  const [view, setView] = useState<View>("promoter");
  const monthId = useId();
  const industry = INDUSTRIES.find((i) => i.id === industryId)!;
  const v = monthView(industryId, month);
  const n = notes(v, industry);

  return (
    <div>
      {/* Controls: one row above everything they change. */}
      <div className="flex flex-col gap-5 border-b border-navy/12 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-5">
          <Segmented label="Industry" options={INDUSTRIES.map((i) => ({ id: i.id, label: i.label }))} value={industryId} onChange={(id) => setIndustryId(id as IndustryId)} />
          <div>
            <label htmlFor={monthId} className="block text-[0.9375rem] font-semibold uppercase tracking-[0.16em] text-navy/70">
              Month
            </label>
            <select
              id={monthId}
              value={month}
              disabled={view === "year"}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="mt-2 block min-h-11 rounded-xs border border-navy/25 bg-white px-3 pr-8 text-[0.9375rem] text-navy disabled:opacity-50"
            >
              {MONTH_LABELS.map((label, i) => (
                <option key={label} value={i}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <Segmented label="View" options={VIEWS} value={view} onChange={(id) => setView(id as View)} />
      </div>

      {/* Identity and labels (p.29 ground rules: label everything). */}
      <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="inline-flex rounded-xs border border-gold/60 bg-gold/10 px-2.5 py-1 text-[0.9375rem] font-medium text-navy">
            Fictional company — illustrative numbers
          </p>
          <h3 className="mt-3 font-display text-[1.875rem] font-normal leading-tight tracking-[-0.015em] sm:text-[2.25rem]">
            <CopyText copy={industry.company} />
          </h3>
          <p className="mt-1 text-[0.9375rem] text-navy/70" aria-live="polite">
            {industry.label} · {view === "year" ? "FY 2025-26, April 2025 to March 2026" : `MIS for ${MONTH_LABELS[month]}`} · ₹ in lakh
          </p>
        </div>
        <div className="max-w-sm space-y-2 text-[0.9375rem]">
          <p className="flex items-start gap-2 text-navy/80">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={2} />
            {industry.tallyCheck}
          </p>
          <p className="text-[0.9375rem] text-navy/70">
            <PendingMark value={DATASET_APPROVAL} />
          </p>
        </div>
      </div>

      {view === "year" ? <FullYear industryId={industryId} /> : <MonthViewBlocks v={v} n={n} full={view === "full"} industryId={industryId} />}

      {/* Before and after (p.33), following the industry and month chosen above. */}
      <section id="before-after" aria-labelledby="before-after-heading" className="mt-20 scroll-mt-12 border-t border-navy/12 pt-14">
        <h2 id="before-after-heading" className="text-[2rem] leading-[1.1] sm:text-[2.5rem]">
          Before and after
        </h2>
        <p className="mt-4 max-w-2xl text-[1.0625rem] leading-8 text-navy/75">The same company and the same month, side by side.</p>
        <div className="mt-8">
          <BeforeAfter industry={industryId} month={view === "year" ? 11 : month} />
        </div>
      </section>
    </div>
  );
}

function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p aria-hidden="true" className="text-[0.9375rem] font-semibold uppercase tracking-[0.16em] text-navy/70">
        {label}
      </p>
      <div className="mt-2 inline-flex flex-wrap rounded-xs border border-navy/20 bg-white p-0.5">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`min-h-10 rounded-[2px] px-4 text-[0.9375rem] transition-colors ${value === o.id ? "bg-navy text-white" : "text-navy/75 hover:bg-cream hover:text-navy"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Tile({ label, value, note }: { label: string; value: string; note?: ReactNode }) {
  return (
    <div className="border-t border-navy/15 py-4 sm:py-5">
      <dt className="text-[0.9375rem] text-navy/70">{label}</dt>
      <dd className="numeral mt-2 text-[1.625rem] leading-none tabular-nums sm:text-[2rem]">{value}</dd>
      {note ? <dd className="mt-2 text-[0.9375rem] leading-5 text-navy/65">{note}</dd> : null}
    </div>
  );
}

function MonthViewBlocks({
  v,
  n,
  full,
  industryId,
}: {
  v: ReturnType<typeof monthView>;
  n: ReturnType<typeof notes>;
  full: boolean;
  industryId: IndustryId;
}) {
  const industry = INDUSTRIES.find((i) => i.id === industryId)!;
  const year = yearView(industryId).months;
  const achieved = (v.revenue / v.target) * 100;
  const over90 = (v.debtors[3] / v.debtorsTotal) * 100;
  const weeks = v.cashFlow13.map((_, i) => `W${i + 1}`);
  const bridge = ebitdaBridge(v);

  return (
    <>
      {/* Six KPI tiles (p.32). Two columns on phones. */}
      <dl className="mt-8 grid grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-6">
        <Tile label="Revenue vs target" value={lakh(v.revenue)} note={`${pct(achieved)} of ${lakh(v.target)} · YTD ${pct((v.ytdRevenue / v.ytdTarget) * 100)}`} />
        <Tile label="Gross margin" value={pct(v.grossMarginPct)} note={`${lakh1(v.grossProfit)} gross profit`} />
        <Tile label="EBITDA" value={lakh(v.ebitda)} note={`${pct(v.ebitdaPct)} of revenue`} />
        <Tile label="Cash and CC used" value={lakh(v.cash)} note={`in bank · CC ${lakh(v.ccUsed)} of ${lakh(v.ccLimit)} (${Math.round((v.ccUsed / v.ccLimit) * 100)}%)`} />
        <Tile label="Debtors over 90 days" value={lakh(v.debtors[3])} note={`${pct(over90)} of ${lakh(v.debtorsTotal)} debtors`} />
        <Tile
          label="Cash cycle"
          value={`${Math.round(v.cashCycle)} days`}
          note={`${Math.round(v.debtorDays)} debtor + ${Math.round(v.inventoryDays)} inventory − ${Math.round(v.creditorDays)} creditor days`}
        />
      </dl>

      {/* Four charts, each with its note (p.32: "no chart goes live without one"). */}
      <div className="mt-12 grid gap-x-12 gap-y-14 lg:grid-cols-2">
        <ChartFigure
          title="Revenue vs target by month"
          legend={[
            { label: "Actual", color: NAVY },
            { label: "Target", color: CHART_GOLD, shape: "line" },
          ]}
          note={n.revenue}
          table={{ columns: ["Month", "Revenue", "Target", "% achieved"], rows: year.map((m, i) => [MONTH_LABELS[i], lakh(m.revenue), lakh(m.target), pct((m.revenue / m.target) * 100)]) }}
        >
          <ColumnsVsTarget
            labels={MONTHS}
            actual={year.map((m) => m.revenue)}
            target={year.map((m) => m.target)}
            highlight={v.month}
            format={lakh}
            ariaLabel={`Revenue against target, April 2025 to March 2026. ${MONTH_LABELS[v.month]}: ${lakh(v.revenue)} against ${lakh(v.target)}.`}
          />
        </ChartFigure>

        <ChartFigure
          title="Debtors ageing"
          note={n.debtors}
          table={{ columns: ["Bucket", "Amount", "Share"], rows: BUCKETS.map((b, i) => [b, lakh(v.debtors[i]), pct((v.debtors[i] / v.debtorsTotal) * 100)]) }}
        >
          <HorizontalBars
            rows={BUCKETS.map((b, i) => ({ label: b, value: v.debtors[i] }))}
            emphasise={3}
            format={lakh}
            ariaLabel={`Debtors by age: ${BUCKETS.map((b, i) => `${b} ${lakh(v.debtors[i])}`).join(", ")}.`}
          />
          <TopDebtors v={v} />
        </ChartFigure>

        <ChartFigure
          title="13-week cash flow against the CC limit"
          legend={[
            { label: "Projected CC balance", color: NAVY, shape: "line" },
            { label: "CC limit", color: CHART_GOLD, shape: "line" },
          ]}
          note={n.cashFlow}
          table={{ columns: ["Week", "Projected CC balance", "Headroom"], rows: v.cashFlow13.map((b, i) => [`Week ${i + 1}`, lakh(b), lakh(v.ccLimit - b)]) }}
        >
          <LineVsLimit
            labels={weeks}
            values={v.cashFlow13}
            limit={v.ccLimit}
            limitLabel={`Limit ${lakh(v.ccLimit)}`}
            format={lakh}
            ariaLabel={`Projected CC balance for the 13 weeks after ${MONTH_LABELS[v.month]}, peaking at ${lakh(Math.max(...v.cashFlow13))} against a limit of ${lakh(v.ccLimit)}.`}
          />
        </ChartFigure>

        <ChartFigure
          title="EBITDA: budget to actual"
          legend={[
            { label: "Total", color: NAVY },
            { label: "Adds", color: CHART_GOLD },
            { label: "Reduces", color: SLATE },
          ]}
          note={n.ebitda}
          table={{ columns: ["Step", "₹ lakh"], rows: bridge.map((b) => [b.label, signedLakh(b.value, !("total" in b && b.total))]) }}
        >
          <Waterfall
            steps={bridge}
            format={(x, signed) => (signed ? `${x >= 0 ? "+" : "−"}${Math.abs(x).toFixed(1)}` : x.toFixed(1))}
            ariaLabel={`EBITDA bridge: ${bridge.map((b) => `${b.label} ${b.value.toFixed(1)} lakh`).join(", ")}.`}
          />
        </ChartFigure>

        {full ? (
          <ChartFigure
            title="Creditors ageing"
            note={n.creditors}
            table={{ columns: ["Bucket", "Amount"], rows: BUCKETS.map((b, i) => [b, lakh(v.creditors[i])]) }}
          >
            <HorizontalBars
              rows={BUCKETS.map((b, i) => ({ label: b, value: v.creditors[i] }))}
              format={lakh}
              ariaLabel={`Creditors by age: ${BUCKETS.map((b, i) => `${b} ${lakh(v.creditors[i])}`).join(", ")}.`}
            />
          </ChartFigure>
        ) : null}
      </div>

      {/* Industry panel and compliance tracker (p.32). */}
      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <section aria-label={industry.panelTitle}>
          <h4 className="text-[0.9375rem] font-semibold">{industry.panelTitle}</h4>
          <dl className="mt-4 grid grid-cols-2 gap-x-6">
            {industry.panel(v.month).map((m) => (
              <div key={m.label} className="border-t border-navy/12 py-3">
                <dt className="text-[0.9375rem] text-navy/70">{m.label}</dt>
                <dd className="mt-1 text-xl font-medium tabular-nums">{m.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-label="Compliance tracker">
          <h4 className="text-[0.9375rem] font-semibold">Compliance tracker · {MONTH_LABELS[v.month]}</h4>
          <ul className="mt-4 divide-y divide-navy/10 border-y border-navy/12">
            {v.compliance.map((c) => (
              <li key={c.item} className="flex items-center justify-between gap-4 py-3 text-[0.9375rem]">
                <span>{c.item}</span>
                <Status status={c.status} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      {full ? <FullMisTables v={v} industryId={industryId} /> : null}
    </>
  );
}

function TopDebtors({ v }: { v: ReturnType<typeof monthView> }) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full min-w-[18rem] text-left text-[0.9375rem] tabular-nums">
        <caption className="pb-2 text-left text-[0.9375rem] font-semibold uppercase tracking-[0.16em] text-navy/70">Top 5 debtors</caption>
        <thead>
          <tr className="border-b border-navy/15 text-navy/65">
            <th scope="col" className="py-1.5 pr-3 font-medium">Customer</th>
            <th scope="col" className="py-1.5 pr-3 text-right font-medium">Outstanding</th>
            <th scope="col" className="py-1.5 text-right font-medium">90+ days</th>
          </tr>
        </thead>
        <tbody>
          {v.topDebtors.map((d) => (
            <tr key={d.name} className="border-b border-navy/8">
              <th scope="row" className="py-1.5 pr-3 font-normal">{d.name}</th>
              <td className="py-1.5 pr-3 text-right">{lakh(d.amount)}</td>
              <td className={`py-1.5 text-right ${d.over90 > 0 ? "font-semibold" : "text-navy/70"}`}>{d.over90 > 0 ? lakh1(d.over90) : "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Filed / Due / Overdue: icon shape and text, never colour alone. */
function Status({ status }: { status: "Filed" | "Due" | "Overdue" }) {
  const style =
    status === "Filed"
      ? "border-navy/20 bg-white text-navy"
      : status === "Due"
        ? "border-gold/70 bg-gold/10 text-navy"
        : "border-[#b42318]/50 bg-[#fdf3f2] text-[#b42318]";
  const icon = status === "Filed" ? "✓" : status === "Due" ? "◷" : "!";
  return (
    <span className={`inline-flex min-w-24 items-center justify-center gap-1.5 rounded-xs border px-2.5 py-0.5 text-[0.9375rem] font-medium ${style}`}>
      <span aria-hidden="true">{icon}</span>
      {status}
    </span>
  );
}

function FullMisTables({ v, industryId }: { v: ReturnType<typeof monthView>; industryId: IndustryId }) {
  const ytd = yearView(industryId).months.slice(0, v.month + 1);
  const sum = (k: "revenue" | "cogs" | "grossProfit" | "overheads" | "ebitda" | "financeCost") => ytd.reduce((s, m) => s + m[k], 0);
  const pl: readonly [string, number, number][] = [
    ["Revenue", v.revenue, sum("revenue")],
    [industryId === "manufacturing" ? "Material consumed" : "Direct trip costs", v.cogs, sum("cogs")],
    ["Gross profit", v.grossProfit, sum("grossProfit")],
    ["Overheads", v.overheads, sum("overheads")],
    ["EBITDA", v.ebitda, sum("ebitda")],
    ["Finance cost", v.financeCost, sum("financeCost")],
    ["EBTDA", v.ebtda, sum("ebitda") - sum("financeCost")],
  ];
  return (
    <div className="mt-14 grid gap-12 lg:grid-cols-2">
      <section aria-label="Profit and loss">
        <h4 className="text-[0.9375rem] font-semibold">Profit and loss</h4>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] text-left text-[0.9375rem] tabular-nums">
            <thead>
              <tr className="border-b border-navy/15 text-[0.9375rem] text-navy/65">
                <th scope="col" className="py-2 pr-4 font-medium">₹ lakh</th>
                <th scope="col" className="py-2 pr-4 text-right font-medium">{MONTHS[v.month]}</th>
                <th scope="col" className="py-2 pr-4 text-right font-medium">Year to date</th>
                <th scope="col" className="py-2 text-right font-medium">% of revenue</th>
              </tr>
            </thead>
            <tbody>
              {pl.map(([label, m, y]) => {
                const strong = label === "Gross profit" || label === "EBITDA" || label === "EBTDA";
                return (
                  <tr key={label} className={`border-b border-navy/8 ${strong ? "font-semibold" : ""}`}>
                    <th scope="row" className={`py-2 pr-4 text-left ${strong ? "font-semibold" : "font-normal"}`}>{label}</th>
                    <td className="py-2 pr-4 text-right">{m.toFixed(1)}</td>
                    <td className="py-2 pr-4 text-right">{y.toLocaleString("en-IN", { maximumFractionDigits: 1, minimumFractionDigits: 1 })}</td>
                    <td className="py-2 text-right">{pct((y / sum("revenue")) * 100)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <section aria-label="Balance sheet summary">
        <h4 className="text-[0.9375rem] font-semibold">Balance sheet summary · working capital lines</h4>
        <dl className="mt-4 divide-y divide-navy/10 border-y border-navy/12 text-[0.9375rem]">
          {[
            ["Debtors", lakh(v.debtorsTotal)],
            ["Inventory", lakh(v.inventory)],
            ["Creditors", lakh(v.creditorsTotal)],
            ["Cash in bank", lakh(v.cash)],
            ["CC used", `${lakh(v.ccUsed)} of ${lakh(v.ccLimit)}`],
          ].map(([k, val]) => (
            <div key={k} className="flex justify-between gap-4 py-2.5">
              <dt>{k}</dt>
              <dd className="tabular-nums">{val}</dd>
            </div>
          ))}
          {industryId === "manufacturing" ? (
            <div className="flex justify-between gap-4 py-2.5">
              <dt>Term loan outstanding</dt>
              <dd className="tabular-nums">
                ₹<PendingMark value={TERM_LOAN_OUTSTANDING} /> lakh
              </dd>
            </div>
          ) : null}
        </dl>
        <IssuesLog industryId={industryId} />
      </section>
    </div>
  );
}

function IssuesLog({ industryId }: { industryId: IndustryId }) {
  return (
    <div className="mt-10">
      <h4 className="text-[0.9375rem] font-semibold">Issues log</h4>
      <ol className="mt-4 space-y-4">
        {ISSUES[industryId].map((issue, i) => (
          <li key={issue.finding} className="grid grid-cols-[1.5rem_1fr] gap-2 text-[0.9375rem] leading-6">
            <span className="numeral text-navy/70">{i + 1}</span>
            <div>
              <p className="font-medium">{issue.finding}</p>
              <p className="text-navy/70">
                Impact: {issue.impact}. Action: {issue.action}.
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FullYear({ industryId }: { industryId: IndustryId }) {
  const industry = INDUSTRIES.find((i) => i.id === industryId)!;
  const months = yearView(industryId).months;
  const total = (k: "revenue" | "target" | "cogs" | "grossProfit" | "overheads" | "ebitda" | "financeCost") => months.reduce((s, m) => s + m[k], 0);
  const revenue = total("revenue");
  const march = monthView(industryId, 11);
  const shares = industry.customerShare;
  return (
    <>
      <dl className="mt-8 grid grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-6">
        <Tile label="Sales" value={lakh(revenue)} note={`${pct((revenue / total("target")) * 100)} of target`} />
        <Tile label="Gross margin" value={pct((total("grossProfit") / revenue) * 100)} note={`${industryId === "manufacturing" ? "Material" : "Direct costs"} ${pct((total("cogs") / revenue) * 100)} of sales`} />
        <Tile label="EBITDA" value={lakh(total("ebitda"))} note={`${pct((total("ebitda") / revenue) * 100)} of sales`} />
        <Tile label="EBTDA" value={lakh(total("ebitda") - total("financeCost"))} note={`after ${lakh(total("financeCost"))} finance cost`} />
        <Tile label="CC used, 31 March" value={`${Math.round((march.ccUsed / march.ccLimit) * 100)}%`} note={`${lakh(march.ccUsed)} of ${lakh(march.ccLimit)} · bank ${lakh(march.cash)}`} />
        <Tile label="Past 90 days, 31 March" value={lakh(march.debtors[3])} note={march.topDebtors.filter((d) => d.over90 > 0).map((d) => d.name).join(" and ")} />
      </dl>

      <div className="mt-12 grid gap-x-12 gap-y-14 lg:grid-cols-2">
        <ChartFigure
          title="Revenue vs target, FY 2025-26"
          legend={[
            { label: "Actual", color: NAVY },
            { label: "Target", color: CHART_GOLD, shape: "line" },
          ]}
          table={{ columns: ["Month", "Revenue", "Target", "EBITDA"], rows: months.map((m, i) => [MONTH_LABELS[i], lakh(m.revenue), lakh(m.target), lakh1(m.ebitda)]) }}
        >
          <ColumnsVsTarget
            labels={MONTHS}
            actual={months.map((m) => m.revenue)}
            target={months.map((m) => m.target)}
            format={lakh}
            ariaLabel={`Revenue against target for FY 2025-26: ${lakh(revenue)} against ${lakh(total("target"))}.`}
          />
        </ChartFigure>
        <ChartFigure
          title="Customer concentration, share of sales"
          note={industryId === "manufacturing" ? COST_STRUCTURE_NOTE : undefined}
          table={{ columns: ["Customer", "Share of sales"], rows: industry.customers.map((c, i) => [c, `${shares[i]}%`]) }}
        >
          <HorizontalBars
            rows={industry.customers.map((c, i) => ({ label: c, value: shares[i] }))}
            max={100}
            emphasise={shares[0] > 30 ? 0 : undefined}
            format={(x) => `${x}%`}
            ariaLabel={`Share of sales by customer: ${industry.customers.map((c, i) => `${c} ${shares[i]}%`).join(", ")}.`}
          />
        </ChartFigure>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <section aria-label="Cost structure">
          <h4 className="text-[0.9375rem] font-semibold">Cost structure, FY 2025-26</h4>
          <dl className="mt-4 divide-y divide-navy/10 border-y border-navy/12 text-[0.9375rem]">
            {[
              [industryId === "manufacturing" ? "Material consumed" : "Direct trip costs", total("cogs")],
              ["Overheads", total("overheads")],
              ["EBITDA", total("ebitda")],
            ].map(([k, val]) => (
              <div key={k as string} className="flex justify-between gap-4 py-2.5">
                <dt>{k}</dt>
                <dd className="tabular-nums">
                  {lakh(val as number)} · {pct(((val as number) / revenue) * 100)}
                </dd>
              </div>
            ))}
          </dl>
          <h4 className="mt-10 text-[0.9375rem] font-semibold">Loans and cash, 31 March 2026</h4>
          <dl className="mt-4 divide-y divide-navy/10 border-y border-navy/12 text-[0.9375rem]">
            <div className="flex justify-between gap-4 py-2.5">
              <dt>CC limit used</dt>
              <dd className="tabular-nums">
                {lakh(march.ccUsed)} of {lakh(march.ccLimit)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt>Bank balance</dt>
              <dd className="tabular-nums">{lakh(march.cash)}</dd>
            </div>
            {industryId === "manufacturing" ? (
              <div className="flex justify-between gap-4 py-2.5">
                <dt>Term loan outstanding</dt>
                <dd className="tabular-nums">
                  ₹<PendingMark value={TERM_LOAN_OUTSTANDING} /> lakh
                </dd>
              </div>
            ) : null}
          </dl>
        </section>
        <section aria-label="Issues log">
          <IssuesLog industryId={industryId} />
        </section>
      </div>
    </>
  );
}
