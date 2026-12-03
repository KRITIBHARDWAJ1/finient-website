/**
 * CFO Services (/cfo-services), brief p.9–11; fees Addendum 2 §5; FAQ Addendum 3
 * group 2. Bands: hero · who it's for (with "When you don't need us") · what's
 * included · your first 90 days · engagement options · full-time CFO vs
 * Finient · what clients say · FAQ · related services · closing.
 */
import { CFO_PAGE } from "@/content/services/pages";
import { getService } from "@/content/services/index";
import { SERVICE_FAQ_GROUPS } from "@/content/faqs/index";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { PrimaryCtaLink } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { InteractiveSteps } from "@/components/ui/interactive-steps";
import { PageNav } from "@/components/ui/page-nav";
import { CfoPlans } from "@/components/service/cfo-plans";
import { SmartLink } from "@/components/ui/smart-link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { BeforeAfter } from "@/components/mis/before-after";
import { SAMPLE_MIS_LINK } from "@/content/tools";
import {
  HeroTicks,
  IndiaClosing,
  RelatedServices,
  ServiceFaq,
  ServiceHero,
  ServiceJsonLd,
  TestimonialBand,
} from "@/components/service/service-parts";
import { ToolPrompt } from "@/components/tools/tool-prompt";

export const metadata = pageMetadata("/cfo-services");

const service = getService("cfo-services");
const page = CFO_PAGE;

/** In-page navigation (TD-30): the bands a visitor is most likely to jump between. */
const NAV = [
  { id: "who", label: "Who it's for" },
  { id: "included", label: "What's included" },
  { id: "sample-mis", label: "Sample MIS" },
  { id: "first-90-days", label: "First 90 days" },
  { id: "plans", label: "Engagement options" },
  { id: "compare", label: "Full-time CFO vs Finient" },
  { id: "faq", label: "FAQ" },
];

export default function CfoServicesPage() {
  return (
    <>
      <ServiceHero service={service} aside={<HeroTicks service={service} />} />
      <PageNav items={NAV} label="On this page" action={<PrimaryCtaLink className="min-h-10 px-4 text-sm" />} />

      {/* Who it's for, with the trust block "When you don't need us" (CFO-02, CFO-03). */}
      <Section id="who" labelledBy="who-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeading id="who-heading" title="Who it's for" />
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-x-10 border-t border-navy/15 sm:grid-cols-2">
              {page.whoFor.map((item, i) => (
                <li key={item} className="flex gap-5 border-b border-navy/15 py-6">
                  <span aria-hidden="true" className="numeral pt-0.5 text-lg text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.0625rem] leading-7">{item}</span>
                </li>
              ))}
            </ul>
            <aside aria-labelledby="when-not-heading" className="mt-12 border-l-2 border-gold bg-cream px-7 py-7 sm:px-9">
              <h3 id="when-not-heading" className="font-display text-2xl font-normal tracking-[-0.01em]">
                {page.whenNot.title}
              </h3>
              <p className="mt-3 max-w-2xl text-[1.0625rem] leading-8 text-navy/80">
                <CopyText copy={page.whenNot.body} />
              </p>
              <SmartLink
                href={page.whenNot.link.href}
                className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-2"
              >
                {page.whenNot.link.label} <ArrowRightIcon className="size-4" />
              </SmartLink>
            </aside>
          </div>
        </div>
      </Section>

      {/* What's included (CFO-04): area and what we do, as an editorial definition list. */}
      <Section id="included" tone="cream" labelledBy="included-heading">
        <SectionHeading id="included-heading" title="What's included" />
        <dl className="mt-14 border-t border-navy">
          {page.included.map((row) => (
            <div key={row.label} className="grid gap-3 border-b border-navy/15 py-8 md:grid-cols-12 md:gap-10">
              <dt className="font-display text-[1.75rem] leading-tight tracking-[-0.015em] md:col-span-4">{row.label}</dt>
              <dd className="text-[1.0625rem] leading-8 text-navy/80 md:col-span-8">
                <CopyText copy={row.detail} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Sample MIS (brief p.29: link and before/after on the CFO page). */}
      <Section id="sample-mis" labelledBy="sample-heading">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="sample-heading" title="See a sample MIS" />
          <SmartLink
            hideWhenUnavailable
            href={SAMPLE_MIS_LINK.href}
            className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-2"
          >
            Explore the full sample MIS <ArrowRightIcon className="size-4" />
          </SmartLink>
        </div>
        <div className="mt-12">
          <BeforeAfter />
        </div>
      </Section>

      {/* Your first 90 days (CFO-05): three interactive stages (TD-30). */}
      <Section id="first-90-days" labelledBy="ninety-heading">
        <SectionHeading id="ninety-heading" title="Your first 90 days" />
        <div className="mt-14">
          <InteractiveSteps
            label="Your first 90 days"
            stages={page.firstNinetyDays.map((s) => ({ label: <CopyText copy={s.title} />, body: <CopyText copy={s.body} /> }))}
          />
        </div>
      </Section>

      {/* Engagement options (CFO-06): three plans; fees confirmed by Addendum 2 §5. */}
      <Section id="plans" tone="navy" labelledBy="plans-heading">
        <SectionHeading id="plans-heading" title="Engagement options" className="text-white" />
        <CfoPlans tiers={page.tiers} />
        <p className="mt-8 text-sm text-cream/70">{page.tiers.note}</p>
        <div className="mt-10">
          <PrimaryCtaLink surface="dark" />
        </div>
      </Section>

      {/* Full-time CFO vs Finient (CFO-07). */}
      <Section id="compare" labelledBy="vs-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeading id="vs-heading" title="Full-time CFO vs Finient" />
          </div>
          <DataTable
            caption="Full-time CFO vs Finient"
            columns={["", ...page.vsFullTime.columns]}
            rows={page.vsFullTime.rows.map((r) => [r.label, r.fullTime, r.finient])}
            emphasis={1}
            className="lg:col-span-8"
          />
        </div>
      </Section>

      <TestimonialBand slots={["CFO Services", "CFO Services", "CFO Services", "CFO Services"]} columns={4} />

      <ServiceFaq setId="cfo-services" groups={SERVICE_FAQ_GROUPS["cfo-services"]} tone="cream" />

      <RelatedServices services={[getService("capital-advisory"), getService("compliance"), getService("fundraising")]} />

      <IndiaClosing />
      <ToolPrompt page="cfo-services" />
      <ServiceJsonLd service={service} />
    </>
  );
}
