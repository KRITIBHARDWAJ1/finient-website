/**
 * Contact (/contact), CO-02 and T8: the enquiry form (LEAD-04…06) beside the
 * office details. Heading and small print are the brief's closing-band copy
 * (p.9), the promise the form makes.
 *
 * Contact details: the registered office is confirmed (Addendum 2 §1); phone,
 * email, WhatsApp, hours and map link are still to come (D6) and show as
 * marked placeholders. The form is a preview until a CRM is chosen (E1): it
 * says so, and a launch build fails here until delivery is connected (TD-23).
 */
import { Suspense } from "react";
import type { Metadata } from "next";
import { HOME_BANDS } from "@/content/home";
import { SITE, formatAddress } from "@/content/site";
import { ENQUIRY_DELIVERY } from "@/lib/lead/enquiry";
import { assertNotPendingAtLaunch } from "@/lib/launch";
import { Container } from "@/components/layout/container";
import { PendingMark } from "@/components/content/pending";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { StepList } from "@/components/ui/step-list";
import type { Field } from "@/content/types/common";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to a partner at Finient Growth Advisory. Tell us where the business is today.",
  alternates: { canonical: "/contact" },
};

function closingBand() {
  const band = HOME_BANDS.find((b) => b.type === "closing");
  if (!band || band.type !== "closing") throw new Error("Homepage closing band missing");
  return band;
}

/** The homepage's "How we start" band (brief p.7): what happens after an enquiry (LEAD-10). */
function howWeStart() {
  const band = HOME_BANDS.find((b) => b.type === "howWeStart");
  if (!band || band.type !== "howWeStart") throw new Error("Homepage how-we-start band missing");
  return band;
}

function Detail<T>({ term, field, format }: { term: string; field: Field<T>; format: (v: T) => string }) {
  return (
    <div className="border-t border-cream/15 py-5">
      <dt className="text-xs uppercase tracking-[0.14em] text-cream/55">{term}</dt>
      <dd className="mt-2 leading-7 text-cream/90">
        {field.kind === "pending" ? <PendingMark value={field} label={term} /> : format(field.value)}
      </dd>
    </div>
  );
}

export default function ContactPage() {
  // TD-23: the form must not go live without a delivery route (CRM, E1).
  assertNotPendingAtLaunch(ENQUIRY_DELIVERY.id);
  const band = closingBand();
  const start = howWeStart();
  const { contact } = SITE;

  return (
    <>
      <section aria-labelledby="contact-heading" className="bg-white">
        <Container className="grid gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow text-navy/70">Talk to a partner</p>
            <h1 id="contact-heading" className="mt-6 max-w-[20ch] text-[2.5rem] leading-[1.06] sm:text-[3.25rem]">
              {band.heading}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-navy/70">{band.smallPrint}</p>
            <div className="mt-12">
              <Suspense fallback={<p className="text-navy/60">Loading the form…</p>}>
                <EnquiryForm submitLabel={band.buttonLabel} />
              </Suspense>
            </div>
          </div>

          <aside aria-labelledby="office-heading" className="surface-dark self-start bg-ink px-7 py-9 text-cream sm:px-10 lg:col-span-5 lg:sticky lg:top-8">
            <h2 id="office-heading" className="font-display text-[1.875rem] leading-tight text-white">
              Our office
            </h2>
            <dl className="mt-6">
              <Detail term="Address" field={contact.officeAddress} format={formatAddress} />
              <Detail term="Phone" field={contact.phone} format={(v) => v} />
              <Detail term="WhatsApp" field={contact.whatsapp} format={(v) => v} />
              <Detail term="Email" field={contact.email} format={(v) => v} />
              <Detail term="Hours" field={contact.hours} format={(v) => v} />
              <Detail term="Map" field={contact.mapUrl} format={() => "View on map"} />
            </dl>
          </aside>
        </Container>
      </section>

      {/* What happens after an enquiry: the brief's four steps, with its pending numbers. */}
      <Section tone="cream" labelledBy="start-heading">
        <SectionHeading id="start-heading" title={start.title} />
        <StepList steps={start.steps} className="mt-14" />
      </Section>
    </>
  );
}
