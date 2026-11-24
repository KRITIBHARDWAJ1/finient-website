/**
 * Which FAQ items appear on a page. Items with `hiddenUntil` stay off the
 * page until that pending-data.md decision is made (e.g. fee answers, LEG-10).
 */
import type { Faq, FaqSet } from "../../content/types/faq.ts";
import type { Copy } from "../../content/types/common.ts";

export function visibleFaqItems(set: FaqSet): readonly Faq[] {
  return set.items.filter((item) => item.hiddenUntil === undefined);
}

/** True when Copy still contains a pending value. */
export function hasPending(copy: Copy): boolean {
  return typeof copy !== "string" && copy.some((part) => typeof part !== "string");
}
