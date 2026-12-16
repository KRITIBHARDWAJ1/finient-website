/**
 * About (/about): the client's company profile (ABT-01), Addendum 2's milestones (ABT-02), the
 * brief's "How we work" (ABT-03), the two partners, and a closing band.
 * Office photos are pending (D5), so none are shown.
 */
import type { Metadata } from "next";
import { ABOUT } from "@/content/about";
import { TEAM } from "@/content/team";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { SmartLink } from "@/components/ui/smart-link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { IndiaClosing } from "@/components/service/service-parts";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT.metaDescription,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
        <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
        <Container className="py-20 sm:py-24 lg:py-28">
          <p className="eyebrow text-cream/75">About Finient</p>
          <h1 id="about-heading" className="hero-rise mt-7 max-w-[22ch] text-[2.5rem] leading-[1.06] text-white sm:text-[3.5rem] xl:text-[4.25rem]">
            {ABOUT.h1}
          </h1>
        </Container>
      </section>

      {/* Company profile (ABT-01): the medium profile as a large serif lead, the full profile as the body. */}
      <Section labelledBy="story-heading">
        <h2 id="story-heading" className="sr-only">
          Our story
        </h2>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <p className="font-display text-[1.75rem] leading-[1.35] tracking-[-0.01em] lg:col-span-8 sm:text-[2.125rem]">{ABOUT.intro}</p>
          <div className="space-y-6 text-lg leading-8 text-navy/75 lg:col-span-6 lg:col-start-7">
            {ABOUT.profile.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* Milestones (ABT-02) as a timeline. */}
      <Section tone="cream" labelledBy="milestones-heading">
        <SectionHeading id="milestones-heading" title="Milestones" />
        <ol className="mt-14 grid gap-px bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.milestones.map((m) => (
            <li key={m.what} className="bg-cream py-7 sm:px-7 lg:first:pl-0">
              <p className="numeral border-l-2 border-gold pl-3 text-[2.25rem] leading-none">{m.when}</p>
              <p className="mt-5 text-lg leading-7">{m.what}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* How we work (ABT-03). */}
      <Section tone="navy" labelledBy="principles-heading">
        <SectionHeading id="principles-heading" title={ABOUT.principlesTitle} className="text-white" />
        <ol className="mt-14 grid gap-x-12 border-t border-cream/15 md:grid-cols-2">
          {ABOUT.principles.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-cream/15 py-8">
              <span aria-hidden="true" className="numeral text-2xl leading-none text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[1.625rem] font-normal leading-tight text-white">{p.title}</h3>
                <p className="mt-2 text-[1.0625rem] leading-7 text-cream/75">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* The partners, linking to the full team page. */}
      <Section labelledBy="partners-heading">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="partners-heading" title="The partners" />
          <SmartLink
            href="/team"
            className="inline-flex min-h-11 items-center gap-2 font-medium underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-2"
          >
            Meet the team <ArrowRightIcon className="size-4" />
          </SmartLink>
        </div>
        <ul className="mt-12 grid gap-10 border-t border-navy/15 pt-10 md:grid-cols-2">
          {TEAM.partners.map((p) => (
            <li key={p.id}>
              <p className="font-display text-[1.75rem] leading-tight">
                {p.credential ? `${p.credential} ` : ""}
                <CopyText copy={p.name} />
              </p>
              <p className="mt-2 text-sm text-navy/65">
                <CopyText copy={p.role} />
              </p>
              {p.homeLine.kind === "confirmed" ? (
                <p className="mt-5 border-l border-gold pl-5 font-display text-xl italic leading-8">{p.homeLine.value}</p>
              ) : null}
              {p.shortProfile ? <p className="mt-5 text-[1.0625rem] leading-7 text-navy/75">{p.shortProfile}</p> : null}
            </li>
          ))}
        </ul>
      </Section>

      <IndiaClosing />
    </>
  );
}
