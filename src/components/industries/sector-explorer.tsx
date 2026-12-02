"use client";

/**
 * Industries sector explorer (IND-01, TD-30). Wide screens: the brief's eight
 * sectors as a list of tabs, with the selected sector's "What we watch" and
 * "Typical work" beside it. Phones, and before JavaScript: every sector in
 * full, in order. Each sector keeps its anchor (/industries#logistics), which
 * selects it. Content is the brief's table, word for word (no client names,
 * IND-02).
 */
import { useEffect, useId, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import type { Industry } from "@/content/types/industries";

const subscribe = () => () => {};

export function SectorExplorer({ industries, labels }: { industries: readonly Industry[]; labels: readonly [string, string] }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [active, setActive] = useState(0);
  const base = useId();
  const [watchLabel, workLabel] = labels;

  // A sector anchor in the URL selects that sector.
  useEffect(() => {
    const pick = () => {
      const i = industries.findIndex((ind) => `#${ind.slug}` === location.hash);
      if (i < 0) return;
      setActive(i);
      // Wide screens show the explorer, not the list the anchor points at: bring the explorer into view.
      if (window.matchMedia("(min-width: 64rem)").matches) {
        requestAnimationFrame(() => document.getElementById(`${base}-panel`)?.closest("section")?.scrollIntoView({ block: "start" }));
      }
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [industries, base]);

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + industries.length) % industries.length;
    setActive(next);
    requestAnimationFrame(() => document.getElementById(`${base}-tab-${next}`)?.focus());
  };

  const detail = (ind: Industry) => (
    <dl className="grid gap-8 sm:grid-cols-2">
      <div>
        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-navy/75">{watchLabel}</dt>
        <dd className="mt-3 text-lg leading-8">{ind.watch}</dd>
      </div>
      <div>
        <dt className="border-l-2 border-gold pl-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-navy/75">{workLabel}</dt>
        <dd className="mt-3 text-lg leading-8">{ind.typicalWork}</dd>
      </div>
    </dl>
  );

  const list = (
    <ol className={`border-t border-navy ${hydrated ? "lg:hidden" : ""}`}>
      {industries.map((ind, i) => (
        <li key={ind.slug} id={ind.slug} className="scroll-mt-16 border-b border-navy/15 py-9">
          <div className="flex gap-4">
            <span aria-hidden="true" className="numeral pt-1 text-sm text-gold">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-[1.75rem] font-normal leading-tight tracking-[-0.015em]">{ind.sector}</h3>
          </div>
          <div className="mt-6 sm:pl-8">{detail(ind)}</div>
        </li>
      ))}
    </ol>
  );

  if (!hydrated) return list;

  const ind = industries[active];
  return (
    <>
      {list}
      <div className="hidden gap-12 lg:grid lg:grid-cols-12">
        <div role="tablist" aria-label="Sectors" aria-orientation="vertical" onKeyDown={onKey} className="border-t border-navy lg:col-span-5">
          {industries.map((s, i) => (
            <button
              key={s.slug}
              id={`${base}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => {
                setActive(i);
                history.replaceState(null, "", `#${s.slug}`);
              }}
              className="group flex w-full items-baseline gap-4 border-b border-navy/15 py-5 text-left transition-colors hover:bg-cream aria-selected:bg-cream"
            >
              <span aria-hidden="true" className="numeral w-6 text-sm text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-[1.5rem] leading-tight tracking-[-0.01em] text-navy/75 group-aria-selected:text-navy">{s.chipLabel}</span>
            </button>
          ))}
        </div>
        <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} tabIndex={0} className="lg:col-span-7 lg:pt-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
            Sector {active + 1} of {industries.length}
          </p>
          <h3 className="mt-4 font-display text-[2.5rem] font-normal leading-[1.1] tracking-[-0.02em]">{ind.sector}</h3>
          <div className="mt-10 border-l-2 border-gold bg-cream px-8 py-8">{detail(ind)}</div>
        </div>
      </div>
    </>
  );
}
