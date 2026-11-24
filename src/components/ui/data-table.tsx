/**
 * Mobile-safe table (HOME-08, CFO-04, CAP-03, CMP-03 …). From 640px it is a
 * real <table> with a caption and scoped headers. Below that it becomes a list
 * of stacked cards, each value keeping its column label, so phones never
 * scroll sideways (GEN-07). Only one layout is displayed at a time; the other
 * is display:none, which also hides it from screen readers.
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
  className = "",
}: {
  /** Describes the table for screen readers; shown when captionVisible. */
  caption: string;
  captionVisible?: boolean;
  /** First entry is the row-header column (may be ""). */
  columns: readonly string[];
  rows: readonly (readonly Copy[])[];
  className?: string;
}) {
  assertTableShape(columns, rows);
  const [rowHeaderLabel, ...dataColumns] = columns;

  return (
    <div className={className}>
      {/* Wide screens: semantic table */}
      <table className="hidden w-full border-collapse text-left text-sm sm:table">
        <caption className={captionVisible ? "mb-3 text-left font-semibold" : "sr-only"}>{caption}</caption>
        <thead>
          <tr className="border-b-2 border-navy/15">
            {rowHeaderLabel ? (
              <th scope="col" className="py-3 pr-4 font-semibold">
                {rowHeaderLabel}
              </th>
            ) : (
              <td className="py-3 pr-4" />
            )}
            {dataColumns.map((label) => (
              <th key={label} scope="col" className="py-3 pr-4 font-semibold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([head, ...cells], r) => (
            <tr key={r} className="border-b border-navy/10 align-top">
              <th scope="row" className="py-3.5 pr-4 font-semibold">
                <CopyText copy={head} />
              </th>
              {cells.map((cell, c) => (
                <td key={c} className="py-3.5 pr-4 leading-6">
                  <CopyText copy={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phones: stacked cards, every value labelled */}
      <div className="sm:hidden">
        <p className={captionVisible ? "mb-3 font-semibold" : "sr-only"}>{caption}</p>
        <ul className="space-y-3">
          {rows.map(([head, ...cells], r) => (
            <li key={r} className="rounded-xl border border-navy/10 bg-white p-4 text-navy">
              <p className="font-semibold">
                <CopyText copy={head} />
              </p>
              <dl className="mt-2 space-y-2 text-sm">
                {cells.map((cell, c) => (
                  <div key={c}>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-navy/60">{dataColumns[c]}</dt>
                    <dd className="mt-0.5 leading-6">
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
