/**
 * Capital Advisory (/capital-advisory), brief p.12–14; sub-head and figures
 * Addendum 2 §2; no fee wording anywhere (Addendum 2 §5); FAQ Addendum 3
 * groups 3 and 4. Two tabs, as the brief asks: For businesses (default) and
 * For home loans and LAP (CAP-02).
 */
import { CAPITAL_PAGE } from "@/content/services/pages";
import { getService } from "@/content/services/index";
import { SERVICE_FAQ_GROUPS } from "@/content/faqs/index";
import { STATS_FOOTNOTE, formatStat, getStat, type StatId } from "@/content/stats";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText, PendingMark } from "@/components/content/pending";
import { CtaButton } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { NoteBox } from "@/components/ui/note-box";
import { InteractiveSteps } from "@/components/ui/interactive-steps";
import { PageNav } from "@/components/ui/page-nav";
import { PrimaryCtaLink } from "@/components/ui/button";
import { SmartLink } from "@/components/ui/smart-link";
import { Tabs } from "@/components/ui/tabs";
import { CheckIcon } from "@/components/ui/icons";
import {
  IndiaClosing,
  RelatedServices,
  ServiceFaq,
  ServiceHero,
  ServiceJsonLd,
  TestimonialBand,
} from "@/components/service/service-parts";
import { ToolPrompt } from "@/components/tools/tool-prompt";

export const metadata = pageMetadata("/capital-advisory");

const service = getService("capital-advisory");
const page = CAPITAL_PAGE;

/** The loan figures this page uses (stats.ts `usedOn`), with their exact labels. */
const FIGURES: readonly StatId[] = ["years-arranging-loans", "loans-disbursed", "loans-arranged", "lending-partners"];

function Figures() {
  return (
    <div>
      <dl className="grid grid-cols-2 gap-px bg-cream/15">
        {FIGURES.map((id) => {
          const stat = getStat(id);
          return (
            <div key={id} className="bg-ink px-5 py-6 first:pl-0 [&:nth-child(3)]:pl-0">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="whitespace-nowrap text-[2.25rem] font-light leading-none tracking-[-0.03em] tabular-nums text-white">
                {stat.figure.kind === "confirmed" ? formatStat(stat.figure.value) : <PendingMark value={stat.figure} label="Number" />}
              </dd>
              <dd aria-hidden="true" className="mt-3 text-sm leading-5 text-cream/70">
                {stat.label}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-6 text-xs leading-5 text-cream/60">
        <CopyText copy={STATS_FOOTNOTE} />
      </p>
    </div>
  );
}

function BusinessesPanel() {
  const b = page.businesses;
  return (
    <div className="space-y-20">
      <div>
        <p className="max-w-3xl text-lg leading-8 text-navy/75">{page.audience.businesses}</p>
        <h3 className="mt-10 font-display text-[1.875rem] font-normal tracking-[-0.015em] sm:text-4xl">What we arrange</h3>
        <DataTable
          caption="Business loans: what we arrange"
          columns={["Product", "What it's for"]}
          rows={b.products.map((p) => [p.label, p.detail])}
          className="mt-8"
        />
        <div className="mt-10 border-l-2 border-gold bg-cream px-7 py-6 sm:px-9">
          <h4 className="font-semibold">{b.lenderPack.title}</h4>
          <p className="mt-2 max-w-3xl text-[1.0625rem] leading-8 text-navy/80">{b.lenderPack.body}</p>
        </div>
      </div>

      <div>
        <h3 className="font-display text-[1.875rem] font-normal tracking-[-0.015em] sm:text-4xl">How it works</h3>
        <div className="mt-12">
          <InteractiveSteps
            label="How a business loan works with us"
            stages={b.steps.map((s) => ({ label: <CopyText copy={s.title} />, body: <CopyText copy={s.body} /> }))}
          />
        </div>
      </div>

      <div>
        <h3 className="font-display text-[1.875rem] font-normal tracking-[-0.015em] sm:text-4xl">What lenders check</h3>
        <dl className="mt-10 grid gap-px border-y border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
          {b.lendersCheck.map((row) => (
            <div key={row.label} className="bg-white py-7 sm:px-7 sm:[&:nth-child(2n+1)]:pl-0 lg:[&:nth-child(2n+1)]:pl-7 lg:[&:nth-child(3n+1)]:pl-0">
              <dt className="font-semibold">{row.label}</dt>
              <dd className="mt-2 text-[0.9375rem] leading-7 text-navy/75">
                <CopyText copy={row.detail} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function HomeLoansPanel() {
  const h = page.homeLoans;
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <h3 className="font-display text-[1.875rem] font-normal tracking-[-0.015em] sm:text-4xl">Home loans and LAP</h3>
        <p className="mt-4 text-lg leading-8 text-navy/75">{page.audience.homeLoans}</p>
        <p className="mt-6 text-[1.0625rem] leading-8 text-navy/80">
          <CopyText copy={h.body} />
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {h.ctas.map((cta, i) => (
            <CtaButton key={i} cta={cta} />
          ))}
        </div>
      </div>
      <ul className="border-t border-navy/15 lg:col-span-7">
        {h.products.map((p) => (
          <li key={p} className="flex gap-4 border-b border-navy/15 py-6 text-lg leading-7">
            <CheckIcon className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.8} />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CapitalAdvisoryPage() {
  return (
    <>
      <ServiceHero service={service} aside={<Figures />} />
      <PageNav
        items={[
          { id: "loans", label: "Loans we arrange" },
          { id: "testimonials", label: "What clients say" },
          { id: "faq", label: "FAQ" },
        ]}
        label="On this page"
        action={<PrimaryCtaLink className="min-h-10 px-4 text-sm" />}
      />

      <Section id="loans" labelledBy="loans-heading">
        <SectionHeading id="loans-heading" title="Business loans, home loans and LAP" className="sr-only" />
        <Tabs
          groupId="loans"
          label="Loan types"
          tabs={[
            { id: "businesses", label: "For businesses", content: <BusinessesPanel /> },
            { id: "home-loans", label: "For home loans and LAP", content: <HomeLoansPanel /> },
          ]}
        />
      </Section>

      {/* Loan disclosure (CAP-08): shown on this page and in the footer. */}
      <Section tone="cream" className="!py-14" labelledBy="disclosure-heading">
        <h2 id="disclosure-heading" className="sr-only">
          Loan disclosure
        </h2>
        <NoteBox tone="disclaimer" body={page.disclosure.body} className="bg-white" />
        <SmartLink
          href={page.disclosure.link.href}
          hideWhenUnavailable
          className="mt-5 inline-flex min-h-11 items-center font-medium underline decoration-gold underline-offset-[6px]"
        >
          {page.disclosure.link.label}
        </SmartLink>
      </Section>

      <TestimonialBand slots={["Capital Advisory", "Capital Advisory", "Capital Advisory"]} columns={3} />

      <ServiceFaq setId="capital-advisory" groups={SERVICE_FAQ_GROUPS["capital-advisory"]} tone="cream" />

      <RelatedServices services={[getService("cfo-services"), getService("compliance"), getService("ipo-readiness")]} />

      <IndiaClosing />
      <ToolPrompt page="capital-advisory" />
      <ServiceJsonLd service={service} />
    </>
  );
}
