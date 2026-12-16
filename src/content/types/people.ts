/** Team content types (TEAM-01…04, HOME-16). */
import type { Copy, Field, ImageRef, InternalHref } from "./common.ts";

export interface Person {
  readonly id: string;
  readonly group: "partner" | "associate";
  /** Name as given in the brief; any bracketed part is pending. */
  readonly name: Copy;
  /** Only where the brief states it. */
  readonly credential?: "CA";
  readonly role: Copy;
  readonly bio: Copy;
  /**
   * A bio sentence the brief marks as optional; shown only once the client
   * confirms it should be included.
   */
  readonly optionalBioLine?: { readonly text: string; readonly include: Field<boolean> };
  /** Three or four expertise tags (TEAM-01). */
  readonly tags: Field<readonly string[]>;
  /** Same background and crop for everyone (BRD-06, pending-data.md C6). */
  readonly photo: Field<ImageRef>;
  readonly linkedIn: Field<`https://www.linkedin.com/${string}`>;
  /** One line for the homepage "people" band (HOME-16). The brief does not supply these lines. */
  readonly homeLine: Field<string>;
  /**
   * Partners only: the client's short profile (about 50 words, "Additional
   * Info", 9 Dec 2026, §2) for the homepage and About page. The Team page
   * keeps the full bio.
   */
  readonly shortProfile?: string;
}

export interface Team {
  readonly partners: readonly Person[];
  readonly associates: readonly Person[];
  /**
   * TEAM-03 / LEG-12: one switch for all associate profiles. Kept "hidden"
   * until the ICAI position is confirmed in writing (pending-data.md C7).
   */
  readonly associateProfiles: "shown" | "hidden";
  /** Intro line above the associates row (Addendum 2 §3). */
  readonly associatesIntro: string;
  /** TEAM-04. */
  readonly widerTeamLine: Copy;
  readonly careersLink: { readonly label: string; readonly href: InternalHref };
}
