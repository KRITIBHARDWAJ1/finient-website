/**
 * Homepage bands 3–7 and 9–14, in the order HOME_BANDS gives them. Content
 * comes from src/content/; these components only lay it out.
 *
 * One visual idea runs through them: the logo's rounded bars. They mark list
 * items, show which service row is open, fill as "How we start" progresses and
 * light up the "Sound familiar?" meter. Motion only answers the visitor
 * (ticking, opening a row) or carries information (bars filling in view).
 */
import { Suspense, type CSSProperties, type ReactNode } from "react";
import type { HomeBand } from "@/content/home";
import type { Person } from "@/content/types/people";
import type { Service } from "@/content/types/services";
import type { FaqSet } from "@/content/types/faq";
import { INDUSTRIES_PAGE, type HomepageSector } from "@/content/industries";
import { isLive } from "@/content/navigation";
import { visibleFaqItems } from "@/lib/content/faq";
import { ENQUIRY_DELIVERY } from "@/lib/lead/enquiry";
import { assertNotPendingAtLaunch } from "@/lib/launch";
import { faqPageJsonLd } from "@/lib/seo/json-ld";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CopyText } from "@/components/content/pending";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { BeforeAfter } from "@/components/mis/before-after";
import { JsonLd } from "@/components/seo/json-ld";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { FaqAnswer } from "@/components/ui/faq-accordion";
import { SmartLink } from "@/components/ui/smart-link";
import { BarLink } from "./bar-link";
import { DrawOnView } from "./draw-on-view";
import { Illustration } from "./illustration";
import { PainChecklist } from "./pain-checklist";

type Band<T extends HomeBand["type"]> = Extract<HomeBand, { type: T }>;

/** Bands that continue the one before on the same ground drop their top padding. */
const CONTINUES = "pt-0 sm:pt-0 lg:pt-0";

function BandHeading({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`text-[clamp(2.125rem,4.1vw,3.75rem)] leading-[1.02] [font-stretch:125%] ${className}`}>
      {children}
    </h2>
  );
}

/** Round toggle for disclosure rows: a plus that turns into a minus when its row is open. */
function PlusMinus({ className = "" }: { className?: string }) {
  const stroke = "absolute left-1/2 top-1/2 h-[2.5px] w-4 -translate-1/2 rounded-full bg-current transition-transform duration-300";
  return (
    <span aria-hidden="true" className={`relative size-12 shrink-0 rounded-full transition-colors duration-200 ${className}`}>
      <span className={stroke} />
      <span className={`${stroke} rotate-90 group-open:rotate-0`} />
    </span>
  );
}

/** Two-digit ledger numbering for list rows: 01, 02, … */
const ledgerNumber = (i: number) => String(i + 1).padStart(2, "0");

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

/** Band 3: "Sound familiar?" as a checklist with the logo-bar meter. */
export function PainCards({ band }: { band: Band<"painCards"> }) {
  return (
    <Section tone="cream" labelledBy="pain-heading">
      <PainChecklist
        heading={<BandHeading id="pain-heading">{band.heading}</BandHeading>}
        labelledBy="pain-heading"
        items={band.cards}
        closingLine={band.closingLine}
        action={<CtaButton cta={band.cta} className="shrink-0" />}
      />
    </Section>
  );
}

/**
 * Band 4: "What we do". One row per service; opening a row (one at a time)
 * stretches its bar and turns it gold, and shows the four ticks and the link
 * to the service page. Native <details>, so it works without JavaScript.
 */
