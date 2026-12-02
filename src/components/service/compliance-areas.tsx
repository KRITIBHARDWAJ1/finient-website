"use client";

/**
 * "What we handle" (CMP-03) with a frequency filter (TD-30): the visitor can
 * ask "what happens every month?" and see only those areas. The filters come
 * from the brief's own "How often" column (an area appears under every
 * frequency its cell names); nothing is added. All areas show by default and
 * before JavaScript.
 */
import { useState, useSyncExternalStore } from "react";
import type { CompliancePage } from "@/content/types/service-pages";

type Area = CompliancePage["areas"][number];

const FILTERS = [
  { id: "all", label: "All areas", match: () => true },
  { id: "monthly", label: "Monthly", match: (f: string) => /monthly/i.test(f) },
  { id: "quarterly", label: "Quarterly", match: (f: string) => /quarterly/i.test(f) },
  { id: "annual", label: "Annual", match: (f: string) => /annual/i.test(f) },
  { id: "as-needed", label: "As needed or one-time", match: (f: string) => /as needed|as events|one-time/i.test(f) },
] as const;

const subscribe = () => () => {};

export function ComplianceAreas({ areas }: { areas: readonly Area[] }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const match = FILTERS.find((f) => f.id === filter)!.match;
  const shown = areas.filter((a) => match(a.frequency));

  return (
    <div className="mt-12">
      {hydrated ? (
        <fieldset>
          <legend className="text-[0.9375rem] font-medium">How often</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <label key={f.id} className="cursor-pointer">
                <input type="radio" name="compliance-frequency" value={f.id} checked={filter === f.id} onChange={() => setFilter(f.id)} className="peer sr-only" />
                <span className="inline-flex min-h-11 items-center rounded-xs border border-navy/25 px-4 text-[0.9375rem] transition-colors hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                  {f.label}
                </span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-sm text-navy/70" aria-live="polite">
            {filter === "all" ? `${areas.length} areas.` : `${shown.length} of ${areas.length} areas.`}
          </p>
        </fieldset>
      ) : null}

      <ul className="mt-8 border-t border-navy">
        {shown.map((a) => (
          <li key={a.area} className="grid gap-3 border-b border-navy/15 py-7 md:grid-cols-12 md:gap-8">
            <h3 className="font-display text-[1.625rem] font-normal leading-tight tracking-[-0.015em] md:col-span-3">{a.area}</h3>
            <p className="text-[1.0625rem] leading-8 text-navy/80 md:col-span-6">{a.included}</p>
            <p className="md:col-span-3 md:text-right">
              <span className="sr-only">How often: </span>
              <span className="inline-flex border-l-2 border-gold pl-3 text-sm font-medium leading-6">{a.frequency}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
