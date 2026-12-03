/**
 * Visuals for the result panels (navy surface). Each is drawn from the
 * calculator's own numbers, carries a text alternative, and pairs colour
 * with a label so nothing depends on colour alone.
 */
import type { ReactNode } from "react";

const ARC = "M 12 100 A 88 88 0 0 1 188 100";

/** Point on the gauge's arc for a score from 0 to 100. */
function arcPoint(score: number, r: number) {
  const a = Math.PI * (1 - score / 100);
  return { x: 100 + r * Math.cos(a), y: 100 - r * Math.sin(a) };
}

/**
 * Half-circle gauge. Before the last answer it shows progress through the
 * questions; after, the score, with ticks where the bands change.
 */
export function ScoreGauge({ score, progress, ticks, children }: { score: number | null; progress: number; ticks: readonly number[]; children: ReactNode }) {
  const fill = score ?? progress * 100;
  return (
    <div className="relative mx-auto w-full max-w-[22rem]">
      <svg viewBox="0 0 200 108" aria-hidden="true" className="block w-full overflow-visible">
        <path d={ARC} pathLength={100} fill="none" stroke="rgb(238 234 226 / 0.16)" strokeWidth={14} strokeLinecap="round" />
        <path
          d={ARC}
          pathLength={100}
          fill="none"
          stroke={score === null ? "rgb(238 234 226 / 0.55)" : "var(--color-gold)"}
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray="100 100"
          strokeDashoffset={100 - Math.max(0.5, fill)}
          className="transition-[stroke-dashoffset] duration-500 ease-out"
        />
        {score !== null
          ? ticks.map((t) => {
              const inner = arcPoint(t, 74);
              const outer = arcPoint(t, 102);
              return <line key={t} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="var(--color-navy)" strokeWidth={3} />;
            })
          : null}
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">{children}</div>
    </div>
  );
}

export interface Segment {
  readonly label: string;
  readonly value: number;
  readonly display: string;
  /** Tailwind background class for the bar and its key. */
  readonly tone: string;
}

/** One bar split into parts that add up to a whole; widths follow the values. */
export function SplitBar({ segments, summary }: { segments: readonly Segment[]; summary: string }) {
  const total = segments.reduce((s, x) => s + Math.max(0, x.value), 0) || 1;
  return (
    <figure className="mt-7">
      <div role="img" aria-label={summary} className="flex h-4 gap-0.5 overflow-hidden rounded-full">
        {segments.map((s) =>
          s.value > 0 ? <span key={s.label} className={`h-full first:rounded-l-full last:rounded-r-full ${s.tone}`} style={{ width: `${(s.value / total) * 100}%` }} /> : null,
        )}
      </div>
      <ul aria-hidden="true" className="mt-4 grid gap-y-2">
        {segments.map((s) => (
          <li key={s.label} className="flex items-baseline gap-2.5 text-[0.9375rem] leading-6">
            <span className={`size-2.5 shrink-0 translate-y-[-1px] rounded-full ${s.tone}`} />
            <span className="text-cream/75">
              {s.label} <span className="font-semibold tabular-nums text-white">{s.display}</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export interface LimitRow {
  readonly label: string;
  readonly value: number;
  readonly display: string;
  /** The row whose figure is used. */
  readonly applies: boolean;
}

/** Two limits on one scale; the lower one applies and is drawn in gold. */
export function LimitBars({ rows, summary }: { rows: readonly LimitRow[]; summary: string }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <figure role="img" aria-label={summary} className="mt-7 space-y-4">
      {rows.map((r) => (
        <div key={r.label} aria-hidden="true">
          <div className="flex items-baseline justify-between gap-4 text-[0.9375rem]">
            <span className={r.applies ? "font-semibold text-white" : "text-cream/75"}>
              {r.label}
              {r.applies ? <span className="ml-2 rounded-full bg-gold px-2 py-0.5 text-[0.9375rem] font-semibold text-navy">applies</span> : null}
            </span>
            <span className="tabular-nums text-white">{r.display}</span>
          </div>
          <div className="mt-2 h-3 rounded-full bg-cream/15">
            <div className={`h-full rounded-full ${r.applies ? "bg-gold" : "bg-cream/45"}`} style={{ width: `${Math.max(0, r.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </figure>
  );
}

/**
 * The cash cycle as two timelines on one day scale: cash out (stock, then
 * customers) against supplier credit. The gap between their ends is the cycle.
 */
export function CycleTimeline({ inventory, debtor, creditor, summary }: { inventory: number; debtor: number; creditor: number; summary: string }) {
  const span = Math.max(inventory + debtor, creditor, 1);
  const pct = (d: number) => `${(Math.max(0, d) / span) * 100}%`;
  const days = (n: number) => `${Math.round(n)} days`;
  return (
    <figure role="img" aria-label={summary} className="mt-7 space-y-5">
      <div aria-hidden="true">
        <p className="text-[0.9375rem] text-cream/75">Cash tied up: stock, then customers</p>
        <div className="mt-2 flex h-4 gap-0.5">
          <span className="rounded-l-full bg-cream/70" style={{ width: pct(inventory) }} />
          <span className="rounded-r-full bg-gold" style={{ width: pct(debtor) }} />
        </div>
        <p className="mt-1.5 text-[0.9375rem] tabular-nums text-white">
          {days(inventory)} in stock + {days(debtor)} with customers
        </p>
      </div>
      <div aria-hidden="true">
        <p className="text-[0.9375rem] text-cream/75">Supplier credit</p>
        <div className="mt-2 flex h-4">
          <span className="rounded-full bg-cream/30" style={{ width: pct(creditor) }} />
        </div>
        <p className="mt-1.5 text-[0.9375rem] tabular-nums text-white">{days(creditor)}</p>
      </div>
      {inventory + debtor > creditor ? (
        <div aria-hidden="true">
          <p className="text-[0.9375rem] text-cream/75">Cash cycle: the gap you fund</p>
          <div className="mt-2 h-4">
            <span className="block h-full rounded-full border-2 border-dashed border-gold" style={{ marginLeft: pct(creditor), width: pct(inventory + debtor - creditor) }} />
          </div>
          <p className="mt-1.5 text-[0.9375rem] font-semibold tabular-nums text-white" style={{ paddingLeft: `min(${pct(creditor)}, calc(100% - 6rem))` }}>
            {days(inventory + debtor - creditor)}
          </p>
          <p className="mt-1 text-[0.9375rem] text-cream/75">
            {days(inventory)} + {days(debtor)} − {days(creditor)}
          </p>
        </div>
      ) : null}
    </figure>
  );
}

/** Points per area on one 0–30 scale, live as answers come in. */
export function AreaBars({ areas, max }: { areas: readonly { label: string; value: number }[]; max: number }) {
  return (
    <figure role="img" aria-label={`Points by area: ${areas.map((a) => `${a.label} ${a.value} of ${max}`).join(", ")}.`} className="mt-7 space-y-3">
      {areas.map((a) => (
        <div key={a.label} aria-hidden="true" className="grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-3 text-[0.9375rem]">
          <span className="text-cream/80">{a.label}</span>
          <span className="h-2.5 rounded-full bg-cream/15">
            <span className="block h-full w-full origin-left rounded-full bg-gold transition-transform duration-300" style={{ transform: `scaleX(${a.value / max})` }} />
          </span>
          <span className="text-right tabular-nums text-white">
            {a.value}/{max}
          </span>
        </div>
      ))}
    </figure>
  );
}
