/**
 * The website FAQs: Addendum 3 (FAQ page, 26 Nov 2026), word for word, in its
 * seven groups. Addendum 3 replaces the FAQ sections on the homepage and the
 * India service pages in the brief; US Taxation keeps its own (us-tax.ts).
 *
 * One source for every page: the homepage shows the six questions marked
 * "[also on homepage]" (home.ts picks them from here), each service page shows
 * its group, and the /faq page (T6) will show all seven.
 *
 * Bracketed values are pending (pending-data.md). Addendum 2 §5: no question
 * or answer mentions Finient's own fees or commissions on loans (Q23's
 * "processing charges" are the lender's). Q39 stays hidden until Finient
 * chooses its answer (A6). IDs are the questions' anchors, prefixed by group.
 */
import { pending } from "../../lib/content/field.ts";
import { LENDER_COUNT } from "../stats.ts";
import type { Faq } from "../types/faq.ts";


// 1. About Finient
export const ABOUT_FAQS = {
  whatWeDo: {
    id: "about-what-we-do",
    question: "What does Finient do?",
    answer: [
      "We are a finance partner for growing businesses. We run your monthly MIS and finance function as an outsourced CFO, arrange business and home loans through ",
      LENDER_COUNT,
      " banks and NBFCs, and keep your GST, TDS, income tax and ROC filings on time. We also help companies prepare for an SME IPO, run due diligence and raise equity.",
    ],
  },
  whoWeWorkWith: {
    id: "about-who-we-work-with",
    question: "Who do you work with?",
    answer:
      "Mostly promoter-led businesses with turnover between ₹5 crore and ₹500 crore, in manufacturing, services, logistics, education and the performing arts. For home loans and loans against property, we work with salaried and self-employed individuals too.",
  },
  caFirmAudits: {
    id: "about-ca-firm-audits",
    question: "Are you a CA firm? Do you do audits?",
    answer:
      "No. Finient Growth Advisory LLP is not a firm of Chartered Accountants, and we do not carry out statutory audits, tax audits or certification work. We get your books audit-ready and work alongside the auditor you appoint.",
  },
  location: {
    id: "about-location",
    question: "Where are you based? Do you work outside Mumbai?",
    // Addendum 3 adds: "We visit in person for the kick-off and for bank meetings in [Mumbai, Thane,
    // Navi Mumbai and Pune]." The cities are unconfirmed (A8), so that sentence waits for them.
    answer:
      "Our office is in Mulund, Mumbai. Most of our work happens online, so we work with clients across India.",
  },
  gettingStarted: {
    id: "about-getting-started",
    question: "How do we get started?",
    answer: "It takes four steps:",
    list: [
      "A 20-minute call with a partner. No preparation needed.",
      "A free finance health check or loan eligibility review, with a written list of what to fix first.",
      // Addendum 3: "within [2] working days" and "in about [2] weeks"; both unconfirmed (A11).
      "A proposal with a fixed fee.",
      "Onboarding, with your first MIS.",
    ],
  },
  dataSafety: {
    id: "about-data-safety",
    question: "How do you keep our data safe?",
    answer:
      "Every team member signs an NDA, works on a named login and never uses personal email for client files. Where possible your data stays in your own systems. Documents you upload reach us through expiring links and are deleted after 30 days if you don't go ahead with us.",
  },
} as const satisfies Record<string, Faq>;

// 2. CFO Services
export const CFO_FAQS = {
  vsAccountant: {
    id: "cfo-vs-accountant",
    question: "What does a virtual CFO do that my accountant doesn't?",
    answer:
      "Your accountant records what happened and files the returns. A CFO uses those numbers to decide what happens next: which product or customer to push, how much stock to carry, when to borrow and how much, and where cash will be tight before it gets tight.",
  },
  needOne: {
    id: "cfo-need-one",
    question: "How do I know my business needs one?",
    answer: "Usually when two or more of these are true:",
    bulleted: true,
    list: [
      "Sales are growing but cash is short at month-end.",
      "You get the P&L months late, or not at all.",
      "The bank wants CMA data and projections, and nobody in-house can prepare them.",
      "Debtors past 90 days keep building up.",
      "An investor, buyer or IPO banker wants clean numbers soon.",
    ],
  },
  monthly: {
    id: "cfo-monthly",
    question: "What do we get every month?",
    answer: [
      // Addendum 3: "An MIS pack by the [10th]"; the day is unconfirmed (A11).
      "A monthly MIS pack: revenue against target, gross margin, EBITDA, working capital, and debtors and creditors ageing, with a note on what each number means and what to do about it. You also get a 13-week cash flow, a compliance tracker and a review call with a partner.",
    ],
  },
  cost: {
    id: "cfo-cost",
    question: "What does it cost?",
    answer:
      "CFO retainers start at ₹50,000 a month for businesses up to about ₹25 crore turnover, and at ₹1,00,000 a month for ₹25–100 crore, plus GST. Larger businesses and those raising capital get a quote after a free health check. The fee is fixed; there is no hourly billing.",
  },
  lockIn: {
    id: "cfo-lock-in",
    question: "Is there a lock-in?",
    answer:
      "There is a three-month minimum, because the first quarter is when the books get cleaned up and the MIS gets built. After that, the engagement runs month to month with 30 days' notice.",
  },
  software: {
    id: "cfo-software",
    question: "Do we have to change our accountant or our software?",
    answer:
      "No. We work with your accounts team on Tally Prime or Zoho Books. If the books need fixing first, we fix them, and we can train and supervise your team so the month-end close stays on time.",
  },
  partner: {
    id: "cfo-partner",
    question: "Will a partner actually work on our account?",
    answer:
      "Yes. A partner leads every engagement and takes the monthly review call. Day-to-day accounting and reporting are done by our team under that partner.",
  },
  meetings: {
    id: "cfo-meetings",
    question: "Can you join our bank and investor meetings?",
    answer: "Yes. Partner time in bank and investor meetings is part of the Growth and Strategic plans.",
  },
} as const satisfies Record<string, Faq>;

