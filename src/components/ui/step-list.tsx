/**
 * Numbered steps ("How we start", "How it works"). An ordered list, so screen
 * readers announce the count and position; the visible numbers are decorative.
 * One column on phones, then two, then up to four across.
 */
import type { Copy } from "@/content/types/common";
import { CopyText } from "@/components/content/pending";

export interface StepItem {
  readonly title: Copy;
  readonly body: Copy;
}

export function StepList({ steps, className = "" }: { steps: readonly StepItem[]; className?: string }) {
  const columns = steps.length >= 4 ? "lg:grid-cols-4" : steps.length === 3 ? "lg:grid-cols-3" : "";
  return (
    <ol className={`grid gap-6 sm:grid-cols-2 ${columns} ${className}`}>
      {steps.map((step, i) => (
        <li key={i} className="flex gap-4 sm:flex-col">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white"
          >
            {i + 1}
          </span>
          <div>
            <p className="font-semibold leading-6">
              <CopyText copy={step.title} />
            </p>
            <p className="mt-1.5 text-sm leading-6 opacity-85">
              <CopyText copy={step.body} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
