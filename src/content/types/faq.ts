/** FAQ content types. Each page with an FAQ gets FAQPage structured data (SEO-04). */
import type { PendingId } from "../pending.ts";
import type { ServiceSlug } from "./services.ts";
import type { Copy } from "./common.ts";

/** One set per page: the homepage and each service page (T5). */
export type FaqSetId = "home" | ServiceSlug;

export interface Faq {
  /** Also the question's anchor (Addendum 3: "give each question its own anchor link"). */
  readonly id: string;
  readonly question: string;
  readonly answer: Copy;
  /** Optional list shown after the answer text (e.g. "How do we get started?" steps, Addendum 3). */
  readonly list?: readonly Copy[];
  /** Show the list with bullets instead of numbers (Addendum 3 Q8, Q18). */
  readonly bulleted?: boolean;
  /** Optional sentence after the list (Addendum 3 Q18). */
  readonly after?: Copy;
  /**
   * Leave the question off the page until this pending-data.md item is
   * settled (e.g. Addendum 3 Q39, A6). Hidden questions are also left out of
   * the FAQPage structured data.
   */
  readonly hiddenUntil?: PendingId;
}

/** A titled group within a set (Capital Advisory shows two Addendum 3 groups). */
export interface FaqGroup {
  readonly title: string;
  readonly items: readonly Faq[];
}

export interface FaqSet {
  readonly id: FaqSetId;
  readonly items: readonly Faq[];
}
