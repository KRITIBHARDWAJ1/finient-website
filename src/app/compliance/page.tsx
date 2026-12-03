/**
 * Compliance (/compliance), brief p.15–16; fees and on-time line Addendum 2
 * §5 and §2; FAQ Addendum 3 group 5. Bands: hero · note box (CMP-02) · what
 * we handle · how we keep it on time · fees · FAQ · related · closing.
 * No testimonials on this page for now (Addendum 2 §6).
 */
import { COMPLIANCE_PAGE } from "@/content/services/pages";
import { getService } from "@/content/services/index";
import { SERVICE_FAQ_GROUPS } from "@/content/faqs/index";
import { STATS_FOOTNOTE, formatStat, getStat } from "@/content/stats";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText, PendingMark } from "@/components/content/pending";
import { PrimaryCtaLink } from "@/components/ui/button";
import { PageNav } from "@/components/ui/page-nav";
import { ComplianceAreas } from "@/components/service/compliance-areas";
import { NoteBox } from "@/components/ui/note-box";
import {
  HeroTicks,
  IndiaClosing,
  RelatedServices,
  ServiceFaq,
  ServiceHero,
  ServiceJsonLd,
} from "@/components/service/service-parts";
import { ToolPrompt } from "@/components/tools/tool-prompt";

export const metadata = pageMetadata("/compliance");

const service = getService("compliance");
const page = COMPLIANCE_PAGE;
const onTimeRate = getStat("on-time-filing-rate");

export default function CompliancePage() {
  return (
    <>
      <ServiceHero service={service} aside={<HeroTicks service={service} />} />
      <PageNav
        items={[
          { id: "handle", label: "What we handle" },
          { id: "on-time", label: "How we keep it on time" },
          { id: "fees", label: "Fees" },
          { id: "faq", label: "FAQ" },
        ]}
        label="On this page"
        action={<PrimaryCtaLink className="min-h-10 px-4 text-sm" />}
      />

      {/* CMP-02: note box near the top. */}
      <section aria-label="Note" className="border-b border-navy/10 bg-white py-10">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <NoteBox tone="disclaimer" body={page.note} />
        </div>
      </section>

      {/* What we handle (CMP-03). */}
      <Section id="handle" labelledBy="handle-heading">
        <SectionHeading id="handle-heading" title="What we handle" />
        {/* Filterable by how often each area recurs (TD-30). */}
        <ComplianceAreas areas={page.areas} />
      </Section>

      {/* How we keep it on time (CMP-04), with the on-time record (Addendum 2 §2). */}
      <Section id="on-time" tone="navy" labelledBy="ontime-heading">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionHeading id="ontime-heading" title={page.onTime.title} className="text-white" />
            <p className="mt-8 max-w-xl text-[1.0625rem] leading-8 text-cream/80">
              <CopyText copy={page.onTime.body} />
            </p>
          </div>
          <div className="border-l border-gold/50 pl-8 lg:col-span-5 lg:col-start-8">
            <p className="text-[4.5rem] font-light leading-none tracking-[-0.04em] text-white">
              {onTimeRate.figure.kind === "confirmed" ? (
                formatStat(onTimeRate.figure.value)
              ) : (
                <PendingMark value={onTimeRate.figure} label="Number" />
              )}
            </p>
            <p className="mt-3 text-sm text-cream/70">{onTimeRate.label}</p>
            <p className="mt-8 font-display text-2xl leading-snug text-white">
              <CopyText copy={page.onTime.record} />
            </p>
            <p className="mt-6 text-xs leading-5 text-cream/60">
              <CopyText copy={STATS_FOOTNOTE} />
            </p>
          </div>
        </div>
      </Section>

      {/* Fees (CMP-05), confirmed by Addendum 2 §5. */}
      <Section id="fees" tone="cream" labelledBy="fees-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <SectionHeading id="fees-heading" title={page.fees.title} />
            <p className="mt-6 max-w-2xl font-display text-[1.75rem] leading-snug tracking-[-0.01em] sm:text-[2rem]">
              {page.fees.body}
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <PrimaryCtaLink />
          </div>
        </div>
      </Section>

      <ServiceFaq setId="compliance" groups={SERVICE_FAQ_GROUPS.compliance} />

      <RelatedServices services={[getService("cfo-services"), getService("capital-advisory")]} />

      <IndiaClosing />
      <ToolPrompt page="compliance" />
      <ServiceJsonLd service={service} />
    </>
  );
}
