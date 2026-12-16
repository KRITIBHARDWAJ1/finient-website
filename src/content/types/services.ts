/**
 * Service content types (TD-02). T2 holds card- and hero-level content only;
 * the full page bands (who it's for, what's included, how it works, tiers,
 * FAQ, closing form) are added with each page in T5 (SVC-01).
 */
import type { BriefRef, Copy, Cta, InternalHref } from "./common.ts";

/** The six approved services (GEN-02), in the brief's order (p.1, p.6). */
export type ServiceSlug =
  | "cfo-services"
  | "capital-advisory"
  | "compliance"
  | "ipo-readiness"
  | "fundraising"
  | "us-tax-outsourcing";

export interface Service {
  readonly slug: ServiceSlug;
  /** Page route, from the brief's page heading (NAV-07). */
  readonly href: `/${ServiceSlug}`;
  /**
   * "india": in the Services mega-menu (NAV-03).
   * "us": its own top-level menu item, sold to US CPA firms (NAV-02, US-01).
   */
  readonly audience: "india" | "us";
  /** Homepage "What we do" card (HOME-07); the title and summary also feed the mega-menu. */
  readonly card: {
    readonly title: string;
    /** The brief's short tagline (p.6), shown as the eyebrow beside the service page hero. */
    readonly oneLine: string;
    /**
     * The client's one-line service description ("Additional Info", 9 Dec 2026,
     * "Services, one line each"), word for word. Used wherever the service is
     * described: homepage index, cards, menus, related services, structured data.
     */
    readonly summary: string;
    readonly ticks: readonly [string, string, string, string];
  };
  readonly hero: {
    readonly h1: string;
    readonly subhead: Copy;
    /** The two buttons, in the brief's order. */
    readonly ctas: readonly [Cta, Cta];
  };
  /** The tool this service page links to (SVC-02, NAV-08), where the brief names one. */
  readonly relatedTool?: InternalHref;
  readonly brief: BriefRef;
}
