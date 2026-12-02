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
import { TOOLS_INDEX_HREF, type ToolLink } from "@/content/tools";
import { isLive } from "@/content/navigation";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { StepList } from "@/components/ui/step-list";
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
      <ul className="mt-14 grid gap-px bg-navy/10 md:grid-cols-3">
        {band.slots.map((slot, i) => (
          <li key={i} data-pending="B9" className="flex flex-col bg-white px-0 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
            <span aria-hidden="true" className="font-display text-6xl leading-none text-gold/35">
              “
            </span>
            <div aria-hidden="true" className="mt-4 space-y-3">
              <div className="h-2.5 w-full rounded-xs bg-navy/[0.07]" />
              <div className="h-2.5 w-11/12 rounded-xs bg-navy/[0.07]" />
              <div className="h-2.5 w-4/5 rounded-xs bg-navy/[0.07]" />
              <div className="h-2.5 w-3/5 rounded-xs bg-navy/[0.07]" />
            </div>
            <div className="mt-8 flex items-center gap-3" aria-hidden="true">
              <div className="size-10 rounded-full bg-navy/[0.07]" />
              <div className="space-y-2">
                <div className="h-2 w-28 rounded-xs bg-navy/[0.07]" />
                <div className="h-2 w-20 rounded-xs bg-navy/[0.07]" />
              </div>
            </div>
            <p className="mt-8 border-t border-navy/10 pt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-navy/60">
              {slot.service}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Band 10: free tools (HOME-14), as a hairline grid. Phase 2 tools link to /tools until they are live. */
export function ToolTiles({ band }: { band: Band<"tools"> }) {
  const href = (tool: ToolLink) => (isLive(tool) ? tool.href : TOOLS_INDEX_HREF);
  return (
    <Section tone="cream" labelledBy="tools-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading id="tools-heading" title={band.title} />
        </div>
        <ul className="grid gap-px border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:col-span-8">
          {band.tiles.map((tool, i) => {
            const target = href(tool);
            const body = (
              <>
                <span aria-hidden="true" className="numeral text-sm text-gold">
                  {pad(i + 1)}
                </span>
                <span className="mt-6 block text-lg font-medium leading-snug text-navy">{tool.label}</span>
              </>
            );
            return isRouteLive(target) ? (
              <li key={tool.href} className="bg-cream">
                <SmartLink
                  href={target}
                  className="group flex min-h-36 flex-col justify-between p-7 transition-colors hover:bg-white"
                >
                  <span>{body}</span>
                  <ArrowRightIcon className="mt-4 size-5 text-navy/40 transition-[transform,color] group-hover:translate-x-1 group-hover:text-navy" />
                </SmartLink>
              </li>
            ) : (
              // Not built yet (TD-24): listed without an arrow or hover, so it doesn't read as a working link.
              <li key={tool.href} data-unavailable={target} className="flex min-h-36 flex-col bg-cream p-7">
                {body}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

/** Band 11: industries we know (HOME-15), set as large serif type; the client's five sectors (Addendum 2). */
export function IndustryChips({ band, sectors }: { band: Band<"industries">; sectors: readonly string[] }) {
  return (
    <Section labelledBy="industries-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading id="industries-heading" title={band.title} />
        </div>
        <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-3 lg:col-span-8 lg:pt-3">
          {sectors.map((sector, i) => (
            <li key={sector} className="flex items-baseline gap-5">
              <SmartLink
                href="/industries"
                className="font-display text-[2rem] leading-tight tracking-[-0.015em] text-navy decoration-gold decoration-1 underline-offset-8 hover:underline sm:text-[2.75rem]"
                unavailableClassName="hover:no-underline"
              >
                {sector}
              </SmartLink>
              {i < sectors.length - 1 ? (
                <span aria-hidden="true" className="text-2xl text-gold/70">
                  /
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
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
