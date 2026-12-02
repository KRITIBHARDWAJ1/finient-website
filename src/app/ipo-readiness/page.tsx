/**
 * SME IPO Readiness & Due Diligence (/ipo-readiness), brief p.16–17; FAQ
 * Addendum 3 group 6. Two halves, as the brief lays out: getting listing-ready
 * (a five-stage path) and due diligence (by audience, on navy), then the note
 * box (IPO-05), FAQ, related services and closing.
 */
import { IPO_PAGE } from "@/content/services/pages";
import { getService } from "@/content/services/index";
import { SERVICE_FAQ_GROUPS } from "@/content/faqs/index";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { NoteBox } from "@/components/ui/note-box";
import { PrimaryCtaLink } from "@/components/ui/button";
import { InteractiveSteps } from "@/components/ui/interactive-steps";
import { PageNav } from "@/components/ui/page-nav";
import { IndiaClosing, RelatedServices, ServiceFaq, ServiceHero, ServiceJsonLd } from "@/components/service/service-parts";

export const metadata = pageMetadata("/ipo-readiness");

const service = getService("ipo-readiness");
const page = IPO_PAGE;

function WhoFor() {
  return (
    <div className="border-l border-gold/50 pl-8">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold">Who it&apos;s for</p>
      <p className="mt-5 font-display text-2xl leading-snug text-white sm:text-[1.75rem]">
        <CopyText copy={page.whoFor} />
      </p>
    </div>
  );
}

export default function IpoReadinessPage() {
  return (
    <>
      <ServiceHero service={service} aside={<WhoFor />} />
      <PageNav
        items={[
          { id: "ready", label: "How we get you ready" },
          { id: "due-diligence", label: "Due diligence" },
          { id: "faq", label: "FAQ" },
        ]}
        label="On this page"
        action={<PrimaryCtaLink className="min-h-10 px-4 text-sm" />}
      />

      {/* How we get you ready (IPO-03): five stages on a vertical path. */}
      <Section id="ready" labelledBy="ready-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-12">
              <SectionHeading id="ready-heading" title="How we get you ready" />
            </div>
          </div>
          {/* Five stages on an interactive path (TD-30); every stage in full on phones. */}
          <div className="lg:col-span-8">
            <InteractiveSteps
              label="How we get you ready"
              stages={page.readiness.map((step) => ({ label: <CopyText copy={step.title} />, body: <CopyText copy={step.body} /> }))}
            />
          </div>
        </div>
      </Section>

      {/* Due diligence (IPO-04), the second half of the page. */}
      <Section id="due-diligence" tone="navy" labelledBy="dd-heading">
        <SectionHeading id="dd-heading" title="Due diligence" className="text-white" />
        <ul className="mt-14 grid gap-px bg-cream/15 lg:grid-cols-3">
          {page.dueDiligence.map((row) => (
            <li key={row.audience} className="flex flex-col bg-navy py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <h3 className="font-display text-[1.75rem] font-normal leading-tight tracking-[-0.015em] text-white">{row.audience}</h3>
              <p className="mt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-cream/60">What we cover</p>
              <p className="mt-2 leading-7 text-cream/85">{row.covers}</p>
              <p className="mt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold">What you get</p>
              <p className="mt-2 leading-7 text-white">{row.outcome}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* IPO-05 note box. */}
      <section aria-label="Note" className="bg-white pt-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <NoteBox tone="disclaimer" body={page.note} />
        </div>
      </section>

      <ServiceFaq setId="ipo-readiness" groups={SERVICE_FAQ_GROUPS["ipo-readiness"]} />

      <RelatedServices services={[getService("fundraising"), getService("cfo-services"), getService("compliance")]} />

      <IndiaClosing />
      <ServiceJsonLd service={service} />
    </>
  );
}
