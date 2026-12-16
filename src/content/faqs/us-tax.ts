/**
 * US Tax Preparation FAQ: the brief's own six questions (p.20–21). Addendum 3 does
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
    // The brief adds "with [X] hours' overlap with US Eastern time"; the hours are unconfirmed (G5).
    answer: "In Mumbai, India. We say this upfront because you'll need it for your client consents.",
  },
  {
    id: "us-consent",
    question: "Do we need client consent?",
    // The brief adds "Our template covers it."; the template is still to come (G3), so that sentence waits for it.
    answer: "Yes. Section 7216 requires it for preparers outside the US.",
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
    // The whole answer is still to come (A5), so the question stays off the page until then.
    answer: [pending("A5", "[Month to month after the first X months.]")],
    hiddenUntil: "A5",
  },
  {
    id: "us-revisions",
    question: "Revisions?",
    answer: "Included. Review comments are usually actioned within one business day.",
  },
];
