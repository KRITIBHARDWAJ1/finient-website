/** Industry content types (IND-01, HOME-15). */

/** Short slugs, following the brief's own example "/industries/logistics" (p.22). */
export type IndustrySlug =
  | "manufacturing"
  | "logistics"
  | "trading"
  | "education"
  | "life-sciences"
  | "real-estate"
  | "technology"
  | "professional-services";

export interface Industry {
  /** Used as the anchor on /industries (#manufacturing) and, later, /industries/<slug> (IND-03). */
  readonly slug: IndustrySlug;
  /** Homepage chip label (p.8). */
  readonly chipLabel: string;
  /** "Sector" column of the /industries table (p.21–22). */
  readonly sector: string;
  /** "What we watch" column. */
  readonly watch: string;
  /** "Typical work" column. */
  readonly typicalWork: string;
  /**
   * True when the client's latest addenda name this sector (Addendum 2 / Addendum 3 Q2:
   * "manufacturing, services, logistics, education and the performing arts").
   * Others await confirmation (pending-data.md A17) and are not shown on the homepage.
   */
  readonly addendumSupported: boolean;
}
