/**
 * Homepage bands 3–7 and 9–14 (brief p.5–9, Addenda 2–3).
 * Server components on the design system; content from src/content/.
 *
 * Art direction (TD-27): each band has its own editorial layout rather than
 * the same heading-plus-card grid: split layouts with a sticky heading,
 * numbered indexes, a timeline, a hairline grid, large serif type. Tones
 * alternate white, cream and navy so bands read as distinct chapters.
 */
import { SmartLink } from "@/components/ui/smart-link";
import { isRouteLive } from "@/lib/routes";
import type { HomeBand } from "@/content/home";
import type { Person } from "@/content/types/people";
import type { Service } from "@/content/types/services";
import type { FaqSet } from "@/content/types/faq";
import { SAMPLE_MIS_LINK, TOOLS_INDEX_HREF } from "@/content/tools";
import type { HomepageSector } from "@/content/industries";
import { BeforeAfter } from "@/components/mis/before-after";
import { isLive } from "@/content/navigation";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { StepList } from "@/components/ui/step-list";
import { TestimonialPlaceholders } from "@/components/ui/testimonial-placeholders";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";

type Band<T extends HomeBand["type"]> = Extract<HomeBand, { type: T }>;

const pad = (n: number) => String(n).padStart(2, "0");

/** Band 3: "Sound familiar?" (HOME-06). Sticky heading beside a numbered list. */
export function PainCards({ band }: { band: Band<"painCards"> }) {
  return (
    <Section tone="cream" labelledBy="pain-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-12">
            <SectionHeading id="pain-heading" title={band.heading} />
            <p className="mt-8 max-w-sm font-display text-2xl leading-snug tracking-[-0.01em] text-navy/80">{band.closingLine}</p>
            <div className="mt-8">
              <CtaButton cta={band.cta} />
            </div>
          </div>
        </div>
        <ol className="border-t border-navy/15 lg:col-span-7">
          {band.cards.map((card, i) => (
            <li key={card} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-navy/15 py-7 sm:grid-cols-[4.5rem_1fr]">
              <span aria-hidden="true" className="numeral pt-0.5 text-2xl leading-none text-gold sm:text-3xl">
                {pad(i + 1)}
              </span>
              <p className="text-lg leading-8 text-navy sm:text-xl sm:leading-8">{card}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/**
 * Band 4: "What we do" (HOME-07) as an editorial index: one row per service
 * with its number, title, one line and four ticks. A row becomes a stretched
 * link once the service page exists (TD-24).
 */
export function ServiceIndex({ band, services }: { band: Band<"services">; services: readonly Service[] }) {
  return (
    <Section labelledBy="services-heading">
      <SectionHeading id="services-heading" title={band.title} />
      <ol className="mt-14 border-t border-navy">
        {services.map((service, i) => {
          const live = isRouteLive(service.href);
          return (
            <li
              key={service.slug}
              className={`group relative grid gap-x-8 gap-y-4 border-b border-navy/15 py-9 lg:grid-cols-12 ${
                live ? "transition-colors hover:bg-cream focus-within:bg-cream" : ""
              }`}
            >
              <span aria-hidden="true" className="numeral text-sm leading-none text-gold lg:col-span-1 lg:pt-2.5">
                {pad(i + 1)}
              </span>
              <div className="lg:col-span-5">
                <h3 className="font-display text-[1.875rem] font-normal leading-tight tracking-[-0.015em] sm:text-[2.125rem]">
                  <SmartLink
                    href={service.href}
                    className="rounded-xs after:absolute after:inset-0 after:content-['']"
                    unavailableClassName="after:hidden"
                  >
                    {service.card.title}
                  </SmartLink>
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-7 text-navy/70">{service.card.oneLine}</p>
              </div>
              <ul className="grid gap-x-8 gap-y-2 text-[0.9375rem] leading-6 text-navy/85 sm:grid-cols-2 lg:col-span-6 lg:pt-2.5">
                {service.card.ticks.map((tick) => (
                  <li key={tick} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-gold" />
                    {tick}
                  </li>
                ))}
              </ul>
              {live ? (
                <ArrowRightIcon className="absolute right-0 top-10 hidden size-5 text-navy/40 transition-[transform,color] group-hover:translate-x-1 group-hover:text-navy lg:block" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/** Band 5: "Why one firm for all three" (HOME-08). A navy statement band with the comparison table. */
export function WhyOneFirm({ band }: { band: Band<"whyOneFirm"> }) {
  return (
    <Section tone="navy" labelledBy="why-heading">
      <p className="eyebrow text-cream/70">{band.title}</p>
      <h2 id="why-heading" className="mt-6 max-w-5xl text-[2.25rem] leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem]">
        {band.heading}
      </h2>
      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="text-[1.0625rem] leading-8 text-cream/75">{band.body}</p>
          <div className="mt-10">
            <CtaButton cta={band.cta} surface="dark" />
          </div>
        </div>
        <DataTable
          caption={band.title}
          columns={["", ...band.comparison.columns]}
          rows={band.comparison.rows.map((r) => [r.topic, r.typical, r.withFinient])}
          emphasis={1}
          className="lg:col-span-8"
        />
      </div>

      {/* Before and after (brief p.29: homepage band 5): the same fictional company and month on both sides. */}
      <div className="mt-20 rounded-sm bg-cream p-5 text-navy sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="font-display text-[1.75rem] font-normal leading-tight tracking-[-0.015em] sm:text-[2.25rem]">Before and after</h3>
          <SmartLink
            hideWhenUnavailable
            href={`${SAMPLE_MIS_LINK.href}#before-after`}
            className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-2"
          >
            Explore the full sample MIS <ArrowRightIcon className="size-4" />
          </SmartLink>
        </div>
        <div className="mt-6">
          <BeforeAfter />
        </div>
      </div>
    </Section>
  );
}

/** Band 6: "How we start" (HOME-10). A four-step timeline, ending with the primary button. */
export function HowWeStart({ band }: { band: Band<"howWeStart"> }) {
  return (
    <Section labelledBy="start-heading">
      <SectionHeading id="start-heading" title={band.title} />
      <StepList steps={band.steps} className="mt-16" />
      <div className="mt-16">
        <CtaButton cta={band.cta} />
      </div>
    </Section>
  );
}

/** Band 7: what lands in your inbox every month (HOME-11). The list is set as a paper "pack" beside the heading. */
export function MonthlyInbox({ band }: { band: Band<"monthlyInbox"> }) {
  return (
    <Section tone="cream" labelledBy="inbox-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading id="inbox-heading" title={band.title} />
          <div className="mt-10">
            <CtaButton cta={band.cta} />
          </div>
        </div>
        <div className="relative lg:col-span-7">
          {/* A second sheet behind the first suggests a pack; purely decorative. */}
          <div aria-hidden="true" className="absolute inset-0 hidden translate-x-3 translate-y-3 border border-navy/10 bg-white/60 sm:block" />
          <div className="relative border border-navy/10 border-t-2 border-t-gold bg-white px-6 py-4 shadow-[0_30px_60px_-40px_rgba(13,24,32,0.45)] sm:px-10 sm:py-6">
            <ul className="divide-y divide-navy/10">
              {band.items.map((item, i) => (
                <li key={i} className="flex gap-4 py-5 text-[1.0625rem] leading-7">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.8} />
                  <span>
                    <CopyText copy={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

/**
 * Band 9: testimonials. Grey placeholder blocks only (Addendum 2 §6): nothing
 * goes live until Finient confirms each client's written approval. No sample
 * quotes, names or star ratings, and no status text: each block shows only its
 * service tag. The grey lines and the quotation mark are decorative, so screen
 * readers skip them.
 */
export function TestimonialSlots({ band }: { band: Band<"testimonials"> }) {
  // Shown in every build, including launch: Addendum 2 §6 asks for grey placeholder
  // blocks until approved testimonials arrive. They hold no bracketed or invented
  // text, so they are a documented exception to the launch guard (TD-23).
  return (
    <Section labelledBy="testimonials-heading">
      <SectionHeading id="testimonials-heading" title={band.title} />
      <TestimonialPlaceholders slots={band.slots.map((slot) => slot.service)} flushEdges className="mt-14" />
    </Section>
  );
}

/**
 * Band 10: free tools (HOME-14). The sample MIS leads as the featured piece
 * (p.29), then the six tools with one line each, each opening its own page.
 */
export function ToolTiles({ band }: { band: Band<"tools"> }) {
  return (
    <Section tone="cream" labelledBy="tools-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="tools-heading" title={band.title} />
        <SmartLink
          hideWhenUnavailable
          href={TOOLS_INDEX_HREF}
          className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-2"
        >
          All tools <ArrowRightIcon className="size-4" />
        </SmartLink>
      </div>
      <div className="mt-14 grid gap-px border border-navy/10 bg-navy/10 lg:grid-cols-12">
        <SmartLink
          href={SAMPLE_MIS_LINK.href}
          className="surface-dark group flex flex-col justify-between gap-10 bg-ink p-8 text-cream transition-colors hover:bg-navy sm:p-10 lg:col-span-5"
          unavailableClassName="hover:bg-ink"
        >
          <span>
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold">Start here</span>
            <span className="mt-5 block font-display text-[2.25rem] leading-[1.08] tracking-[-0.015em] text-white">{SAMPLE_MIS_LINK.label}</span>
            <span className="mt-4 block max-w-sm text-[1.0625rem] leading-8 text-cream/80">{SAMPLE_MIS_LINK.summary}</span>
          </span>
          <span className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-white">
            Open the sample MIS
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </SmartLink>
        <ul className="grid gap-px bg-navy/10 sm:grid-cols-2 lg:col-span-7">
          {band.tiles.filter(isLive).map((tool) => (
            <li key={tool.href} className="bg-cream">
              <SmartLink
                href={tool.href}
                className="group flex h-full min-h-40 flex-col justify-between gap-4 p-7 transition-colors hover:bg-white"
                unavailableClassName="hover:bg-cream"
              >
                <span>
                  <span className="block text-lg font-medium leading-snug text-navy">{tool.label}</span>
                  <span className="mt-2 block text-[0.9375rem] leading-6 text-navy/70">{tool.summary}</span>
                </span>
                <ArrowRightIcon className="size-5 text-navy/40 transition-[transform,color] group-hover:translate-x-1 group-hover:text-navy" />
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/**
 * Band 11: industries we know (HOME-15). The client's five sectors (Addendum 2),
 * as a grid. Where the /industries table (p.21–22) has a row for the sector,
 * its "What we watch" line is shown word for word and the card opens that row;
 * Services and Performing arts have no approved line yet, so they show the
 * name only and open the Industries page.
 */
export function IndustryChips({ band, sectors }: { band: Band<"industries">; sectors: readonly HomepageSector[] }) {
  return (
    <Section labelledBy="industries-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="industries-heading" title={band.title} />
        <SmartLink
          hideWhenUnavailable
          href="/industries"
          className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-2"
        >
          All industries <ArrowRightIcon className="size-4" />
        </SmartLink>
      </div>
      <ul className="mt-14 grid gap-px border-y border-navy/12 bg-navy/12 sm:grid-cols-2 lg:grid-cols-5">
        {sectors.map((sector, i) => (
          <li key={sector.name} className="bg-white">
            <SmartLink
              href={sector.slug ? `/industries#${sector.slug}` : "/industries"}
              className="group flex h-full min-h-48 flex-col justify-between gap-6 py-7 transition-colors hover:bg-cream sm:px-6"
              unavailableClassName="hover:bg-white"
            >
              <span>
                <span aria-hidden="true" className="numeral text-sm text-navy/70">
                  {pad(i + 1)}
                </span>
                <span className="mt-4 block font-display text-[1.75rem] leading-tight tracking-[-0.015em] text-navy">{sector.name}</span>
                {sector.watch ? (
                  <span className="mt-3 block text-[0.9375rem] leading-6 text-navy/70">
                    <span className="sr-only">What we watch: </span>
                    {sector.watch}
                  </span>
                ) : null}
              </span>
              <ArrowRightIcon className="size-5 text-navy/40 transition-[transform,color] group-hover:translate-x-1 group-hover:text-navy" />
            </SmartLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

/**
 * Band 12: the two partners with their one-liners (Addendum 2 §3). Photos are
 * pending, so monogram initials stand in, accepted for launch (TD-23); never a
 * stock photo. The monogram is decorative (the name is in the heading), so it
 * is hidden from screen readers and carries no tooltip or "photo" wording.
 */
export function PartnerCards({ band, partners }: { band: Band<"people">; partners: readonly Person[] }) {
  return (
    <Section tone="cream" labelledBy="people-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="people-heading" title={band.title} />
        <SmartLink
          hideWhenUnavailable
          href={band.link.href}
          className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-navy underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-2"
        >
          {band.link.label} <ArrowRightIcon className="size-4" />
        </SmartLink>
      </div>
      <ul className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-navy/15">
        {partners.map((person, i) => {
          const name = typeof person.name === "string" ? person.name : "";
          return (
            <li key={person.id} className={`flex flex-col gap-8 sm:flex-row ${i ? "lg:pl-12" : "lg:pr-12"}`}>
              <div
                aria-hidden="true"
                data-pending={person.photo.kind === "pending" ? person.photo.id : undefined}
                className="flex size-28 shrink-0 items-center justify-center rounded-xs bg-navy font-display text-4xl tracking-[0.02em] text-gold sm:size-32"
              >
                {initials(name)}
              </div>
              <div>
                <h3 className="font-display text-[1.875rem] font-normal leading-tight tracking-[-0.015em]">
                  {person.credential ? `${person.credential} ` : ""}
                  <CopyText copy={person.name} />
                </h3>
                <p className="mt-2 text-sm leading-6 text-navy/65">
                  <CopyText copy={person.role} />
                </p>
                {person.homeLine.kind === "confirmed" ? (
                  <p className="mt-6 border-l border-gold pl-5 font-display text-xl italic leading-8 text-navy">
                    {person.homeLine.value}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** Band 13: homepage FAQ (HOME-17). Sticky aside with the heading and the primary action, accordion beside it. */
export function FaqBand({ set }: { set: FaqSet }) {
  return (
    <Section labelledBy="faq-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-12">
            <SectionHeading id="faq-heading" title="Frequently asked questions" />
            <div className="mt-10 hidden lg:block">
              <p className="text-[0.9375rem] text-navy/70">Still have a question?</p>
              <div className="mt-4">
                <PrimaryCtaLink />
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FaqAccordion set={set} />
          <div className="mt-10 flex flex-wrap items-center gap-4 lg:hidden">
            <p className="text-[0.9375rem] text-navy/70">Still have a question?</p>
            <PrimaryCtaLink />
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Band 14: closing band (HOME-18), asymmetric on the ink ground. The form itself is built in T8. */
export function ClosingBand({ band }: { band: Band<"closing"> }) {
  return (
    <section aria-labelledby="closing-heading" className="surface-dark bg-ink py-24 text-cream sm:py-28 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-8">
          <div aria-hidden="true" className="h-px w-16 bg-gold" />
          <h2 id="closing-heading" className="mt-8 text-[2.25rem] leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem]">
            {band.heading}
          </h2>
        </div>
        <div className="lg:col-span-4 lg:pb-2">
          <PrimaryCtaLink surface="dark" />
          <p className="mt-6 flex items-start gap-2.5 text-sm leading-6 text-cream/65">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={2} />
            {band.smallPrint}
          </p>
        </div>
      </Container>
    </section>
  );
}
