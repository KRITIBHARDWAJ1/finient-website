/**
 * Industries (/industries), IND-01/02: the brief's H1, sub-head and sector
 * table (p.21–22), with the line Addendum 2 adds under the H1. No client names
 * (IND-02). Whether all eight sectors stay is pending (A17); the table is the
 * brief's, unchanged. Each sector has an anchor (#logistics) for later
 * landing pages (IND-03).
 */
import type { Metadata } from "next";
import { INDUSTRIES, INDUSTRIES_PAGE } from "@/content/industries";
import { getService } from "@/content/services/index";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { IndiaClosing, RelatedServices } from "@/components/service/service-parts";

export const metadata: Metadata = {
  title: "Industries",
  description: `${INDUSTRIES_PAGE.h1} ${INDUSTRIES_PAGE.subhead}`,
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  const [, watchLabel, workLabel] = INDUSTRIES_PAGE.columns;
  return (
    <>
      <section aria-labelledby="industries-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
        <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
        <Container className="grid gap-12 py-20 sm:py-24 xl:grid-cols-12 xl:gap-10">
          <div className="xl:col-span-8">
            <p className="eyebrow text-cream/75">Industries</p>
            <h1 id="industries-heading" className="hero-rise mt-7 max-w-[18ch] text-[2.5rem] leading-[1.06] text-white sm:text-[3.5rem] xl:text-[4.25rem]">
              {INDUSTRIES_PAGE.h1}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-cream/80 sm:text-[1.1875rem]">{INDUSTRIES_PAGE.subhead}</p>
          </div>
          <p className="hero-rise hero-rise-late self-end border-l border-gold/50 pl-8 font-display text-2xl leading-snug text-white xl:col-span-4">
            {INDUSTRIES_PAGE.addendumLine}
          </p>
        </Container>
      </section>

      <Section labelledBy="sectors-heading">
        <h2 id="sectors-heading" className="sr-only">
          Sectors, what we watch and typical work
        </h2>
        <ol className="border-t border-navy">
          {INDUSTRIES.map((ind, i) => (
            <li key={ind.slug} id={ind.slug} className="grid scroll-mt-6 gap-4 border-b border-navy/15 py-9 lg:grid-cols-12 lg:gap-10">
              <div className="flex gap-4 lg:col-span-4">
                <span aria-hidden="true" className="numeral pt-1 text-sm text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[1.75rem] font-normal leading-tight tracking-[-0.015em]">{ind.sector}</h3>
              </div>
              <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:pt-1.5">
                <div>
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-navy/75">{watchLabel}</dt>
                  <dd className="mt-2 leading-7 text-navy/85">{ind.watch}</dd>
                </div>
                <div>
                  <dt className="border-l-2 border-gold pl-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-navy/75">{workLabel}</dt>
                  <dd className="mt-2 leading-7 text-navy/85">{ind.typicalWork}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Section>

      <RelatedServices services={[getService("cfo-services"), getService("capital-advisory"), getService("compliance")]} />
      <IndiaClosing />
    </>
  );
}
