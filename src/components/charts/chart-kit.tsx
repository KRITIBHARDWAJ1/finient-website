"use client";

/**
 * Inline SVG charts for the sample MIS and the calculators (TD-31). No chart
 * library: the brief names ECharts, but adding a dependency needs a recorded
 * decision, and these few forms are small enough to draw directly.
 *
 * Marks follow one spec: columns at most 24px wide with a 4px rounded data
 * end, 2px lines, hairline recessive grid, a 2px surface gap between stacked
 * segments. Colour: navy carries the actual series, CHART_GOLD (#a67b28,
 * ≥ 3:1 on white and cream) the target, limit or second series. Every chart
 * has a legend when it has two series, a hover tooltip, a text summary for
 * screen readers (role="img" + aria-label) and a "View as table" disclosure,
 * so nothing depends on colour or hover alone.
 *
 * Widths are measured (ResizeObserver) so labels keep a real 12px size on
 * phones instead of shrinking with a scaled viewBox. Server and first client
 * render use the same default width, so there is no hydration mismatch.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";

export const NAVY = "#13212c";
export const CHART_GOLD = "#a67b28";
export const SLATE = "#7a8794";
const GRID = "rgba(19,33,44,0.12)";
const AXIS_TEXT = "rgba(19,33,44,0.68)";
const FONT = 15;

function useWidth(initial = 640) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

/** Clean axis ticks: 0 and up to `count` round steps covering `max`. */
export function niceTicks(max: number, count = 4): number[] {
  if (!(max > 0)) return [0, 1];
  const raw = max / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag;
  const ticks: number[] = [];
  for (let t = 0; t <= max + step * 0.001; t += step) ticks.push(Math.round(t * 1e6) / 1e6);
  if (ticks[ticks.length - 1] < max) ticks.push(ticks[ticks.length - 1] + step);
  return ticks;
}

/** Path for a column with 4px rounded top corners and a square base. */
function columnPath(x: number, y: number, w: number, h: number, r = 4): string {
  if (h <= 0) return "";
  const rr = Math.min(r, w / 2, h);
  return `M${x},${y + h}V${y + rr}Q${x},${y} ${x + rr},${y}H${x + w - rr}Q${x + w},${y} ${x + w},${y + rr}V${y + h}Z`;
}

/** Path for a horizontal bar with 4px rounded right end. */
function barPath(x: number, y: number, w: number, h: number, r = 4): string {
  if (w <= 0) return "";
  const rr = Math.min(r, h / 2, w);
  return `M${x},${y}H${x + w - rr}Q${x + w},${y} ${x + w},${y + rr}V${y + h - rr}Q${x + w},${y + h} ${x + w - rr},${y + h}H${x}Z`;
}

export interface LegendItem {
  readonly label: string;
  readonly color: string;
  readonly shape?: "square" | "line";
}

export function Legend({ items }: { items: readonly LegendItem[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] text-navy/75">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={it.shape === "line" ? "h-0.5 w-4" : "size-2.5 rounded-[2px]"}
            style={{ background: it.color }}
          />
          {it.label}
        </li>
      ))}
    </ul>
  );
}

