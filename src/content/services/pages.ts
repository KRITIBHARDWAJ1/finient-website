/**
 * Service page content (T5): the bands below each page hero, word for word
 * from the brief (p.9–21), updated by Addendum 2 (26 Nov 2026):
 * - CFO and compliance prices are confirmed; all prices exclude GST (§5).
 * - No loan fees, charges or commissions anywhere: the brief's fee sentence on
 *   home loans and "[Fee policy as decided.]" in the disclosure are deleted (§5).
 * - "[30]+" lenders replaces "[25+]" and comes from stats.ts (§2).
 * - The compliance on-time line is added after "How we keep it on time" (§2).
 * FAQs come from faqs/ (Addendum 3; US Taxation keeps the brief's own).
 *
 * Bracketed values are pending (pending-data.md) and render as marked
 * placeholders until supplied; a launch build fails while any remains (TD-23).
 * Claims that depend on a document Finient has not yet supplied (preparers'
 * PTINs G1, the security plan G2, the consent template G3) are pending too,
 * rather than stated as fact.
 */
import { pending } from "../../lib/content/field.ts";
import { LENDER_COUNT } from "../stats.ts";
import type { CapitalPage, CfoPage, CompliancePage, FundraisingPage, IpoPage, UsTaxPage } from "../types/service-pages.ts";

const MIS_DAY = pending("A11", "[10th]");
const CLOSE_DAY = pending("A11", "[7]");

// CFO Services (/cfo-services), brief p.9–11.
export const CFO_PAGE: CfoPage = {
  whoFor: [
    "Promoter-run businesses at ₹10–250 Cr turnover where the owner is still the finance department",
    "Businesses with a bank renewal, a new loan or an investor conversation in the next six months",
    "Companies whose accountant files returns but can't explain why margins moved",
    "Family businesses bringing the next generation in and needing proper reporting",
    "Funded startups that need board packs and runway tracking",
    "Companies between two full-time CFOs",
  ],
  whenNot: {
    title: "When you don't need us",
    body: [
      "If you're under ₹",
      pending("A11", "[3]"),
      " Cr turnover and only need returns filed, our Compliance plan is enough. We'll say so on the first call.",
    ],
    link: { label: "Compliance", href: "/compliance" },
  },
  included: [
    {
      label: "Reporting",
      detail: [
        "Monthly MIS by the ",
        MIS_DAY,
        ": Revenue vs Target, Gross Margin, EBITDA, Working Capital, Debtors and Creditors Ageing. Product, customer and branch profitability. KPI dashboard",
      ],
    },
    { label: "Planning", detail: "Annual budget, quarterly re-forecast, 13-week cash flow, pricing and costing reviews" },
    { label: "Working capital", detail: "Debtor collection routine, inventory days, supplier terms, drawing power" },
    { label: "Banking", detail: "Lender relationships, CMA data, renewals, covenant tracking, interest cost review" },
    {
      label: "Controls",
      detail: "Chart of accounts, month-end closing checklist, approval limits, supervision of your accounts team, audit readiness",
    },
    { label: "Decisions", detail: "Capex and expansion cases, new product or location economics, board and investor meetings" },
  ],
  firstNinetyDays: [
    {
      title: "Days 1–30, clean-up.",
      body: "Books reconciled, compliance gaps closed, chart of accounts fixed, first MIS delivered.",
    },
    {
      title: "Days 31–60, controls and cash.",
      body: [
        "Month-end close by day ",
        CLOSE_DAY,
        ", 13-week cash flow live, debtor follow-up routine running, bank documents in order.",
      ],
    },
    {
      title: "Days 61–90, plan and decide.",
      body: "Budget for the rest of the year, margins by product and customer, a bank or funding plan.",
    },
  ],
  // Fees and turnover bands: Addendum 2 §5 and Addendum 3 Q10 (A1, A2).
  tiers: {
    columns: ["Essential", "Growth", "Strategic"],
    recommended: 1,
    recommendedLabel: "Most chosen",
    rows: [
      { label: "Typical turnover", values: ["Up to about ₹25 Cr", "₹25–100 Cr", "Larger businesses, or raising capital"] },
      { label: "Monthly MIS", values: ["Yes", "Yes", "Yes"] },
      { label: "Cash flow", values: ["Monthly", "13-week rolling", "13-week rolling with scenarios"] },
      { label: "Budget", values: ["Annual", "Annual + quarterly re-forecast", "Board-approved plan"] },
      { label: "Partner time", values: ["Monthly review call", "Fortnightly review + bank meetings", "Weekly + board and investor meetings"] },
      { label: "Lenders", values: ["Renewal support", "CMA, renewals, covenant tracking", "New facility structuring"] },
      { label: "Board and investors", values: ["No", "No", "Board pack, investor reporting"] },
      { label: "Fee", values: ["From ₹50,000 a month", "From ₹1,00,000 a month", "Quoted after a free health check"] },
    ],
    note: "All prices exclude GST. The fee is fixed; there is no hourly billing.",
  },
  vsFullTime: {
    columns: ["Full-time CFO", "Finient CFO Services"],
    rows: [
      { label: "Annual cost", fullTime: "₹40–80 lakh CTC, plus hiring cost", finient: "Fixed monthly fee, a fraction of that" },
      { label: "Time to start", fullTime: "3–6 months to hire", finient: [pending("A11", "[2]"), " weeks"] },
      { label: "Who does the work", fullTime: "One person", finient: "A partner, plus accounts and compliance staff" },
      { label: "Lender access", fullTime: "Depends on the person", finient: [LENDER_COUNT, " lender relationships in-house"] },
      { label: "Flexibility", fullTime: "Fixed cost", finient: "Scale up or down each quarter" },
    ],
  },
};

