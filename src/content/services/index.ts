/**
 * The six approved services (GEN-02) in the brief's order (p.6), plus the
 * navigation groupings: five India services in the Services mega-menu and
 * US Tax Preparation as its own top-level item (NAV-02, NAV-03).
 */
import type { Service, ServiceSlug } from "../types/services.ts";
import { capitalAdvisory } from "./capital-advisory.ts";
import { cfoServices } from "./cfo-services.ts";
import { compliance } from "./compliance.ts";
import { fundraising } from "./fundraising.ts";
import { ipoReadiness } from "./ipo-readiness.ts";
import { usTaxOutsourcing } from "./us-tax-outsourcing.ts";

export const SERVICES: readonly Service[] = [
  cfoServices,
  capitalAdvisory,
  compliance,
  ipoReadiness,
  fundraising,
  usTaxOutsourcing,
];

/** Services mega-menu (NAV-03): the five India services, one line each. Industries is added in T3. */
export const INDIA_SERVICES: readonly Service[] = SERVICES.filter((s) => s.audience === "india");

/** Separate top-level menu item (NAV-02). */
export const US_SERVICE: Service = usTaxOutsourcing;

export function getService(slug: ServiceSlug): Service {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) throw new RangeError(`Unknown service: ${slug}`);
  return service;
}
