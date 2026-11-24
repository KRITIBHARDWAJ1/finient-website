/**
 * Team (brief p.23, TEAM-01…04; homepage band p.8, HOME-16).
 *
 * Only what the brief states is filled in: names, the "CA" credential, roles,
 * and bio and tag wording. Every bracketed part of the brief is pending and
 * linked to pending-data.md (C1–C5). Photos, LinkedIn links and the homepage
 * one-liners are not in the brief, so they are pending too. Nothing here is
 * invented.
 *
 * Associate profiles stay hidden until the ICAI position is confirmed in
 * writing (LEG-12, pending-data.md C7).
 */
import { confirmed, pending } from "../lib/content/field.ts";
import type { Person, Team } from "./types/people.ts";

const bhavikDoshi: Person = {
  id: "bhavik-doshi",
  group: "partner",
  name: "Bhavik Doshi",
  credential: "CA",
  role: "Partner, CFO Services and Transactions",
  bio: [
    "Bhavik is a Chartered Accountant who has spent ",
    pending("C2", "[X]"),
    " years as an outsourced CFO to promoter-led businesses in logistics, manufacturing, education and life sciences. He builds the MIS, cash flow plans and controls that let owners decide on numbers, and leads Finient's SME IPO readiness and due diligence work.",
  ],
  // The brief marks this sentence "[Optional: …]"; the client decides whether to include it (C2).
  optionalBioLine: {
    text: "He is also the finance co-founder of PortWhizz Technologies, a software company for India's export-import trade.",
    include: pending("C2"),
  },
  tags: confirmed(["Virtual CFO", "MIS and controls", "SME IPO readiness", "Due diligence"]),
  photo: pending("C2"),
  linkedIn: pending("C2"),
  homeLine: pending("C2"),
};

const partnerTwo: Person = {
  id: "partner-2",
  group: "partner",
  name: [pending("C1", "[Partner 2 name]")],
  role: "Partner, Capital Advisory",
  bio: [
    pending("C1", "[Name]"),
    " has arranged business and home loans since ",
    pending("C1", "[2014]"),
    ", working with ",
    pending("B4", "[25+]"),
    " banks and NBFCs. ",
    pending("C1", "[He/She]"),
    " leads lender relationships, loan structuring and credit files at Finient. ",
    pending("C1", "[Prior banking or NBFC experience, if any.]"),
  ],
  tags: confirmed(["Working capital", "Term loans", "Home loans and LAP", "Lender relationships"]),
  photo: pending("C1"),
  linkedIn: pending("C1"),
  homeLine: pending("C1"),
};

const ankitaDoshi: Person = {
  id: "ankita-doshi",
  group: "associate",
  name: "Ankita Doshi",
  credential: "CA",
  role: ["Associate, ", pending("C3", "[area, e.g. Compliance and Accounting]")],
  bio: [
    "Ankita is a Chartered Accountant with ",
    pending("C3", "[X]"),
    " years in ",
    pending("C3", "[accounting, GST and direct tax for SMEs]"),
    ". At Finient she ",
    pending("C3", "[oversees the compliance calendar and month-end close for CFO clients]"),
    ".",
  ],
  tags: pending("C3", "[GST · Income tax · Accounting · Payroll]"),
  photo: pending("C3"),
  linkedIn: pending("C3"),
  homeLine: pending("C3"),
};

const sagar: Person = {
  id: "sagar",
  group: "associate",
  name: ["Sagar ", pending("C4", "[surname]")],
  credential: "CA",
  role: ["Associate, ", pending("C4", "[area]")],
  bio: [pending("C4", "[Two sentences: experience in years, specialism, what he owns at Finient.]")],
  tags: pending("C4", "[three or four]"),
  photo: pending("C4"),
  linkedIn: pending("C4"),
  homeLine: pending("C4"),
};

export const TEAM: Team = {
  partners: [bhavikDoshi, partnerTwo],
  associates: [ankitaDoshi, sagar],
  associateProfiles: "hidden",
  widerTeamLine: [pending("C5", "[X]"), " people across accounting, compliance, credit and US tax."],
  careersLink: { label: "Careers", href: "/careers" },
};
