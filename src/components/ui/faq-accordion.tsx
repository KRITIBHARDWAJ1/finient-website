/**
 * FAQ accordion (HOME-17, SVC-03). Built on <details>/<summary>, which are
 * keyboard-operable and announce open/closed state natively, and work without
 * JavaScript. Hidden items (e.g. fee answers, LEG-10) are left out.
 *
 * Emits FAQPage structured data with only approved, final answers (TD-20).
 */
import type { FaqSet } from "@/content/types/faq";
import { visibleFaqItems } from "@/lib/content/faq";
import { faqPageJsonLd } from "@/lib/seo/json-ld";
import { CopyText } from "@/components/content/pending";
import { JsonLd } from "@/components/seo/json-ld";
import { ChevronDownIcon } from "./icons";

export function FaqAccordion({ set, className = "" }: { set: FaqSet; className?: string }) {
  const items = visibleFaqItems(set);
  const structuredData = faqPageJsonLd(set);

  return (
    <div className={className}>
      <div className="divide-y divide-navy/10 border-y border-navy/10">
        {items.map((item) => (
          // Each question has its own anchor (Addendum 3), e.g. /#cfo-cost.
          <details key={item.id} id={item.id} className="group scroll-mt-6">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <ChevronDownIcon className="size-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <div className="pb-5 pr-9 text-sm leading-7 opacity-90">
              <CopyText copy={item.answer} />
              {item.list ? (
                <ol className="mt-3 list-decimal space-y-1.5 pl-5">
                  {item.list.map((entry, i) => (
                    <li key={i}>
                      <CopyText copy={entry} />
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
          </details>
        ))}
      </div>
      {structuredData ? <JsonLd data={structuredData} /> : null}
    </div>
  );
}