/** A figure: title, optional legend, the chart, its note and a table view. */
export function ChartFigure({
  title,
  legend,
  children,
  note,
  table,
  className = "",
}: {
  title: string;
  legend?: readonly LegendItem[];
  children: ReactNode;
  note?: ReactNode;
  table?: { readonly columns: readonly string[]; readonly rows: readonly (readonly (string | number)[])[] };
  className?: string;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <figcaption className="text-[0.9375rem] font-semibold text-navy">{title}</figcaption>
        {legend ? <Legend items={legend} /> : null}
      </div>
      <div className="mt-4">{children}</div>
      {note ? (
        <div className="mt-4 border-l-2 border-gold pl-4 text-[0.9375rem] leading-7 text-navy/85">
          <p className="text-[0.9375rem] font-semibold uppercase tracking-[0.16em] text-navy/70">What this tells you</p>
          <p className="mt-1">{note}</p>
        </div>
      ) : null}
      {table ? (
        <details className="group mt-3 text-[0.9375rem]">
          <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-navy/70 underline decoration-navy/25 underline-offset-4 hover:text-navy">
            View as table
          </summary>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse text-left tabular-nums">
              <thead>
                <tr className="border-b border-navy/15 text-navy/65">
                  {table.columns.map((c) => (
                    <th key={c} scope="col" className="py-2 pr-4 font-medium">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((r, i) => (
                  <tr key={i} className="border-b border-navy/8">
                    {r.map((cell, j) =>
                      j === 0 ? (
                        <th key={j} scope="row" className="py-2 pr-4 font-normal">
                          {cell}
                        </th>
                      ) : (
                        <td key={j} className="py-2 pr-4">
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ) : null}
    </figure>
  );
}

function Tooltip({ x, y, width, children }: { x: number; y: number; width: number; children: ReactNode }) {
  // Keep the tooltip inside the chart: flip to the left of the pointer near the right edge.
  const left = x > width - 170 ? x - 12 : x + 12;
  return (
    <div
      role="presentation"
      className="pointer-events-none absolute z-10 whitespace-nowrap rounded-xs border border-navy/15 bg-white px-3 py-2 text-[0.9375rem] leading-5 text-navy shadow-[0_8px_24px_-12px_rgba(13,24,32,0.45)]"
      style={{ left, top: Math.max(0, y - 8), transform: x > width - 170 ? "translateX(-100%)" : undefined }}
    >
      {children}
    </div>
  );
}

const fmtTick = (v: number, unit?: string) => `${v.toLocaleString("en-IN")}${unit ?? ""}`;

// ---------------------------------------------------------------------------
// Columns with a target tick per column (Revenue vs Target)
// ---------------------------------------------------------------------------
export function ColumnsVsTarget({
  labels,
  actual,
  target,
  highlight,
  height = 240,
  format,
  ariaLabel,
}: {
  labels: readonly string[];
  actual: readonly number[];
  target?: readonly number[];
  highlight?: number;
  height?: number;
  format: (n: number) => string;
  ariaLabel: string;
}) {
  const [ref, width] = useWidth();
  const [hover, setHover] = useState<number | null>(null);
  const pad = { l: 54, r: 8, t: 12, b: 30 };
  const max = Math.max(...actual, ...(target ?? []));
  const ticks = niceTicks(max);
  const top = ticks[ticks.length - 1];
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const band = iw / labels.length;
  const cw = Math.min(24, band * 0.6);
  const y = (v: number) => pad.t + ih - (v / top) * ih;
  return (
    <div ref={ref} className="relative">
      <svg width={width} height={height} role="img" aria-label={ariaLabel} className="block max-w-full">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={width - pad.r} y1={y(t)} y2={y(t)} stroke={GRID} />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize={FONT} fill={AXIS_TEXT}>
              {fmtTick(t)}
            </text>
          </g>
        ))}
        {labels.map((label, i) => {
          const cx = pad.l + band * i + band / 2;
          const dim = highlight !== undefined && highlight !== i;
          return (
            <g key={label}>
              <path d={columnPath(cx - cw / 2, y(actual[i]), cw, y(0) - y(actual[i]))} fill={NAVY} opacity={dim ? 0.32 : 1} />
              {target ? (
                <line x1={cx - cw / 2 - 4} x2={cx + cw / 2 + 4} y1={y(target[i])} y2={y(target[i])} stroke={CHART_GOLD} strokeWidth={2} strokeLinecap="round" />
              ) : null}
              {band >= 30 || i % 2 === 0 ? (
                <text x={cx} y={height - 8} textAnchor="middle" fontSize={FONT} fill={AXIS_TEXT}>
                  {label}
                </text>
              ) : null}
              <rect
                x={pad.l + band * i}
                y={pad.t}
                width={band}
                height={ih}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              />
            </g>
          );
        })}
      </svg>
      {hover !== null ? (
        <Tooltip x={pad.l + band * hover + band / 2} y={y(Math.max(actual[hover], target?.[hover] ?? 0))} width={width}>
          <strong className="font-semibold">{labels[hover]}</strong>
          <br />
          Actual {format(actual[hover])}
          {target ? (
            <>
              <br />
              Target {format(target[hover])}
            </>
          ) : null}
        </Tooltip>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Stacked columns (EMI: principal and interest by year)
// ---------------------------------------------------------------------------
export function StackedColumns({
  labels,
  series,
  height = 240,
  format,
  ariaLabel,
}: {
  labels: readonly string[];
  series: readonly { readonly label: string; readonly color: string; readonly values: readonly number[] }[];
  height?: number;
  format: (n: number) => string;
  ariaLabel: string;
}) {
  const [ref, width] = useWidth();
  const [hover, setHover] = useState<number | null>(null);
  const pad = { l: 66, r: 8, t: 12, b: 30 };
  const totals = labels.map((_, i) => series.reduce((s, x) => s + x.values[i], 0));
  const ticks = niceTicks(Math.max(...totals));
  const top = ticks[ticks.length - 1];
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const band = iw / Math.max(1, labels.length);
  const cw = Math.min(24, band * 0.6);
  const y = (v: number) => pad.t + ih - (v / top) * ih;
  const every = Math.ceil(labels.length / Math.max(1, Math.floor(iw / 42)));
  return (
    <div ref={ref} className="relative">
      <svg width={width} height={height} role="img" aria-label={ariaLabel} className="block max-w-full">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={width - pad.r} y1={y(t)} y2={y(t)} stroke={GRID} />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize={FONT} fill={AXIS_TEXT}>
              {compact(t)}
            </text>
          </g>
        ))}
        {labels.map((label, i) => {
          const cx = pad.l + band * i + band / 2;
          let base = 0;
          return (
            <g key={label}>
              {series.map((s, k) => {
                const v = s.values[i];
                const y0 = y(base);
                base += v;
                const y1 = y(base);
                const last = k === series.length - 1;
                // 2px surface gap between segments: each upper segment starts 2px above the one below.
                const h = Math.max(0, y0 - y1 - (k > 0 ? 2 : 0));
                const yy = k > 0 ? y1 : y1;
                return last ? (
                  <path key={s.label} d={columnPath(cx - cw / 2, yy, cw, h)} fill={s.color} />
                ) : (
                  <rect key={s.label} x={cx - cw / 2} y={yy} width={cw} height={h} fill={s.color} />
                );
              })}
              {i % every === 0 ? (
                <text x={cx} y={height - 8} textAnchor="middle" fontSize={FONT} fill={AXIS_TEXT}>
                  {label}
                </text>
              ) : null}
              <rect x={pad.l + band * i} y={pad.t} width={band} height={ih} fill="transparent" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} />
            </g>
          );
        })}
      </svg>
      {hover !== null ? (
        <Tooltip x={pad.l + band * hover + band / 2} y={y(totals[hover])} width={width}>
          <strong className="font-semibold">{labels[hover]}</strong>
          {series.map((s) => (
            <span key={s.label} className="block">
              {s.label} {format(s.values[hover])}
            </span>
          ))}
        </Tooltip>
      ) : null}
    </div>
  );
}

/** Indian compact axis labels: 50K, 2.5L, 1.2Cr. */
export function compact(n: number): string {
  if (n >= 1e7) return `${+(n / 1e7).toFixed(2)}Cr`;
  if (n >= 1e5) return `${+(n / 1e5).toFixed(1)}L`;
  if (n >= 1e3) return `${+(n / 1e3).toFixed(0)}K`;
  return `${n}`;
}

// ---------------------------------------------------------------------------
// Horizontal bars (debtors and creditors ageing; health check areas)
// ---------------------------------------------------------------------------
export function HorizontalBars({
  rows,
  format,
  ariaLabel,
  max,
  emphasise,
}: {
  rows: readonly { readonly label: string; readonly value: number }[];
  format: (n: number) => string;
  ariaLabel: string;
  /** Fixed scale maximum (e.g. 30 points); defaults to the largest value. */
  max?: number;
  /** Row index drawn at full strength; the others are softened. */
  emphasise?: number;
}) {
  const [ref, width] = useWidth();
  const labelW = 92;
  const valueW = 92;
  const rowH = 34;
  const barH = 14;
  const top = max ?? Math.max(...rows.map((r) => r.value), 1);
  const iw = Math.max(40, width - labelW - valueW);
  const height = rows.length * rowH;
  return (
    <div ref={ref}>
      <svg width={width} height={height} role="img" aria-label={ariaLabel} className="block max-w-full">
        {rows.map((r, i) => {
          const w = (Math.max(0, r.value) / top) * iw;
          const yy = i * rowH + (rowH - barH) / 2;
          return (
            <g key={r.label}>
              <text x={0} y={yy + barH - 2} fontSize={FONT} fill={AXIS_TEXT}>
                {r.label}
              </text>
              <rect x={labelW} y={yy} width={iw} height={barH} fill={GRID} opacity={0.45} rx={2} />
              <path d={barPath(labelW, yy, w, barH)} fill={NAVY} opacity={emphasise === undefined || emphasise === i ? 1 : 0.45} />
              <text x={labelW + w + 8} y={yy + barH - 2} fontSize={FONT} fill={NAVY} fontWeight={500}>
                {format(r.value)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Line against a limit (13-week CC balance vs limit)
// ---------------------------------------------------------------------------
export function LineVsLimit({
  labels,
  values,
  limit,
  limitLabel,
  format,
  ariaLabel,
  height = 240,
}: {
  labels: readonly string[];
  values: readonly number[];
  limit: number;
  limitLabel: string;
  format: (n: number) => string;
  ariaLabel: string;
  height?: number;
}) {
  const [ref, width] = useWidth();
  const [hover, setHover] = useState<number | null>(null);
  const pad = { l: 54, r: 22, t: 22, b: 30 };
  const ticks = niceTicks(Math.max(limit, ...values) * 1.04);
  const topV = ticks[ticks.length - 1];
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const x = (i: number) => pad.l + (values.length === 1 ? iw / 2 : (i / (values.length - 1)) * iw);
  const y = (v: number) => pad.t + ih - (v / topV) * ih;
  const line = values.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join("");
  const area = `${line}L${x(values.length - 1)},${y(0)}L${x(0)},${y(0)}Z`;
  const every = Math.ceil(labels.length / Math.max(1, Math.floor(iw / 50)));
  return (
    <div ref={ref} className="relative">
      <svg
        width={width}
        height={height}
        role="img"
        aria-label={ariaLabel}
        className="block max-w-full"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const px = e.clientX - rect.left;
          const i = Math.round(((px - pad.l) / iw) * (values.length - 1));
          setHover(i >= 0 && i < values.length ? i : null);
        }}
        onMouseLeave={() => setHover(null)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={width - pad.r} y1={y(t)} y2={y(t)} stroke={GRID} />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize={FONT} fill={AXIS_TEXT}>
              {fmtTick(t)}
            </text>
          </g>
        ))}
        <line x1={pad.l} x2={width - pad.r} y1={y(limit)} y2={y(limit)} stroke={CHART_GOLD} strokeWidth={2} />
        <text x={width - pad.r} y={y(limit) - 6} textAnchor="end" fontSize={FONT} fill={NAVY} fontWeight={500}>
          {limitLabel}
        </text>
        <path d={area} fill={NAVY} opacity={0.08} />
        <path d={line} fill="none" stroke={NAVY} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {labels.map((l, i) =>
          i % every === 0 ? (
            <text key={l} x={x(i)} y={height - 8} textAnchor="middle" fontSize={FONT} fill={AXIS_TEXT}>
              {l}
            </text>
          ) : null,
        )}
        {hover !== null ? (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={y(0)} stroke={GRID} />
            <circle cx={x(hover)} cy={y(values[hover])} r={5} fill={NAVY} stroke="#fff" strokeWidth={2} />
          </g>
        ) : null}
      </svg>
      {hover !== null ? (
        <Tooltip x={x(hover)} y={y(values[hover])} width={width}>
          <strong className="font-semibold">{labels[hover]}</strong>
          <br />
          Balance {format(values[hover])}
          <br />
          Headroom {format(limit - values[hover])}
        </Tooltip>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Waterfall (EBITDA: budget to actual)
// ---------------------------------------------------------------------------

/** Start and end of each step: totals stand on zero; changes start where the running total stands. */
export function waterfallBars<S extends { readonly value: number; readonly total?: boolean }>(steps: readonly S[]) {
  return steps.reduce<(S & { from: number; to: number })[]>((acc, s) => {
    const run = acc.length ? acc[acc.length - 1].to : 0;
    acc.push(s.total ? { ...s, from: 0, to: s.value } : { ...s, from: run, to: run + s.value });
    return acc;
  }, []);
}
export function Waterfall({
  steps,
  format,
  ariaLabel,
  height = 260,
}: {
  /** First and last are totals; the ones between are signed changes. */
  steps: readonly { readonly label: string; readonly value: number; readonly total?: boolean }[];
  format: (n: number, signed?: boolean) => string;
  ariaLabel: string;
  height?: number;
}) {
  const [ref, width] = useWidth();
  const pad = { l: 8, r: 8, t: 26, b: 48 };
  const bars = waterfallBars(steps);
  const lo = Math.min(0, ...bars.map((b) => Math.min(b.from, b.to)));
  const hi = Math.max(...bars.map((b) => Math.max(b.from, b.to)));
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const band = iw / steps.length;
  const cw = Math.min(40, band * 0.55);
  const y = (v: number) => pad.t + ih - ((v - lo) / (hi - lo || 1)) * ih;
  return (
    <div ref={ref}>
      <svg width={width} height={height} role="img" aria-label={ariaLabel} className="block max-w-full">
        <line x1={pad.l} x2={width - pad.r} y1={y(0)} y2={y(0)} stroke={GRID} />
        {bars.map((b, i) => {
          const cx = pad.l + band * i + band / 2;
          const yTop = y(Math.max(b.from, b.to));
          const h = Math.max(1.5, Math.abs(y(b.from) - y(b.to)));
          const fill = b.total ? NAVY : b.value >= 0 ? CHART_GOLD : SLATE;
          const next = bars[i + 1];
          return (
            <g key={b.label}>
              <rect x={cx - cw / 2} y={yTop} width={cw} height={h} fill={fill} rx={2} />
              {next ? <line x1={cx + cw / 2} x2={cx + band - cw / 2} y1={y(b.to)} y2={y(b.to)} stroke={GRID} strokeWidth={1} /> : null}
              <text x={cx} y={yTop - 6} textAnchor="middle" fontSize={FONT} fill={NAVY} fontWeight={500}>
                {format(b.value, !b.total)}
              </text>
              <text x={cx} y={height - 26} textAnchor="middle" fontSize={FONT} fill={AXIS_TEXT}>
                {b.label.split(" ")[0]}
              </text>
              {b.label.includes(" ") ? (
                <text x={cx} y={height - 8} textAnchor="middle" fontSize={FONT} fill={AXIS_TEXT}>
                  {b.label.split(" ").slice(1).join(" ")}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
