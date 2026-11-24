/**
 * Where each kind of content button goes, and what it says (GEN-18).
 * Pure functions, shared by <CtaButton> and the tests.
 *
 * Until the lead and download forms exist (T8), download and enquiry buttons
 * go to the same place as "Talk to a partner": PRIMARY_CTA_HREF (/contact).
 * No download files or booking flows are implied.
 */
import { PRIMARY_CTA } from "../brand.ts";
import { PRIMARY_CTA_HREF } from "../../content/navigation.ts";
import type { Cta, InternalHref } from "../../content/types/common.ts";

export function ctaHref(cta: Cta): InternalHref {
  return cta.kind === "secondary" ? cta.href : PRIMARY_CTA_HREF;
}

/** Primary buttons always read PRIMARY_CTA; the others carry their own label. */
export function ctaLabel(cta: Cta): string {
  return cta.kind === "primary" ? PRIMARY_CTA : cta.label;
}

/**
 * Only "Talk to a partner" gets the primary (filled) style, so the one primary
 * action looks the same everywhere (GEN-18). Every other button is secondary.
 */
export function ctaVariant(cta: Cta): "primary" | "secondary" {
  return cta.kind === "primary" ? "primary" : "secondary";
}
