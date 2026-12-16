/**
 * SEO titles, meta descriptions and primary keywords from the brief's SEO
 * table (p.39–41, SEO-03), copied word for word. Only the eight routes the
 * brief covers are listed; other pages get their SEO when they are built.
 *
 * The lender count inside two descriptions comes from stats.ts ("30+",
 * confirmed in the client's key facts, 9 Dec 2026), so it always matches the
 * homepage counter.
 * Titles already end in "| Finient", so pages must set them as absolute titles
 * (not through the layout's "%s | Finient" template) to avoid a double suffix.
 */
import { HOME_TITLE } from "../lib/brand.ts";
import { LENDER_COUNT } from "./stats.ts";
import type { Seo } from "./types/common.ts";

export type SeoRoute =
  | "/"
  | "/cfo-services"
  | "/capital-advisory"
  | "/compliance"
  | "/ipo-readiness"
  | "/fundraising"
  | "/us-tax-outsourcing"
  | "/tools/business-loan-eligibility";

export const SEO: Readonly<Record<SeoRoute, Seo>> = {
  // Brief row "Home".
  "/": {
    title: HOME_TITLE,
    description: [
      "Mumbai finance partner for growing businesses: outsourced CFO and MIS, working capital and term loans from ",
      LENDER_COUNT,
      " lenders, GST, TDS and ROC compliance.",
    ],
    keywords: ["finance consultant Mumbai", "virtual CFO Mumbai"],
  },
  // Brief row "CFO Services".
  "/cfo-services": {
    title: "Virtual CFO Services for SMEs in Mumbai | Finient",
    // The brief's SEO table says "MIS by the 10th", but the MIS day is unconfirmed everywhere else (A11),
    // so the description says "monthly MIS" until it is confirmed.
    description: "Part-time CFO for 10-250 Cr businesses: monthly MIS, cash flow forecasts, budgets and bank meetings. Fixed monthly fee.",
    keywords: ["virtual CFO services", "outsourced CFO India", "part-time CFO", "MIS reporting services"],
  },
  // Brief row "Capital Advisory".
  "/capital-advisory": {
    title: "Business Loan & Working Capital Advisory | Finient",
    description: [
      "Working capital, term loans, CGTMSE, LAP and home loans from ",
      LENDER_COUNT,
      " banks and NBFCs. Files prepared by finance experts. Free eligibility review.",
    ],
    keywords: [
      "working capital loan consultant Mumbai",
      "CGTMSE loan consultant",
      "CMA data preparation",
      "LAP Mumbai",
    ],
  },
  // Brief row "Compliance".
  "/compliance": {
    title: "GST, TDS & ROC Compliance for Businesses | Finient",
    description:
      "Accounting in Tally or Zoho, GST, TDS, income tax, ROC and payroll filings on a tracked calendar for companies, LLPs and firms.",
    keywords: ["GST compliance services Mumbai", "accounting outsourcing Tally", "LLP ROC compliance"],
  },
  // Brief row "SME IPO & DD".
  "/ipo-readiness": {
    title: "SME IPO Readiness & Due Diligence | Finient",
    description:
      "Get listing-ready for BSE SME or NSE Emerge: readiness check, clean-up, governance and due diligence, alongside your merchant banker.",
    keywords: ["SME IPO consultant", "SME IPO readiness", "financial due diligence Mumbai"],
  },
  // Brief row "Fundraising".
  "/fundraising": {
    title: "Fundraising Support: Models & Data Rooms | Finient",
    description:
      "Investor-ready financial models, data rooms, diligence Q&A and term sheet review for startups and SMEs raising equity.",
    keywords: ["financial model for fundraising", "data room set-up", "term sheet review"],
  },
  // Brief row "US Taxation" (shown on the site as "US Tax Preparation").
  "/us-tax-outsourcing": {
    title: "US Tax Preparation Outsourcing for CPA Firms | Finient",
    description:
      "Dedicated PTIN-holding preparers for 1040, 1065, 1120 and 1120-S returns. Your software, your brand, monthly seat pricing.",
    keywords: ["tax preparation outsourcing", "1040 outsourcing", "offshore tax preparers for CPA firms"],
  },
  // Brief row "Tools" (the business loan eligibility calculator, p.41).
  "/tools/business-loan-eligibility": {
    title: "Business Loan Eligibility Calculator (India) | Finient",
    description:
      "Estimate how much your business can borrow from your turnover, cash profit and existing loans. Free, instant, no sign-up.",
    keywords: ["business loan eligibility calculator", "working capital calculator"],
  },
};
