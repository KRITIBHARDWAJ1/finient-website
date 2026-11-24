/**
 * Note box (CMP-02, IPO-05): a boxed note near the top of a page, e.g. "We
 * don't provide statutory audit…". role="note" marks it as an aside; the icon
 * and border are decorative, so meaning never depends on colour (NFR-01).
 */
import type { Copy } from "@/content/types/common";
import { CopyText } from "@/components/content/pending";
import { InfoIcon } from "./icons";

const TONES = {
  info: "border-navy/15 bg-cream",
  disclaimer: "border-gold/60 bg-gold/10",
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
    <div role="note" className={`flex gap-3 rounded-xl border p-4 text-navy sm:p-5 ${TONES[tone]} ${className}`}>
      <InfoIcon className="mt-0.5 size-5 shrink-0" />
      <div className="text-sm leading-6">
        {title ? <p className="font-semibold">{title}</p> : null}
        <p className={title ? "mt-1" : ""}>
          <CopyText copy={body} />
        </p>
      </div>
    </div>
  );
}