// Capital Advisory (/capital-advisory), brief p.12–14.
export const CAPITAL_PAGE: CapitalPage = {
  // Addendum 3 Q2 ("Who do you work with?"), word for word.
  audience: {
    businesses:
      "Mostly promoter-led businesses with turnover between ₹5 crore and ₹500 crore, in manufacturing, services, logistics, education and the performing arts.",
    homeLoans: "For home loans and loans against property, we work with salaried and self-employed individuals too.",
  },
  businesses: {
    products: [
      { label: "Cash credit / overdraft", detail: "Day-to-day working capital against stock and debtors" },
      { label: "Invoice and bill discounting (including TReDS)", detail: "Cash against invoices raised on larger buyers" },
      { label: "Export finance", detail: "Packing credit before shipment, discounting after" },
      { label: "Bank guarantees and letters of credit", detail: "Non-fund limits for tenders, imports and supplier credit" },
      { label: "Term loans", detail: "Expansion, plant and machinery, new branches" },
      {
        label: "CGTMSE collateral-free loans",
        detail: "Term loans and working capital for micro and small enterprises, backed by the government's credit guarantee scheme",
      },
      { label: "Loan against property", detail: "Long-tenure funds against owned commercial or residential property" },
      { label: "Lease rental discounting", detail: "A term loan against rent from leased commercial property" },
      { label: "Vehicle and equipment finance", detail: "Trucks, fleet and construction equipment" },
      { label: "Balance transfer and refinancing", detail: "Move existing loans to a lower rate or better terms" },
      { label: "Project finance", detail: "New units and large capex, with a project report and repayment workings" },
    ],
    lenderPack: {
      title: "What we prepare for the lender",
      body: "CMA data in the format banks use, projected financials with DSCR workings, a project report for term loans, a short information memo for larger facilities, cleaned-up financials with GST turnover reconciled to the books, and a complete document set.",
    },
    steps: [
      {
        title: "Free eligibility review.",
        body: [
          "Share 2–3 years' financials, GST returns, bank statements and existing sanction letters. In ",
          pending("A11", "[3]"),
          " working days we tell you what you can realistically borrow, and from whom.",
        ],
      },
      {
        title: "File preparation.",
        body: "CMA, projections, project report. We fix gaps such as GST mismatches or unreconciled debtors before a lender sees them.",
      },
      {
        title: "Lender shortlist.",
        body: [
          "We approach ",
          pending("A11", "[3–5]"),
          " lenders that fit your size, sector and collateral. No mass applications that pile up credit enquiries.",
        ],
      },
      {
        title: "Offer comparison.",
        body: "Rate, processing fee, margin, collateral, covenants and prepayment charges, side by side.",
      },
      { title: "Sanction and documentation.", body: "We coordinate valuation, legal checks and signing." },
      {
        title: "After disbursement.",
        body: "Stock statements, drawing power, renewals, covenant checks and rate reviews, as part of CFO Services or on their own.",
      },
    ],
    lendersCheck: [
      { label: "DSCR", detail: "Cash available for repayments divided by repayments due. Most lenders look for about 1.25 or more." },
      {
        label: "Current ratio and leverage",
        detail: "Current assets against current liabilities; total outside liabilities against net worth.",
      },
      { label: "GST vs books", detail: "Turnover in GST returns should match the financials." },
      { label: "Banking conduct", detail: "Cheque bounces, overdrawn days and limit utilisation." },
      { label: "Credit scores", detail: "The company's CMR and the promoters' CIBIL scores." },
      { label: "Collateral cover", detail: "Value of security against the loan." },
    ],
  },
  homeLoans: {
    products: [
      "Home loan (purchase, construction, plot plus construction)",
      "Home loan balance transfer with top-up",
      "Loan against residential or commercial property",
    ],
    // Addendum 2 §5: the bracketed fee sentence that followed is deleted.
    body: [
      "We compare offers from ",
      pending("A16", "[X]"),
      " lenders, handle the paperwork and stay with you until disbursement.",
    ],
    ctas: [
      { kind: "secondary", label: "Home loan eligibility", href: "/tools/home-loan-eligibility" },
      { kind: "secondary", label: "EMI calculator", href: "/tools/emi-calculator" },
    ],
  },
  disclosure: {
    body: "Finient Growth Advisory LLP acts as a loan facilitator for the lenders listed on our Lending Partners page. Approval, interest rate and terms are decided only by the lender. We never collect EMIs or loan repayments.",
    link: { label: "Lending Partners", href: "/lending-partners" },
  },
};

