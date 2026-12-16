/**
 * Team: Addendum 2 §3 (26 Nov 2026), which replaces the Team section of the
 * brief. Two partners and three associates, word for word. Bracketed values
 * are pending. Photos will follow separately, so every photo is pending:
 * never a stock photo in place of a partner's photograph.
 *
 * Dev notes (Addendum 2, restated 9 Dec 2026): two rows, Partners then
 * Associates; never "Director" (Finient is an LLP); never put the word
 * "Partner" on an associate's card; homepage band 12 shows the two partners
 * only, with their one-liners and short profiles.
 *
 * Associate profiles stay hidden until the ICAI position is confirmed in
 * writing (LEG-12, pending-data.md C7).
 */
import { confirmed, pending } from "../lib/content/field.ts";
import { statPart } from "./stats.ts";
import type { Person, Team } from "./types/people.ts";

const bhavikDoshi: Person = {
  id: "bhavik-doshi",
  group: "partner",
  name: "Bhavik Doshi",
  credential: "CA",
  role: "Partner · Virtual CFO, Due Diligence and Transactions",
  bio: "Bhavik is a Chartered Accountant (2012) with 14+ years in corporate finance, taxation and business advisory. He is the outsourced CFO behind promoter-led businesses in manufacturing, services, logistics and education, building the monthly MIS, cash flow plans and controls that let owners run the business on numbers rather than instinct. At Finient he leads the virtual CFO practice, financial and tax due diligence, SME IPO readiness and fundraising support, and works alongside clients in their bank and investor meetings. He is also the finance co-founder of PortWhizz Technologies, a software company for India's export-import trade.",
  tags: confirmed(["Virtual CFO", "MIS and cash flow", "Due diligence", "SME IPO readiness", "Fundraising"]),
  photo: pending("C2"),
  linkedIn: pending("C2"),
  homeLine: confirmed("Runs the numbers behind promoter-led businesses."),
  shortProfile:
    "Chartered Accountant (2012) with 14+ years in corporate finance, taxation and business advisory. Bhavik is the outsourced CFO behind promoter-led businesses in manufacturing, services, logistics and education, and leads Finient's CFO, due diligence, SME IPO readiness and fundraising work.",
};

const kashyapJoshi: Person = {
  id: "kashyap-joshi",
  group: "partner",
  name: "Kashyap Joshi",
  role: "Partner · Capital Advisory and Lending",
  bio: "Kashyap has spent 14+ years arranging finance for businesses and families. Since 2012, he and his team have arranged more than ₹750 crore across 500+ loans with public sector banks, private banks and NBFCs. At Finient he leads the lending practice: working capital and CC limits, term and project loans, loan against property, lease rental discounting, home loans and balance transfers. His approach is simple: match each client to the lenders most likely to say yes, and send a file a credit officer can approve without going back and forth.",
  tags: confirmed(["Working capital", "Term and project loans", "LAP and LRD", "Home loans", "Lender relationships"]),
  photo: pending("C1"),
  linkedIn: pending("C1"),
  homeLine: confirmed("Knows which lender says yes, and why."),
  shortProfile:
    "Kashyap has arranged business and home loans since 2012: more than ₹750 crore across 500+ loans with public sector banks, private banks and NBFCs. He leads Finient's lending practice, from working capital and term loans to loans against property, lease rental discounting and home loans.",
};

const sagarKapadia: Person = {
  id: "sagar-kapadia",
  group: "associate",
  name: "Sagar Kapadia",
  credential: "CA",
  role: "Associate · Audit Readiness and US Taxation",
  // Addendum 2: "with [X]+ years of experience in…"; the years are unconfirmed (C4), so no number is given.
  bio: [
    "Sagar is a practising Chartered Accountant with experience in audit and assurance, Indian direct tax and US taxation. As an associate of Finient, he brings an auditor's eye to clients' books well before year-end, and the technical depth that complex tax positions need.",
  ],
  tags: confirmed(["Audit and assurance", "US taxation", "Direct tax"]),
  photo: pending("C4"),
  linkedIn: pending("C4"),
  homeLine: pending("C4"),
};

const ankitaGandhi: Person = {
  id: "ankita-gandhi",
  group: "associate",
  name: "Ankita Gandhi",
  credential: "CA",
  role: "Associate · Audit Readiness and Taxation",
  // Addendum 2: "with [X]+ years of experience in…"; the years are unconfirmed (C3), so no number is given.
  bio: [
    "Ankita is a practising Chartered Accountant with experience in audit, assurance and taxation, across Indian and US tax. As an associate of Finient, she works with the team on audit readiness and tax reviews, so that clients' numbers hold up with their auditors, their lenders and the tax department.",
  ],
  tags: confirmed(["Audit and assurance", "Indian and US taxation", "GST"]),
  photo: pending("C3"),
  linkedIn: pending("C3"),
  homeLine: pending("C3"),
};

const niketGandhi: Person = {
  id: "niket-gandhi",
  group: "associate",
  name: "Niket Gandhi",
  role: "Associate · Virtual CFO and MIS",
  // Addendum 2: "with [X]+ years in finance and accounts…"; the years are unconfirmed (C9), so no number is given.
  bio: [
    "Niket works with Finient's CFO team on client engagements, with experience in finance and accounts for growing businesses. He runs the month-end close, the monthly MIS, budgets and cash flow forecasts, and the stock statements and reports that lenders ask for. Working alongside the partners, he makes sure promoters get numbers they can act on, on time, every month.",
  ],
  tags: confirmed(["Virtual CFO", "MIS and reporting", "Budgets and cash flow", "Lender reporting"]),
  photo: pending("C9"),
  linkedIn: pending("C9"),
  homeLine: pending("C9"),
};

export const TEAM: Team = {
  partners: [bhavikDoshi, kashyapJoshi],
  associates: [sagarKapadia, ankitaGandhi, niketGandhi],
  associateProfiles: "hidden",
  associatesIntro: "Chartered Accountants and specialists who work with our team on client engagements.",
  // C5: the client's key facts (9 Dec 2026) give the team as "25+ finance professionals", the same figure as stats.ts.
  widerTeamLine: [statPart("finance-professionals"), " people across accounting, compliance, credit and US tax."],
  careersLink: { label: "Careers", href: "/careers" },
};
