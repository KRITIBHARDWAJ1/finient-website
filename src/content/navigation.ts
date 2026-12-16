/**
 * Site navigation (brief p.4; NAV-01…09). Built from existing content so labels
 * and links have one source: service titles and one-liners from services/,
 * tools from tools.ts.
 *
 * Desktop header (p.4): Logo · Services (mega-menu: five India services and
 * Industries) · US Tax Preparation · Tools · Insights · About (About, Team, Results,
 * Careers) · phone number · Talk to a partner.
 *
 * Items carry the brief's launch phase (p.45). Only items up to LIVE_PHASE are
 * linked, so nothing points at a page that doesn't exist yet (REF-02).
 */
import { SAMPLE_MIS_LINK, TOOLS, TOOLS_INDEX_HREF } from "./tools.ts";
import { INDIA_SERVICES, SERVICES, US_SERVICE } from "./services/index.ts";
import type { InternalHref } from "./types/common.ts";

export interface NavLink {
  readonly label: string;
  readonly href: InternalHref;
  /** One line shown in the Services mega-menu (NAV-03). */
  readonly description?: string;
  readonly phase: 1 | 2 | 3;
}

export type HeaderItem =
  | ({ readonly kind: "link" } & NavLink)
  | {
      readonly kind: "menu";
      readonly id: "services" | "tools" | "about";
      readonly label: string;
      /** "mega": two-column panel with one-liners; "list": simple dropdown. */
      readonly layout: "mega" | "list";
      readonly items: readonly NavLink[];
      /** Optional "see all" page for the menu. */
      readonly overview?: NavLink;
    };

/** Highest launch phase currently live. Raise to 2 when Phase 2 pages go live. */
export const LIVE_PHASE = 1;

export function isLive(link: { readonly phase: number }): boolean {
  return link.phase <= LIVE_PHASE;
}

/**
 * Where "Talk to a partner" goes: the enquiry form on the Contact page
 * (LEAD-04, CO-02; T8).
 */
export const PRIMARY_CTA_HREF: InternalHref = "/contact";

const INDUSTRIES_LINK: NavLink = { label: "Industries", href: "/industries", phase: 1 };
const ABOUT: NavLink = { label: "About", href: "/about", phase: 1 };
const TEAM_LINK: NavLink = { label: "Team", href: "/team", phase: 1 };
const RESULTS: NavLink = { label: "Results", href: "/results", phase: 2 };
const CAREERS: NavLink = { label: "Careers", href: "/careers", phase: 1 };
const INSIGHTS: NavLink = { label: "Insights", href: "/insights", phase: 2 };
const CONTACT: NavLink = { label: "Contact", href: "/contact", phase: 1 };
// Addendum 3: the full FAQ page (/faq). In the footer, not the header: the brief fixes the About menu (p.4).
const FAQ_LINK: NavLink = { label: "FAQ", href: "/faq", phase: 1 };

const serviceLink = (s: (typeof SERVICES)[number]): NavLink => ({
  label: s.card.title,
  href: s.href,
  description: s.card.summary,
  phase: 1,
});

export const HEADER_NAV: readonly HeaderItem[] = [
  {
    kind: "menu",
    id: "services",
    label: "Services",
    layout: "mega",
    // The brief asks for "one line each"; it gives no one-liner for Industries, so none is shown.
    items: [...INDIA_SERVICES.map(serviceLink), INDUSTRIES_LINK],
  },
  // Its own top-level item: a different buyer (US CPA firms), NAV-02.
  { kind: "link", label: US_SERVICE.card.title, href: US_SERVICE.href, phase: 1 },
  {
    kind: "menu",
    id: "tools",
    label: "Tools",
    layout: "list",
    items: [SAMPLE_MIS_LINK, ...TOOLS],
    overview: { label: "All tools", href: TOOLS_INDEX_HREF, phase: 1 },
  },
  { kind: "link", ...INSIGHTS },
  { kind: "menu", id: "about", label: "About", layout: "list", items: [ABOUT, TEAM_LINK, RESULTS, CAREERS] },
];

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLink[];
}

/**
 * Footer link columns (p.4: Services · Tools · Company · Contact). The Contact
 * column shows contact details from site.ts, not links, so it is built in the
 * footer component. The brief does not list the Company column's links; it
 * holds the company pages from the header plus Contact.
 */
export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  { title: "Services", links: [...SERVICES.map(serviceLink), INDUSTRIES_LINK] },
  { title: "Tools", links: [SAMPLE_MIS_LINK, ...TOOLS] },
  { title: "Company", links: [ABOUT, TEAM_LINK, RESULTS, CAREERS, INSIGHTS, FAQ_LINK, CONTACT] },
];

/**
 * Pages to publish at launch (p.42, LEG-03). URLs proposed in docs/sitemap.md.
 * A cookie notice is added only if marketing pixels are used (LEG-04, D10).
 */
export const LEGAL_LINKS: readonly NavLink[] = [
  { label: "Privacy Notice", href: "/privacy", phase: 1 },
  { label: "Terms of Use", href: "/terms", phase: 1 },
  { label: "Disclaimer", href: "/disclaimer", phase: 1 },
  { label: "Lending Partners", href: "/lending-partners", phase: 1 },
  { label: "Grievance Redressal", href: "/grievance-redressal", phase: 1 },
];