// Compliance (/compliance), brief p.15–16.
export const COMPLIANCE_PAGE: CompliancePage = {
  note: "We don't provide statutory audit, tax audit or certification services. We prepare your books and documents so your auditor's work goes smoothly.",
  areas: [
    {
      area: "Accounting",
      included: "Bookkeeping in Tally Prime or Zoho Books, bank and party reconciliations, month-end close, fixed asset register",
      frequency: "Monthly",
    },
    {
      area: "GST",
      included:
        "GSTR-1 and GSTR-3B, purchase reconciliation with GSTR-2B, e-invoice and e-way bill set-up, annual return preparation, refunds, LUT for exporters",
      frequency: "Monthly or quarterly, annual",
    },
    {
      area: "TDS and TCS",
      included: "Deduction review, challan payments, quarterly returns, certificates to employees and vendors",
      frequency: "Monthly, quarterly",
    },
    {
      area: "Income tax",
      included:
        "Advance tax workings, returns for companies, LLPs, firms and promoters, tax planning, including changes under the Income-tax Act, 2025",
      frequency: "Quarterly, annual",
    },
    {
      area: "ROC / MCA",
      included:
        "Annual filings for companies and LLPs, director KYC, event-based filings, statutory registers (with a Company Secretary where the law requires one)",
      frequency: "Annual, as events happen",
    },
    { area: "Payroll and labour", included: "Salary processing, PF, ESI, professional tax, labour welfare fund", frequency: "Monthly" },
    { area: "Notices", included: "GST and income tax notices: reconciliation, reply drafting, follow-up", frequency: "As needed" },
    {
      area: "Registrations",
      included: "GST, Udyam (MSME), IEC, PF and ESI, shop and establishment, professional tax",
      frequency: "One-time",
    },
  ],
  onTime: {
    title: "How we keep it on time",
    body: [
      "Every due date sits on a shared tracker you can open any time. You get a WhatsApp reminder ",
      pending("A11", "[7]"),
      " days before we need anything from you, and a monthly summary of what was filed and paid.",
    ],
    // Addendum 2 §2, placed after "How we keep it on time".
    record: ["Every return we filed in ", pending("B6", "[FY 2025-26]"), " went in by its due date."],
  },
  fees: {
    title: "Fees",
    body: "Plans from ₹10,000 a month plus GST, fixed by entity type and transaction volume.",
  },
};

