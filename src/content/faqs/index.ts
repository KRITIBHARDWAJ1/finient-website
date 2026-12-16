/**
 * All FAQ sets by ID. Service pages show their Addendum 3 group(s) at the
 * bottom (Addendum 3 dev note); Capital Advisory shows two groups (business
 * loans; home loans and LAP). US Tax Preparation keeps the brief's own FAQ.
 */
import type { ServiceSlug } from "../types/services.ts";
import type { FaqGroup, FaqSet, FaqSetId } from "../types/faq.ts";
import {
  ABOUT_FAQS,
  BUSINESS_LOAN_FAQS,
  CFO_FAQS,
  COMPLIANCE_FAQS,
  FUNDRAISING_FAQS,
  HOME_LOAN_FAQS,
  IPO_FAQS,
} from "./addendum3.ts";
import { HOME_FAQ } from "./home.ts";
import { US_TAX_FAQS } from "./us-tax.ts";

/** Group titles are Addendum 3's group names. */
export const SERVICE_FAQ_GROUPS: Readonly<Record<ServiceSlug, readonly FaqGroup[]>> = {
  "cfo-services": [{ title: "CFO Services", items: Object.values(CFO_FAQS) }],
  "capital-advisory": [
    { title: "Business Loans", items: BUSINESS_LOAN_FAQS },
    { title: "Home Loans and Loans Against Property", items: HOME_LOAN_FAQS },
  ],
  compliance: [{ title: "Compliance", items: COMPLIANCE_FAQS }],
  "ipo-readiness": [{ title: "SME IPO and Due Diligence", items: IPO_FAQS }],
  fundraising: [{ title: "Fundraising", items: FUNDRAISING_FAQS }],
  "us-tax-outsourcing": [{ title: "US Tax Preparation", items: US_TAX_FAQS }],
};

const serviceSet = (id: ServiceSlug): FaqSet => ({ id, items: SERVICE_FAQ_GROUPS[id].flatMap((g) => g.items) });

/** The /faq page: Addendum 3's seven groups, in its order and with its group names. */
export const FAQ_PAGE_GROUPS: readonly (FaqGroup & { readonly id: string })[] = [
  { id: "about", title: "About Finient", items: Object.values(ABOUT_FAQS) },
  { id: "cfo", title: "CFO Services", items: Object.values(CFO_FAQS) },
  { id: "business-loans", title: "Business Loans", items: BUSINESS_LOAN_FAQS },
  { id: "home-loans", title: "Home Loans and Loans Against Property", items: HOME_LOAN_FAQS },
  { id: "compliance", title: "Compliance", items: COMPLIANCE_FAQS },
  { id: "ipo", title: "SME IPO and Due Diligence", items: IPO_FAQS },
  { id: "fundraising", title: "Fundraising", items: FUNDRAISING_FAQS },
];

export const FAQ_SETS: Readonly<Record<FaqSetId, FaqSet>> = {
  home: HOME_FAQ,
  "cfo-services": serviceSet("cfo-services"),
  "capital-advisory": serviceSet("capital-advisory"),
  compliance: serviceSet("compliance"),
  "ipo-readiness": serviceSet("ipo-readiness"),
  fundraising: serviceSet("fundraising"),
  "us-tax-outsourcing": serviceSet("us-tax-outsourcing"),
};
