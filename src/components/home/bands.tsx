/**
 * Homepage bands 3, 5, 7, 9–12 and 14 (brief p.5–9, Addenda 2–3).
 * Server components built on the T4 design system; content from src/content/.
 */
import { SmartLink } from "@/components/ui/smart-link";
import { isRouteLive } from "@/lib/routes";
import type { HomeBand } from "@/content/home";
import type { Person } from "@/content/types/people";
import { TOOLS_INDEX_HREF, type ToolLink } from "@/content/tools";
import { isLive } from "@/content/navigation";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { TickList } from "@/components/ui/tick-list";
import { CheckIcon } from "@/components/ui/icons";

type Band<T extends HomeBand["type"]> = Extract<HomeBand, { type: T }>;

/** Band 3: "Sound familiar?" (HOME-06). */
export function PainCards({ band }: { band: Band<"painCards"> }) {
  return (
    <Section labelledBy="pain-heading">
      <SectionHeading id="pain-heading" title={band.heading} />
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {band.cards.map((card, i) => (
          <li key={card} className="rounded-2xl border border-navy/10 p-6">
            <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-gold">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="mt-3 text-base leading-7 text-navy">{card}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-col items-start gap-4 border-t border-navy/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg font-semibold text-navy">{band.closingLine}</p>
        <CtaButton cta={band.cta} />
      </div>
    </Section>
  );
}

/** Band 5: "Why one firm for all three" with the comparison table (HOME-08). */
export function WhyOneFirm({ band }: { band: Band<"whyOneFirm"> }) {
  return (
    <Section labelledBy="why-heading">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <SectionHeading id="why-heading" eyebrow={band.title} title={band.heading} intro={band.body} />
        <DataTable
          caption={band.title}
          columns={["", ...band.comparison.columns]}
          rows={band.comparison.rows.map((r) => [r.topic, r.typical, r.withFinient])}
          className="lg:pt-2"
        />
      </div>
      <div className="mt-10">
        <CtaButton cta={band.cta} />
      </div>
    </Section>
  );
}

/** Band 7: what lands in your inbox every month (HOME-11). */
export function MonthlyInbox({ band }: { band: Band<"monthlyInbox"> }) {
  return (
    <Section tone="cream" labelledBy="inbox-heading">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHeading id="inbox-heading" title={band.title} />
          <div className="mt-8">
            <CtaButton cta={band.cta} />
          </div>
        </div>
        <div className="rounded-3xl bg-white p-6 sm:p-8">
          <TickList items={band.items} />
        </div>
      </div>
    </Section>
  );
}

/**
 * Band 9: testimonials. Grey placeholder blocks only (Addendum 2 §6): nothing
 * goes live until Finient confirms each client's written approval. No sample
 * quotes, names or star ratings, and no status text: each block shows only its
 * service tag. The grey lines are decorative, so screen readers skip them.
 */
export function TestimonialSlots({ band }: { band: Band<"testimonials"> }) {
  // Shown in every build, including launch: Addendum 2 §6 asks for grey placeholder
  // blocks until approved testimonials arrive. They hold no bracketed or invented
  // text, so they are a documented exception to the launch guard (TD-23).
  return (
    <Section tone="cream" labelledBy="testimonials-heading">
      <SectionHeading id="testimonials-heading" title={band.title} />
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {band.slots.map((slot, i) => (
          <li
            key={i}
            data-pending="B9"
            className="flex flex-col rounded-2xl border border-dashed border-navy/20 bg-white p-6"
          >
            <div aria-hidden="true" className="space-y-2.5">
              <div className="h-3 w-11/12 rounded-full bg-navy/10" />
              <div className="h-3 w-full rounded-full bg-navy/10" />
              <div className="h-3 w-4/5 rounded-full bg-navy/10" />
              <div className="h-3 w-3/5 rounded-full bg-navy/10" />
            </div>
            <div className="mt-6 flex items-center gap-3" aria-hidden="true">
              <div className="size-10 rounded-full bg-navy/10" />
              <div className="space-y-2">
                <div className="h-2.5 w-28 rounded-full bg-navy/10" />
                <div className="h-2.5 w-20 rounded-full bg-navy/10" />
              </div>
            </div>
            <p className="mt-6 text-xs">
              <span className="rounded-full bg-cream px-2.5 py-1 font-medium text-navy">{slot.service}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Band 10: free tools. Phase 2 tools link to /tools until they are live (HOME-14). */
export function ToolTiles({ band }: { band: Band<"tools"> }) {
  const href = (tool: ToolLink) => (isLive(tool) ? tool.href : TOOLS_INDEX_HREF);
  return (
    <Section labelledBy="tools-heading">
      <SectionHeading id="tools-heading" title={band.title} />
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {band.tiles.map((tool) =>
          isRouteLive(href(tool)) ? (
            <li key={tool.href}>
              <SmartLink
                href={href(tool)}
                className="group flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-navy/10 px-5 py-4 font-semibold text-navy transition-colors hover:border-navy hover:bg-cream"
              >
                {tool.label}
                <span aria-hidden="true" className="text-gold transition-transform group-hover:translate-x-1">
                  →
                </span>
              </SmartLink>
            </li>
          ) : (
            // Not built yet (TD-24): listed without an arrow or hover, so it doesn't read as a working link.
            <li
              key={tool.href}
              data-unavailable={href(tool)}
              className="flex min-h-16 items-center rounded-2xl border border-navy/10 px-5 py-4 font-semibold text-navy"
            >
              {tool.label}
            </li>
          ),
        )}
      </ul>
    </Section>
  );
}

/** Band 11: industries we know, as chips to /industries (HOME-15); the client's five sectors (Addendum 2). */
export function IndustryChips({ band, sectors }: { band: Band<"industries">; sectors: readonly string[] }) {
  return (
    <Section tone="cream" labelledBy="industries-heading">
      <SectionHeading id="industries-heading" title={band.title} />
      <ul className="mt-8 flex flex-wrap gap-2.5">
        {sectors.map((sector) => (
          <li key={sector}>
            <SmartLink
              href="/industries"
              className="inline-flex min-h-11 items-center rounded-full border border-navy/15 bg-white px-4 text-sm font-medium text-navy hover:border-navy"
              unavailableClassName="hover:border-navy/15"
            >
              {sector}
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
    <Section labelledBy="people-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="people-heading" title={band.title} />
        <SmartLink
          hideWhenUnavailable
          href={band.link.href}
          className="inline-flex min-h-11 items-center text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy"
        >
          {band.link.label} <span aria-hidden="true">&nbsp;→</span>
        </SmartLink>
      </div>
      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {partners.map((person) => {
          const name = typeof person.name === "string" ? person.name : "";
          return (
            <li key={person.id} className="flex gap-5 rounded-3xl border border-navy/10 p-6 sm:p-8">
              <div
                aria-hidden="true"
                data-pending={person.photo.kind === "pending" ? person.photo.id : undefined}
                className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-navy text-2xl font-semibold tracking-wide text-gold sm:size-24"
              >
                {initials(name)}
              </div>
              <div>
                <h3 className="text-lg text-navy">
                  {person.credential ? `${person.credential} ` : ""}
                  <CopyText copy={person.name} />
                </h3>
                <p className="mt-1 text-sm text-navy/70">
                  <CopyText copy={person.role} />
                </p>
                {person.homeLine.kind === "confirmed" ? (
                  <p className="mt-4 border-l-2 border-gold pl-3 text-base leading-7 text-navy">{person.homeLine.value}</p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** Band 14: closing band (HOME-18). The form itself is built in T8. */
export function ClosingBand({ band }: { band: Band<"closing"> }) {
  return (
    <Section tone="navy" labelledBy="closing-heading">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="closing-heading" className="text-2xl text-white sm:text-4xl">
          {band.heading}
        </h2>
        <div className="mt-8 flex justify-center">
          <PrimaryCtaLink surface="dark" />
        </div>
        <p className="mt-5 flex items-center justify-center gap-2 text-sm text-cream/75">
          <CheckIcon className="size-4 text-gold" />
          {band.smallPrint}
        </p>
      </div>
    </Section>
  );
}
