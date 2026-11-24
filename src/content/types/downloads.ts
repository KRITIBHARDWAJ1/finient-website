/**
 * Gated downloads named in the brief (p.28, DL-01; sample pack also p.33, MIS-21).
 * Only the IDs for now, so buttons can reference them. The download catalogue
 * (titles, formats, gates, files) is added in T2 stage 4.
 */
export type DownloadId =
  | "sample-mis-pack"
  | "loan-docs-business"
  | "loan-docs-home"
  | "sme-ipo-checklist"
  | "data-room-checklist"
  | "month-end-checklist";
