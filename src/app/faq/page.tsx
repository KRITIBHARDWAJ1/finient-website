/**
 * FAQ (/faq): all Addendum 3 questions in its seven groups (FAQ_PAGE_GROUPS),
 * from the same source as the homepage and service pages, so an edit in one
 * place updates every page. One FAQPage block for the page, with only answers
 * free of pending values (TD-20); Q39 stays hidden until A6 is decided.
 */
import type { Metadata } from "next";
import { FAQ_PAGE_GROUPS } from "@/content/faqs/index";
import { faqPageJsonLd } from "@/lib/seo/json-ld";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqExplorer } from "@/components/faq/faq-explorer";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers on CFO services, business and home loans, compliance, SME IPOs, due diligence and fundraising.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const structuredData = faqPageJsonLd({ id: "home", items: FAQ_PAGE_GROUPS.flatMap((g) => g.items) });
  return (
    <>
      <section aria-labelledby="faq-page-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
        <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
        <Container className="py-20 sm:py-24">
          <p className="eyebrow text-cream/75">FAQ</p>
          <h1 id="faq-page-heading" className="hero-rise mt-7 text-[2.5rem] leading-[1.06] text-white sm:text-[3.5rem] xl:text-[4.25rem]">
            Frequently asked questions
          </h1>
        </Container>
      </section>
      <section aria-label="Questions" className="bg-white py-16 sm:py-20">
        <Container>
          <FaqExplorer groups={FAQ_PAGE_GROUPS} />
        </Container>
      </section>
      {structuredData ? <JsonLd data={structuredData} /> : null}
    </>
  );
}
