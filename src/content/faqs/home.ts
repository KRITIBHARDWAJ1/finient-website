/**
 * Homepage FAQ: the six questions marked "[also on homepage]" in Addendum 3
 * (FAQ page, 26 Nov 2026), word for word. Addendum 3 replaces the brief's
 * homepage FAQ. Bracketed values are pending.
 *
 * Addendum 2 §5: loan fees and commissions must not appear anywhere, so the
 * brief's "Do you charge for arranging a loan?" question is removed.
 *
 * "30+" banks and NBFCs: Addendum 2 brackets this count ("[30]+"; it must
 * equal the names on the Lending Partners page), so it is read from stats.ts,
 * the same value (B4) used everywhere on the site.
 *
 * IDs are the questions' anchor links (Addendum 3: "give each question its own
 * anchor link, for example /faq#cfo-lock-in"), prefixed by their Addendum 3
 * group. When the service-page groups (T5) and the /faq page (T6) are built, these
 * six items move into their group files and the homepage set is derived from
 * them, so each answer has one source.
 */
import { pending } from "../../lib/content/field.ts";
import { LENDER_COUNT } from "../stats.ts";
import type { FaqSet } from "../types/faq.ts";

export const HOME_FAQ: FaqSet = {
  id: "home",
  items: [
    {
      // Addendum 3, Q1
      id: "about-what-we-do",
      question: "What does Finient do?",
      answer: [
        "We are a finance partner for growing businesses. We run your monthly MIS and finance function as an outsourced CFO, arrange business and home loans through ",
        LENDER_COUNT,
        " banks and NBFCs, and keep your GST, TDS, income tax and ROC filings on time. We also help companies prepare for an SME IPO, run due diligence and raise equity.",
      ],
    },
    {
      // Addendum 3, Q3
      id: "about-ca-firm-audits",
      question: "Are you a CA firm? Do you do audits?",
      answer:
        "No. Finient Growth Advisory LLP is not a firm of Chartered Accountants, and we do not carry out statutory audits, tax audits or certification work. We get your books audit-ready and work alongside the auditor you appoint.",
    },
    {
      // Addendum 3, Q4
      id: "about-location",
      question: "Where are you based? Do you work outside Mumbai?",
      answer: [
        "Our office is in Mulund, Mumbai. Most of our work happens online, so we work with clients across India. We visit in person for the kick-off and for bank meetings in ",
        pending("A8", "[Mumbai, Thane, Navi Mumbai and Pune]"),
        ".",
      ],
    },
    {
      // Addendum 3, Q5
      id: "about-getting-started",
      question: "How do we get started?",
      answer: "It takes four steps:",
      list: [
        "A 20-minute call with a partner. No preparation needed.",
        "A free finance health check or loan eligibility review, with a written list of what to fix first.",
        ["A proposal with a fixed fee within ", pending("A11", "[2]"), " working days."],
        ["Onboarding in about ", pending("A11", "[2]"), " weeks."],
      ],
    },
    {
      // Addendum 3, Q7
      id: "cfo-vs-accountant",
      question: "What does a virtual CFO do that my accountant doesn't?",
      answer:
        "Your accountant records what happened and files the returns. A CFO uses those numbers to decide what happens next: which product or customer to push, how much stock to carry, when to borrow and how much, and where cash will be tight before it gets tight.",
    },
    {
      // Addendum 3, Q10 (confirmed pricing, Addendum 2 §5; prices exclude GST)
      id: "cfo-cost",
      question: "What does it cost?",
      answer:
        "CFO retainers start at ₹50,000 a month for businesses up to about ₹25 crore turnover, and at ₹1,00,000 a month for ₹25–100 crore, plus GST. Larger businesses and those raising capital get a quote after a free health check. The fee is fixed; there is no hourly billing.",
    },
  ],
};
