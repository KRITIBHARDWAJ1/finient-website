/**
 * About page (/about). The company profile is the client's ("Additional Info",
 * 9 Dec 2026, §1), word for word: the medium version is the page introduction
 * and the full version is the page body (ABT-01). It replaces Addendum 2's
 * story. Milestones are Addendum 2's (ABT-02); "How we work" is the brief's
 * (p.22, ABT-03). Office photos are pending (D5), so none are shown.
 *
 * The profile says the lending practice has "arranged" ₹750 crore; the key
 * facts (stats.ts) say "disbursed". Both are the client's own wording for
 * their own context: keep each as supplied.
 */
export const ABOUT = {
  h1: "We've sat on both sides of the table: with the promoter and with the lender.",
  /** Medium company profile (about 75 words). */
  intro:
    "Finient Growth Advisory LLP helps promoter-led businesses run on numbers and raise the money they need. We act as an outsourced CFO, delivering a monthly MIS, cash flow plans and controls. We arrange working capital, term loans, home loans and loans against property through 30+ banks and NBFCs. And we keep GST, TDS, income tax and ROC filings on time. Since 2012, our lending practice has arranged more than ₹750 crore across 500+ loans.",
  /** First sentence of the medium profile: the page's meta description. */
  metaDescription:
    "Finient Growth Advisory LLP helps promoter-led businesses run on numbers and raise the money they need.",
  /** Full company profile (about 200 words), one entry per paragraph. */
  profile: [
    "Finient Growth Advisory LLP is a Mumbai-based finance partner for growing businesses. We work with promoter-led companies with turnover between ₹5 crore and ₹500 crore, in manufacturing, services, logistics, education and the performing arts, and with individuals buying or refinancing property.",
    "Most businesses use one person for accounts, another for loans and a third for advice, and nobody sees the whole picture. At Finient, the team that closes your books every month also prepares your loan file and sits with you in the bank meeting, so the numbers the lender sees are the numbers you run the business on.",
    "Our lending practice began in 2012 and has arranged more than ₹750 crore across 500+ loans with public sector banks, private banks, NBFCs and housing finance companies. Our CFO practice delivers the monthly MIS, budgets, cash flow forecasts, due diligence and SME IPO readiness that promoter-led businesses need as they grow. Partners CA Bhavik Doshi and Kashyap Joshi lead a team of 25+ finance professionals from our office in Mulund, Mumbai.",
    "Finient Growth Advisory LLP (LLPIN ADD-8940) was incorporated on 5 November 2026.",
  ],
  milestones: [
    { when: "2012", what: "Lending practice begins" },
    { when: "2012", what: "Bhavik Doshi qualifies as a CA" },
    { when: "2014", what: "Finient Capital set up" },
    { when: "5 November 2026", what: "Finient Growth Advisory LLP incorporated" },
  ],
  principlesTitle: "How we work",
  principles: [
    { title: "Numbers before opinions.", body: "Every recommendation comes with the figure behind it." },
    { title: "One partner, one phone number.", body: "You won't be passed around." },
    {
      title: "We say no when we're not the right fit.",
      body: "If a compliance plan is all you need, that's what we'll suggest.",
    },
    {
      title: "On time, or told in advance.",
      body: "If a filing or report is at risk, you hear from us before the due date.",
    },
  ],
} as const;
