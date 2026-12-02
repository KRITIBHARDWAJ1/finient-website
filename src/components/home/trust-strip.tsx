/**
 * Band 2: six confirmed counters with their exact labels (Addendum 2 §2) and
 * the as-of footnote. Pending values ("[30]+", the as-of date) render as
 * marked placeholders. No logo rows until lender names and logo permissions
 * are confirmed.
 *
 * Styling (TD-27): a white ledger under the dark hero, figures large and
 * light, divided by hairlines; it never overlaps the hero, so the film's
 * bottom-right corner stays clear.
 */
import type { HomeBand } from "@/content/home";
import { Container } from "@/components/layout/container";
import { CopyText, PendingMark } from "@/components/content/pending";
import { AnimatedCounter } from "./animated-counter";

export function TrustStrip({ band }: { band: Extract<HomeBand, { type: "trustStrip" }> }) {
  return (
    <section aria-label="Finient in numbers" className="border-b border-navy/10 bg-white py-14 text-navy sm:py-16">
      <Container>
        {/* Hairlines between figures: 1px gaps over a hairline-coloured ground. */}
        <dl className="grid grid-cols-2 gap-px bg-navy/10 sm:grid-cols-3 xl:grid-cols-6">
          {band.counters.map((counter) => (
            <div key={counter.label} className="bg-white px-4 py-6 sm:px-6 xl:px-5 xl:py-3 xl:first:pl-0">
              <dt className="sr-only">{counter.label}</dt>
              <dd className="whitespace-nowrap text-[2.125rem] font-light leading-none tracking-[-0.03em] tabular-nums text-navy sm:text-5xl xl:text-[2.625rem]">
                {counter.figure.kind === "confirmed" ? (
                  <AnimatedCounter
                    value={counter.figure.value.value}
                    prefix={counter.figure.value.prefix}
                    suffix={counter.figure.value.suffix}
                  />
                ) : (
                  <span className="text-2xl">
                    <PendingMark value={counter.figure} label="Number" />
                  </span>
                )}
              </dd>
              <dd aria-hidden="true" className="mt-3 max-w-[12rem] text-sm leading-5 text-navy/65">
                {counter.label}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 border-t border-navy/10 pt-5 text-xs leading-5 text-navy/70">
          <CopyText copy={band.footnote} />
        </p>
      </Container>
    </section>
  );
}
