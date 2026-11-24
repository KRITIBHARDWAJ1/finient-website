/** Capital Advisory. Card: brief p.6. Hero: p.12. Full page content (two tabs, products, FAQ): T5. */
import { pending } from "../../lib/content/field.ts";
import type { Service } from "../types/services.ts";

export const capitalAdvisory: Service = {
  slug: "capital-advisory",
  href: "/capital-advisory",
  audience: "india",
  card: {
    title: "Capital Advisory",
    oneLine: "The right loan from the right lender.",
    ticks: ["Working capital (CC/OD)", "Term and machinery loans", "CGTMSE collateral-free loans", "Home loans and LAP"],
  },
  hero: {
    h1: "The right loan, from the right lender, on terms you understand.",
    // The brief writes "since 2014" here; the year is still to be confirmed (pending-data.md B1).
    subhead: [
      "We've arranged business and home loans since ",
      pending("B1", "[2014]"),
      " through ",
      pending("B4", "[25+]"),
      " banks, NBFCs and financial institutions. Because we also run finance for our clients, we build your loan file the way a credit officer reads it.",
    ],
    ctas: [
      { kind: "secondary", label: "Check loan eligibility", href: "/tools/business-loan-eligibility" },
      { kind: "primary", service: "capital-advisory" },
    ],
  },
  relatedTool: "/tools/business-loan-eligibility",
  brief: { pages: [6, 12], reqs: ["HOME-07", "CAP-01", "SVC-02"] },
};
