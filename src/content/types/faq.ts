/** FAQ content types. Each page with an FAQ gets FAQPage structured data (SEO-04). */
import type { PendingId } from "../pending.ts";
import type { Copy } from "./common.ts";

/** One set per page. Service-page sets are added with their pages in T5. */
export type FaqSetId = "home";

export interface Faq {
  readonly id: string;
  readonly question: string;
  readonly answer: Copy;
  /** Optional list shown after the answer text (e.g. "How do we get started?" steps, Addendum 3). */
  readonly list?: readonly Copy[];
  /**
   * Leave the question off the page until this pending-data.md item is
   * settled, e.g. fee answers (LEG-10). Hidden questions are also left out of
   * the FAQPage structured data.
   */
  readonly hiddenUntil?: PendingId;
}

export interface FaqSet {
  readonly id: FaqSetId;
  readonly items: readonly Faq[];
}
