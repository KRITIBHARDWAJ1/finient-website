/**
 * FAQ accordion (HOME-17, SVC-03). Built on <details>/<summary>, which are
 * keyboard-operable and announce open/closed state natively, and work without
 * JavaScript. Hidden items (e.g. fee answers, LEG-10) are left out.
 *
 * Emits FAQPage structured data with only approved, final answers (TD-20).
 */
import type { Faq, FaqSet } from "@/content/types/faq";
import { visibleFaqItems } from "@/lib/content/faq";
import { faqPageJsonLd } from "@/lib/seo/json-ld";
import { CopyText } from "@/components/content/pending";
import { JsonLd } from "@/components/seo/json-ld";

/** Plus that becomes a minus when the question is open (decorative). */
function ToggleIcon() {
  return (
    <span
      aria-hidden="true"
      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-current/20 transition-colors group-open:border-gold group-hover:border-current/50"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M2 7h10" />
        <path d="M7 2v10" className="origin-center transition-transform duration-200 group-open:scale-y-0" />
      </svg>
    </span>
  );
}

/** One answer: its text, then its numbered or bulleted list and closing line, if any. */
export function FaqAnswer({ item }: { item: Faq }) {
  return (
    <>
      <CopyText copy={item.answer} />
      {item.list ? (
        item.bulleted ? (
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-gold">
            {item.list.map((entry, i) => (
              <li key={i}>
                <CopyText copy={entry} />
              </li>
            ))}
          </ul>
        ) : (
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 marker:text-gold">
            {item.list.map((entry, i) => (
              <li key={i}>
                <CopyText copy={entry} />
              </li>
            ))}
          </ol>
        )
      ) : null}
      {item.after ? (
        <p className="mt-3">
          <CopyText copy={item.after} />
        </p>
      ) : null}
    </>
  );
}

/**
 * `structuredData={false}` when the page emits one FAQPage for several groups
 * itself (a page should carry one FAQPage block).
 */
export function FaqAccordion({
  set,
  className = "",
  structuredData: emit = true,
}: {
  set: FaqSet;
  className?: string;
  structuredData?: boolean;
}) {
  const items = visibleFaqItems(set);
  const structuredData = emit ? faqPageJsonLd(set) : null;

  return (
    <div className={className}>
      <div className="divide-y divide-current/12 border-y border-current/12">
        {items.map((item) => (
          // Each question has its own anchor (Addendum 3), e.g. /#cfo-cost.
          <details key={item.id} id={item.id} className="group scroll-mt-6">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium leading-7 tracking-[-0.005em] [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <ToggleIcon />
            </summary>
            <div className="max-w-2xl pb-7 pr-12 text-base leading-8 opacity-80">
              <FaqAnswer item={item} />
            </div>
          </details>
        ))}
      </div>
      {structuredData ? <JsonLd data={structuredData} /> : null}
    </div>
  );
}