// SME IPO Readiness & Due Diligence (/ipo-readiness), brief p.16–17.
export const IPO_PAGE: IpoPage = {
  whoFor: [
    "Promoter companies at ₹",
    pending("A13", "[25–250]"),
    " Cr turnover planning to list in the next 12–36 months, and companies whose merchant banker has already flagged gaps.",
  ],
  readiness: [
    {
      title: ["Readiness assessment (", pending("A13", "[2–4]"), " weeks)."],
      body: "Eligibility against the exchange's current criteria, a gap list across financials, tax and governance, and a written report with a realistic timeline.",
    },
    {
      title: ["Clean-up (", pending("A13", "[3–9]"), " months)."],
      body: "Accounting policies, related-party transactions, revenue recognition, old debtors and inventory, statutory dues, GST and tax reconciliations.",
    },
    {
      title: "Governance.",
      body: "Board composition, independent directors, audit and other committees, required policies, set up with your Company Secretary.",
    },
    {
      title: "Reporting and controls.",
      body: [
        "Month-end close in ",
        CLOSE_DAY,
        " days, monthly MIS, internal financial controls documented, support to your peer-reviewed auditor on restated financials.",
      ],
    },
    {
      title: "Listing support.",
      body: "Fund-use plan, financial inputs for the offer document, data room, due diligence coordination, then post-listing results and compliance calendar.",
    },
  ],
  dueDiligence: [
    {
      audience: "Buyers and investors",
      covers:
        "Quality of earnings, net debt, working capital, contingent liabilities, direct tax, GST and TDS exposures; legal diligence coordinated with your counsel",
      outcome:
        "Red-flag summary, adjusted EBITDA, net debt and working capital figures, list of exposures with amounts, points for the share purchase agreement",
    },
    {
      audience: "Sellers",
      covers: "Vendor due diligence, data room, buyer Q&A",
      outcome: "Issues found and fixed before the buyer finds them",
    },
    {
      audience: "Lenders and IPO bankers",
      covers: "Financial and tax diligence on the borrower or issuer",
      outcome: "A written report your credit or deal team can rely on",
    },
  ],
  note: "Finient is not a merchant banker or a SEBI-registered intermediary. We work with the merchant banker, statutory auditor and legal counsel you appoint.",
};

// Equity Fundraising Support (/fundraising), brief p.18.
export const FUNDRAISING_PAGE: FundraisingPage = {
  whoFor: "Startups from seed to Series B, and SMEs raising growth capital from family offices or private equity.",
  included: [
    "Investor-ready financial model: 3–5 years, monthly for year one, scenarios and unit economics",
    "Financial slides for the pitch deck and a use-of-funds plan",
    "Valuation support, coordinated with a registered valuer where a regulatory valuation report is needed",
    "Data room set-up with a document checklist",
    "Diligence Q&A management",
    "Term sheet review of the economics (liquidation preference, anti-dilution, ESOP pool), with legal terms reviewed by your lawyer",
    "Cap table and ESOP modelling",
    "After the round: investor MIS, board packs and coordination of FEMA reporting for foreign investment",
  ],
  steps: ["Readiness review", "Model and investment story", "Data room and diligence", "Close and report"],
};

