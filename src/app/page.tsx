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
import { CopyText } from "@/components/content/pending";
import { CtaButton } from "@/components/ui/button";
import { HeroVideo } from "@/components/home/hero-video";
import { SampleMisCard } from "@/components/home/sample-mis-card";
import { TrustStrip } from "@/components/home/trust-strip";
import {
  ClosingBand,
  FaqBand,
  HowWeStart,
  IndustryChips,
  MonthlyInbox,
  PainCards,
  PartnerCards,
  ServiceIndex,
  TestimonialSlots,
  ToolTiles,
  WhyOneFirm,
} from "@/components/home/bands";

/** "A. B." → ["A.", " B."]: the hero H1's second sentence is set in a softer tone; the text is unchanged. */
function splitFirstSentence(text: string): [string, string] {
  const end = text.indexOf(". ");
  return end === -1 ? [text, ""] : [text.slice(0, end + 1), text.slice(end + 1)];
}

function Hero({ band }: { band: Extract<HomeBand, { type: "hero" }> }) {
  const [lead, rest] = splitFirstSentence(band.h1);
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
      The film's shape comes from the asset's own width and height (home.ts),
      so a clean replacement export drops in without layout changes.
    */
    <section aria-labelledby="hero-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
      {/* Depth: the navy deepens towards the film, the colour of its own backdrop. */}
      <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />

      <Container className="grid gap-12 pb-16 pt-14 sm:pt-20 xl:grid-cols-12 xl:items-start xl:gap-10 xl:pb-48 xl:pt-24">
        <div className="hero-rise relative z-10 xl:col-span-7">
          <p className="eyebrow text-cream/75">{band.eyebrow}</p>
          <h1
            id="hero-heading"
            className="mt-7 max-w-[13ch] text-[2.75rem] leading-[1.02] text-white sm:text-[4rem] xl:text-[4.75rem] 2xl:text-[5.25rem]"
          >
            {lead}
            {rest ? <span className="text-cream/60">{rest}</span> : null}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-cream/80 sm:text-[1.1875rem] sm:leading-[1.75]">
            <CopyText copy={band.subhead} />
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {band.ctas.map((cta, i) => (
              <CtaButton key={i} cta={cta} surface="dark" />
            ))}
          </div>
          <p className="mt-5 text-sm text-cream/60">{band.smallPrint}</p>
        </div>

        {/* In the flow on phones and tablets (edge to edge, no overlap); a backdrop layer from xl. */}
        <div className="hero-film-fade -mx-4 sm:-mx-6 lg:-mx-8 xl:absolute xl:bottom-0 xl:right-0 xl:-z-10 xl:mx-0 xl:w-[84%] 2xl:w-[76%]">
          <HeroVideo
            src={band.film.src}
            poster={band.film.poster}
            width={band.film.width}
            height={band.film.height}
            className="hero-film block h-auto w-full object-contain"
          />
        </div>

        {/* The panel sits a little lower than the copy, over the film, and keeps clear of its bottom-right corner. */}
        <div className="hero-rise hero-rise-late relative z-10 lg:max-w-2xl xl:col-span-5 xl:col-start-8 xl:row-start-1 xl:mt-16 xl:max-w-none">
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
      return <ServiceIndex band={band} services={SERVICES} />;
    case "whyOneFirm":
      return <WhyOneFirm band={band} />;
    case "howWeStart":
      return <HowWeStart band={band} />;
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
      return <FaqBand set={FAQ_SETS[band.faqSet]} />;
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
