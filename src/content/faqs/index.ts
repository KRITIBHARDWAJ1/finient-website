/** All FAQ sets by ID. Service-page sets are added with their pages in T5. */
import type { FaqSet, FaqSetId } from "../types/faq.ts";
import { HOME_FAQ } from "./home.ts";

export const FAQ_SETS: Readonly<Record<FaqSetId, FaqSet>> = {
  home: HOME_FAQ,
};
