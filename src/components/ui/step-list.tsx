/**
 * Numbered steps ("How we start", "How it works"), as a timeline (TD-27):
 * a hairline runs through the steps, each opening with a large serif numeral.
 * Horizontal from lg, vertical below. An ordered list, so screen readers
 * announce the count and position; the visible numerals are decorative.
 */
import type { Copy } from "@/content/types/common";
import { CopyText } from "@/components/content/pending";

export interface StepItem {
  readonly title: Copy;
  readonly body: Copy;
}

const COLUMNS = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3 lg:gap-y-14", 4: "lg:grid-cols-4" } as const;

export function StepList({
  steps,
  columns,
  className = "",
}: {
  steps: readonly StepItem[];
  /** Columns from lg; by default one row of up to four. */
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  const count = columns ?? (steps.length >= 4 ? 4 : steps.length === 3 ? 3 : 2);
  return (
    <ol className={`grid ${COLUMNS[count]} lg:gap-x-10 ${className}`}>
      {steps.map((step, i) => (
        <li
          key={i}
          className="relative border-l border-current/15 pb-10 pl-8 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pt-8"
        >
          {/* The marker on the line: a small gold square. */}
          <span
            aria-hidden="true"
            className="absolute -left-[3.5px] top-1.5 size-1.5 bg-gold lg:-top-[3.5px] lg:left-0"
          />
          <span aria-hidden="true" className="numeral block text-5xl leading-none text-gold">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="mt-5 text-lg font-semibold leading-7">
            <CopyText copy={step.title} />
          </p>
          <p className="mt-2 text-[0.9375rem] leading-7 opacity-75">
            <CopyText copy={step.body} />
          </p>
        </li>
      ))}
    </ol>
  );
}
