/**
 * Registry of client-input items, mirroring the IDs in docs/pending-data.md
 * exactly and in document order. A pending value in any content file must
 * point to one of these IDs (see src/lib/content/field.ts).
 *
 * Keep in sync with the document: tests/pending-registry.test.ts fails if an
 * ID is added to or removed from either side. IDs are not assumed to be
 * sequential; copy them from the document.
 *
 * Content-layer rules (TD-02): relative imports with .ts extensions, no JSX,
 * erasable TypeScript only, so Node can run tests and scripts directly.
 */
export const PENDING_IDS = [
  // A. Commercial decisions
  "A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10", "A11", "A12", "A13", "A14", "A15", "A16", "A17",
  // B. Numbers and proof
  "B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8", "B9", "B10", "B11", "B12", "B13", "B14", "B15", "B16",
  // C. People
  "C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9",
  // D. Brand, legal and contact
  "D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10", "D11", "D12",
  // E. Accounts and tools
  "E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9",
  // F. Lead magnets, showcase and tools
  "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12", "F13",
  // G. US desk
  "G1", "G2", "G3", "G4", "G5", "G6",
  // H. Phase 3
  "H1", "H2", "H3", "H4",
  // I. Content handling (no CMS)
  "I1", "I2", "I3", "I4", "I5", "I6", "I7",
] as const;

export type PendingId = (typeof PENDING_IDS)[number];

const PENDING_ID_SET: ReadonlySet<string> = new Set(PENDING_IDS);

export function isPendingId(value: string): value is PendingId {
  return PENDING_ID_SET.has(value);
}
