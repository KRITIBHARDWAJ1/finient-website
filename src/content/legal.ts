/**
 * Footer legal block, shown on every page (brief p.42; LEG-01, LEG-02).
 * Text is the brief's working draft, word for word. The brief says the final
 * version must be checked by the client's legal advisor, so the whole block is
 * pending legal review (LEG-14, pending-data.md D8).
 *
 * LLPIN, registered office and GSTIN come from site.ts, so they have one
 * source. Addendum 2 (26 Nov 2026) replaces the first line with:
 * "Finient Growth Advisory LLP · LLPIN ADD-8940 · Registered office: 1701,
 * Marathon Millennium, L.B.S. Road, Mulund, Mumbai 400080 · GSTIN [to follow]".
 */
import { LEGAL_NAME } from "../lib/brand.ts";
import { fieldPart } from "../lib/content/copy.ts";
import { pending } from "../lib/content/field.ts";
import { SITE, formatAddressShort } from "./site.ts";
import type { Copy, PendingValue } from "./types/common.ts";

export interface FooterLegal {
  /** "Finient Growth Advisory LLP · LLPIN … · Registered office: … · GSTIN …" (LLP Act, LEG-02). */
  readonly identityLine: Copy;
  readonly paragraphs: readonly string[];
  readonly legalReview: PendingValue;
}

export const FOOTER_LEGAL: FooterLegal = {
  identityLine: [
    `${LEGAL_NAME} · LLPIN `,
    fieldPart(SITE.legal.llpin, (v) => v),
    " · Registered office: ",
    fieldPart(SITE.legal.registeredOffice, formatAddressShort),
    " · GSTIN ",
    fieldPart(SITE.legal.gstin, (v) => v),
  ],
  paragraphs: [
    `${LEGAL_NAME} is not a firm of Chartered Accountants and does not provide audit, attestation or certification services. Content on this website is general information, not tax, legal or financial advice for your situation.`,
    "Loans: Finient acts as a loan facilitator for the lenders listed on our Lending Partners page. Sanction, interest rate and terms are decided solely by the lender. We never collect EMIs or loan repayments. Calculator results are estimates, not offers of credit.",
    "US tax services are provided to US tax professionals, who review, sign and file the returns.",
  ],
  legalReview: pending("D8"),
};
