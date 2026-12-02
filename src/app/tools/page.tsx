/**
 * Free tools (/tools, TOOL-01; brief p.25–28). The sample MIS first, as the
 * featured piece (p.29: "Tools menu, first item"), then the six tools, each
 * with what it does and an "Open tool" action.
 */
import type { Metadata } from "next";
import { HOME_BANDS } from "@/content/home";
import { SAMPLE_MIS_LINK, TOOLS } from "@/content/tools";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { SmartLink } from "@/components/ui/smart-link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SampleMisCard } from "@/components/home/sample-mis-card";
import { IndiaClosing } from "@/components/service/service-parts";

export const metadata: Metadata = {
  title: "Free tools",
  description: "A sample MIS and six free tools: finance health check, loan eligibility, EMI, working capital cycle and compliance calendar.",
  alternates: { canonical: "/tools" },
};

const hero = HOME_BANDS.find((b) => b.type === "hero");

export default function ToolsPage() {
  if (!hero || hero.type !== "hero") throw new Error("Homepage hero band missing");
  // The card's link jumps straight to the explorer.
  const card = { ...hero.sampleMisCard, link: { ...hero.sampleMisCard.link, href: "/sample-mis#explore" as const } };
  return (
    <>
      <section aria-labelledby="tools-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
        <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
        <Container className="grid gap-14 pb-20 pt-16 sm:pt-20 xl:grid-cols-12 xl:gap-10 xl:pt-24">
          <div className="hero-rise xl:col-span-6">
            <p className="eyebrow text-cream/75">Free tools</p>
            <h1 id="tools-heading" className="mt-7 max-w-[16ch] text-[2.5rem] leading-[1.04] text-white sm:text-[3.5rem] xl:text-[4rem]">
              See the work, then check your own numbers.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-cream/80">
              Start with the sample MIS: one month for a fictional company, with a note under every chart. The six tools run in your browser and store nothing.
            </p>
            <div className="mt-10">
              <ButtonLink href={SAMPLE_MIS_LINK.href} surface="dark" variant="secondary">
                Open the sample MIS
              </ButtonLink>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-6 text-cream/65">{SAMPLE_MIS_LINK.summary}</p>
          </div>
          <div className="hero-rise hero-rise-late xl:col-span-5 xl:col-start-8">
            <SampleMisCard card={card} />
          </div>
        </Container>
      </section>

      <Section labelledBy="six-tools-heading">
        <h2 id="six-tools-heading" className="text-[2.125rem] sm:text-5xl">
          Six free tools
        </h2>
        <ol className="mt-12 grid gap-px border-y border-navy/12 bg-navy/12 md:grid-cols-2 xl:grid-cols-3">
          {TOOLS.map((tool, i) => (
            <li key={tool.href} className="bg-white">
              <SmartLink href={tool.href} className="group flex h-full flex-col justify-between gap-8 py-8 transition-colors hover:bg-cream md:px-8">
                <span>
                  <span aria-hidden="true" className="numeral text-sm text-navy/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-4 block font-display text-[1.75rem] leading-tight tracking-[-0.015em]">{tool.label}</span>
                  <span className="mt-3 block text-[0.9375rem] leading-7 text-navy/75">{tool.summary}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-[0.9375rem] font-medium">
                  Open tool
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </SmartLink>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-sm leading-6 text-navy/65">
          Calculator results are estimates, not offers of credit. Lenders decide on their own assessment.
        </p>
      </Section>

      <IndiaClosing />
    </>
  );
}
