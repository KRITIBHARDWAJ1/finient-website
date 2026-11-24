/**
 * Homepage FAQ: six questions and answers, word for word from the brief
 * (p.8–9, HOME-17). Bracketed values are pending.
 *
 * The two fee answers stay off the page (and out of FAQPage data) until the
 * client decides: Q2 on retainer pricing and whether fees are published
 * (pending-data.md A1); Q3 on loan fees, which must first be checked against
 * each lender agreement (A3, LEG-10).
 */
import { pending } from "../../lib/content/field.ts";
import type { FaqSet } from "../types/faq.ts";

export const HOME_FAQ: FaqSet = {
  id: "home",
  items: [
    {
      id: "virtual-cfo-vs-accountant",
      question: "What does a virtual CFO do that my accountant doesn't?",
      answer:
        "Your accountant records what happened and files the returns. A CFO uses those numbers to tell you what to do next: which product to push, how much stock to hold, when to borrow and how much.",
    },
    {
      id: "cost",
      question: "What does it cost?",
      answer: [
        "Monthly retainers start at ",
        pending("A1", "[X]"),
        " for a business at ",
        pending("A1", "[X Cr]"),
        " turnover. We quote a fixed fee after the health check.",
      ],
      hiddenUntil: "A1",
    },
    {
      id: "loan-fees",
      question: "Do you charge for arranging a loan?",
      answer: [
        pending(
          "A3",
          "[Home loans and LAP: no fee to you; the lender pays us. Business loans: a success fee of [X%] of the sanctioned amount, agreed in writing before we start.]",
        ),
      ],
      hiddenUntil: "A3",
    },
    {
      id: "audits",
      question: "Do you do audits?",
      answer:
        "No. Finient does not do statutory or tax audits, or issue certificates that need a practising CA's signature. We work with your existing auditor and get the books audit-ready.",
    },
    {
      id: "junior-handling",
      question: "Will a junior handle my account?",
      answer:
        "A partner leads every engagement and joins the monthly review. Day-to-day accounting is done by our team under that partner.",
    },
    {
      id: "outside-mumbai",
      question: "Do you work outside Mumbai?",
      answer: [
        "Yes. Most of our work is online; we visit for kick-off and bank meetings in ",
        pending("A8", "[Mumbai, Thane, Navi Mumbai and Pune]"),
        ".",
      ],
    },
  ],
};
