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
import { SectorExplorer } from "@/components/industries/sector-explorer";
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
        {/* The brief's sector table as an explorer (TD-30); every sector in full on phones. */}
        <SectorExplorer industries={INDUSTRIES} labels={[watchLabel, workLabel]} />
      </Section>

      <RelatedServices services={[getService("cfo-services"), getService("capital-advisory"), getService("compliance")]} />
      <IndiaClosing />
    </>
  );
}