// US Taxation (/us-tax-outsourcing), brief p.19–21. Sold to US CPA firms; prices in USD.
export const US_TAX_PAGE: UsTaxPage = {
  trust: [
    [pending("B7", "[X]"), " returns prepared last season"],
    [pending("G1", "[Preparers hold active PTINs]")],
    [pending("G5", "[X]"), " hours' overlap with US Eastern time"],
    "NDA for every preparer",
  ],
  whoFor:
    "Firms short of seasonal staff, firms that want year-round capacity for extensions and business returns, and firms building an offshore team without setting up their own entity in India.",
  // The brief asks to list only the forms the team prepares today (G4 confirms the bracketed ones).
  forms: [
    { category: "Individuals", forms: "1040, 1040-NR, 1040-X, state returns" },
    { category: "Partnerships and S corporations", forms: "1065, 1120-S, with K-1s" },
    { category: "C corporations", forms: "1120" },
    { category: "Trusts and estates", forms: [pending("G4", "[1041, 706]")] },
    { category: "International", forms: "FBAR (FinCEN 114), Form 8938, 5471, 5472" },
    { category: "Non-profits", forms: [pending("G4", "[990, 990-EZ]")] },
    { category: "Extensions", forms: "4868, 7004, 8868" },
  ],
  seats: [
    {
      seat: "Tax Associate",
      price: ["$", pending("A5", "[X]"), "/month"],
      role: "1040 data entry, business return input from client books, FBAR, missing-document lists, first-level checks",
    },
    {
      seat: "Tax Senior",
      price: ["$", pending("A5", "[X]"), "/month"],
      role: "Workpapers, individual, business and international returns, adjusting entries, first review of associates' work",
    },
    {
      seat: "Tax Manager",
      price: ["$", pending("A5", "[X]"), "/month"],
      role: "Review-ready returns, review of the team's work, research, planning and projections, client walkthroughs",
    },
  ],
  seatNotes: [
    "Full-time and dedicated.",
    ["Volume pricing for ", pending("A5", "[100+]"), " returns a season."],
    "Same monthly rate year-round.",
  ],
  steps: [
    { title: "Match.", body: "We pick preparers by return type, your software and your volume." },
    { title: "Onboard.", body: "They learn your checklists, review notes and communication style." },
    {
      title: "Supervised first batch.",
      body: "The first returns are reviewed jointly before the preparer works independently.",
    },
    {
      title: "Full-season delivery.",
      body: ["Returns arrive review-ready within ", pending("G5", "[24–48]"), " hours of complete documents."],
    },
  ],
  // Brief: list only what the team has used (G4).
  software: [
    { label: "Tax software", tools: [pending("G4", "[UltraTax CS, Lacerte, ProConnect, Drake, CCH Axcess, ProSeries]")] },
    { label: "Document and workflow tools", tools: [pending("G4", "[SmartVault, ShareFile, TaxDome, Canopy, Karbon]")] },
  ],
  // SOC 2 / ISO 27001 is mentioned only if obtained (G6), so it is left out.
  security: [
    [
      pending(
        "G2",
        "[Written Information Security Plan (WISP) following IRS Publications 4557 and 5708 and the FTC Safeguards Rule, shared with your firm on request]",
      ),
    ],
    "Multi-factor authentication on every system, named logins, no client data on personal email or devices, NDA for every team member",
    [
      "Section 7216: because we work outside the US, your firm must get each taxpayer's written consent before sharing return information with us. ",
      pending("G3", "[We provide a consent template, and can work with SSNs masked.]"),
    ],
    "Returns are filed under your firm's EFIN. We never e-file on our own.",
  ],
};
