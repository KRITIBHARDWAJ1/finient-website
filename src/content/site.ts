/**
 * Site settings (TD-02). Identity comes from src/lib/brand.ts; everything the
 * client still has to supply is pending and linked to docs/pending-data.md.
 * Nothing here is invented: no contact details, registration numbers,
 * addresses, social links or cities are filled in until the client confirms.
 */
import {
  LEGAL_NAME,
  ONE_LINE_DESCRIPTION,
  PRIMARY_CTA,
  SHORT_NAME,
  SITE_NAME,
} from "../lib/brand.ts";
import { confirmed, pending } from "../lib/content/field.ts";
import type { Field } from "./types/common.ts";

export interface PostalAddress {
  readonly lines: readonly string[];
  readonly city: string;
  readonly state: string;
  readonly pinCode: string;
}

/** One-line address with state, e.g. for the footer contact column. */
export function formatAddress(a: PostalAddress): string {
  return [...a.lines, a.city, `${a.state} ${a.pinCode}`].join(", ");
}

/** Address as written in the LLP footer line (Addendum 2): no state, e.g. "…, Mulund, Mumbai 400080". */
export function formatAddressShort(a: PostalAddress): string {
  return [...a.lines, `${a.city} ${a.pinCode}`].join(", ");
}

/**
 * Registered office, from the certificate of incorporation (Addendum 2 §1,
 * 26 Nov 2026). Also the office address; map pin per the addendum:
 * "Marathon Millennium, L.B.S. Road, Mulund (West), Mumbai 400080".
 */
export const REGISTERED_OFFICE: PostalAddress = {
  lines: ["1701, Marathon Millennium", "L.B.S. Road, Mulund"],
  city: "Mumbai",
  state: "Maharashtra",
  pinCode: "400080",
};

export interface SocialLink {
  readonly network: "linkedin" | "other";
  readonly label: string;
  readonly url: `https://${string}`;
}

export interface SiteSettings {
  /** Approved client identity (GEN-01, GEN-11, GEN-18), reused from brand.ts. */
  readonly identity: {
    readonly legalName: typeof LEGAL_NAME;
    readonly shortName: typeof SHORT_NAME;
    readonly siteName: typeof SITE_NAME;
    readonly description: typeof ONE_LINE_DESCRIPTION;
    readonly primaryCta: typeof PRIMARY_CTA;
  };
  /**
   * GEN-10. Final tagline pending client confirmation (A10). The brief's
   * recommended option is recorded, unconfirmed, as TAGLINE in brand.ts.
   */
  readonly tagline: Field<string>;
  /** NAV-06, CO-02, LEAD-02. */
  readonly contact: {
    readonly phone: Field<string>;
    readonly whatsapp: Field<string>;
    readonly email: Field<string>;
    readonly hours: Field<string>;
    readonly officeAddress: Field<PostalAddress>;
    readonly mapUrl: Field<`https://${string}`>;
  };
  /** LLP Act footer details (LEG-01, LEG-02). */
  readonly legal: {
    readonly llpin: Field<string>;
    readonly gstin: Field<string>;
    readonly registeredOffice: Field<PostalAddress>;
  };
  /** NAV-06. */
  readonly social: Field<readonly SocialLink[]>;
  /** Cities visited in person (HOME-17 Q6, SEO-06). */
  readonly citiesServed: Field<readonly string[]>;
}

export const SITE: SiteSettings = {
  identity: {
    legalName: LEGAL_NAME,
    shortName: SHORT_NAME,
    siteName: SITE_NAME,
    description: ONE_LINE_DESCRIPTION,
    primaryCta: PRIMARY_CTA,
  },
  tagline: pending("A10"),
  contact: {
    phone: pending("D6"),
    whatsapp: pending("D6"),
    email: pending("D6"),
    // Addendum 2 still brackets the hours, so they stay pending.
    hours: pending("D6", "[Monday to Saturday, 10 am to 7 pm]"),
    officeAddress: confirmed(REGISTERED_OFFICE),
    mapUrl: pending("D6"),
  },
  // Addendum 2 §1 (certificate of incorporation). Never show the LLP's PAN or TAN.
  legal: {
    llpin: confirmed("ADD-8940"),
    gstin: pending("D4", "[to follow]"),
    registeredOffice: confirmed(REGISTERED_OFFICE),
  },
  social: pending("D7"),
  citiesServed: pending("A8", "[Mumbai, Thane, Navi Mumbai, Pune]"),
};
