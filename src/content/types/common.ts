/**
 * Shared content types (TD-02). Data only: no React, no UI.
 * Every content value that the client still has to supply is a `Field<T>` in
 * the "pending" state, linked to an item in docs/pending-data.md (TD-10).
 */
import type { PendingId } from "../pending.ts";
import type { DownloadId } from "./downloads.ts";
import type { ServiceSlug } from "./services.ts";

/** Calendar date written as YYYY-MM-DD, e.g. "2026-03-31". Checked at runtime by `isIsoDate`. */
export type IsoDate = `${number}-${number}-${number}`;

/** Site-internal link, e.g. "/cfo-services". */
export type InternalHref = `/${string}`;

/** Requirement ID from docs/requirements-checklist.md, e.g. "HOME-03". */
export type ReqId = `${string}-${number}`;

/** Where a piece of content comes from in the client brief (docs/content-brief.pdf). */
export interface BriefRef {
  readonly pages: readonly number[];
  readonly reqs: readonly ReqId[];
}

/**
 * A value the client has not supplied yet.
 * `briefText` may only hold the client's own bracketed placeholder text, such as
 * "[10th]" or "[30]+" (Addendum 2 writes the "+" outside the bracket). The type
 * requires it to start with "[", so a made-up value cannot be passed off as
 * brief text. Leave it out when the client gives none.
 */
export interface PendingValue {
  readonly kind: "pending";
  readonly id: PendingId;
  readonly briefText?: `[${string}`;
}

/** A value supplied and approved by the client. */
export interface ConfirmedValue<T> {
  readonly kind: "confirmed";
  readonly value: T;
}

/** Either a confirmed value or a pending one linked to docs/pending-data.md. */
export type Field<T> = ConfirmedValue<T> | PendingValue;

/**
 * Copy that may contain pending values inline, e.g.
 * ["Monthly MIS by the ", pending("A11", "[10th]"), " of every month"].
 */
export type Copy = string | readonly (string | PendingValue)[];

export interface Seo {
  readonly title: Copy;
  readonly description: Copy;
  readonly keywords?: readonly string[];
  /** Only for pages the brief says must not be indexed (e.g. /lp pages, SEO-09). */
  readonly noindex?: true;
}

/**
 * Call to action. Four kinds, matching the buttons the brief describes:
 * - primary: always labelled PRIMARY_CTA ("Talk to a partner") from
 *   src/lib/brand.ts; it has no label field, so GEN-18 holds by construction.
 *   Opens the lead form (LEAD-04); `service` pre-selects the enquiry type.
 * - secondary: a labelled link to a page on the site.
 * - download: a gated download (DL-01); opens the download form, never a public file URL.
 * - enquiry: a labelled button that opens the enquiry form for one service
 *   (e.g. "Book an IPO readiness check").
 */
export type Cta =
  | { readonly kind: "primary"; readonly service?: ServiceSlug }
  | { readonly kind: "secondary"; readonly label: string; readonly href: InternalHref }
  | { readonly kind: "download"; readonly label: string; readonly download: DownloadId }
  | { readonly kind: "enquiry"; readonly label: string; readonly service: ServiceSlug };

/** Image under public/, e.g. a supplied logo or an approved team photo. */
export interface ImageRef {
  readonly src: `/${string}`;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}
