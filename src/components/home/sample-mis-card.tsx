/**
 * Homepage hero "Sample MIS" card (HOME-03). Demonstration data only (Demo
 * Manufacturing Co., Addendum 2 §7), labelled on the card itself (MIS-02).
 *
 * Styling (TD-27): a dark instrument panel that belongs to the navy hero
 * rather than a white slab over it: translucent ink with a soft blur, hairline
 * grid, tabular figures. The one accent is data-driven: a customer above the
 * 30% concentration threshold (Addendum 2 §7: "Any customer above 30% gets a
 * line in the Issues Log") is drawn in gold. The customer bars grow in once;
 * the global reduced-motion rule stops that.
 */
import { SmartLink } from "@/components/ui/smart-link";
import type { HomeBand } from "@/content/home";
import { CheckIcon } from "@/components/ui/icons";

type Card = Extract<HomeBand, { type: "hero" }>["sampleMisCard"];

/** Addendum 2 §7: customers above this share are flagged. */
const CONCENTRATION_THRESHOLD = 30;

export function SampleMisCard({ card }: { card: Card }) {
  const maxShare = Math.max(...card.customerShares.map((c) => c.share));

  return (
    <figure className="relative rounded-sm border border-cream/12 bg-ink/80 p-6 text-cream shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur-md before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-gold/0 before:via-gold/80 before:to-gold/0 before:content-[''] sm:p-8">
      <figcaption>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold">{card.label}</p>
          <p className="text-xs tabular-nums text-cream/55">{card.period}</p>
        </div>
        <p className="mt-2 font-display text-[1.625rem] leading-tight tracking-[-0.01em] text-white">{card.company}</p>
        <p className="mt-3 inline-flex rounded-xs border border-gold/35 px-2.5 py-1 text-[0.6875rem] leading-4 text-cream/80">
          {card.demoNotice}
        </p>
      </figcaption>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
        {card.tiles.map((tile) => (
          <div key={tile.label} className="border-t border-cream/10 pb-4 pt-4">
            <dt className="text-xs text-cream/60">{tile.label}</dt>
            <dd className="mt-1.5 text-[1.375rem] font-medium leading-none tracking-[-0.01em] tabular-nums text-white">
              {tile.value}
            </dd>
            {tile.note ? <dd className="mt-1.5 text-[0.6875rem] leading-4 text-cream/50">{tile.note}</dd> : null}
          </div>
        ))}
      </dl>

      <div className="border-t border-cream/10 pt-5">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-cream/60">Sales by customer</p>
        <ul className="mt-4 space-y-2.5">
          {card.customerShares.map((c, i) => {
            const flagged = c.share > CONCENTRATION_THRESHOLD;
            return (
              <li key={c.name} className="grid grid-cols-[6rem_1fr_2.25rem] items-center gap-3 text-xs text-cream/70">
                <span>{c.name}</span>
                <span className="h-[3px] overflow-hidden bg-cream/10" aria-hidden="true">
                  <span
                    className={`animate-grow-x block h-full ${flagged ? "bg-gold" : "bg-cream/55"}`}
                    style={{ width: `${(c.share / maxShare) * 100}%`, animationDelay: `${i * 80}ms` }}
                  />
                </span>
                <span className={`text-right font-medium tabular-nums ${flagged ? "text-gold" : "text-cream"}`}>{c.share}%</span>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-6 flex items-start gap-2.5 border-t border-cream/10 pt-5 text-xs leading-5 text-cream/75">
        <CheckIcon className="mt-px size-4 shrink-0 text-gold" strokeWidth={2} />
        {card.tallyCheck}
      </p>

      <SmartLink
        hideWhenUnavailable
        href={card.link.href}
        className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-2"
      >
        {card.link.label} <span aria-hidden="true">→</span>
      </SmartLink>
    </figure>
  );
}
