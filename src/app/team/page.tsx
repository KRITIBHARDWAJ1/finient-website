/**
 * Team (/team), Addendum 2 §3 (replaces the brief's Team section): two rows,
 * Partners then Associates; each card has photo, name, role line, 3–5 tags and
 * LinkedIn, and opens the full bio. Never "Partner" on an associate's card.
 *
 * Photos and LinkedIn links are pending (C1–C4, C9): a monogram stands in
 * (accepted for launch, TD-23) and no LinkedIn icon is shown until a link exists.
 * Associate profiles stay off the public site until the ICAI position is
 * confirmed in writing (LEG-12, C7): a launch build leaves them out while
 * TEAM.associateProfiles is "hidden"; preview builds show them so the client
 * can review them.
 */
import type { Metadata } from "next";
import { HOME_BANDS } from "@/content/home";
import { TEAM } from "@/content/team";
import type { Person } from "@/content/types/people";
import { isLaunchBuild } from "@/lib/launch";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { SmartLink } from "@/components/ui/smart-link";
import { IndiaClosing } from "@/components/service/service-parts";

export const metadata: Metadata = {
  title: "Team",
  description: "The partners and associates of Finient Growth Advisory LLP.",
  alternates: { canonical: "/team" },
};

const initials = (copy: Person["name"]) =>
  (typeof copy === "string" ? copy : copy.filter((p): p is string => typeof p === "string").join(""))
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

function PersonCard({ person }: { person: Person }) {
  return (
    <article className="flex h-full flex-col border-t border-navy pt-8">
      <div className="flex items-start gap-6">
        <div
          aria-hidden="true"
          data-pending={person.photo.kind === "pending" ? person.photo.id : undefined}
          className="flex size-24 shrink-0 items-center justify-center rounded-xs bg-navy font-display text-3xl text-gold sm:size-28"
        >
          {initials(person.name)}
        </div>
        <div>
          <h3 className="font-display text-[1.75rem] font-normal leading-tight tracking-[-0.015em]">
            {person.credential ? `${person.credential} ` : ""}
            <CopyText copy={person.name} />
          </h3>
          <p className="mt-2 text-sm leading-6 text-navy/70">
            <CopyText copy={person.role} />
          </p>
        </div>
      </div>
      {person.tags.kind === "confirmed" ? (
        <ul aria-label="Expertise" className="mt-6 flex flex-wrap gap-2">
          {person.tags.value.map((tag) => (
            <li key={tag} className="rounded-xs border border-navy/15 px-3 py-1 text-[0.8125rem] text-navy/80">
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
      <details className="group mt-6 border-t border-navy/10 pt-4">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium [&::-webkit-details-marker]:hidden">
          <span className="underline decoration-gold decoration-1 underline-offset-[6px] group-open:hidden">Read full bio</span>
          <span className="hidden underline decoration-gold decoration-1 underline-offset-[6px] group-open:inline">Hide bio</span>
        </summary>
        <p className="mt-3 text-[1.0625rem] leading-8 text-navy/80">
          <CopyText copy={person.bio} />
        </p>
      </details>
    </article>
  );
}

export default function TeamPage() {
  const band = HOME_BANDS.find((b) => b.type === "people");
  const title = band && band.type === "people" ? band.title : "Team";
  const showAssociates = TEAM.associateProfiles === "shown" || !isLaunchBuild();

  return (
    <>
      <section aria-labelledby="team-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
        <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
        <Container className="py-20 sm:py-24">
          <p className="eyebrow text-cream/75">Team</p>
          <h1 id="team-heading" className="hero-rise mt-7 text-[2.5rem] leading-[1.06] text-white sm:text-[3.5rem] xl:text-[4.25rem]">
            {title}
          </h1>
        </Container>
      </section>

      <Section labelledBy="partners-heading">
        <SectionHeading id="partners-heading" title="Partners" />
        <ul className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-12">
          {TEAM.partners.map((p) => (
            <li key={p.id}>
              <PersonCard person={p} />
            </li>
          ))}
        </ul>
      </Section>

      {showAssociates ? (
        <Section tone="cream" labelledBy="associates-heading">
          <SectionHeading id="associates-heading" title="Associates" intro={TEAM.associatesIntro} />
          <ul className="mt-12 grid gap-14 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
            {TEAM.associates.map((p) => (
              <li key={p.id}>
                <PersonCard person={p} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* Wider team line (TEAM-04) with the Careers link. */}
      <Section labelledBy="wider-heading">
        <h2 id="wider-heading" className="sr-only">
          The wider team
        </h2>
        <div className="flex flex-wrap items-baseline justify-between gap-6 border-t border-navy/15 pt-10">
          <p className="font-display text-[1.75rem] leading-snug tracking-[-0.01em] sm:text-[2.125rem]">
            <CopyText copy={TEAM.widerTeamLine} />
          </p>
          <SmartLink href={TEAM.careersLink.href} hideWhenUnavailable className="font-medium underline decoration-gold underline-offset-[6px]">
            {TEAM.careersLink.label}
          </SmartLink>
        </div>
      </Section>

      <IndiaClosing />
    </>
  );
}