// 3. Business Loans
export const BUSINESS_LOAN_FAQS: readonly Faq[] = [
  {
    id: "loans-types",
    question: "What kinds of business loans do you arrange?",
    answer:
      "Cash credit and overdraft limits, invoice and bill discounting, export finance, bank guarantees and letters of credit, term and machinery loans, collateral-free loans under CGTMSE, loans against property, lease rental discounting, vehicle and equipment finance, balance transfers and project finance.",
  },
  {
    id: "loans-lenders",
    question: "Which lenders do you work with?",
    answer: [
      "Public sector banks, private banks, NBFCs and housing finance companies: ",
      LENDER_COUNT,
      " in all. The full list is on our Lending Partners page. We shortlist the ones that suit your size, sector and collateral.",
    ],
  },
  {
    id: "loans-how-much",
    question: "How much can my business borrow?",
    answer:
      "Lenders mainly look at whether your cash profits can cover the repayments (most want this cover, called DSCR, at about 1.25 times or more), your turnover, your existing loans and the security you can offer. Our eligibility calculator gives a quick estimate; our free review gives you a realistic number and the lenders likely to say yes.",
  },
  {
    id: "loans-documents",
    question: "What documents will we need?",
    answer: "Usually:",
    bulleted: true,
    list: [
      "Audited financials and income tax returns for the last 2–3 years",
      "GST returns and bank statements for the last 12 months",
      "Sanction letters for any existing loans",
      "KYC of the company and its promoters",
      "Property papers, if the loan is secured against property",
    ],
    after: "We prepare the CMA data, projections and project report ourselves.",
  },
  {
    id: "loans-timeline",
    question: "How long does it take?",
    // Addendum 3 opens with "Renewals and enhancements usually take [3–6] weeks; new term loans
    // [4–10] weeks." The durations are unconfirmed (A12), so the answer starts with the deciding factor.
    answer:
      "It depends on the lender and the facility. The biggest factor is how ready your documents are, which is why we prepare the file before going to any lender.",
  },
  {
    id: "loans-credit-score",
    question: "Will approaching several lenders hurt my credit score?",
    answer:
      "It can, if many lenders pull your report. We screen your profile first and file formal applications only with the few lenders most likely to approve, so enquiries stay low.",
  },
  {
    id: "loans-collateral-free",
    question: "Can we borrow without collateral?",
    answer:
      "Micro and small enterprises can, under the government's CGTMSE credit guarantee scheme, for term loans and working capital within the scheme's limits. We check your eligibility, including Udyam registration and the purpose of the loan, and approach lenders active under the scheme.",
  },
  {
    id: "loans-existing",
    question: "Can you help with loans we already have?",
    answer:
      "Yes: moving a loan to a lender with a better rate, increasing your limits, refinancing, and asking your lender to restructure repayments. Any restructuring is the lender's decision.",
  },
  {
    id: "loans-interest-rate",
    question: "Do you decide the interest rate?",
    answer:
      "No. The lender decides the sanction, rate and terms. We put competing offers side by side, explain the differences, including processing charges, security and prepayment terms, and negotiate on your behalf.",
  },
];

