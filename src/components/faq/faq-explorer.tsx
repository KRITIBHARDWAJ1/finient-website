"use client";

/**
 * /faq explorer (Addendum 3 dev notes): the seven groups as tabs (a dropdown
 * on phones), a search box across every question, accordions that start
 * closed, an anchor per question, and "Still have a question? Talk to a
 * partner" at the end of each group.
 *
 * A link such as /faq#cfo-lock-in opens that question's group and the
 * question itself. Without JavaScript every group is shown in full (the
 * server renders them all), so nothing is hidden from search engines or
 * no-JS visitors.
 */
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { FaqGroup } from "@/content/types/faq";
import { copyToText } from "@/lib/content/copy";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { PrimaryCtaLink } from "@/components/ui/button";

type Group = FaqGroup & { readonly id: string };

/** Questions a visitor can see in a group (hidden ones, e.g. Q39 until A6, are not counted). */
const visibleCount = (g: Group) => g.items.filter((q) => !q.hiddenUntil).length;

const searchable = (g: Group) =>
  g.items.map((q) => ({
    id: q.id,
    text: [q.question, copyToText(q.answer), ...(q.list ?? []).map(copyToText), q.after ? copyToText(q.after) : ""]
      .join(" ")
      .toLowerCase(),
  }));

function StillQuestion() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <p className="text-[0.9375rem] text-navy/70">Still have a question?</p>
      <PrimaryCtaLink />
    </div>
  );
}

export function FaqExplorer({ groups }: { groups: readonly Group[] }) {
  // False during the server render and hydration, true after: the static full list shows until then.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [active, setActive] = useState(groups[0].id);
  const [query, setQuery] = useState("");
  const index = useMemo(() => groups.map((g) => ({ id: g.id, items: searchable(g) })), [groups]);

  // Open the group and question named in the URL hash.
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      const group = groups.find((g) => g.id === id || g.items.some((q) => q.id === id));
      if (!group) return;
      setQuery("");
      setActive(group.id);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el instanceof HTMLDetailsElement) el.open = true;
        el?.scrollIntoView({ block: "start" });
      });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [groups]);

  const q = query.trim().toLowerCase();
  const matches = q
    ? groups
        .map((g) => {
          const ids = new Set(index.find((x) => x.id === g.id)!.items.filter((i) => i.text.includes(q)).map((i) => i.id));
          return { ...g, items: g.items.filter((item) => ids.has(item.id)) };
        })
        .filter((g) => g.items.length)
    : null;
  const total = matches?.reduce((n, g) => n + g.items.filter((i) => !i.hiddenUntil).length, 0) ?? 0;

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="w-full lg:max-w-md">
          <label htmlFor="faq-search" className="text-[0.9375rem] font-medium">
            Search the questions
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. lock-in, CGTMSE, GST notice"
            className="mt-2 block min-h-12 w-full rounded-xs border border-navy/25 bg-white px-4 text-base placeholder:text-navy/40 focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2"
          />
        </div>
        {/* Phones: the groups as a dropdown. */}
        {hydrated && !q ? (
          <div className="w-full lg:hidden">
            <label htmlFor="faq-group" className="text-[0.9375rem] font-medium">
              Topic
            </label>
            <select
              id="faq-group"
              value={active}
              onChange={(e) => setActive(e.target.value)}
              className="mt-2 block min-h-12 w-full rounded-xs border border-navy/25 bg-white px-4 text-base focus:border-navy focus:outline-none"
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title} ({visibleCount(g)})
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      {q ? (
        <div className="mt-12" aria-live="polite">
          <p className="text-sm text-navy/70">
            {total === 0 ? "No questions match that search." : `${total} ${total === 1 ? "question matches" : "questions match"}.`}
          </p>
          {matches!.map((g) => (
            <section key={g.id} aria-labelledby={`search-${g.id}`} className="mt-10">
              <h2 id={`search-${g.id}`} className="eyebrow mb-2 font-sans text-navy/70">
                {g.title}
              </h2>
              <FaqAccordion set={{ id: "home", items: g.items }} structuredData={false} />
            </section>
          ))}
          <StillQuestion />
        </div>
      ) : hydrated ? (
        <div className="mt-12">
          {/* Wide screens: the groups as tabs. */}
          <div role="tablist" aria-label="FAQ topics" className="hidden flex-wrap gap-x-8 gap-y-1 border-b border-navy/15 lg:flex">
            {groups.map((g) => (
              <button
                key={g.id}
                id={`tab-${g.id}`}
                type="button"
                role="tab"
                aria-selected={g.id === active}
                aria-controls={`panel-${g.id}`}
                tabIndex={g.id === active ? 0 : -1}
                onClick={() => setActive(g.id)}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                  const i = groups.findIndex((x) => x.id === active);
                  const next = groups[(i + (e.key === "ArrowRight" ? 1 : groups.length - 1)) % groups.length];
                  setActive(next.id);
                  requestAnimationFrame(() => document.getElementById(`tab-${next.id}`)?.focus());
                }}
                className="-mb-px min-h-12 border-b-2 border-transparent text-[0.9375rem] font-medium opacity-65 transition-[opacity,border-color] hover:opacity-100 aria-selected:border-gold aria-selected:opacity-100"
              >
                {g.title}
                <span className="sr-only">, </span>
                <span className="ml-1.5 text-xs tabular-nums">
                  {visibleCount(g)}
                  <span className="sr-only"> questions</span>
                </span>
              </button>
            ))}
          </div>
          {groups.map((g) => (
            <div key={g.id} id={`panel-${g.id}`} role="tabpanel" aria-labelledby={`tab-${g.id}`} hidden={g.id !== active} className="mt-10">
              <h2 className="sr-only">{g.title}</h2>
              <FaqAccordion set={{ id: "home", items: g.items }} structuredData={false} />
              <StillQuestion />
            </div>
          ))}
        </div>
      ) : (
        // Before JavaScript: every group in full.
        <div className="mt-12 space-y-16">
          {groups.map((g) => (
            <section key={g.id} aria-labelledby={`static-${g.id}`}>
              <h2 id={`static-${g.id}`} className="font-display text-[1.875rem] font-normal">
                {g.title}
              </h2>
              <FaqAccordion set={{ id: "home", items: g.items }} structuredData={false} className="mt-4" />
              <StillQuestion />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
