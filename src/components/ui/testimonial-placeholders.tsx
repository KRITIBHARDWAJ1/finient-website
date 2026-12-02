/**
 * Grey testimonial placeholder blocks (Addendum 2 §6): homepage band 9 (two
 * CFO, one loans), CFO Services page (four), Capital Advisory page (three).
 * Nothing goes live until Finient confirms each client's written approval.
 * No sample quotes, names or star ratings, and no status text: each block
 * shows only its service tag. The grey lines and the quotation mark are
 * decorative, so screen readers skip them. Shown in every build, including
 * launch: they hold no bracketed or invented text (TD-23 exception).
 */
export type TestimonialService = "CFO Services" | "Capital Advisory";

export function TestimonialPlaceholders({
  slots,
  columns = 3,
  flushEdges = false,
  className = "",
}: {
  slots: readonly TestimonialService[];
  columns?: 2 | 3 | 4;
  /** Single row only: align the first and last blocks with the page edges. */
  flushEdges?: boolean;
  className?: string;
}) {
  const grid = columns === 4 ? "md:grid-cols-2 xl:grid-cols-4" : columns === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <ul className={`grid gap-px bg-navy/10 ${grid} ${className}`}>
      {slots.map((service, i) => (
        <li key={i} data-pending="B9" className={`flex flex-col bg-white px-0 py-8 md:px-8 ${flushEdges ? "md:first:pl-0 md:last:pr-0" : ""}`}>
          <span aria-hidden="true" className="font-display text-6xl leading-none text-gold/35">
            “
          </span>
          <div aria-hidden="true" className="mt-4 space-y-3">
            <div className="h-2.5 w-full rounded-xs bg-navy/[0.07]" />
            <div className="h-2.5 w-11/12 rounded-xs bg-navy/[0.07]" />
            <div className="h-2.5 w-4/5 rounded-xs bg-navy/[0.07]" />
            <div className="h-2.5 w-3/5 rounded-xs bg-navy/[0.07]" />
          </div>
          <div className="mt-8 flex items-center gap-3" aria-hidden="true">
            <div className="size-10 rounded-full bg-navy/[0.07]" />
            <div className="space-y-2">
              <div className="h-2 w-28 rounded-xs bg-navy/[0.07]" />
              <div className="h-2 w-20 rounded-xs bg-navy/[0.07]" />
            </div>
          </div>
          <p className="mt-8 border-t border-navy/10 pt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-navy/70">
            {service}
          </p>
        </li>
      ))}
    </ul>
  );
}
