/**
 * Internal design-system preview (T4, TD-19). Shows every shared component
 * with real content from src/content/ — no invented copy.
 *
 * - Not linked from the navigation; excluded from the sitemap (T12).
 * - noindex, like the rest of the pre-launch site.
 * - Unavailable on the production deployment: a server-side check of
 *   VERCEL_ENV returns 404 there. Available locally and on Vercel Preview.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { internalRoutesEnabled } from "@/lib/internal-routes";
import { HOME_BANDS, type HomeBand } from "@/content/home";
import { HOME_FAQ } from "@/content/faqs/home";
import { INDUSTRIES } from "@/content/industries";
import { FOOTER_LEGAL } from "@/content/legal";
import { SERVICES } from "@/content/services/index";
import { SITE } from "@/content/site";
import { STATS } from "@/content/stats";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FieldValue } from "@/components/content/pending";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { NoteBox } from "@/components/ui/note-box";
import { ServiceCard } from "@/components/ui/service-card";
import { StepList } from "@/components/ui/step-list";
import { Tabs } from "@/components/ui/tabs";
import { TickList } from "@/components/ui/tick-list";

/**
 * Metadata goes through the same gate: a static `metadata` export would still
 * put this page's title into the production 404 response.
 */
export function generateMetadata(): Metadata {
  if (!internalRoutesEnabled(process.env.VERCEL_ENV)) notFound();
  return {
    title: "Design system (internal)",
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}

const band = <T extends HomeBand["type"]>(type: T) =>
  HOME_BANDS.find((b): b is Extract<HomeBand, { type: T }> => b.type === type)!;

export default function DesignSystemPage() {
  if (!internalRoutesEnabled(process.env.VERCEL_ENV)) notFound();

  const hero = band("hero");
  const whyOneFirm = band("whyOneFirm");
  const howWeStart = band("howWeStart");
  const inbox = band("monthlyInbox");

  return (
    <>
      <Section tone="cream" labelledBy="ds-title">
        <SectionHeading
          id="ds-title"
          level={1}
          eyebrow="Internal · not linked · noindex · unavailable in production"
          title="Design system"
          intro="Shared T4 components rendered with real content from src/content/. Pending client values appear as marked placeholders."
        />
      </Section>

      <Section labelledBy="ds-buttons">
        <SectionHeading id="ds-buttons" title="Buttons" />
        <div className="mt-8 space-y-6">
          {SERVICES.map((s) => (
            <div key={s.slug} className="flex flex-wrap items-center gap-3">
              <span className="w-full text-sm text-navy/70 sm:w-56">{s.card.title}</span>
              {s.hero.ctas.map((cta, i) => (
                <CtaButton key={i} cta={cta} />
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section tone="navy" labelledBy="ds-dark">
        <SectionHeading id="ds-dark" eyebrow={hero.eyebrow} title={hero.h1} intro={hero.subhead} />
        <div className="mt-8 flex flex-wrap gap-3">
          {hero.ctas.map((cta, i) => (
            <CtaButton key={i} cta={cta} surface="dark" />
          ))}
        </div>
      </Section>

      <Section tone="cream" labelledBy="ds-cards">
        <SectionHeading id="ds-cards" title="Cards" />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="ds-steps">
        <SectionHeading id="ds-steps" title={howWeStart.title} />
        <StepList steps={howWeStart.steps} className="mt-8" />
      </Section>

      <Section tone="cream" labelledBy="ds-table">
        <SectionHeading id="ds-table" title={whyOneFirm.heading} intro={whyOneFirm.body} />
        <DataTable
          className="mt-8"
          caption={whyOneFirm.title}
          columns={["", ...whyOneFirm.comparison.columns]}
          rows={whyOneFirm.comparison.rows.map((r) => [r.topic, r.typical, r.withFinient])}
        />
      </Section>

      <Section labelledBy="ds-notes">
        <SectionHeading id="ds-notes" title="Note boxes" />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <NoteBox tone="info" body={HOME_FAQ.items.find((q) => q.id === "about-ca-firm-audits")!.answer} />
          <NoteBox tone="disclaimer" body={FOOTER_LEGAL.paragraphs[1]} />
        </div>
      </Section>

      <Section tone="cream" labelledBy="ds-tabs">
        <SectionHeading id="ds-tabs" title="Tabs" />
        <div className="mt-8">
          <Tabs
            groupId="industries"
            label="Industries"
            param="industry"
            tabs={INDUSTRIES.map((industry) => ({
              id: industry.slug,
              label: industry.chipLabel,
              content: (
                <Card>
                  <h3 className="text-lg">{industry.sector}</h3>
                  <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold">What we watch</dt>
                      <dd className="mt-1 leading-6">{industry.watch}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold">Typical work</dt>
                      <dd className="mt-1 leading-6">{industry.typicalWork}</dd>
                    </div>
                  </dl>
                </Card>
              ),
            }))}
          />
        </div>
      </Section>

      <Section labelledBy="ds-faq">
        <SectionHeading id="ds-faq" title="FAQ accordion" />
        <FaqAccordion set={HOME_FAQ} className="mt-8 max-w-3xl" />
      </Section>

      <Section tone="cream" labelledBy="ds-pending">
        <SectionHeading id="ds-pending" title="Placeholders and lists" />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <dl className="space-y-3 text-sm">
              {STATS.map((stat) => (
                <div key={stat.id} className="flex flex-wrap justify-between gap-2">
                  <dt>{stat.label}</dt>
                  <dd>
                    <FieldValue field={stat.figure} format={(f) => String(f.value)} label={stat.label} />
                  </dd>
                </div>
              ))}
              <div className="flex flex-wrap justify-between gap-2">
                <dt>Phone</dt>
                <dd>
                  <FieldValue field={SITE.contact.phone} format={(v) => v} label="Phone" />
                </dd>
              </div>
            </dl>
          </Card>
          <Card>
            <TickList items={inbox.items} />
            <div className="mt-6">
              <PrimaryCtaLink />
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
