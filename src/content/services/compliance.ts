/** Compliance. Card: brief p.6. Hero: p.15. Note box, table and FAQ: T5. */
import type { Service } from "../types/services.ts";

export const compliance: Service = {
  slug: "compliance",
  href: "/compliance",
  audience: "india",
  card: {
    title: "Compliance",
    oneLine: "Every filing, on a calendar.",
    summary: "Accounting in Tally or Zoho, plus GST, TDS, income tax, ROC and payroll filings on a tracked calendar.",
    ticks: ["Accounting in Tally/Zoho", "GST and TDS", "Income tax", "ROC and payroll"],
  },
  hero: {
    h1: "Every filing on time, and someone who explains what it means.",
    subhead:
      "Accounting, GST, TDS, income tax, ROC and payroll compliance for companies, LLPs and partnership firms. Run on a calendar, tracked on a shared dashboard and reviewed by a senior before anything is filed.",
    ctas: [
      // The compliance calendar is a Phase 2 tool; until it is live the page links to /tools instead (CMP-01).
      { kind: "secondary", label: "See your compliance calendar", href: "/tools/compliance-calendar" },
      { kind: "primary", service: "compliance" },
    ],
  },
  relatedTool: "/tools/compliance-calendar",
  brief: { pages: [6, 15], reqs: ["HOME-07", "CMP-01", "SVC-02"] },
};
