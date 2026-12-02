/**
 * Mobile-safe table (HOME-08, CFO-04, CAP-03, CMP-03 …). From 640px it is a
 * real <table> with a caption and scoped headers. Below that it becomes a list
 * of stacked rows, each value keeping its column label, so phones never
 * scroll sideways (GEN-07). Only one layout is displayed at a time; the other
 * is display:none, which also hides it from screen readers.
 *
 * Styling (TD-27): hairline rules in the current text colour, so the table
 * works on light and navy bands; `emphasis` marks one data column (e.g. "With
 * Finient") with a gold header rule and full-strength text, while the others
 * are set slightly softer. Meaning never depends on the emphasis.
 *
 * The first column holds row headers. Its header may be empty, as in the
 * brief's comparison tables.
 */
import type { Copy } from "@/content/types/common";
import { assertTableShape } from "@/lib/ui/table";
import { CopyText } from "@/components/content/pending";

export function DataTable({
  caption,
  captionVisible = false,
  columns,
  rows,
  emphasis,
  className = "",
}: {
  /** Describes the table for screen readers; shown when captionVisible. */
  caption: string;
  captionVisible?: boolean;
  /** First entry is the row-header column (may be ""). */
  columns: readonly string[];
  rows: readonly (readonly Copy[])[];
  /** Index into the data columns (0 = first column after the row headers) to emphasise. */
  emphasis?: number;
  className?: string;
}) {
  assertTableShape(columns, rows);
  const [rowHeaderLabel, ...dataColumns] = columns;
  const tone = (c: number) => (emphasis === undefined || c === emphasis ? "" : "opacity-70");

  return (
    <div className={className}>
      {/* Wide screens: semantic table */}
      <table className="hidden w-full border-collapse text-left text-[0.9375rem] sm:table">
        <caption className={captionVisible ? "mb-4 text-left font-semibold" : "sr-only"}>{caption}</caption>
        <thead>
          <tr className="border-b border-current/20">
            {rowHeaderLabel ? (
              <th scope="col" className="eyebrow py-4 pr-6 before:hidden">
                {rowHeaderLabel}
              </th>
            ) : (
              <td className="py-4 pr-6" />
            )}
            {dataColumns.map((label, c) => (
              <th
                key={label}
                scope="col"
                className={`py-4 pr-6 text-xs font-semibold uppercase tracking-[0.14em] ${
                  c === emphasis ? "relative text-gold after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-gold after:content-['']" : "opacity-60"
                }`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([head, ...cells], r) => (
            <tr key={r} className="border-b border-current/10 align-top">
              <th scope="row" className="py-5 pr-6 font-semibold leading-7">
                <CopyText copy={head} />
              </th>
              {cells.map((cell, c) => (
                <td key={c} className={`py-5 pr-6 leading-7 ${tone(c)}`}>
                  <CopyText copy={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phones: stacked rows, every value labelled */}
      <div className="sm:hidden">
        <p className={captionVisible ? "mb-3 font-semibold" : "sr-only"}>{caption}</p>
        <ul className="border-t border-current/15">
          {rows.map(([head, ...cells], r) => (
            <li key={r} className="border-b border-current/15 py-5">
              <p className="font-semibold">
                <CopyText copy={head} />
              </p>
              <dl className="mt-3 space-y-3 text-[0.9375rem]">
                {cells.map((cell, c) => (
                  <div key={c} className={c === emphasis ? "border-l-2 border-gold pl-3" : "pl-3.5"}>
                    <dt className={`text-[0.6875rem] font-semibold uppercase tracking-[0.14em] ${c === emphasis ? "text-gold" : "opacity-60"}`}>
                      {dataColumns[c]}
                    </dt>
                    <dd className={`mt-1 leading-6 ${tone(c)}`}>
                      <CopyText copy={cell} />
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
