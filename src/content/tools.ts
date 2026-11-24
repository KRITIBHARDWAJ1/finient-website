/**
 * Free tools and the sample MIS, shared by the homepage "Free tools" band
 * (HOME-14), the Tools menu (NAV-03, NAV-09) and the footer. One list, so the
 * labels and links can't drift apart.
 */
import type { InternalHref } from "./types/common.ts";

export interface ToolLink {
  readonly label: string;
  readonly href: InternalHref;
  /** Brief phasing (p.45). Phase 2 tools are not linked until they are live. */
  readonly phase: 1 | 2;
}

/** Tools index page (TOOL-01). */
export const TOOLS_INDEX_HREF: InternalHref = "/tools";

/** Interactive sample MIS: first item in the Tools menu (p.29, NAV-09). */
export const SAMPLE_MIS_LINK: ToolLink = { label: "Sample MIS", href: "/sample-mis", phase: 1 };

/** The six free tools, in the homepage order (p.8). */
export const TOOLS: readonly ToolLink[] = [
  { label: "Finance Health Check", href: "/tools/finance-health-check", phase: 2 },
  { label: "Business Loan Eligibility", href: "/tools/business-loan-eligibility", phase: 1 },
  { label: "Home Loan Eligibility", href: "/tools/home-loan-eligibility", phase: 1 },
  { label: "EMI Calculator", href: "/tools/emi-calculator", phase: 1 },
  { label: "Working Capital Cycle", href: "/tools/working-capital-cycle", phase: 1 },
  { label: "Compliance Calendar", href: "/tools/compliance-calendar", phase: 2 },
];
