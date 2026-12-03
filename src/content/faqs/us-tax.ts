/**
 * US Taxation FAQ: the brief's own six questions (p.20–21). Addendum 3 does
 * not cover this page ("the US Taxation page keeps its own FAQs from the
 * brief"). Bracketed values are pending: overlap hours (G5) and the contract
 * term (A5).
 */
import { pending } from "../../lib/content/field.ts";
import type { Faq } from "../types/faq.ts";

export const US_TAX_FAQS: readonly Faq[] = [
  {
    id: "us-location",
    question: "Where is the work done?",
    answer: [
      "In Mumbai, India, with ",
      pending("G5", "[X]"),
      " hours' overlap with US Eastern time. We say this upfront because you'll need it for your client consents.",
    ],
  },
  {
    id: "us-consent",
    question: "Do we need client consent?",
    // The template itself is still to come (G3), so the sentence that relies on it is pending.
    answer: ["Yes. Section 7216 requires it for preparers outside the US. ", pending("G3", "[Our template covers it.]")],
  },
  {
    id: "us-signing",
    question: "Who signs the return?",
    answer: "Your CPA or EA reviews and signs. We deliver review-ready work.",
  },
  {
    id: "us-white-label",
    question: "Is it white-label?",
    answer: "Yes. Your clients deal only with your firm.",
  },
  {
    id: "us-contract",
    question: "Is there a contract?",
    answer: [pending("A5", "[Month to month after the first X months.]")],
  },
  {
    id: "us-revisions",
    question: "Revisions?",
    answer: "Included. Review comments are usually actioned within one business day.",
  },
];
