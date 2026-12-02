/**
 * Structured data builders (SEO-04, SVC-03) and safe serialisation.
 *
 * FAQPage data only ever contains approved, final text (TD-20): it leaves out
 * questions hidden until a decision (fee answers, LEG-10) and any answer that
 * still contains a pending value, so placeholders never reach search engines.
 */
import { copyToText } from "../content/copy.ts";
import { hasPending, visibleFaqItems } from "../content/faq.ts";
import type { FaqSet } from "../../content/types/faq.ts";

export interface FaqPageJsonLd {
  readonly "@context": "https://schema.org";
  readonly "@type": "FAQPage";
  readonly mainEntity: readonly {
    readonly "@type": "Question";
    readonly name: string;
    readonly acceptedAnswer: { readonly "@type": "Answer"; readonly text: string };
  }[];
}

/** FAQPage for a set, or null when no item is publishable yet. */
export function faqPageJsonLd(set: FaqSet): FaqPageJsonLd | null {
  const publishable = visibleFaqItems(set).filter(
    (item) => !hasPending(item.answer) && !(item.list ?? []).some(hasPending) && !(item.after && hasPending(item.after)),
  );
  if (publishable.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: publishable.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: [copyToText(item.answer), ...(item.list ?? []).map(copyToText), ...(item.after ? [copyToText(item.after)] : [])].join(" "),
      },
    })),
  };
}

/**
 * JSON for a <script type="application/ld+json"> element. "<" is replaced
 * with its unicode escape, as the Next.js JSON-LD guide recommends, so text
 * like "</script>" can't end the element early.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
