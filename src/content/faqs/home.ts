/**
 * Homepage FAQ: the six questions marked "[also on homepage]" in Addendum 3
 * (FAQ page, 26 Nov 2026). Addendum 3 replaces the brief's homepage FAQ.
 *
 * The questions themselves live once, in addendum3.ts, so an edit there
 * updates the homepage, the service pages and (later) the /faq page together.
 * Addendum 2 §5: loan fees and commissions must not appear anywhere, so the
 * brief's "Do you charge for arranging a loan?" question is removed.
 */
import { ABOUT_FAQS, CFO_FAQS } from "./addendum3.ts";
import type { FaqSet } from "../types/faq.ts";

export const HOME_FAQ: FaqSet = {
  id: "home",
  items: [
    ABOUT_FAQS.whatWeDo, // Q1
    ABOUT_FAQS.caFirmAudits, // Q3
    ABOUT_FAQS.location, // Q4
    ABOUT_FAQS.gettingStarted, // Q5
    CFO_FAQS.vsAccountant, // Q7
    CFO_FAQS.cost, // Q10
  ],
};
