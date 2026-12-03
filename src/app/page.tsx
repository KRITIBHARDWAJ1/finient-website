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
import { Hero } from "@/components/home/hero";
import { TrustStrip } from "@/components/home/trust-strip";
import { MarginRule } from "@/components/home/margin-rule";
import { ToolPrompt } from "@/components/tools/tool-prompt";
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
      return <FaqBand band={band} set={FAQ_SETS[band.faqSet]} />;
    case "closing":
      return <ClosingBand band={band} />;
  }
}

/** The hero and trust strip open the page and the closing band ends it; the ledger rule runs through the bands between. */
const OPENING = new Set<HomeBand["type"]>(["hero", "trustStrip"]);
const CLOSING = new Set<HomeBand["type"]>(["closing"]);

const bands = (filter: (band: HomeBand) => boolean) =>
  HOME_BANDS.filter(filter).map((band) => <Fragment key={band.type}>{renderBand(band)}</Fragment>);

export default function Home() {
  return (
    <>
      {bands((band) => OPENING.has(band.type))}
      <MarginRule>{bands((band) => !OPENING.has(band.type) && !CLOSING.has(band.type))}</MarginRule>
      {bands((band) => CLOSING.has(band.type))}
      <ToolPrompt page="home" />
    </>
  );
}
