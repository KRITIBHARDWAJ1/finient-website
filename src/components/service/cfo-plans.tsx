"use client";

/**
 * CFO engagement options (CFO-06) with a plan finder (TD-30): the visitor
 * picks their turnover band, taken from the plans' own "Typical turnover"
 * row, and the matching plan is highlighted in the table (and listed first on
 * phones). Until a band is picked, the "Most chosen" plan is highlighted.
 * Figures and wording come only from the content file (Addendum 2 §5 fees,
 * Addendum 3 Q10 bands); nothing is computed or estimated.
 */
import { useState } from "react";
import type { CfoPage } from "@/content/types/service-pages";
import { CopyText } from "@/components/content/pending";

type Tiers = CfoPage["tiers"];

export function CfoPlans({ tiers }: { tiers: Tiers }) {
  const { columns, rows, recommended, recommendedLabel } = tiers;
  const bands = rows.find((r) => r.label === "Typical turnover")?.values ?? [];
  const [picked, setPicked] = useState<number | null>(null);
  const focus = picked ?? recommended;
  const order = [focus, ...columns.map((_, i) => i).filter((i) => i !== focus)];

  return (
    <>
      <fieldset className="mt-12">
        <legend className="text-[0.9375rem] font-medium text-cream/85">Your turnover</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {bands.map((band, i) => (
            <label key={i} className="cursor-pointer">
              <input
                type="radio"
                name="cfo-turnover"
                value={i}
                checked={picked === i}
                onChange={() => setPicked(i)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-xs border border-cream/30 px-4 text-[0.9375rem] text-cream/85 transition-colors hover:border-cream peer-checked:border-gold peer-checked:bg-gold peer-checked:text-navy peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                <CopyText copy={band} />
              </span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm text-cream/70" aria-live="polite">
          {picked === null ? (
            <>Most clients choose {columns[recommended]}. Pick your turnover to see the plan that fits.</>
          ) : (
            <>
              Suggested plan: <span className="font-semibold text-white">{columns[picked]}</span>.
            </>
          )}
        </p>
      </fieldset>

      {/* Wide screens: the full table, with the suggested plan highlighted. */}
      <table className="mt-10 hidden w-full border-collapse text-left text-[0.9375rem] lg:table">
        <caption className="sr-only">Engagement options: Essential, Growth and Strategic plans</caption>
        <thead>
          <tr className="border-b border-cream/20">
            <td className="w-1/4 py-5" />
            {columns.map((plan, i) => (
              <th key={plan} scope="col" className={`relative w-1/4 px-6 py-5 align-bottom transition-colors ${i === focus ? "bg-cream/[0.06]" : ""}`}>
                {i === focus ? <span className="absolute inset-x-0 -bottom-px h-0.5 bg-gold" aria-hidden="true" /> : null}
                {i === recommended ? (
                  <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-cream">{recommendedLabel}</span>
                ) : null}
                <span className="mt-1 block font-display text-[1.875rem] font-normal tracking-[-0.015em] text-white">{plan}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-cream/10 align-top">
              <th scope="row" className="py-5 pr-6 text-xs font-semibold uppercase tracking-[0.14em] text-cream/70">
                {row.label}
              </th>
              {row.values.map((value, i) => (
                <td
                  key={i}
                  className={`px-6 py-5 leading-7 transition-colors ${i === focus ? "bg-cream/[0.06] text-white" : "text-cream/80"} ${
                    row.label === "Fee" ? "font-medium text-white" : ""
                  }`}
                >
                  <CopyText copy={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phones and tablets: one block per plan, the suggested one first. */}
      <div className="mt-10 grid gap-6 lg:hidden">
        {order.map((p) => (
          <section key={columns[p]} aria-label={`${columns[p]} plan`} className={`border px-6 py-7 ${p === focus ? "border-gold" : "border-cream/15"}`}>
            {p === recommended ? <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold">{recommendedLabel}</p> : null}
            <h3 className="mt-1 font-display text-[1.875rem] font-normal tracking-[-0.015em] text-white">{columns[p]}</h3>
            <dl className="mt-5 space-y-4 text-[0.9375rem]">
              {rows.map((row) => (
                <div key={row.label} className="border-t border-cream/10 pt-4">
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-cream/70">{row.label}</dt>
                  <dd className="mt-1 leading-6 text-cream/90">
                    <CopyText copy={row.values[p]} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}
