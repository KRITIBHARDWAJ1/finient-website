import type { Copy } from "@/content/types/common";
import { CopyText } from "@/components/content/pending";
import { CheckIcon } from "./icons";

/** Bulleted list with check marks (service ticks, "who it's for"). The list itself carries the meaning; icons are decorative. */
export function TickList({ items, className = "" }: { items: readonly Copy[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-sm leading-6">
          <CheckIcon className="mt-0.5 size-5 shrink-0 text-gold" />
          <span>
            <CopyText copy={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}
