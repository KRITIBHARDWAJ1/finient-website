/**
 * The six confirmed counters with their exact labels (Addendum 2 §2) and the
 * as-of footnote, large on navy: numbers and labels only, each on a ledger rule. Pending figures show
 * their placeholder. No logo rows until lender names and logo permissions are
 * confirmed.
 */
import type { HomeBand } from "@/content/home";
import { Container } from "@/components/layout/container";
import { CopyText, PendingMark } from "@/components/content/pending";
import { AnimatedCounter } from "./animated-counter";

export function TrustStrip({ band }: { band: Extract<HomeBand, { type: "trustStrip" }> }) {
  return (
    <section aria-label={band.label} className="surface-dark bg-navy py-20 text-white sm:py-24 lg:py-28">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3 lg:gap-y-16">
          {band.counters.map((counter) => (
            <div key={counter.label} className="flex flex-col border-t border-white/20 pt-6">
              <dt className="order-last mt-4 max-w-[15rem] text-[0.9375rem] leading-snug text-white/75 sm:text-lg">{counter.label}</dt>
              <dd className="whitespace-nowrap text-[clamp(2.75rem,6.2vw,6rem)] font-bold leading-none tracking-[-0.04em] [font-stretch:118%]">
                {counter.figure.kind === "confirmed" ? (
                  <AnimatedCounter
                    value={counter.figure.value.value}
                    prefix={counter.figure.value.prefix}
                    suffix={counter.figure.value.suffix}
                    suffixClassName="text-[0.5em] tracking-normal"
                  />
                ) : (
                  <span className="text-2xl tracking-normal">
                    <PendingMark value={counter.figure} label="Number" />
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-14 text-[0.9375rem] leading-6 text-white/75">
          <CopyText copy={band.footnote} />
        </p>
      </Container>
    </section>
  );
}
