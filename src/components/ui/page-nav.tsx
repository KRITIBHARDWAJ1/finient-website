"use client";

/**
 * In-page section navigation for long pages (TD-30): a slim bar that sticks to
 * the top of the screen below the hero, lists the page's sections, marks the
 * one being read (aria-current), and keeps the page's main action in reach on
 * wide screens (phones already have the sticky bottom bar, NAV-05).
 *
 * Plain anchor links, so it works without JavaScript; the scroll-spy only adds
 * the "current" marker. On phones the list scrolls sideways inside the bar
 * (never the page), and the current link is kept in view.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";

export interface PageNavItem {
  readonly id: string;
  readonly label: string;
}

export function PageNav({ items, label, action }: { items: readonly PageNavItem[]; label: string; action?: ReactNode }) {
  const [current, setCurrent] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Scroll-spy: the current section is the last one whose top has passed a
  // line just below the bar (or none, while the hero is still in view).
  useEffect(() => {
    const LINE = 120;
    let frame = 0;
    const update = () => {
      frame = 0;
      let found: string | null = null;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= LINE) found = item.id;
      }
      setCurrent(found);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  // Keep the current link visible inside the horizontally scrolling list on phones.
  useEffect(() => {
    if (!current) return;
    const link = listRef.current?.querySelector<HTMLElement>(`a[href="#${current}"]`);
    const list = listRef.current;
    if (link && list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: link.offsetLeft - 16, behavior: "smooth" });
    }
  }, [current]);

  return (
    <nav aria-label={label} className="sticky top-0 z-30 border-b border-navy/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <ul ref={listRef} className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={current === item.id ? "location" : undefined}
                className="relative inline-flex min-h-12 items-center whitespace-nowrap px-3 text-sm font-medium text-navy/70 transition-colors hover:text-navy aria-[current=location]:text-navy after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:content-[''] aria-[current=location]:after:scale-x-100"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {action ? <div className="hidden shrink-0 py-2 xl:block">{action}</div> : null}
      </div>
    </nav>
  );
}
