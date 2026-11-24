import { ONE_LINE_DESCRIPTION } from "@/lib/brand";
import { Section } from "@/components/layout/section";

/**
 * Temporary holding page. The site shell (header, footer, mobile bar) comes
 * from the root layout; the real 14-band homepage is built in T10.
 * Shows only values fixed in the brief; no pending client data.
 */
export default function Home() {
  return (
    <Section className="flex flex-1 items-center" labelledBy="holding-heading">
      <div className="max-w-2xl">
        <div className="h-1 w-16 rounded-full bg-gold" aria-hidden="true" />
        <h1 id="holding-heading" className="mt-6 text-3xl text-navy sm:text-4xl">
          Website in development
        </h1>
        <p className="mt-4 text-lg leading-8 text-navy/80">{ONE_LINE_DESCRIPTION}</p>
      </div>
    </Section>
  );
}
