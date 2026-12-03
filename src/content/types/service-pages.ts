/**
 * Service page bands (T5, SVC-01). Each page has its own content shape: the
 * brief gives the six pages different sections (p.9–21), so they are not
 * forced into one template. Copy is word for word from the brief, updated by
 * Addendum 2 (pricing, figures) and Addendum 3 (FAQs, in faqs/).
 */
import type { Copy, Cta, InternalHref } from "./common.ts";

export interface Step {
  readonly title: Copy;
  readonly body: Copy;
}

/** A labelled row: area and what we do (CFO), product and what it's for (Capital). */
export interface Row {
  readonly label: string;
  readonly detail: Copy;
}

export interface CfoPage {
  readonly whoFor: readonly string[];
  /** "When you don't need us" (CFO-03): kept, it builds trust. */
  readonly whenNot: { readonly title: string; readonly body: Copy; readonly link: { readonly label: string; readonly href: InternalHref } };
  readonly included: readonly Row[];
  readonly firstNinetyDays: readonly Step[];
  readonly tiers: {
    readonly columns: readonly [string, string, string];
    /** Index of the "(most chosen)" tier. */
    readonly recommended: number;
    readonly recommendedLabel: string;
    readonly rows: readonly { readonly label: string; readonly values: readonly [Copy, Copy, Copy] }[];
    readonly note: string;
  };
  readonly vsFullTime: {
    readonly columns: readonly [string, string];
    readonly rows: readonly { readonly label: string; readonly fullTime: Copy; readonly finient: Copy }[];
  };
}

export interface CapitalPage {
  /** Who each tab is for, so business and personal finance read as separate (Addendum 3 Q2). */
  readonly audience: { readonly businesses: string; readonly homeLoans: string };
  readonly businesses: {
    readonly products: readonly Row[];
    readonly lenderPack: { readonly title: string; readonly body: string };
    readonly steps: readonly Step[];
    readonly lendersCheck: readonly Row[];
  };
  readonly homeLoans: {
    readonly products: readonly string[];
    readonly body: Copy;
    readonly ctas: readonly [Cta, Cta];
  };
  /** CAP-08, shown on this page and in the footer. "[Fee policy as decided.]" deleted (Addendum 2 §5). */
  readonly disclosure: { readonly body: string; readonly link: { readonly label: string; readonly href: InternalHref } };
}

export interface CompliancePage {
  /** CMP-02: note box near the top. */
  readonly note: string;
  readonly areas: readonly { readonly area: string; readonly included: string; readonly frequency: string }[];
  readonly onTime: { readonly title: string; readonly body: Copy; readonly record: Copy };
  readonly fees: { readonly title: string; readonly body: string };
}

export interface IpoPage {
  readonly whoFor: Copy;
  readonly readiness: readonly Step[];
  readonly dueDiligence: readonly { readonly audience: string; readonly covers: string; readonly outcome: string }[];
  /** IPO-05 note box. */
  readonly note: string;
}

export interface FundraisingPage {
  readonly whoFor: string;
  readonly included: readonly string[];
  readonly steps: readonly string[];
}

export interface UsTaxPage {
  readonly trust: readonly Copy[];
  readonly whoFor: string;
  readonly forms: readonly { readonly category: string; readonly forms: Copy }[];
  readonly seats: readonly { readonly seat: string; readonly price: Copy; readonly role: string }[];
  readonly seatNotes: readonly Copy[];
  readonly steps: readonly Step[];
  readonly software: readonly { readonly label: string; readonly tools: Copy }[];
  readonly security: readonly Copy[];
}
