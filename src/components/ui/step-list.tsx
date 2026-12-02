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

export function StepList({ steps, className = "" }: { steps: readonly StepItem[]; className?: string }) {
  const columns = steps.length >= 4 ? "lg:grid-cols-4" : steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <ol className={`grid ${columns} lg:gap-10 ${className}`}>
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
