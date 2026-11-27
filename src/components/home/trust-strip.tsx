/**
 * Band 2: six confirmed counters with their exact labels (Addendum 2 §2) and
 * the as-of footnote. Pending values ("[30]+", the as-of date) render as
 * marked placeholders. No logo rows until lender names and logo permissions
 * are confirmed.
 */
import type { HomeBand } from "@/content/home";
import { Container } from "@/components/layout/container";
import { CopyText, PendingMark } from "@/components/content/pending";
import { AnimatedCounter } from "./animated-counter";

export function TrustStrip({ band }: { band: Extract<HomeBand, { type: "trustStrip" }> }) {
  return (
    <section aria-label="Finient in numbers" className="surface-dark bg-navy py-12 text-cream sm:py-14">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
          {band.counters.map((counter) => (
            <div key={counter.label} className="border-l-2 border-gold/70 pl-4">
              <dt className="sr-only">{counter.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {counter.figure.kind === "confirmed" ? (
                  <AnimatedCounter
                    value={counter.figure.value.value}
                    prefix={counter.figure.value.prefix}
                    suffix={counter.figure.value.suffix}
                  />
                ) : (
                  <PendingMark value={counter.figure} label="Number" />
                )}
              </dd>
              <dd aria-hidden="true" className="mt-2 text-sm leading-5 text-cream/80">
                {counter.label}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-xs text-cream/65">
          <CopyText copy={band.footnote} />
        </p>
      </Container>
    </section>
  );
}
