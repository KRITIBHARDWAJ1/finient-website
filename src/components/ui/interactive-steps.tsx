"use client";

/**
 * Interactive process (TD-30) for multi-stage processes: Capital Advisory's six
 * steps, the IPO path, the US onboarding, the CFO's first 90 days.
 *
 * Wide screens: the stages as a vertical rail of buttons (WAI-ARIA tabs, with
 * arrow keys), a progress line that fills to the selected stage, and the
 * stage's detail beside it, with Previous / Next. Phones: every stage is shown
 * in order, fully, as a timeline (no hidden content on small screens).
 * Before JavaScript, the phone layout is used at every width, so all content
 * is always present.
 */
import { useId, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";

export interface StageItem {
  /** Short label on the rail, e.g. "Free eligibility review". */
  readonly label: ReactNode;
  /** Optional marker under the label, e.g. a duration from the brief. */
  readonly meta?: ReactNode;
  readonly body: ReactNode;
}

const subscribe = () => () => {};

export function InteractiveSteps({ stages, label, tone = "light" }: { stages: readonly StageItem[]; label: string; tone?: "light" | "dark" }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [active, setActive] = useState(0);
  const base = useId();
  const dark = tone === "dark";
  const muted = dark ? "text-cream/70" : "text-navy/70";
  const rule = dark ? "bg-cream/15" : "bg-navy/15";

  const select = (i: number, focus = false) => {
    setActive(i);
    if (focus) requestAnimationFrame(() => document.getElementById(`${base}-tab-${i}`)?.focus());
  };
  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in keys) {
      e.preventDefault();
      select((active + keys[e.key] + stages.length) % stages.length, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      select(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      select(stages.length - 1, true);
    }
  };

  // Timeline: every stage in full (phones, and everything before hydration).
  const timeline = (
    <ol className={hydrated ? "lg:hidden" : ""}>
      {stages.map((s, i) => (
        <li key={i} className="relative grid grid-cols-[3rem_1fr] gap-4 pb-10 last:pb-0">
          {i < stages.length - 1 ? <span aria-hidden="true" className={`absolute bottom-0 left-[0.95rem] top-11 w-px ${rule}`} /> : null}
          <span aria-hidden="true" className="numeral text-3xl leading-none text-gold">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-lg font-semibold leading-7">{s.label}</p>
            {s.meta ? <p className={`mt-1 text-sm ${muted}`}>{s.meta}</p> : null}
            <div className={`mt-3 text-[1.0625rem] leading-8 ${dark ? "text-cream/80" : "text-navy/80"}`}>{s.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );

  if (!hydrated) return timeline;

  const progress = stages.length > 1 ? (active / (stages.length - 1)) * 100 : 100;

  return (
    <>
      {timeline}
      <div className="hidden gap-12 lg:grid lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          {/* Progress line: fills to the selected stage. */}
          <span aria-hidden="true" className={`absolute bottom-6 left-[1.2rem] top-6 w-px ${rule}`} />
          <span
            aria-hidden="true"
            className="absolute left-[1.2rem] top-6 w-px bg-gold transition-[height] duration-500 ease-out"
            style={{ height: `calc((100% - 3rem) * ${progress / 100})` }}
          />
          <div role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKey} className="relative space-y-1">
            {stages.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={i}
                  id={`${base}-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${base}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={`group flex w-full items-start gap-5 rounded-xs py-3 pr-4 text-left transition-colors ${
                    dark ? "hover:bg-cream/5" : "hover:bg-navy/[0.03]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border text-sm tabular-nums transition-colors ${
                      i <= active
                        ? "border-gold bg-gold text-navy"
                        : dark
                          ? "border-cream/30 bg-navy text-cream/70"
                          : "border-navy/25 bg-white text-navy/70"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="pt-2">
                    <span className={`block text-[1.0625rem] font-semibold leading-6 ${selected ? "" : muted}`}>{s.label}</span>
                    {s.meta ? <span className={`mt-1 block text-sm ${muted}`}>{s.meta}</span> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div
          id={`${base}-panel`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${active}`}
          tabIndex={0}
          className={`border-l-2 border-gold px-10 py-8 lg:col-span-7 lg:self-start ${dark ? "bg-cream/[0.04]" : "bg-cream"}`}
        >
          <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${muted}`}>
            Stage {active + 1} of {stages.length}
          </p>
          <p className="mt-4 font-display text-[2rem] leading-tight tracking-[-0.015em]">{stages[active].label}</p>
          {stages[active].meta ? <p className={`mt-2 text-sm ${muted}`}>{stages[active].meta}</p> : null}
          <div className={`mt-5 text-lg leading-8 ${dark ? "text-cream/85" : "text-navy/80"}`}>{stages[active].body}</div>
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => select(Math.max(0, active - 1))}
              disabled={active === 0}
              className={`min-h-11 rounded-xs border px-4 text-sm font-medium transition-colors disabled:opacity-40 ${
                dark ? "border-cream/30 hover:border-cream" : "border-navy/25 hover:border-navy"
              }`}
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => select(Math.min(stages.length - 1, active + 1))}
              disabled={active === stages.length - 1}
              className={`min-h-11 rounded-xs border px-4 text-sm font-medium transition-colors disabled:opacity-40 ${
                dark ? "border-cream/30 hover:border-cream" : "border-navy/25 hover:border-navy"
              }`}
            >
              Next stage
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
