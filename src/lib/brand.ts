/**
 * Fixed brand values taken from the client brief (docs/content-brief.pdf).
 *
 * Only values the brief states as final live here. Anything still in
 * [square brackets] in the brief (phone, address, LLPIN, GSTIN, numbers,
 * people) is NOT stored here and must never be invented. Those values go
 * into the typed content files under src/content/ (T2; no CMS) and are
 * tracked in docs/pending-data.md.
 */

/** GEN-01 / LEG-13: exact legal name. Never present Finient as a CA firm. */
export const LEGAL_NAME = "Finient Growth Advisory LLP";

/** Short name used in running copy (brief p.1: `("Finient")`). */
export const SHORT_NAME = "Finient";

/** Display name used in page titles. */
export const SITE_NAME = "Finient Growth Advisory";

/** SEO-03: Home page title tag from the brief's SEO table (p.39). Under 60 characters. */
export const HOME_TITLE = "Virtual CFO, Business Loans & Compliance | Finient";

/** GEN-18: the one primary button label used everywhere. */
export const PRIMARY_CTA = "Talk to a partner";

/**
 * GEN-11: one-line description. The client's short company profile
 * ("Additional Info", 9 Dec 2026, §1), word for word: footer and default
 * meta description.
 */
export const ONE_LINE_DESCRIPTION =
  "Finient Growth Advisory is a Mumbai finance partner for growing businesses: outsourced CFO services, business and home loans through 30+ lenders, and tax compliance under one roof.";

/**
 * GEN-10: the brief's recommended tagline. Final choice is PENDING CLIENT
 * INPUT (pending-data.md A10), so it is flagged rather than treated as final.
 */
export const TAGLINE = {
  text: "From books to bank to board.",
  confirmed: false,
} as const;

/** BRD-02: colours verified by pixel sampling of all 8 supplied PNGs. */
export const BRAND_COLOURS = {
  navy: "#13212C",
  gold: "#B8892E",
  cream: "#F7F5F0",
} as const;

/**
 * The mark's six stacked bars, top to bottom, as a share of the longest bar
 * (measured from the supplied mark PNG). The third bar is the gold one. The
 * homepage reuses this shape for its hero reveal and the checklist meter.
 */
export const MARK_BARS = [
  { length: 1, gold: false },
  { length: 0.38, gold: false },
  { length: 0.74, gold: true },
  { length: 0.38, gold: false },
  { length: 0.38, gold: false },
  { length: 0.38, gold: false },
] as const;

type LogoFile = {
  src: string;
  width: number;
  height: number;
  /** Background baked into the PNG. None of the supplied files is transparent. */
  background: "white" | "navy";
};

const BRAND_DIR = "/images/brand";

/**
 * BRD-01: the supplied logo files, unchanged. Each PNG has a solid
 * background, so it must sit on an exactly matching background colour
 * (TD-12) until SVG / transparent files arrive (BRD-04, pending-data D1).
 */
export const LOGOS = {
  horizontalColour: {
    src: `${BRAND_DIR}/finient-horizontal-colour-white-background-1200w.png`,
    width: 1200,
    height: 423,
    background: "white",
  },
  horizontalReversed: {
    src: `${BRAND_DIR}/finient-horizontal-reversed-navy-background-1200w.png`,
    width: 1200,
    height: 423,
    background: "navy",
  },
  horizontalBlack: {
    src: `${BRAND_DIR}/finient-horizontal-black-white-background-1200w.png`,
    width: 1200,
    height: 423,
    background: "white",
  },
  stackedColour: {
    src: `${BRAND_DIR}/finient-stacked-colour-white-background-800w.png`,
    width: 800,
    height: 702,
    background: "white",
  },
  stackedReversed: {
    src: `${BRAND_DIR}/finient-stacked-reversed-navy-background-800w.png`,
    width: 800,
    height: 702,
    background: "navy",
  },
  markColour: {
    src: `${BRAND_DIR}/finient-mark-colour-white-background-512w.png`,
    width: 512,
    height: 545,
    background: "white",
  },
  markReversed: {
    src: `${BRAND_DIR}/finient-mark-reversed-navy-background-512w.png`,
    width: 512,
    height: 545,
    background: "navy",
  },
  profileNavy: {
    src: `${BRAND_DIR}/finient-profile-navy-1080.png`,
    width: 1080,
    height: 1080,
    background: "navy",
  },
} as const satisfies Record<string, LogoFile>;
