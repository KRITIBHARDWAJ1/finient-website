/**
 * Built public pages (TD-24). Links and buttons only become clickable when
 * their target is in this list, so the site never links to a page that
 * doesn't exist yet (REF-02: no dead links). Add each route when its page
 * ships; links across the header, footer and content switch on automatically.
 * Internal routes (e.g. /design-system) are not public link targets.
 */
export const LIVE_ROUTES: ReadonlySet<string> = new Set([
  "/",
  // T5: the six service pages.
  "/cfo-services",
  "/capital-advisory",
  "/compliance",
  "/ipo-readiness",
  "/fundraising",
  "/us-tax-outsourcing",
  // T6: company pages; T8: contact and enquiry form.
  "/about",
  "/team",
  "/industries",
  "/faq",
  "/lending-partners",
  "/contact",
  // Tools pass: the sample MIS, the tools index and the six tools.
  "/sample-mis",
  "/tools",
  "/tools/finance-health-check",
  "/tools/business-loan-eligibility",
  "/tools/home-loan-eligibility",
  "/tools/emi-calculator",
  "/tools/working-capital-cycle",
  "/tools/compliance-calendar",
]);

/** True for an in-page anchor, an external/tel/mailto link, or a built page. */
export function isRouteLive(href: string): boolean {
  if (href.startsWith("#")) return true;
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  const path = href.split(/[?#]/)[0] || "/";
  return LIVE_ROUTES.has(path);
}
