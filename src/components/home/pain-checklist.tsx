"use client";

/**
 * "Sound familiar?" as a checklist the visitor can tick. Each tick fills one
 * bar of a meter drawn like the logo; at two ticks the bars turn gold and the
 * closing line lights up beside the primary button, which is always there.
 * The items are real checkboxes, so they work with a keyboard and without
 * JavaScript (the meter just stays empty).
 */
import { useState, type ReactNode } from "react";
import { MARK_BARS } from "@/lib/brand";
import { checklistState, type MeterBar } from "@/lib/ui/checklist";

const BAR_COLOUR: Record<MeterBar, string> = { empty: "bg-ash", filled: "bg-navy", lit: "bg-gold" };

export function PainChecklist({
  heading,
  labelledBy,
  items,
  closingLine,
  action,
}: {
  heading: ReactNode;
  /** The heading's id: it names the list of checkboxes. */
  labelledBy: string;
  items: readonly string[];
  closingLine: string;
  action: ReactNode;
}) {
  const [ticked, setTicked] = useState<readonly boolean[]>(() => items.map(() => false));
  const { bars, lit } = checklistState(ticked);
  const toggle = (index: number) => setTicked((current) => current.map((on, i) => (i === index ? !on : on)));

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
      <div className="flex items-end justify-between gap-6 lg:col-span-4 lg:block lg:self-start lg:sticky lg:top-12">
        {heading}
        <div aria-hidden="true" className="grid w-28 shrink-0 gap-2 lg:mt-10 lg:w-44">
          {bars.map((bar, i) => (
            <span
              key={i}
              className={`capsule h-3.5 transition-colors duration-300 lg:h-[1.125rem] ${BAR_COLOUR[bar]}`}
              style={{ width: `${MARK_BARS[i % MARK_BARS.length].length * 100}%` }}
            />
          ))}
        </div>
      </div>

      <div className="lg:col-span-7 lg:col-start-6">
        <ul aria-labelledby={labelledBy} className="grid gap-2.5">
          {items.map((item, i) => (
            <li key={item}>
              <label
                className={`grid min-h-[4.5rem] cursor-pointer grid-cols-[2.25rem_1fr] items-center gap-4 rounded-[1.75rem] py-4 pl-4 pr-6 transition-colors duration-200 sm:rounded-full ${
                  ticked[i] ? "bg-navy text-white" : "bg-white text-navy hover:shadow-[inset_0_0_0_2px_var(--color-navy)]"
                }`}
              >
                <input type="checkbox" checked={ticked[i]} onChange={() => toggle(i)} className="peer sr-only" />
                <span
                  aria-hidden="true"
                  className={`grid size-9 place-items-center rounded-full border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold ${
                    ticked[i] ? "border-white bg-white" : "border-graphite"
                  }`}
                >
                  <svg viewBox="0 0 20 20" className={`size-[1.125rem] fill-none stroke-navy stroke-[2.8] ${ticked[i] ? "" : "invisible"}`}>
                    <path d="M4 10.5l4 4 8-9" />
                  </svg>
                </span>
                <span className="text-[1.0625rem] leading-snug sm:text-lg">{item}</span>
              </label>
            </li>
          ))}
        </ul>

        <div
          className={`mt-7 flex flex-col gap-5 rounded-[1.75rem] border-2 p-6 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:py-2 sm:pl-8 sm:pr-2 ${
            lit ? "surface-dark border-navy bg-navy text-white" : "border-dashed border-ash text-graphite"
          }`}
        >
          <p className="text-xl font-semibold leading-snug [font-stretch:110%] sm:py-3 lg:text-2xl">{closingLine}</p>
          {action}
        </div>
      </div>
    </div>
  );
}
