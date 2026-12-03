/**
 * Equity Fundraising Support (/fundraising), brief p.18; FAQ Addendum 3 group 7
 * (Q39, investor introductions, stays hidden until Finient chooses its answer,
 * A6). Bands: hero · what's included · how it works · FAQ · related · closing.
 */
import { FUNDRAISING_PAGE } from "@/content/services/pages";
import { getService } from "@/content/services/index";
import { SERVICE_FAQ_GROUPS } from "@/content/faqs/index";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { PrimaryCtaLink } from "@/components/ui/button";
import { PageNav } from "@/components/ui/page-nav";
import { IndiaClosing, RelatedServices, ServiceFaq, ServiceHero, ServiceJsonLd } from "@/components/service/service-parts";

export const metadata = pageMetadata("/fundraising");

const service = getService("fundraising");
const page = FUNDRAISING_PAGE;

function WhoFor() {
  return (
    <div className="border-l border-gold/50 pl-8">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold">Who it&apos;s for</p>
      <p className="mt-5 font-display text-2xl leading-snug text-white sm:text-[1.75rem]">{page.whoFor}</p>
    </div>
  );
}

export default function FundraisingPage() {
  return (
    <>
      <ServiceHero service={service} aside={<WhoFor />} />
      <PageNav
        items={[
          { id: "included", label: "What's included" },
          { id: "how", label: "How it works" },
          { id: "faq", label: "FAQ" },
        ]}
        label="On this page"
        action={<PrimaryCtaLink className="min-h-10 px-4 text-sm" />}
      />

      {/* What's included (FUN-02): a numbered index in two columns. */}
      <Section id="included" labelledBy="included-heading">
        <SectionHeading id="included-heading" title="What's included" />
        <ol className="mt-14 grid gap-x-12 border-t border-navy md:grid-cols-2">
          {page.included.map((item, i) => (
            <li key={item} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-navy/15 py-7 sm:grid-cols-[4rem_1fr]">
              <span aria-hidden="true" className="numeral pt-0.5 text-2xl leading-none text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[1.0625rem] leading-8">{item}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* How it works: the brief's four stages, on one line. */}
      <Section id="how" tone="cream" labelledBy="how-heading">
        <SectionHeading id="how-heading" title="How it works" />
        <ol className="mt-14 grid gap-px bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
          {page.steps.map((step, i) => (
            <li key={step} className="flex min-h-40 flex-col justify-between bg-cream py-7 sm:px-7 lg:first:pl-0">
              <span aria-hidden="true" className="numeral text-5xl leading-none text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-8 font-display text-2xl leading-snug tracking-[-0.01em]">{step}</span>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <PrimaryCtaLink />
        </div>
      </Section>

      <ServiceFaq setId="fundraising" groups={SERVICE_FAQ_GROUPS.fundraising} />

      <RelatedServices services={[getService("cfo-services"), getService("ipo-readiness"), getService("capital-advisory")]} />

      <IndiaClosing />
      <ServiceJsonLd service={service} />
    </>
  );
}
