/**
 * About page (/about). Addendum 2 (26 Nov 2026) replaces the brief's story and
 * milestones (ABT-01, ABT-02); "How we work" is the brief's (p.22, ABT-03).
 * Word for word. Office photos are pending (D5), so none are shown.
 */
export const ABOUT = {
  h1: "We've sat on both sides of the table: with the promoter and with the lender.",
  story: [
    "Our lending practice began in 2012, when Kashyap Joshi started arranging business and home loans in Mumbai. Since then, more than ₹750 crore has been disbursed across 500+ loans. The same year, Bhavik Doshi qualified as a Chartered Accountant and went on to run finance, MIS and due diligence for promoter-led businesses.",
    "Clients on both sides kept asking for the other half: borrowers needed clean books and a plan the bank could trust; CFO clients needed the right lender at the right time. In November 2026, Bhavik and Kashyap brought both under one roof as Finient Growth Advisory LLP, with a team of 25+ finance professionals.",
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
