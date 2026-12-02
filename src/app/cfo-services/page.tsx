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
import { StepList } from "@/components/ui/step-list";
import { SmartLink } from "@/components/ui/smart-link";
import { ArrowRightIcon } from "@/components/ui/icons";
import {
  HeroTicks,
  IndiaClosing,
  RelatedServices,
  ServiceFaq,
  ServiceHero,
  ServiceJsonLd,
  TestimonialBand,
} from "@/components/service/service-parts";

export const metadata = pageMetadata("/cfo-services");

const service = getService("cfo-services");
const page = CFO_PAGE;

export default function CfoServicesPage() {
  return (
    <>
      <ServiceHero service={service} aside={<HeroTicks service={service} />} />

      {/* Who it's for, with the trust block "When you don't need us" (CFO-02, CFO-03). */}
      <Section labelledBy="who-heading">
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
      <Section tone="cream" labelledBy="included-heading">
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

      {/* Your first 90 days (CFO-05). */}
      <Section labelledBy="ninety-heading">
        <SectionHeading id="ninety-heading" title="Your first 90 days" />
        <StepList steps={page.firstNinetyDays} className="mt-16" />
      </Section>

      {/* Engagement options (CFO-06): three plans; fees confirmed by Addendum 2 §5. */}
      <Section tone="navy" labelledBy="plans-heading">
        <SectionHeading id="plans-heading" title="Engagement options" className="text-white" />
        <TierTable />
        <p className="mt-8 text-sm text-cream/70">{page.tiers.note}</p>
        <div className="mt-10">
          <PrimaryCtaLink surface="dark" />
        </div>
      </Section>

      {/* Full-time CFO vs Finient (CFO-07). */}
      <Section labelledBy="vs-heading">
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
      <ServiceJsonLd service={service} />
    </>
  );
}

/**
 * The three plans. Wide screens: a real table with the "most chosen" plan
 * marked by a gold rule and label. Phones: one block per plan, every value
 * labelled, so nothing scrolls sideways (GEN-07).
 */
function TierTable() {
  const { columns, rows, recommended, recommendedLabel } = page.tiers;
  return (
    <>
      <table className="mt-14 hidden w-full border-collapse text-left text-[0.9375rem] lg:table">
        <caption className="sr-only">Engagement options: Essential, Growth and Strategic plans</caption>
        <thead>
          <tr className="border-b border-cream/20">
            <td className="w-1/4 py-5" />
            {columns.map((plan, i) => (
              <th key={plan} scope="col" className="relative w-1/4 px-6 py-5 align-bottom">
                {i === recommended ? (
                  <>
                    <span className="absolute inset-x-6 -bottom-px h-0.5 bg-gold" aria-hidden="true" />
                    <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold">{recommendedLabel}</span>
                  </>
                ) : null}
                <span className="mt-1 block font-display text-[1.875rem] font-normal tracking-[-0.015em] text-white">{plan}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-cream/10 align-top">
              <th scope="row" className="py-5 pr-6 text-xs font-semibold uppercase tracking-[0.14em] text-cream/60">
                {row.label}
              </th>
              {row.values.map((value, i) => (
                <td
                  key={i}
                  className={`px-6 py-5 leading-7 ${i === recommended ? "bg-cream/[0.04] text-white" : "text-cream/80"} ${
                    row.label === "Fee" ? "font-medium text-white" : ""
                  }`}
                >
                  <CopyText copy={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-12 grid gap-6 lg:hidden">
        {columns.map((plan, p) => (
          <section
            key={plan}
            aria-label={`${plan} plan`}
            className={`border px-6 py-7 ${p === recommended ? "border-gold" : "border-cream/15"}`}
          >
            {p === recommended ? (
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold">{recommendedLabel}</p>
            ) : null}
            <h3 className="mt-1 font-display text-[1.875rem] font-normal tracking-[-0.015em] text-white">{plan}</h3>
            <dl className="mt-5 space-y-4 text-[0.9375rem]">
              {rows.map((row) => (
                <div key={row.label} className="border-t border-cream/10 pt-4">
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-cream/60">{row.label}</dt>
                  <dd className="mt-1 leading-6 text-cream/90">
                    <CopyText copy={row.values[p]} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}
