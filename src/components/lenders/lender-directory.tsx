"use client";

/**
 * Lending Partners directory (CO-03, TD-30): Addendum 2's thirty names in its
 * four groups, with a name search and a type filter, so a visitor can check
 * quickly whether their bank is on the list. Names only, no logos. Before
 * JavaScript every group shows in full; the controls only narrow the view.
 */
import { useState, useSyncExternalStore } from "react";

interface Group {
  readonly title: string;
  readonly lenders: readonly string[];
}

const subscribe = () => () => {};

export function LenderDirectory({ groups }: { groups: readonly Group[] }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string>("all");
  const q = query.trim().toLowerCase();
  const total = groups.reduce((n, g) => n + g.lenders.length, 0);

  const shown = groups
    .filter((g) => type === "all" || g.title === type)
    .map((g) => ({ ...g, lenders: g.lenders.filter((name) => !q || name.toLowerCase().includes(q)) }))
    .filter((g) => g.lenders.length);
  const count = shown.reduce((n, g) => n + g.lenders.length, 0);

  return (
    <div>
      {hydrated ? (
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <label htmlFor="lender-search" className="text-[0.9375rem] font-medium">
              Find a lender
            </label>
            <input
              id="lender-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. HDFC, Bajaj"
              className="mt-2 block min-h-12 w-full rounded-xs border border-navy/25 bg-white px-4 text-base placeholder:text-navy/40 focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2"
            />
          </div>
          <fieldset className="lg:col-span-7">
            <legend className="text-[0.9375rem] font-medium">Type</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {[{ title: "all", label: "All" }, ...groups.map((g) => ({ title: g.title, label: g.title }))].map((opt) => (
                <label key={opt.title} className="cursor-pointer">
                  <input type="radio" name="lender-type" value={opt.title} checked={type === opt.title} onChange={() => setType(opt.title)} className="peer sr-only" />
                  <span className="inline-flex min-h-11 items-center rounded-xs border border-navy/25 px-4 text-[0.9375rem] transition-colors hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="text-sm text-navy/70 lg:col-span-12" aria-live="polite">
            {count === total ? `${total} lenders.` : count === 0 ? "No lender on this list matches that search." : `${count} of ${total} lenders.`}
          </p>
        </div>
      ) : null}

      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {shown.map((group, g) => (
          <section key={group.title} aria-labelledby={`lender-group-${g}`} className="border-t border-navy pt-6">
            <h3 id={`lender-group-${g}`} className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-navy/70">
              {group.title}
            </h3>
            <ul className="mt-5 divide-y divide-navy/10">
              {group.lenders.map((name) => (
                <li key={name} className="py-3 text-[1.0625rem] leading-6">
                  {name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
