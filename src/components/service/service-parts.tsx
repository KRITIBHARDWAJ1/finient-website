/**
 * Building blocks for the six service pages (T5, SVC-01). Each page composes
 * them differently, with its own bands in between, so the pages share a
 * visual language (TD-27) without being one template.
 */
import type { ReactNode } from "react";
import { LEGAL_NAME } from "@/lib/brand";
import { SmartLink } from "@/components/ui/smart-link";
import type { Service } from "@/content/types/services";
import type { FaqGroup, FaqSetId } from "@/content/types/faq";
import { FAQ_SETS } from "@/content/faqs/index";
import { HOME_BANDS } from "@/content/home";
import { faqPageJsonLd } from "@/lib/seo/json-ld";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyText } from "@/components/content/pending";
import { JsonLd } from "@/components/seo/json-ld";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { TestimonialPlaceholders, type TestimonialService } from "@/components/ui/testimonial-placeholders";

/**
 * Page hero on the ink stage: eyebrow (the service name), serif H1, sub-head,
 * the brief's two buttons and, optionally, an aside on the right from xl.
 */
export function ServiceHero({ service, aside, children }: { service: Service; aside?: ReactNode; children?: ReactNode }) {
  return (
    <section aria-labelledby="service-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
      <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
      <Container className="grid gap-14 pb-20 pt-16 sm:pt-20 lg:pb-24 xl:grid-cols-12 xl:gap-10 xl:pt-24">
        <div className={`hero-rise ${aside ? "xl:col-span-7" : "xl:col-span-10"}`}>
          <p className="eyebrow text-cream/75">{service.card.title}</p>
          <h1 id="service-heading" className="mt-7 max-w-[18ch] text-[2.5rem] leading-[1.04] text-white sm:text-[3.5rem] xl:text-[4.25rem]">
            {service.hero.h1}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-cream/80 sm:text-[1.1875rem] sm:leading-[1.75]">
            <CopyText copy={service.hero.subhead} />
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {service.hero.ctas.map((cta, i) => (
              <CtaButton key={i} cta={cta} surface="dark" />
            ))}
          </div>
          {children}
        </div>
        {aside ? <div className="hero-rise hero-rise-late xl:col-span-5 xl:pt-4">{aside}</div> : null}
      </Container>
    </section>
  );
}

