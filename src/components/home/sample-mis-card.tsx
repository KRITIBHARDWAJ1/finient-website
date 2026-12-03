/**
 * "Sample MIS" card for Demo Manufacturing Co. (Addendum 2 §7): demonstration
 * data only, and labelled as such on the card itself.
 *
 * A frosted white panel, so it reads on the hero film and on any dark hero.
 * Customer shares are drawn as the logo's bars, scaled to the largest share;
 * the customers behind the "Past 90 days" figure are picked out in gold, and
 * so is that tile. The bars carry `data-intro-share` so the homepage opening
 * sequence can fill them; elsewhere they are simply drawn.
 */
import type { HomeBand } from "@/content/home";
import { BarLink } from "./bar-link";

type Card = Extract<HomeBand, { type: "hero" }>["sampleMisCard"];

export function SampleMisCard({ card }: { card: Card }) {
  const maxShare = Math.max(...card.customerShares.map((c) => c.share));

  return (
    <figure className="glass rounded-[1.75rem] p-6 text-navy sm:p-7">
      <figcaption>
        <p className="text-[1.375rem] font-semibold leading-tight [font-stretch:120%]">{card.label}</p>
        <p className="mt-1.5 text-[0.9375rem] text-graphite">
          {card.company}, {card.period}
        </p>
      </figcaption>

      <p className="mt-5 text-[0.9375rem] text-graphite">{card.customerSharesLabel}</p>
      <ul className="mt-2.5 grid gap-1.5">
        {card.customerShares.map((customer) => (
          <li key={customer.name} className="grid grid-cols-[1fr_8.75rem] items-center gap-3">
            <span aria-hidden="true" className="h-3">
              <span
                data-intro-share
                className={`capsule h-full ${card.overdueCustomers.includes(customer.name) ? "bg-gold" : "bg-navy"}`}
                style={{ width: `${(customer.share / maxShare) * 100}%` }}
              />
            </span>
            <span className="text-[0.9375rem] font-semibold tabular-nums">
              {customer.name} {customer.share}%
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-5 grid grid-cols-2 gap-1.5 xl:grid-cols-3">
        {card.tiles.map((tile) => (
          <div key={tile.label} className={`rounded-2xl bg-cream/70 px-3.5 py-2.5 ${tile.highlight ? "ring-2 ring-gold ring-inset" : ""}`}>
            <dt className="text-[0.9375rem] text-graphite">{tile.label}</dt>
            <dd className="mt-0.5 text-xl font-semibold leading-tight tabular-nums [font-stretch:108%]">{tile.value}</dd>
            {tile.note ? <dd className="text-[0.9375rem] leading-snug text-graphite">{tile.note}</dd> : null}
          </div>
        ))}
      </dl>

      <p className="mt-4 text-[0.9375rem] leading-snug">{card.tallyCheck}</p>
      <p className="mt-1.5 text-[0.9375rem] leading-snug text-graphite">{card.demoNotice}</p>
      <BarLink href={card.link.href} className="mt-2">
        {card.link.label}
      </BarLink>
    </figure>
  );
}