export function ServiceIndex({ band, services }: { band: Band<"services">; services: readonly Service[] }) {
  const columns = "lg:grid-cols-[5fr_2fr_5fr_3rem]";
  return (
    <Section labelledBy="services-heading">
      <BandHeading id="services-heading">{band.title}</BandHeading>
      <div className="mt-12">
        {services.map((service, i) => (
          <details key={service.slug} name="services" open={i === 0} className="group border-t-2 border-navy last:border-b-2">
            <summary
              className={`grid cursor-pointer list-none grid-cols-[1fr_3rem] items-center gap-x-6 gap-y-3 py-6 lg:py-7 [&::-webkit-details-marker]:hidden ${columns}`}
            >
              <span className="flex items-baseline gap-4 text-[clamp(1.4375rem,2.1vw,1.875rem)] font-semibold leading-tight [font-stretch:112%]">
                <span aria-hidden="true" className="w-[2.25ch] shrink-0 text-[0.7em] font-bold tabular-nums text-graphite">
                  {ledgerNumber(i)}
                </span>
                {service.card.title}
              </span>
              <span aria-hidden="true" className="row-start-2 lg:col-start-2 lg:row-start-1">
                <span className="capsule h-2.5 w-full scale-x-[0.3] bg-ash transition-[transform,background-color] duration-500 group-hover:scale-x-[0.6] group-open:scale-x-100 group-open:bg-gold motion-reduce:transition-none" />
              </span>
              <span className="row-start-3 text-[1.0625rem] text-graphite lg:col-start-3 lg:row-start-1 lg:text-lg">
                {service.card.oneLine}
              </span>
              <PlusMinus className="col-start-2 row-span-3 row-start-1 bg-cream group-open:bg-navy group-open:text-white lg:col-start-4 lg:row-span-1" />
            </summary>
            <div className={`disclosure-panel pb-8 lg:grid lg:gap-x-6 ${columns}`}>
              <ul className="grid gap-2.5 text-[1.0625rem] lg:col-start-3 lg:text-lg">
                {service.card.ticks.map((tick) => (
                  <li key={tick} className="flex items-center gap-3">
                    <span aria-hidden="true" className="capsule h-2 w-[1.125rem] shrink-0 bg-navy" />
                    {tick}
                  </li>
                ))}
              </ul>
              <BarLink href={service.href} className="mt-4 lg:col-start-3">
                {band.linkLabel} {service.card.title}
              </BarLink>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}

/** Band 5: why one firm. The comparison, with the Finient column picked out, then the before-and-after slider. */
export function WhyOneFirm({ band }: { band: Band<"whyOneFirm"> }) {
  const [typical, withFinient] = band.comparison.columns;
  return (
    <Section tone="navy" labelledBy="why-heading">
      <BandHeading id="why-heading" className="max-w-[21em] text-[clamp(2rem,3.5vw,3.25rem)] text-white">
        {band.heading}
      </BandHeading>
      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <p className="text-lg leading-relaxed text-white/80">{band.body}</p>
          <CtaButton cta={band.cta} surface="dark" className="mt-8" />
        </div>
        <table className="w-full border-collapse text-left text-[1.0625rem] leading-snug lg:col-span-7 lg:col-start-6">
          <caption className="sr-only">{band.title}</caption>
          <thead className="max-md:sr-only">
            <tr className="text-[0.9375rem] font-semibold">
              <td />
              <th scope="col" className="pb-4 pr-5 text-white/75">
                {typical}
              </th>
              <th scope="col" className="pb-4 pl-4 text-gold">
                {withFinient}
              </th>
            </tr>
          </thead>
          <tbody>
            {band.comparison.rows.map((row) => (
              <tr key={row.topic} className="border-t border-white/15 max-md:grid max-md:gap-2 max-md:py-5">
                <th scope="row" className="py-4 pr-5 align-top font-semibold max-md:py-0">
                  {row.topic}
                </th>
                <td className="py-4 pr-5 align-top text-white/70 max-md:py-0">
                  <span aria-hidden="true" className="font-semibold text-white/75 md:hidden">
                    {typical}:{" "}
                  </span>
                  {row.typical}
                </td>
                <td className="align-top md:py-2">
                  <span className="block rounded-2xl bg-white/8 px-4 py-2">
                    <CopyText copy={row.withFinient} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-20 rounded-[1.75rem] bg-white p-5 text-navy sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h3 className="text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold leading-tight [font-stretch:118%]">{band.beforeAfter.heading}</h3>
          <BarLink href={band.beforeAfter.link.href}>{band.beforeAfter.link.label}</BarLink>
        </div>
        <div className="mt-6">
          <BeforeAfter />
        </div>
      </div>
    </Section>
  );
}

/**
 * Band 6: "How we start". Four steps on one ledger rule, each with a large
 * numeral and a bar a quarter longer than the last; the bars fill as the band
 * scrolls into view.
 */
export function HowWeStart({ band }: { band: Band<"howWeStart"> }) {
  return (
    <Section labelledBy="start-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-6">
        <BandHeading id="start-heading" className="lg:col-span-5">
          {band.title}
        </BandHeading>
        <Illustration id="deskReview" sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[4/3] sm:aspect-[16/9] lg:col-span-7" />
      </div>
      <DrawOnView className="mt-14 lg:mt-20">
        <ol className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:border-t-2 lg:border-navy">
          {band.steps.map((step, i) => {
            const last = i === band.steps.length - 1;
            return (
              <li key={i} className="border-t-2 border-navy pt-6 lg:border-t-0 lg:pt-8">
                <p className="text-[clamp(4.5rem,7vw,6.5rem)] font-bold leading-[0.8] tracking-[-0.05em] [font-stretch:125%]">
                  <span className="sr-only">{band.stepLabel} </span>
                  {i + 1}
                </p>
                {/* Progress through the four steps: the track is all four steps, the bar how far this one takes you. */}
                <span aria-hidden="true" className="mt-6 block h-3.5 rounded-full bg-ash/45">
                  <span
                    className={`draw-bar capsule h-full ${last ? "bg-gold" : "bg-navy"}`}
                    style={{ width: `${((i + 1) / band.steps.length) * 100}%`, "--draw-index": i } as CSSProperties}
                  />
                </span>
                <h3 className="mt-6 text-[clamp(1.375rem,1.9vw,1.75rem)] font-semibold leading-tight [font-stretch:112%]">
                  <CopyText copy={step.title} />
                </h3>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-graphite">
                  <CopyText copy={step.body} />
                </p>
              </li>
            );
          })}
        </ol>
      </DrawOnView>
      <CtaButton cta={band.cta} className="mt-14 w-full sm:w-auto" />
    </Section>
  );
}

/**
 * Band 7: what lands in your inbox every month, set as the monthly pack itself:
 * a numbered sheet on a small stack of earlier months, with the gated sample.
 */
export function MonthlyInbox({ band }: { band: Band<"monthlyInbox"> }) {
  return (
    <Section tone="cream" labelledBy="inbox-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-6">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <BandHeading id="inbox-heading" className="max-w-[11em]">
            {band.title}
          </BandHeading>
          <CtaButton cta={band.cta} className="w-full sm:w-auto sm:self-start" />
        </div>
        <div className="relative lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-start">
          {/* Earlier months, stacked behind this one. */}
          <span aria-hidden="true" className="absolute inset-0 hidden translate-x-3 translate-y-3 rotate-[1.5deg] rounded-[1.75rem] bg-white/50 sm:block" />
          <span aria-hidden="true" className="absolute inset-0 hidden translate-x-1.5 translate-y-1.5 rotate-[0.75deg] rounded-[1.75rem] bg-white/75 sm:block" />
          <div className="relative rounded-[1.75rem] bg-white px-6 py-4 shadow-[0_30px_60px_-45px_rgba(13,24,32,0.5)] sm:px-10 sm:py-6">
            <ol>
              {band.items.map((item, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[2.75rem_1fr] items-baseline gap-4 border-b border-navy/10 py-5 text-lg leading-snug last:border-b-0 sm:grid-cols-[4rem_1fr] sm:text-xl"
                >
                  <span aria-hidden="true" className={`text-2xl font-bold tabular-nums [font-stretch:125%] sm:text-3xl ${i === 0 ? "text-gold-deep" : "text-navy"}`}>
                    {ledgerNumber(i)}
                  </span>
                  <span>
                    <CopyText copy={item} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <Illustration
          id="teamReport"
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="aspect-[4/3] lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end"
        />
      </div>
    </Section>
  );
}

/**
 * Band 9: testimonials. Grey placeholder blocks only (Addendum 2 §6) until
 * Finient confirms each client's written approval: no quotes, names, ratings
 * or status text, just the service tag. The grey lines are decorative.
 */
export function TestimonialSlots({ band }: { band: Band<"testimonials"> }) {
  const line = "block h-3.5 rounded-full bg-ash/50";
  return (
    <Section tone="cream" labelledBy="testimonials-heading" className={CONTINUES}>
      <BandHeading id="testimonials-heading">{band.title}</BandHeading>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {band.slots.map((slot, i) => (
          <li key={i} data-pending="B9" className="flex flex-col rounded-[1.75rem] bg-white p-7 sm:p-8">
            <p className="self-start rounded-full bg-cream px-4 py-2.5 text-[0.9375rem] font-semibold">{slot.service}</p>
            <span aria-hidden="true" className="mt-8 text-[5rem] font-bold leading-[0.6] text-ash [font-stretch:125%]">
              &ldquo;
            </span>
            <div aria-hidden="true" className="mt-6 grid gap-3">
              <span className={line} />
              <span className={`${line} w-[86%]`} />
              <span className={`${line} w-[58%]`} />
            </div>
            <div aria-hidden="true" className="mt-auto flex items-center gap-3 pt-10">
              <span className="size-11 rounded-full bg-ash/50" />
              <span className={`${line} h-3 w-2/5`} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Band 10: the six free tools, each opening its own page. */
export function ToolTiles({ band }: { band: Band<"tools"> }) {
  return (
    <Section labelledBy="tools-heading">
      <BandHeading id="tools-heading">{band.title}</BandHeading>
      <ul className="mt-12 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
        {band.tiles.filter(isLive).map((tool) => (
          <li key={tool.href}>
            <SmartLink
              href={tool.href}
              className="group flex min-h-[4.5rem] items-center justify-between gap-5 rounded-full bg-cream px-7 text-xl font-semibold leading-tight transition-colors [font-stretch:110%] hover:bg-navy hover:text-white lg:min-h-[5.5rem] lg:text-2xl"
              unavailableClassName="hover:bg-cream hover:text-navy"
            >
              {tool.label}
              <span
                aria-hidden="true"
                className="capsule h-2.5 w-10 shrink-0 bg-navy transition-[transform,background-color] duration-300 group-hover:scale-x-150 group-hover:bg-gold"
              />
            </SmartLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/**
 * Band 11: the client's five sectors as a typographic index. Where the
 * Industries page has a "What we watch" line for the sector it is shown word
 * for word and the row opens that sector; the others show their name only and
 * open the Industries page.
 */
export function IndustryChips({ band, sectors }: { band: Band<"industries">; sectors: readonly HomepageSector[] }) {
  return (
    <Section labelledBy="industries-heading" className={CONTINUES}>
      <BandHeading id="industries-heading">{band.title}</BandHeading>
      <Illustration id="factoryOffice" sizes="(min-width: 1280px) 1216px, 100vw" className="mt-12 aspect-[4/3] sm:aspect-[21/9]" />
      <ul className="mt-12 border-b-2 border-navy">
        {sectors.map((sector) => (
          <li key={sector.name} className="border-t-2 border-navy">
            <SmartLink
              href={sector.slug ? `/industries#${sector.slug}` : "/industries"}
              className="group grid items-center gap-x-6 gap-y-2 py-6 lg:grid-cols-[6fr_5fr_3.5rem] lg:py-7"
            >
              <span className="text-[clamp(2rem,4.4vw,4rem)] font-bold leading-none tracking-[-0.035em] transition-transform duration-300 [font-stretch:125%] group-hover:translate-x-2 motion-reduce:transition-none">
                {sector.name}
              </span>
              {sector.watch ? (
                <span className="text-[1.0625rem] leading-snug text-graphite lg:text-lg">
                  <span className="sr-only">{INDUSTRIES_PAGE.columns[1]}: </span>
                  {sector.watch}
                </span>
              ) : (
                <span className="max-lg:hidden" />
              )}
              <span
                aria-hidden="true"
                className="capsule hidden h-3 w-full origin-right scale-x-50 bg-navy transition-[transform,background-color] duration-300 group-hover:scale-x-100 group-hover:bg-gold lg:block"
              />
            </SmartLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/**
 * Band 12: the two partners (Addendum 2 §3). Photos are pending, so monogram
 * initials stand in, never a stock photo; the monogram is decorative.
 */
export function PartnerCards({ band, partners }: { band: Band<"people">; partners: readonly Person[] }) {
  return (
    <Section tone="cream" labelledBy="people-heading">
      <BandHeading id="people-heading">{band.title}</BandHeading>
      <ul className="mt-12 grid gap-4 lg:grid-cols-2">
        {partners.map((person) => (
          <li key={person.id} className="grid gap-6 rounded-[1.75rem] bg-white p-6 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:p-8">
            <div
              aria-hidden="true"
              data-pending={person.photo.kind === "pending" ? person.photo.id : undefined}
              className="flex aspect-[4/5] w-28 items-center justify-center rounded-[1.25rem] bg-navy text-5xl font-bold text-gold [font-stretch:125%] sm:w-full sm:text-6xl"
            >
              {initials(typeof person.name === "string" ? person.name : "")}
            </div>
            <div>
              <h3 className="text-[clamp(1.75rem,2.4vw,2.25rem)] font-bold leading-tight tracking-[-0.025em] [font-stretch:120%]">
                {person.credential ? `${person.credential} ` : ""}
                <CopyText copy={person.name} />
              </h3>
              <p className="mt-2 text-base leading-snug text-graphite">
                <CopyText copy={person.role} />
              </p>
              {person.homeLine.kind === "confirmed" ? (
                <p className="mt-5 text-xl font-medium leading-snug">{person.homeLine.value}</p>
              ) : null}
              {person.tags.kind === "confirmed" ? (
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {person.tags.value.map((tag) => (
                    <li key={tag} className="rounded-full bg-cream px-3 py-1.5 text-[0.9375rem]">
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      <BarLink href={band.link.href} className="mt-8">
        {band.link.label}
      </BarLink>
    </Section>
  );
}

/**
 * Band 13: homepage FAQ, one question open at a time. Each question keeps its
 * own anchor (Addendum 3), e.g. /#cfo-cost, and the band emits FAQPage data
 * for approved answers only.
 */
export function FaqBand({ band, set }: { band: Band<"faq">; set: FaqSet }) {
  const structuredData = faqPageJsonLd(set);
  return (
    <Section labelledBy="faq-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
        <BandHeading id="faq-heading" className="lg:col-span-4">
          {band.heading}
        </BandHeading>
        <div className="grid gap-2.5 lg:col-span-8 lg:row-span-2">
          {visibleFaqItems(set).map((item) => (
            <details
              key={item.id}
              id={item.id}
              name="home-faq"
              className="group scroll-mt-6 rounded-[1.75rem] bg-cream transition-colors duration-200 open:bg-navy open:text-white"
            >
              <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-5 py-3 pl-6 pr-3 text-lg font-semibold leading-snug group-open:focus-visible:outline-gold sm:pl-7 [&::-webkit-details-marker]:hidden">
                {item.question}
                <PlusMinus className="bg-white group-open:bg-gold group-open:text-navy" />
              </summary>
              <div className="disclosure-panel max-w-2xl px-6 pb-7 text-[1.0625rem] leading-relaxed text-white/80 sm:px-7">
                <FaqAnswer item={item} />
              </div>
            </details>
          ))}
        </div>
        <div className="lg:col-span-4 lg:self-end">
          <p className="text-lg text-graphite">{band.followUp}</p>
          <PrimaryCtaLink className="mt-4" />
        </div>
      </div>
      {structuredData ? <JsonLd data={structuredData} /> : null}
    </Section>
  );
}

/** Band 14: closing band with the enquiry form. The form can't go live until its delivery is connected. */
export function ClosingBand({ band }: { band: Band<"closing"> }) {
  assertNotPendingAtLaunch(ENQUIRY_DELIVERY.id);
  return (
    <section aria-labelledby="closing-heading" className="surface-dark bg-navy py-20 text-white sm:py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <BandHeading id="closing-heading" className="text-[clamp(2rem,3.5vw,3.25rem)]">
            {band.heading}
          </BandHeading>
          <p className="mt-6 text-lg leading-relaxed text-white/75">{band.smallPrint}</p>
        </div>
        <div className="rounded-[1.75rem] bg-white p-6 text-navy sm:p-10 lg:col-span-7">
          <Suspense fallback={null}>
            <EnquiryForm submitLabel={band.buttonLabel} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