/** The service's four headline points (its homepage card ticks), as a quiet panel beside the hero copy. */
export function HeroTicks({ service }: { service: Service }) {
  return (
    <div className="border-l border-gold/50 pl-8">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold">{service.card.oneLine}</p>
      <ul className="mt-6 space-y-4">
        {service.card.ticks.map((tick) => (
          <li key={tick} className="flex gap-3 text-lg leading-7 text-cream/90">
            <CheckIcon className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.8} />
            {tick}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * FAQ band: the service's Addendum 3 group(s), each question with its own
 * anchor, one FAQPage block for the page, and Addendum 3's closing line
 * "Still have a question? Talk to a partner".
 */
export function ServiceFaq({ setId, groups, tone = "white" }: { setId: FaqSetId; groups: readonly FaqGroup[]; tone?: "white" | "cream" }) {
  const structuredData = faqPageJsonLd(FAQ_SETS[setId]);
  return (
    <Section id="faq" tone={tone} labelledBy="faq-heading">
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
            <SmartLink
              href="/faq"
              className="mt-8 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-2"
            >
              All questions <ArrowRightIcon className="size-4" />
            </SmartLink>
          </div>
        </div>
        <div className="space-y-14 lg:col-span-8">
          {groups.map((group) => (
            <div key={group.title}>
              {groups.length > 1 ? <h3 className="eyebrow mb-2 text-navy/70">{group.title}</h3> : null}
              <FaqAccordion set={{ id: setId, items: group.items }} structuredData={false} />
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-4 lg:hidden">
            <p className="text-[0.9375rem] text-navy/70">Still have a question?</p>
            <PrimaryCtaLink />
          </div>
        </div>
      </div>
      {structuredData ? <JsonLd data={structuredData} /> : null}
    </Section>
  );
}

/** "Related services": an index of sibling services, each a link once its page is live. */
export function RelatedServices({ services, title = "Related services" }: { services: readonly Service[]; title?: string }) {
  return (
    <Section tone="cream" labelledBy="related-heading">
      <SectionHeading id="related-heading" title={title} />
      <ul className="mt-12 grid gap-px border-y border-navy/15 bg-navy/15 md:grid-cols-2 xl:grid-cols-3">
        {services.map((s) => (
          <li key={s.slug} className="bg-cream">
            <SmartLink
              href={s.href}
              className="group flex h-full flex-col justify-between gap-6 py-8 transition-colors hover:bg-white md:px-8"
              unavailableClassName="hover:bg-cream"
            >
              <span>
                <span className="block font-display text-[1.75rem] leading-tight tracking-[-0.015em] text-navy">{s.card.title}</span>
                <span className="mt-2 block text-[0.9375rem] leading-7 text-navy/70">{s.card.oneLine}</span>
              </span>
              <ArrowRightIcon className="size-5 text-navy/40 transition-[transform,color] group-hover:translate-x-1 group-hover:text-navy" />
            </SmartLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Closing band on the ink ground: a heading and the page's final action. */
export function ServiceClosing({
  heading,
  smallPrint,
  action,
}: {
  heading: string;
  smallPrint?: string;
  action?: ReactNode;
}) {
  return (
    <section aria-labelledby="closing-heading" className="surface-dark bg-ink py-24 text-cream sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-8">
          <div aria-hidden="true" className="h-px w-16 bg-gold" />
          <h2 id="closing-heading" className="mt-8 text-[2.125rem] leading-[1.08] text-white sm:text-5xl">
            {heading}
          </h2>
        </div>
        <div className="lg:col-span-4 lg:pb-2">
          {action ?? <PrimaryCtaLink surface="dark" />}
          {smallPrint ? (
            <p className="mt-6 flex items-start gap-2.5 text-[0.9375rem] leading-6 text-cream/70">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={2} />
              {smallPrint}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

/**
 * Testimonial placeholders on a service page (Addendum 2 §6: four CFO slots on
 * CFO Services, three loan slots on Capital Advisory), under the homepage
 * band's heading.
 */
export function TestimonialBand({ slots, columns }: { slots: readonly TestimonialService[]; columns: 3 | 4 }) {
  const band = HOME_BANDS.find((b) => b.type === "testimonials");
  if (!band || band.type !== "testimonials") throw new Error("Homepage testimonials band missing");
  return (
    <Section id="testimonials" labelledBy="testimonials-heading">
      <SectionHeading id="testimonials-heading" title={band.title} />
      <TestimonialPlaceholders slots={slots} columns={columns} className="mt-14" />
    </Section>
  );
}

/**
 * Closing band of the India service pages: the brief's closing-band copy
 * (homepage band 14, p.9), the same promise on every page. The form itself
 * comes with the lead form (T8).
 */
export function IndiaClosing() {
  const closing = HOME_BANDS.find((b) => b.type === "closing");
  if (!closing || closing.type !== "closing") throw new Error("Homepage closing band missing");
  return <ServiceClosing heading={closing.heading} smallPrint={closing.smallPrint} />;
}

/**
 * Service structured data (SVC-03): only what the page states. Name and
 * description are the service's approved card copy; provider is the LLP.
 */
export function ServiceJsonLd({ service }: { service: Service }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.card.title,
        description: `${service.card.oneLine} ${service.hero.h1}`,
        serviceType: service.card.title,
        areaServed: service.audience === "us" ? "US" : "IN",
        provider: { "@type": "Organization", name: LEGAL_NAME },
      }}
    />
  );
}
