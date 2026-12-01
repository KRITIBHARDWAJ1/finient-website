/**
 * Homepage hero "Sample MIS" card (HOME-03). Demonstration data only (Demo
 * Manufacturing Co., Addendum 2 §7), labelled on the card itself (MIS-02).
 * The customer bars grow in once; the global reduced-motion rule stops that.
 */
import { SmartLink } from "@/components/ui/smart-link";
import type { HomeBand } from "@/content/home";
import { CheckIcon } from "@/components/ui/icons";

type Card = Extract<HomeBand, { type: "hero" }>["sampleMisCard"];

export function SampleMisCard({ card }: { card: Card }) {
  const maxShare = Math.max(...card.customerShares.map((c) => c.share));

  return (
    // Floats on the navy hero: a soft neutral shadow and a faint gold ring give depth (TD-26).
    <figure className="relative rounded-3xl border border-navy/10 bg-white p-5 shadow-[0_30px_70px_-34px_rgba(0,0,0,0.65)] ring-1 ring-gold/25 sm:p-7">
      <figcaption className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-navy/60">{card.label}</p>
          <p className="mt-1 text-lg font-semibold text-navy">
            {card.company} <span className="font-normal text-navy/60">· {card.period}</span>
          </p>
        </div>
        <span className="rounded-full border border-gold/50 bg-gold/10 px-3 py-1 text-xs font-medium text-navy">
          {card.demoNotice}
        </span>
      </figcaption>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {card.tiles.map((tile) => (
          <div key={tile.label} className="rounded-2xl bg-cream px-4 py-3">
            <dt className="text-xs font-medium text-navy/65">{tile.label}</dt>
            <dd className="mt-1 text-xl font-semibold tabular-nums text-navy">{tile.value}</dd>
            {tile.note ? <dd className="mt-0.5 text-xs leading-5 text-navy/60">{tile.note}</dd> : null}
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-navy/60">Sales by customer</p>
        <ul className="mt-3 space-y-2">
          {card.customerShares.map((c, i) => (
            <li key={c.name} className="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-3 text-xs text-navy/75">
              <span>{c.name}</span>
              <span className="h-2 overflow-hidden rounded-full bg-navy/5" aria-hidden="true">
                <span
                  className="animate-grow-x block h-full rounded-full bg-navy"
                  style={{ width: `${(c.share / maxShare) * 100}%`, animationDelay: `${i * 80}ms` }}
                />
              </span>
              <span className="text-right font-semibold tabular-nums text-navy">{c.share}%</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 flex items-start gap-2 rounded-2xl border border-navy/10 px-4 py-3 text-xs leading-5 text-navy/80">
        <CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" />
        {card.tallyCheck}
      </p>

      <SmartLink
        hideWhenUnavailable
        href={card.link.href}
        className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy"
      >
        {card.link.label} <span aria-hidden="true">&nbsp;→</span>
      </SmartLink>
    </figure>
  );
}
