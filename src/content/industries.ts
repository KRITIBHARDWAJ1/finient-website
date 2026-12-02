/**
 * The eight industries, in the brief's order. Chip labels from the homepage
 * (p.8, HOME-15); sector, "what we watch" and "typical work" from the
 * /industries table (p.21–22, IND-01), word for word.
 * No client names appear here or on the industries page (IND-02).
 *
 * This table is the brief's, for the Industries page (T6). Whether all eight
 * sectors stay there is pending client confirmation (pending-data.md A17).
 */
import type { Industry } from "./types/industries.ts";

export const INDUSTRIES: readonly Industry[] = [
  {
    slug: "manufacturing",
    chipLabel: "Manufacturing",
    sector: "Manufacturing (engineering, wire and cable, instruments, industrial gases)",
    watch: "Product costing, inventory and WIP, machine utilisation",
    typicalWork: "Costing sheets, CC limits against stock, machinery loans, GST on job work",
  },
  {
    slug: "logistics",
    chipLabel: "Logistics and EXIM",
    sector: "Logistics and EXIM",
    watch: "Trip and vehicle-level margins, fuel and driver cost, unbilled revenue",
    typicalWork: "Fleet profitability MIS, vehicle finance, LUT and export documentation",
  },
  {
    slug: "trading",
    chipLabel: "Trading and distribution",
    sector: "Trading and distribution",
    watch: "Thin margins, credit control, debtor days",
    typicalWork: "Debtor ageing routines, invoice discounting, supplier credit terms",
  },
  {
    slug: "education",
    chipLabel: "Education and non-profits",
    sector: "Education and non-profits",
    watch: "Fee collection across the academic year, grant use, restricted funds",
    typicalWork: "Fund-wise accounts, grant reporting, tax exemption compliance",
  },
  {
    slug: "life-sciences",
    chipLabel: "Life sciences",
    sector: "Life sciences and biotech",
    watch: "R&D spend, grant milestones, long runways",
    typicalWork: "Burn and runway tracking, investor reporting, import of lab equipment",
  },
  {
    slug: "real-estate",
    chipLabel: "Real estate and infrastructure",
    sector: "Real estate, infrastructure and hospitality",
    watch: "Project-wise costs, construction timelines, rental income",
    typicalWork: "Project accounting, construction finance, lease rental discounting",
  },
  {
    slug: "technology",
    chipLabel: "Technology and startups",
    sector: "Technology and startups",
    watch: "Burn, runway, unit economics",
    typicalWork: "Investor MIS, ESOP modelling, fundraising support",
  },
  {
    slug: "professional-services",
    chipLabel: "Professional services",
    sector: "Professional services and agencies",
    watch: "Team utilisation, project margins, receivables",
    typicalWork: "Project profitability, cash flow forecasting",
  },
];

/**
 * Homepage "Industries we know" chips: the five sectors Addendum 2 names
 * ("Our CFO work spans manufacturing, services, logistics, education and the
 * performing arts"; same list in Addendum 3 Q2), in the client's order and
 * wording. No substitutions (e.g. "Professional services", "Logistics and
 * EXIM") without client confirmation.
 */
export interface HomepageSector {
  /** Addendum 2 wording. */
  readonly name: string;
  /** Row of the /industries table this sector matches, if the brief has one. */
  readonly slug?: string;
  /** That row's "What we watch" line, word for word (p.21–22). */
  readonly watch?: string;
}

/**
 * Only exact matches are linked to a table row: Manufacturing, Logistics
 * (row "Logistics and EXIM") and Education (row "Education and
 * non-profits"). "Services" and "Performing arts" have no row of their own
 * (pending A17), so they show no description rather than a borrowed one.
 */
const row = (slug: string) => {
  const found = INDUSTRIES.find((r) => r.slug === slug);
  if (!found) throw new Error(`Unknown industry row: ${slug}`);
  return { slug, watch: found.watch };
};

export const HOMEPAGE_SECTORS: readonly HomepageSector[] = [
  { name: "Manufacturing", ...row("manufacturing") },
  { name: "Services" },
  { name: "Logistics", ...row("logistics") },
  { name: "Education", ...row("education") },
  { name: "Performing arts" },
];

/**
 * Industries page (/industries) headings: H1 and sub-head from the brief
 * (p.21), and the line Addendum 2 adds under the H1, word for word.
 */
export const INDUSTRIES_PAGE = {
  h1: "Every sector hides its money in a different place.",
  subhead: "We start with the numbers that matter in your industry, not a generic template.",
  addendumLine: "Our CFO work spans manufacturing, services, logistics, education and the performing arts.",
  columns: ["Sector", "What we watch", "Typical work"],
} as const;
