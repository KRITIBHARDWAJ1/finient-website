/**
 * US Tax Preparation (/us-tax-outsourcing), brief p.19–21. A different buyer (US CPA
 * firms, Enrolled Agents and accounting firms), so its own structure: trust
 * strip · who it's for · returns we prepare · seat pricing (USD) · how it
 * works · software · security and IRS rules · FAQ (the brief's own) · closing.
 * No testimonials here for now (Addendum 2 §6); no NRI block unless Finient
 * asks for one (A7, default no).
 */
import { US_TAX_PAGE } from "@/content/services/pages";
import { getService } from "@/content/services/index";
import { SERVICE_FAQ_GROUPS } from "@/content/faqs/index";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { CtaButton } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { InteractiveSteps } from "@/components/ui/interactive-steps";
import { PageNav } from "@/components/ui/page-nav";
import { CheckIcon } from "@/components/ui/icons";
import { ServiceClosing, ServiceFaq, ServiceHero, ServiceJsonLd } from "@/components/service/service-parts";

export const metadata = pageMetadata("/us-tax-outsourcing");

const service = getService("us-tax-outsourcing");
const page = US_TAX_PAGE;

function TrustStrip() {
  return (
    <ul className="divide-y divide-cream/12 border-y border-cream/12">
      {page.trust.map((item, i) => (
        <li key={i} className="flex gap-4 py-5 text-lg leading-7 text-cream/90">
          <CheckIcon className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.8} />
          <span>
            <CopyText copy={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function UsTaxPage() {
  const [enquiry] = service.hero.ctas;
  return (
    <>
      <ServiceHero service={service} aside={<TrustStrip />} />
      <PageNav
        items={[
          { id: "who", label: "Who it's for" },
          { id: "returns", label: "Returns we prepare" },
          { id: "seat-pricing", label: "Seat pricing" },
          { id: "how", label: "How it works" },
          { id: "security", label: "Security and IRS rules" },
          { id: "faq", label: "FAQ" },
        ]}
        label="On this page"
        action={<CtaButton cta={enquiry} className="min-h-10 px-4 text-sm" />}
      />

      {/* Who it's for (US-04). */}
      <Section id="who" labelledBy="who-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeading id="who-heading" title="Who it's for" />
          </div>
          <p className="font-display text-[1.75rem] leading-snug tracking-[-0.01em] lg:col-span-8 sm:text-[2.125rem]">{page.whoFor}</p>
        </div>
      </Section>

      {/* Returns we prepare (US-05). */}
      <Section id="returns" tone="cream" labelledBy="returns-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeading id="returns-heading" title="Returns we prepare" />
          </div>
          <DataTable
            caption="Returns we prepare, by category"
            columns={["Category", "Forms"]}
            rows={page.forms.map((f) => [f.category, f.forms])}
            className="lg:col-span-8"
          />
        </div>
      </Section>

      {/* Seat pricing (US-06): "See seat pricing" in the hero jumps here. */}
      <Section labelledBy="seat-pricing-heading" id="seat-pricing">
        <SectionHeading id="seat-pricing-heading" title="Seat pricing" />
        <ul className="mt-14 grid gap-px border-y border-navy/15 bg-navy/15 lg:grid-cols-3">
          {page.seats.map((seat) => (
            <li key={seat.seat} className="flex flex-col bg-white py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <h3 className="font-display text-[1.875rem] font-normal tracking-[-0.015em]">{seat.seat}</h3>
              <p className="mt-4 text-3xl font-light tabular-nums tracking-[-0.02em]">
                <CopyText copy={seat.price} />
              </p>
              <p className="mt-6 border-t border-navy/10 pt-5 text-[0.9375rem] leading-7 text-navy/75">{seat.role}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem] text-navy/80">
          {page.seatNotes.map((note, i) => (
            <li key={i} className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-4 bg-gold" />
              <CopyText copy={note} />
            </li>
          ))}
        </ul>
      </Section>

      {/* How it works (US-07). */}
      <Section id="how" tone="cream" labelledBy="how-heading">
        <SectionHeading id="how-heading" title="How it works" />
        <div className="mt-14">
          <InteractiveSteps
            label="How it works"
            stages={page.steps.map((s) => ({ label: <CopyText copy={s.title} />, body: <CopyText copy={s.body} /> }))}
          />
        </div>
      </Section>

      {/* Software we work in (US-08). */}
      <Section labelledBy="software-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeading id="software-heading" title="Software we work in" />
          </div>
          <dl className="border-t border-navy/15 lg:col-span-8">
            {page.software.map((row) => (
              <div key={row.label} className="grid gap-2 border-b border-navy/15 py-6 sm:grid-cols-3 sm:gap-8">
                <dt className="font-semibold">{row.label}</dt>
                <dd className="leading-7 text-navy/80 sm:col-span-2">
                  <CopyText copy={row.tools} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Security and IRS rules (US-09): "US buyers will look for this block". */}
      <Section id="security" tone="navy" labelledBy="security-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeading id="security-heading" title="Security and IRS rules" className="text-white" />
          </div>
          <ul className="divide-y divide-cream/12 border-y border-cream/12 lg:col-span-8">
            {page.security.map((item, i) => (
              <li key={i} className="flex gap-4 py-6 text-[1.0625rem] leading-8 text-cream/85">
                <CheckIcon className="mt-1.5 size-5 shrink-0 text-gold" strokeWidth={1.8} />
                <span>
                  <CopyText copy={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ServiceFaq setId="us-tax-outsourcing" groups={SERVICE_FAQ_GROUPS["us-tax-outsourcing"]} tone="cream" />

      <ServiceClosing heading={service.hero.h1} action={<CtaButton cta={enquiry} surface="dark" />} />
      <ServiceJsonLd service={service} />
    </>
  );
}
