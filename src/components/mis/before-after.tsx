"use client";

/**
 * Before and after (brief p.33, MIS-20): a raw Tally-style P&L export on the
 * left, Finient's one-page MIS on the right, for the same fictional company
 * and month. Both sides are drawn from the same sample data, so every figure
 * agrees (₹ in full on the Tally side, ₹ lakh in the MIS).
 *
 * The brief expects two images from Finient (F5); until they arrive both
 * sides are rendered from the draft dataset, which is itself marked as a
 * draft on the page (F2).
 *
 * From 640px the divider is a native range input stretched over the panel: it
 * works with a mouse, touch (drag anywhere) and the keyboard (arrow keys), and
 * screen readers announce it as a slider. Without JavaScript the split sits
 * at 50%, so both sides are visible. On narrower screens half a page is too
 * little to read, so a two-option switch shows one whole side at a time.
 */
import { useId, useState, type CSSProperties } from "react";
import { INDUSTRIES, MONTH_LABELS, monthView, notes, type IndustryId } from "@/content/sample-mis";
import { formatIndianAmount, formatLakhFigure } from "@/lib/format/inr";

const LAKH = 100_000;

const VIEWS = [
  { id: "before", label: "Tally export" },
  { id: "after", label: "Finient MIS" },
] as const;
type View = (typeof VIEWS)[number]["id"];

interface Ledger {
  readonly name: string;
  readonly amount: number;
}

function tallyLines(industry: IndustryId, month: number) {
  const v = monthView(industry, month);
  const prevInventory = month > 0 ? monthView(industry, month - 1).inventory : v.inventory;
  const rs = (lakhs: number) => lakhs * LAKH;
  const direct: Ledger[] =
    industry === "manufacturing"
      ? [
          { name: "Opening Stock", amount: rs(prevInventory) },
          // Purchases = COGS share bought in + stock movement; direct expenses carry the rest.
          { name: "Purchase Accounts", amount: rs(v.cogs * 0.86 + v.inventory - prevInventory) },
          { name: "Direct Expenses", amount: rs(v.cogs * 0.14) },
        ]
      : [
          { name: "Fuel Expenses", amount: rs(v.cogs * 0.45) },
          { name: "Hired Vehicle Charges", amount: rs(v.cogs * 0.3) },
          { name: "Driver Salary & Bhatta", amount: rs(v.cogs * 0.15) },
          { name: "Toll & Vehicle Maintenance", amount: rs(v.cogs * 0.1) },
        ];
  const credit: Ledger[] =
    industry === "manufacturing"
      ? [
          { name: "Sales Accounts", amount: rs(v.revenue) },
          { name: "Closing Stock", amount: rs(v.inventory) },
        ]
      : [{ name: "Freight Income", amount: rs(v.revenue) }];
  const indirect: Ledger[] = [
    { name: "Salary & Wages (Admin)", amount: rs(v.overheads * 0.46) },
    { name: "Rent, Rates & Taxes", amount: rs(v.overheads * 0.08) },
    { name: "Administrative Expenses", amount: rs(v.overheads * 0.21) },
    { name: "Selling & Distribution", amount: rs(v.overheads * 0.25) },
    { name: "Interest on CC & Term Loan", amount: rs(v.financeCost) },
  ];
  return { v, direct, credit, indirect, grossProfit: rs(v.grossProfit), profit: rs(v.ebtda) };
}

