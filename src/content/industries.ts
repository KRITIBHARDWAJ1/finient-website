/**
 * The eight industries, in the brief's order. Chip labels from the homepage
 * (p.8, HOME-15); sector, "what we watch" and "typical work" from the
 * /industries table (p.21–22, IND-01), word for word.
 * No client names appear here or on the industries page (IND-02).
 *
 * Addendum 2 (Industries page) and Addendum 3 (FAQ Q2) say the CFO work spans
 * "manufacturing, services, logistics, education and the performing arts".
 * `addendumSupported` marks the four brief sectors that matches ("services"
 * is read as "Professional services and agencies"; to be confirmed). The
 * other four await confirmation (pending-data.md A17) and are not shown on the
 * homepage. Performing arts has no sector text yet, so it is not added.
 */
import type { Industry } from "./types/industries.ts";

export const INDUSTRIES: readonly Industry[] = [
  {
    slug: "manufacturing",
    addendumSupported: true,
    chipLabel: "Manufacturing",
    sector: "Manufacturing (engineering, wire and cable, instruments, industrial gases)",
    watch: "Product costing, inventory and WIP, machine utilisation",
    typicalWork: "Costing sheets, CC limits against stock, machinery loans, GST on job work",
  },
  {
    slug: "logistics",
    addendumSupported: true,
    chipLabel: "Logistics and EXIM",
    sector: "Logistics and EXIM",
    watch: "Trip and vehicle-level margins, fuel and driver cost, unbilled revenue",
    typicalWork: "Fleet profitability MIS, vehicle finance, LUT and export documentation",
  },
  {
    slug: "trading",
    addendumSupported: false,
    chipLabel: "Trading and distribution",
    sector: "Trading and distribution",
    watch: "Thin margins, credit control, debtor days",
    typicalWork: "Debtor ageing routines, invoice discounting, supplier credit terms",
  },
  {
    slug: "education",
    addendumSupported: true,
    chipLabel: "Education and non-profits",
    sector: "Education and non-profits",
    watch: "Fee collection across the academic year, grant use, restricted funds",
    typicalWork: "Fund-wise accounts, grant reporting, tax exemption compliance",
  },
  {
    slug: "life-sciences",
    addendumSupported: false,
    chipLabel: "Life sciences",
    sector: "Life sciences and biotech",
    watch: "R&D spend, grant milestones, long runways",
    typicalWork: "Burn and runway tracking, investor reporting, import of lab equipment",
  },
  {
    slug: "real-estate",
    addendumSupported: false,
    chipLabel: "Real estate and infrastructure",
    sector: "Real estate, infrastructure and hospitality",
    watch: "Project-wise costs, construction timelines, rental income",
    typicalWork: "Project accounting, construction finance, lease rental discounting",
  },
  {
    slug: "technology",
    addendumSupported: false,
    chipLabel: "Technology and startups",
    sector: "Technology and startups",
    watch: "Burn, runway, unit economics",
    typicalWork: "Investor MIS, ESOP modelling, fundraising support",
  },
  {
    slug: "professional-services",
    addendumSupported: true,
    chipLabel: "Professional services",
    sector: "Professional services and agencies",
    watch: "Team utilisation, project margins, receivables",
    typicalWork: "Project profitability, cash flow forecasting",
  },
];
