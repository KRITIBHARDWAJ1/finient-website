/**
 * Where each kind of content button goes, and what it says (GEN-18).
 * Pure functions, shared by <CtaButton> and the tests.
 *
 * T8: "Talk to a partner" and enquiry buttons open the enquiry form on
 * /contact (LEAD-04); when the button belongs to a service, that service is
 * preselected (?service=…). Download buttons point at their gated download,
 * which is not built yet (DL-01, F4/F6), so they stay visibly unavailable
 * instead of promising a file the site cannot send (TD-24).
 */
import { PRIMARY_CTA } from "../brand.ts";
import { PRIMARY_CTA_HREF } from "../../content/navigation.ts";
import type { Cta, InternalHref } from "../../content/types/common.ts";

/**
 * Downloads whose gated form already exists on a page. The form checks the
 * details but sends no file until the files and delivery are connected
 * (F4, E1, E6), and says so. The rest stay unavailable (TD-24).
 */
const DOWNLOAD_FORMS: Partial<Record<Extract<Cta, { kind: "download" }>["download"], InternalHref>> = {
  "sample-mis-pack": "/sample-mis#download",
};

export function ctaHref(cta: Cta): InternalHref {
  switch (cta.kind) {
    case "secondary":
      return cta.href;
    case "download":
      return DOWNLOAD_FORMS[cta.download] ?? `/downloads/${cta.download}`;
    case "enquiry":
      return `${PRIMARY_CTA_HREF}?service=${cta.service}`;
    case "primary":
      return cta.service ? `${PRIMARY_CTA_HREF}?service=${cta.service}` : PRIMARY_CTA_HREF;
  }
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
