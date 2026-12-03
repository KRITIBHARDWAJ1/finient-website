/**
 * Lending Partners (/lending-partners), CO-03 and LEG-03: Addendum 2 §4, word
 * for word. Names as text in four columns (one on phones); no logos until each
 * lender's written permission arrives (PRF-05). Grievance redressal links are
 * added beside each name once Finient supplies them.
 *
 * Finient confirms the final list before launch (B11): a launch build fails
 * here until it does (TD-23), so an unconfirmed lender is never published.
 */
import type { Metadata } from "next";
import { LENDING_PARTNERS } from "@/content/lenders";
import { pending } from "@/lib/content/field";
import { assertNotPendingAtLaunch } from "@/lib/launch";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { NoteBox } from "@/components/ui/note-box";
import { LenderDirectory } from "@/components/lenders/lender-directory";
import { IndiaClosing } from "@/components/service/service-parts";

export const metadata: Metadata = {
  title: "Lending Partners",
  description: LENDING_PARTNERS.intro,
  alternates: { canonical: "/lending-partners" },
};

const FINAL_LIST = pending("B11");

export default function LendingPartnersPage() {
  assertNotPendingAtLaunch(FINAL_LIST.id);
  return (
    <>
      <section aria-labelledby="lenders-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
        <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
        <Container className="py-20 sm:py-24">
          <p className="eyebrow text-cream/75">Lending Partners</p>
          <h1 id="lenders-heading" className="hero-rise mt-7 max-w-[20ch] text-[2.5rem] leading-[1.06] text-white sm:text-[3.5rem] xl:text-[4.25rem]">
            {LENDING_PARTNERS.h1}
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-cream/80 sm:text-[1.1875rem]">{LENDING_PARTNERS.intro}</p>
        </Container>
      </section>

      <Section labelledBy="list-heading">
        <h2 id="list-heading" className="sr-only">
          Lenders by type
        </h2>
        {/* Search and filter by type (TD-30); every name shows without JavaScript. */}
        <LenderDirectory groups={LENDING_PARTNERS.groups} />
        <NoteBox tone="disclaimer" body={LENDING_PARTNERS.disclaimer} className="mt-16" />
      </Section>

      <IndiaClosing />
    </>
  );
}
