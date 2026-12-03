/**
 * Illustrations of people at work, used between the data-heavy homepage
 * bands. These are temporary AI-generated images for the client preview
 * (TD-34): they show no one from Finient and no client, carry no caption, and
 * are replaced with real photographs before launch.
 *
 * To replace one, overwrite its file in public/images/illustrations/ with a
 * WebP of the same name (any size; it is cropped to its frame) and set
 * `temporary: false`. No other change is needed.
 */

export interface Illustration {
  readonly src: `/images/illustrations/${string}.webp`;
  /** Describes the scene only: never names, roles or the firm. */
  readonly alt: string;
  readonly temporary: boolean;
}

export const ILLUSTRATIONS = {
  deskReview: {
    src: "/images/illustrations/desk-review.webp",
    alt: "Two people go through printed financial statements together at a desk by a window.",
    temporary: true,
  },
  teamReport: {
    src: "/images/illustrations/team-report.webp",
    alt: "A woman talks two colleagues through charts on a laptop at a meeting table.",
    temporary: true,
  },
  factoryOffice: {
    src: "/images/illustrations/factory-office.webp",
    alt: "A man reads figures on a tablet at a desk beside a window onto a factory floor.",
    temporary: true,
  },
} as const satisfies Record<string, Illustration>;

export type IllustrationId = keyof typeof ILLUSTRATIONS;
