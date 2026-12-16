/** Equity Fundraising Support. Card: brief p.6. Hero: p.18. Full page content: T5. */
import type { Service } from "../types/services.ts";

export const fundraising: Service = {
  slug: "fundraising",
  href: "/fundraising",
  audience: "india",
  card: {
    title: "Equity Fundraising Support",
    oneLine: "Numbers that hold up in investor diligence.",
    summary: "Financial models, data rooms and diligence support for startups and SMEs raising capital.",
    ticks: ["Financial model", "Data room", "Term sheet review", "Investor reporting"],
  },
  hero: {
    h1: "Numbers that hold up when investors dig in.",
    subhead:
      "We build the financial model, set up the data room and handle diligence questions, so you spend your time with investors, not spreadsheets.",
    ctas: [
      { kind: "primary", service: "fundraising" },
      { kind: "download", label: "Download the data room checklist", download: "data-room-checklist" },
    ],
  },
  // Projection playground appears on the Fundraising page (p.29); it is a Phase 2 tool (FUN-05).
  relatedTool: "/tools/projection-playground",
  brief: { pages: [6, 18, 29], reqs: ["HOME-07", "FUN-01", "FUN-05"] },
};
