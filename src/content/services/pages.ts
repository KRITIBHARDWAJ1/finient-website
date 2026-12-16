/**
 * Service page content (T5): the bands below each page hero, word for word
 * from the brief (p.9–21), updated by Addendum 2 (26 Nov 2026):
 * - CFO and compliance prices are confirmed; all prices exclude GST (§5).
 * - No loan fees, charges or commissions anywhere: the brief's fee sentence on
 *   home loans and "[Fee policy as decided.]" in the disclosure are deleted (§5).
 * - "30+" lenders replaces "[25+]" and comes from stats.ts (§2; confirmed 9 Dec 2026).
 * - The compliance on-time line is added after "How we keep it on time" (§2).
 * FAQs come from faqs/ (Addendum 3; US Tax Preparation keeps the brief's own).
 *
 * Bracketed values are pending (pending-data.md) and render as marked
 * placeholders until supplied; a launch build fails while any remains (TD-23).
 * Claims that depend on a document Finient has not yet supplied (preparers'
 * PTINs G1, the security plan G2, the consent template G3) are pending too,
 * rather than stated as fact.
 */
import { formatFY } from "../../lib/format/inr.ts";
import { LENDER_COUNT } from "../stats.ts";
import type { CapitalPage, CfoPage, CompliancePage, FundraisingPage, IpoPage, UsTaxPage } from "../types/service-pages.ts";

// Unconfirmed process numbers (A11: MIS day "[10th]", close day "[7]", "[3]" Cr, "[2]" weeks,
// "[3]" working days, "[3–5]" lenders, "[7]" days; A13: "[25–250]" Cr, "[2–4]" weeks, "[3–9]"
// months; A16: "[X]" lenders) are left out of the copy below until the client confirms them.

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
    body: "If you only need returns filed, our Compliance plan is enough. We'll say so on the first call.",
    link: { label: "Compliance", href: "/compliance" },
  },
  included: [
    {
      label: "Reporting",
      detail:
        "Monthly MIS: Revenue vs Target, Gross Margin, EBITDA, Working Capital, Debtors and Creditors Ageing. Product, customer and branch profitability. KPI dashboard",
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
      body: "Month-end close on a set timetable, 13-week cash flow live, debtor follow-up routine running, bank documents in order.",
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
      // "Time to start: [2] weeks" returns once A11 confirms the figure.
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
        body: "Share 2–3 years' financials, GST returns, bank statements and existing sanction letters. We tell you what you can realistically borrow, and from whom.",
      },
      {
        title: "File preparation.",
        body: "CMA, projections, project report. We fix gaps such as GST mismatches or unreconciled debtors before a lender sees them.",
      },
      {
        title: "Lender shortlist.",
        body: "We approach a short list of lenders that fit your size, sector and collateral. No mass applications that pile up credit enquiries.",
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
    body: "We compare offers from the lenders that fit, handle the paperwork and stay with you until disbursement.",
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
    body: "Every due date sits on a shared tracker you can open any time. You get a WhatsApp reminder before we need anything from you, and a monthly summary of what was filed and paid.",
    // Addendum 2 §2, placed after "How we keep it on time". The year (B6) is confirmed in the
    // client's key facts (9 Dec 2026): "100% of returns filed on time in FY 2025-26".
    record: `Every return we filed in ${formatFY(2025)} went in by its due date.`,
  },
  fees: {
    title: "Fees",
    body: "Plans from ₹10,000 a month plus GST, fixed by entity type and transaction volume.",
  },
};

// SME IPO Readiness & Due Diligence (/ipo-readiness), brief p.16–17.
export const IPO_PAGE: IpoPage = {
  whoFor:
    "Promoter companies planning to list in the next 12–36 months, and companies whose merchant banker has already flagged gaps.",
  readiness: [
    {
      title: "Readiness assessment.",
      body: "Eligibility against the exchange's current criteria, a gap list across financials, tax and governance, and a written report with a realistic timeline.",
    },
    {
      title: "Clean-up.",
      body: "Accounting policies, related-party transactions, revenue recognition, old debtors and inventory, statutory dues, GST and tax reconciliations.",
    },
    {
      title: "Governance.",
      body: "Board composition, independent directors, audit and other committees, required policies, set up with your Company Secretary.",
    },
    {
      title: "Reporting and controls.",
      body: "Month-end close on a set timetable, monthly MIS, internal financial controls documented, support to your peer-reviewed auditor on restated financials.",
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

// US Tax Preparation (/us-tax-outsourcing), brief p.19–21. Sold to US CPA firms; prices in USD.
export const US_TAX_PAGE: UsTaxPage = {
  // The brief's other trust points wait for the client: "[X] returns prepared last season" (B7),
  // "[Preparers hold active PTINs]" (G1) and "[X] hours' overlap with US Eastern time" (G5).
  // Until then the strip repeats approved points from the service card.
  trust: ["Works in your tax software", "White-label, under your brand", "NDA for every preparer"],
  whoFor:
    "Firms short of seasonal staff, firms that want year-round capacity for extensions and business returns, and firms building an offshore team without setting up their own entity in India.",
  // The brief asks to list only the forms the team prepares today (G4 confirms the bracketed ones).
  forms: [
    { category: "Individuals", forms: "1040, 1040-NR, 1040-X, state returns" },
    { category: "Partnerships and S corporations", forms: "1065, 1120-S, with K-1s" },
    { category: "C corporations", forms: "1120" },
    // "Trusts and estates [1041, 706]" and "Non-profits [990, 990-EZ]" are listed once G4 confirms them.
    { category: "International", forms: "FBAR (FinCEN 114), Form 8938, 5471, 5472" },
    { category: "Extensions", forms: "4868, 7004, 8868" },
  ],
  // Seat prices ("$[X]/month") and the volume threshold are unconfirmed (A5), so each seat is quoted on request.
  seats: [
    {
      seat: "Tax Associate",
      price: "On request",
      role: "1040 data entry, business return input from client books, FBAR, missing-document lists, first-level checks",
    },
    {
      seat: "Tax Senior",
      price: "On request",
      role: "Workpapers, individual, business and international returns, adjusting entries, first review of associates' work",
    },
    {
      seat: "Tax Manager",
      price: "On request",
      role: "Review-ready returns, review of the team's work, research, planning and projections, client walkthroughs",
    },
  ],
  seatNotes: [
    "Full-time and dedicated.",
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
      // The brief: "within [24–48] hours of complete documents"; the turnaround is unconfirmed (G5).
      body: "Returns arrive review-ready once the documents are complete.",
    },
  ],
  // Brief: list only what the team has used (G4). Until G4 confirms the product names
  // ([UltraTax CS, Lacerte, ProConnect, Drake, CCH Axcess, ProSeries] and [SmartVault, ShareFile,
  // TaxDome, Canopy, Karbon]), the page states the client's own line: the firm's own software.
  software: [{ label: "Tax software", tools: "Your firm's own tax software." }],
  // SOC 2 / ISO 27001 is mentioned only if obtained (G6), so it is left out.
  // The brief's WISP point ("[Written Information Security Plan (WISP) following IRS Publications
  // 4557 and 5708 and the FTC Safeguards Rule, shared with your firm on request]") waits for the
  // plan itself (G2); the consent-template sentence below waits for the template (G3).
  security: [
    "Multi-factor authentication on every system, named logins, no client data on personal email or devices, NDA for every team member",
    "Section 7216: because we work outside the US, your firm must get each taxpayer's written consent before sharing return information with us.",
    "Returns are filed under your firm's EFIN. We never e-file on our own.",
  ],
};