// 4. Home Loans and Loans Against Property
export const HOME_LOAN_FAQS: readonly Faq[] = [
  {
    id: "home-self-employed",
    question: "Can you help if I'm self-employed?",
    answer:
      "Yes. Lenders read business income very differently; some look past depreciation and one-off expenses, others don't. We match you to lenders whose approach suits your ITRs and banking.",
  },
  {
    id: "home-how-much",
    question: "How much home loan can I get?",
    answer:
      "Most lenders keep your total EMIs within about half of your monthly income. RBI also caps the loan at a share of the property value: up to 90% for loans up to ₹30 lakh, 80% for loans of ₹30–75 lakh, and 75% above that. Our home loan calculator works out both limits for you.",
  },
  {
    id: "home-balance-transfer",
    question: "Should I move my home loan to another lender?",
    answer:
      "It's worth it when the rate difference is meaningful and many years of tenure are left. We work out the saving after the new lender's charges, and arrange a top-up at the same time if you need one.",
  },
  {
    id: "home-lap",
    question: "What is a loan against property?",
    answer:
      "A long-tenure loan secured on a residential or commercial property you own. Businesses use it for working capital or expansion, and individuals for large needs, usually at lower rates than unsecured loans.",
  },
  {
    id: "home-lrd",
    question: "What is lease rental discounting?",
    answer:
      "If you own commercial property that is let out, a lender can give you a loan based on the future rent, repaid directly from that rent. It often brings a better rate and longer tenure than a regular loan against property.",
  },
];

// 5. Compliance
export const COMPLIANCE_FAQS: readonly Faq[] = [
  {
    id: "compliance-scope",
    question: "What do you handle?",
    answer:
      "Bookkeeping in Tally Prime or Zoho Books, GST returns and reconciliations, TDS, advance tax, income tax returns, ROC filings for companies and LLPs, payroll compliance (PF, ESI, professional tax), registrations, and replies to GST and income tax notices.",
  },
  {
    id: "compliance-cost",
    question: "What does it cost?",
    answer:
      "Compliance plans start at ₹10,000 a month plus GST. The fee is fixed according to your entity type and transaction volume. Notices, assessments and one-time registrations are quoted separately.",
  },
  {
    id: "compliance-takeover",
    question: "Can you take over from our current accountant mid-year?",
    answer: "Yes. We follow a handover checklist and reconcile everything up to date before the next return is due.",
  },
  {
    id: "compliance-signing",
    question: "Who files and signs the returns?",
    answer: "Returns are filed under your login with your approval. Your digital signatures stay with you.",
  },
  {
    id: "compliance-tracker",
    question: "How will we know what's due and when?",
    // Addendum 3: "a WhatsApp reminder [7] days before"; the lead time is unconfirmed (A11).
    answer:
      "Every due date sits on a shared tracker you can open at any time. We send a WhatsApp reminder before we need anything from you, and a monthly summary of what was filed and paid.",
  },
];

// 6. SME IPO and Due Diligence
export const IPO_FAQS: readonly Faq[] = [
  {
    id: "ipo-ready",
    question: "Is my company ready for an SME IPO?",
    answer:
      "It depends on the listing criteria of BSE SME or NSE Emerge, which cover track record, profitability and net worth, and on how clean your books, tax records and governance are. Our readiness assessment checks both and gives you a written gap list and a realistic timeline.",
  },
  {
    id: "ipo-timeline",
    question: "How long does preparation take?",
    // Addendum 3 opens with "Most companies need [12–24] months from the readiness assessment to
    // filing." The range is unconfirmed (A13); the readiness assessment gives each company its own timeline.
    answer:
      "It depends on where your books, tax records and governance stand today; the readiness assessment gives you a realistic timeline. Three years of clean, restated financials is usually the longest part.",
  },
  {
    id: "ipo-merchant-banker",
    question: "Are you a merchant banker?",
    answer:
      "No. Finient is not a merchant banker or a SEBI-registered intermediary. We prepare the company and work alongside the merchant banker, statutory auditor and lawyers you appoint.",
  },
  {
    id: "ipo-due-diligence",
    question: "What does your due diligence cover?",
    answer:
      "Financial and tax due diligence: quality of earnings, net debt, working capital, contingent liabilities, and direct tax, GST and TDS exposures, with legal due diligence through your lawyers. You get a red-flag summary with amounts, and points for the share purchase agreement.",
  },
];

// 7. Fundraising
export const FUNDRAISING_FAQS: readonly Faq[] = [
  {
    id: "fundraising-scope",
    question: "What do you do for a fundraise?",
    answer:
      "We build the financial model, the financial slides for your pitch deck, the data room and the answers to investors' diligence questions. We also review the economics of the term sheet with you, while your lawyer reviews the legal terms.",
  },
  {
    // Finient has not yet chosen between the two answers in Addendum 3, so the question stays off the page.
    id: "fundraising-introductions",
    question: "Do you introduce investors?",
    answer: [
      pending(
        "A6",
        '[Finient to confirm: "Where there is a clear fit, we make introductions" or "We don\'t introduce investors; we make you ready for the ones you meet."]',
      ),
    ],
    hiddenUntil: "A6",
  },
  {
    id: "fundraising-valuation",
    question: "Do you value companies?",
    answer:
      "We support valuation work with the model and the numbers behind it. Where a valuation report is required by law, it is issued by a registered valuer, and we coordinate with them.",
  },
  {
    id: "fundraising-after",
    question: "Will you stay after the round closes?",
    answer: "Yes. Most fundraising clients move on to our CFO Services for investor reporting, board packs and monthly MIS.",
  },
];