export function BeforeAfter({ industry = "manufacturing", month = 11 }: { industry?: IndustryId; month?: number }) {
  const [split, setSplit] = useState(50);
  const [view, setView] = useState<View>("after");
  const id = useId();
  const ind = INDUSTRIES.find((i) => i.id === industry)!;
  const t = tallyLines(industry, month);
  const n = notes(t.v, ind);
  const period = MONTH_LABELS[month];

  return (
    <div>
      <div className="grid gap-3 text-[0.9375rem] leading-6 sm:grid-cols-2">
        <p>
          <span className="font-semibold">Before.</span> What most owners get: a Tally P&amp;L and trial balance export.
        </p>
        <p className="sm:text-right">
          <span className="font-semibold">After.</span> What Finient sends: one page with the numbers that matter and what to do about them.
        </p>
      </div>

      <fieldset className="mt-5 sm:hidden">
        <legend className="sr-only">Show</legend>
        <div className="inline-flex rounded-full bg-cream p-1">
          {VIEWS.map((option) => (
            <label
              key={option.id}
              className="cursor-pointer rounded-full px-4 py-2.5 text-[0.9375rem] font-semibold text-navy transition-colors has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy"
            >
              <input
                type="radio"
                name={`${id}-view`}
                value={option.id}
                checked={view === option.id}
                onChange={() => setView(option.id)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="relative mt-3 grid overflow-hidden sm:mt-5 rounded-sm border border-navy/15 bg-white shadow-[0_30px_60px_-40px_rgba(13,24,32,0.45)]">
        {/* Both panels share one grid cell, so the frame is as tall as the taller one. */}
        {/* After (underneath, full width) */}
        <div className="col-start-1 row-start-1">
          <AfterPanel t={t} notesText={[n.revenue, n.debtors, n.cashFlow]} period={period} />
        </div>
        {/* Before (on top): shown whole or not at all on phones, clipped to the left of the divider from 640px */}
        <div
          className="col-start-1 row-start-1 [clip-path:inset(0_var(--hide-phone)_0_0)] sm:[clip-path:inset(0_var(--hide-split)_0_0)]"
          style={{ "--hide-phone": view === "before" ? "0%" : "100%", "--hide-split": `${100 - split}%` } as CSSProperties}
        >
          <BeforePanel t={t} period={period} />
        </div>
        <label htmlFor={id} className="sr-only">
          Compare the Tally export with Finient&apos;s one-page MIS
        </label>
        {/* Transparent range input over the panel: mouse, touch and arrow keys. pan-y keeps vertical page scrolling on phones. */}
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={1}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-valuetext={`${split}% Tally export, ${100 - split}% Finient MIS`}
          className="peer absolute inset-0 z-10 hidden h-full w-full cursor-ew-resize touch-pan-y opacity-0 sm:block"
        />
        {/* Divider line and handle; the handle shows the keyboard focus ring for the input. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 hidden w-0.5 bg-gold sm:block" style={{ left: `calc(${split}% - 1px)` }} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 hidden size-11 sm:flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-navy text-white shadow-lg peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy"
          style={{ left: `${split}%` }}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
      <p className="mt-3 text-[0.9375rem] leading-6 text-navy/70">
        Fictional company, illustrative numbers. Both sides show {ind.label.toLowerCase()} data for {period}.{" "}
        <span className="hidden sm:inline">Drag the handle, or use the arrow keys.</span>
      </p>
    </div>
  );
}

type T = ReturnType<typeof tallyLines>;

function BeforePanel({ t, period }: { t: T; period: string }) {
  const leftTotal = t.direct.reduce((s, l) => s + l.amount, 0) + t.grossProfit;
  const rightTotal = t.credit.reduce((s, l) => s + l.amount, 0);
  const indirectTotal = t.indirect.reduce((s, l) => s + l.amount, 0) + t.profit;
  return (
    <div className="h-full min-h-full bg-[#fbfbf8] p-4 font-mono text-[0.9375rem] leading-[1.55] text-[#1d1d1d] sm:p-6">
      <p className="text-center font-semibold">Profit &amp; Loss A/c</p>
      <p className="text-center text-[#555]">{period}</p>
      <p className="text-center text-[#555]">Fictional company · illustrative numbers</p>
      <div className="mt-3 grid border-y border-[#999] sm:grid-cols-2">
        <div className="sm:border-r sm:border-[#999] sm:pr-2">
          <p className="border-b border-[#ccc] py-1 font-semibold">Particulars</p>
          {t.direct.map((l) => (
            <Row key={l.name} l={l} />
          ))}
          <Row l={{ name: "Gross Profit c/o", amount: t.grossProfit }} bold />
          <Row l={{ name: "", amount: leftTotal }} rule />
          {t.indirect.map((l) => (
            <Row key={l.name} l={l} />
          ))}
          <Row l={{ name: "Nett Profit", amount: t.profit }} bold />
          <Row l={{ name: "", amount: indirectTotal }} rule />
        </div>
        <div className="border-t border-[#999] sm:border-t-0 sm:pl-2">
          <p className="border-b border-[#ccc] py-1 font-semibold">Particulars</p>
          {t.credit.map((l) => (
            <Row key={l.name} l={l} />
          ))}
          {Array.from({ length: Math.max(0, t.direct.length + 1 - t.credit.length) }, (_, i) => (
            <p key={i} className="hidden py-0.5 sm:block">
              &nbsp;
            </p>
          ))}
          <Row l={{ name: "", amount: rightTotal }} rule />
          <Row l={{ name: "Gross Profit b/f", amount: t.grossProfit }} />
        </div>
      </div>
      <p className="mt-3 text-[#555]">Nett Profit shown before depreciation and tax.</p>
    </div>
  );
}

function Row({ l, bold = false, rule = false }: { l: Ledger; bold?: boolean; rule?: boolean }) {
  return (
    <p className={`flex justify-between gap-2 py-0.5 ${bold ? "font-semibold" : ""} ${rule ? "border-t border-[#999]" : ""}`}>
      <span className="min-w-0">{l.name}</span>
      <span className="shrink-0 tabular-nums">{formatIndianAmount(l.amount)}</span>
    </p>
  );
}

function AfterPanel({ t, notesText, period }: { t: T; notesText: readonly string[]; period: string }) {
  const v = t.v;
  const tiles = [
    { label: "Sales vs target", value: formatLakhFigure(v.revenue), note: `${((v.revenue / v.target) * 100).toFixed(1)}% of target` },
    { label: "Gross margin", value: `${v.grossMarginPct.toFixed(1)}%`, note: formatLakhFigure(v.grossProfit) },
    { label: "EBITDA", value: formatLakhFigure(v.ebitda), note: `${v.ebitdaPct.toFixed(1)}% of sales` },
    { label: "Profit before dep. and tax", value: formatLakhFigure(v.ebtda), note: `after ${formatLakhFigure(v.financeCost)} interest` },
    { label: "CC used", value: `${Math.round((v.ccUsed / v.ccLimit) * 100)}%`, note: `${formatLakhFigure(v.ccUsed)} of ${formatLakhFigure(v.ccLimit)}` },
    { label: "Debtors past 90 days", value: formatLakhFigure(v.debtors[3]), note: `${((v.debtors[3] / v.debtorsTotal) * 100).toFixed(1)}% of debtors` },
  ];
  return (
    <div className="p-4 text-navy sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-gold pb-2">
        <p className="font-display text-xl leading-tight sm:text-2xl">One-page MIS · {period}</p>
        <p className="text-[0.9375rem] uppercase tracking-[0.1em] text-navy/70">Fictional company</p>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 sm:grid-cols-3">
        {tiles.map((tile) => (
          <div key={tile.label} className="border-b border-navy/10 py-2">
            <dt className="text-[0.9375rem] text-graphite">{tile.label}</dt>
            <dd className="text-xl font-medium tabular-nums sm:text-2xl">{tile.value}</dd>
            <dd className="text-[0.9375rem] text-graphite">{tile.note}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-[0.9375rem] font-semibold uppercase tracking-[0.1em] text-navy/70">What to do this month</p>
      <ol className="mt-2 space-y-2 text-[0.9375rem] leading-6">
        {notesText.map((text, i) => (
          <li key={i} className="flex gap-2">
            <span className="font-semibold text-navy/70">{i + 1}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
