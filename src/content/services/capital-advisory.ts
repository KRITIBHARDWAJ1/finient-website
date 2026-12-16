/** Capital Advisory. Card: brief p.6. Hero: p.12. Full page content (two tabs, products, FAQ): T5. */
import type { Service } from "../types/services.ts";

export const capitalAdvisory: Service = {
  slug: "capital-advisory",
  href: "/capital-advisory",
  audience: "india",
  card: {
    title: "Capital Advisory",
    oneLine: "The right loan from the right lender.",
    summary: "Working capital, term loans, CGTMSE, loan against property, lease rental discounting, home loans and balance transfers through 30+ lenders.",
    ticks: ["Working capital (CC/OD)", "Term and machinery loans", "CGTMSE collateral-free loans", "Home loans and LAP"],
  },
  hero: {
    h1: "The right loan, from the right lender, on terms you understand.",
    // Addendum 2 §2 replaces the brief's sub-head (which said "since 2014") with confirmed
    // figures: the lending practice began in 2012 (B1 superseded).
    subhead:
      "Since 2012 we have arranged more than ₹750 crore across 500+ business and home loans, with public sector banks, private banks and NBFCs. Because we also run finance for our clients, we build your loan file the way a credit officer reads it.",
    ctas: [
      { kind: "secondary", label: "Check loan eligibility", href: "/tools/business-loan-eligibility" },
      { kind: "primary", service: "capital-advisory" },
    ],
  },
  relatedTool: "/tools/business-loan-eligibility",
  brief: { pages: [6, 12], reqs: ["HOME-07", "CAP-01", "SVC-02"] },
};
