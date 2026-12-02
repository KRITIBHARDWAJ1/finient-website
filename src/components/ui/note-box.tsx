/**
 * Note box (CMP-02, IPO-05): a note near the top of a page, e.g. "We don't
 * provide statutory audit…". A gold rule on the left marks it as an aside
 * (TD-27); role="note" carries the meaning, so it never depends on colour.
 */
import type { Copy } from "@/content/types/common";
import { CopyText } from "@/components/content/pending";
import { InfoIcon } from "./icons";

const TONES = {
  info: "border-navy/40 bg-cream",
  disclaimer: "border-gold bg-gold/[0.07]",
} as const;

export function NoteBox({
  body,
  title,
  tone = "info",
  className = "",
}: {
  body: Copy;
  title?: string;
  tone?: keyof typeof TONES;
  className?: string;
}) {
  return (
    <div role="note" className={`flex gap-4 border-l-2 px-5 py-4 text-navy sm:px-6 sm:py-5 ${TONES[tone]} ${className}`}>
      <InfoIcon className="mt-0.5 size-5 shrink-0 opacity-70" />
      <div className="text-[0.9375rem] leading-7">
        {title ? <p className="font-semibold">{title}</p> : null}
        <p className={title ? "mt-1" : ""}>
          <CopyText copy={body} />
        </p>
      </div>
    </div>
  );
}
