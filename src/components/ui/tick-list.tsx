import type { Copy } from "@/content/types/common";
import { CopyText } from "@/components/content/pending";
import { CheckIcon } from "./icons";

/** Bulleted list with small gold check marks (service ticks, "who it's for"). The list carries the meaning; icons are decorative. */
export function TickList({ items, className = "" }: { items: readonly Copy[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[0.9375rem] leading-6">
          <CheckIcon className="mt-1 size-4 shrink-0 text-gold" strokeWidth={2} />
          <span>
            <CopyText copy={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}
