/**
 * Interactive sample MIS (/sample-mis; brief p.29–33, MIS-01…21; Addendum 2
 * §7). A fictional demo company only, labelled on every screen. Bands: hero
 * (H1, sub-head, two buttons) · the explorer (selectors, KPI tiles, charts
 * with notes, industry panel, compliance tracker, views) with the before and
 * after slider · the gated sample pack · closing.
 */
import type { Metadata } from "next";
import { SAMPLE_MIS_PAGE } from "@/content/sample-mis";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CopyText } from "@/components/content/pending";
import { CtaButton, buttonClasses } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icons";
import { MisExplorer } from "@/components/mis/mis-explorer";
import { GatedDownload } from "@/components/contact/gated-download";
import { IndiaClosing } from "@/components/service/service-parts";

const page = SAMPLE_MIS_PAGE;

export const metadata: Metadata = {
  title: "Sample MIS",
  description: "A sample monthly MIS for a fictional company: KPI tiles, charts and a note under each chart. Switch the industry or the month.",
  alternates: { canonical: "/sample-mis" },
};

export default function SampleMisPage() {
  return (
    <>
      <section aria-labelledby="mis-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
        <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
        <Container className="py-20 sm:py-24">
          <p className="eyebrow text-cream/75">Sample MIS</p>
          <h1 id="mis-heading" className="hero-rise mt-7 max-w-[20ch] text-[2.5rem] leading-[1.06] text-white sm:text-[3.5rem] xl:text-[4rem]">
            <CopyText copy={page.h1} />
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-cream/80">
            <CopyText copy={page.subhead} />
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <CtaButton cta={page.getThis} surface="dark" />
            <a href="#download" className={buttonClasses("secondary", "dark")}>
              {page.downloadLabel}
            </a>
          </div>
        </Container>
      </section>

      <Section id="explore" labelledBy="explorer-heading">
        <h2 id="explorer-heading" className="sr-only">
          Explore the sample MIS
        </h2>
        <MisExplorer />
      </Section>

      <Section id="download" tone="cream" labelledBy="download-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow opacity-80">Sample pack</p>
            <h2 id="download-heading" className="mt-5 text-[2.125rem] sm:text-5xl">
              {page.downloadLabel}
            </h2>
            <ul className="mt-8 space-y-4 text-[1.0625rem] leading-7">
              {[page.pack.excel, page.pack.pdf].map((line) => (
                <li key={line} className="flex gap-3">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.8} />
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem] text-navy/65">Fictional company, illustrative numbers.</p>
          </div>
          <div className="border border-navy/10 bg-white p-6 sm:p-10 lg:col-span-7">
            <GatedDownload download="sample-mis-pack" buttonLabel="Request the sample pack" />
          </div>
        </div>
      </Section>

      <IndiaClosing />
    </>
  );
}
