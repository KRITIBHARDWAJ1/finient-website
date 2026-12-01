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
import { HeroVideo } from "@/components/home/hero-video";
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
    /*
      Cinematic hero (TD-26). A deep navy stage; the film is a layer of it, not
      a player. From xl it is anchored to the hero's bottom-right corner and
      dissolves towards the top-left into the navy (.hero-film mask), so it has
      no visible box. The copy sits on the left over plain navy; the Sample MIS
      card (HOME-03) floats on the right, in front of the film.
      The film's bottom-right corner, where the Veo mark sits, is never
      masked, cropped or covered: the film keeps its 16:9 ratio, the mask is
      fully opaque at that corner, and the card keeps clear of it.
      Phones and tablets: copy, then the film edge to edge, then the card.
    */
    <section
      aria-labelledby="hero-heading"
      className="surface-dark relative isolate overflow-hidden border-b border-gold/15 bg-navy text-cream"
    >
      {/* Depth: the navy deepens towards the film, the colour of its own backdrop. */}
      <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />

      <Container className="grid gap-10 pb-14 pt-12 sm:pt-16 xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] xl:items-start xl:gap-14 xl:pb-44 xl:pt-20">
        <div className="hero-rise relative z-10">
          <div className="h-1 w-14 rounded-full bg-gold" aria-hidden="true" />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-gold">{band.eyebrow}</p>
          <h1 id="hero-heading" className="mt-4 text-4xl leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">
            {band.h1}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-cream/85">
            <CopyText copy={band.subhead} />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {band.ctas.map((cta, i) => (
              <CtaButton key={i} cta={cta} surface="dark" />
            ))}
          </div>
          <p className="mt-4 text-sm text-cream/70">{band.smallPrint}</p>
        </div>

        {/* In the flow on phones and tablets (edge to edge, no overlap); a backdrop layer from xl. */}
        <div className="hero-film-fade -mx-4 sm:-mx-6 lg:-mx-8 xl:absolute xl:bottom-0 xl:right-0 xl:-z-10 xl:mx-0 xl:w-[84%] 2xl:w-[76%]">
          <HeroVideo
            src={band.film.src}
            poster={band.film.poster}
            width={band.film.width}
            height={band.film.height}
            className="hero-film block aspect-video h-auto w-full object-contain"
          />
        </div>

        <div className="hero-rise hero-rise-late relative z-10 lg:max-w-3xl xl:col-start-2 xl:row-start-1 xl:max-w-none">
          <SampleMisCard card={band.sampleMisCard} />
        </div>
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
