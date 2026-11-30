/**
 * Homepage (T10): the brief's 14 bands in order (p.5–9), with Addendum 2
 * (numbers, team, pricing, testimonials, sample MIS) and Addendum 3 (FAQ).
 * Bands render in the order HOME_BANDS defines. Band 8 (results) stays hidden
 * until Finient approves case studies (B8).
 *
 * The title and description come from the root layout (SEO-03 home title,
 * GEN-11 one-line description).
 */
import { Fragment, type ReactNode } from "react";
import { HOME_BANDS, type HomeBand } from "@/content/home";
import { FAQ_SETS } from "@/content/faqs/index";
import { HOMEPAGE_SECTORS } from "@/content/industries";
import { SERVICES } from "@/content/services/index";
import { TEAM } from "@/content/team";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { ServiceCard } from "@/components/ui/service-card";
import { StepList } from "@/components/ui/step-list";
import { SampleMisCard } from "@/components/home/sample-mis-card";
import { TrustStrip } from "@/components/home/trust-strip";
import {
  ClosingBand,
  IndustryChips,
  MonthlyInbox,
  PainCards,
  PartnerCards,
  TestimonialSlots,
  ToolTiles,
  WhyOneFirm,
} from "@/components/home/bands";

function Hero({ band }: { band: Extract<HomeBand, { type: "hero" }> }) {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden bg-cream pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pt-20">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
        <div>
          <div className="h-1 w-14 rounded-full bg-gold" aria-hidden="true" />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">{band.eyebrow}</p>
          <h1 id="hero-heading" className="mt-4 text-4xl leading-[1.08] text-navy sm:text-5xl lg:text-[3.6rem]">
            {band.h1}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-navy/80">
            <CopyText copy={band.subhead} />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {band.ctas.map((cta, i) => (
              <CtaButton key={i} cta={cta} />
            ))}
          </div>
          <p className="mt-4 text-sm text-navy/65">{band.smallPrint}</p>
        </div>
        <SampleMisCard card={band.sampleMisCard} />
      </Container>
    </section>
  );
}

function renderBand(band: HomeBand): ReactNode {
  switch (band.type) {
    case "hero":
      return <Hero band={band} />;
    case "trustStrip":
      return <TrustStrip band={band} />;
    case "painCards":
      return <PainCards band={band} />;
    case "services":
      return (
        <Section tone="cream" labelledBy="services-heading">
          <SectionHeading id="services-heading" title={band.title} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service} />
              </li>
            ))}
          </ul>
        </Section>
      );
    case "whyOneFirm":
      return <WhyOneFirm band={band} />;
    case "howWeStart":
      return (
        <Section tone="cream" labelledBy="start-heading">
          <SectionHeading id="start-heading" title={band.title} />
          <StepList steps={band.steps} className="mt-10" />
          <div className="mt-10">
            <CtaButton cta={band.cta} />
          </div>
        </Section>
      );
    case "monthlyInbox":
      return <MonthlyInbox band={band} />;
    case "results":
      return null; // Hidden until approved case studies exist (B8).
    case "testimonials":
      return <TestimonialSlots band={band} />;
    case "tools":
      return <ToolTiles band={band} />;
    case "industries":
      // The five sectors Addendum 2 names, in its wording.
      return <IndustryChips band={band} sectors={HOMEPAGE_SECTORS} />;
    case "people":
      return <PartnerCards band={band} partners={TEAM.partners} />;
    case "faq":
      return (
        <Section tone="cream" labelledBy="faq-heading">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <SectionHeading id="faq-heading" title="Frequently asked questions" />
              <div className="mt-8 hidden lg:block">
                <p className="text-sm text-navy/75">Still have a question?</p>
                <div className="mt-3">
                  <PrimaryCtaLink />
                </div>
              </div>
            </div>
            <div>
              <FaqAccordion set={FAQ_SETS[band.faqSet]} />
              <div className="mt-8 flex flex-wrap items-center gap-3 lg:hidden">
                <p className="text-sm text-navy/75">Still have a question?</p>
                <PrimaryCtaLink />
              </div>
            </div>
          </div>
        </Section>
      );
    case "closing":
      return <ClosingBand band={band} />;
  }
}

export default function Home() {
  return (
    <>
      {HOME_BANDS.map((band) => (
        <Fragment key={band.type}>{renderBand(band)}</Fragment>
      ))}
    </>
  );
}
