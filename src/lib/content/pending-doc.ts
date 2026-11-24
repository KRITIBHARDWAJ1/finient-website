/**
 * Parser for docs/pending-data.md. Pure function over the file's text (no file
 * access), used by tests/pending-registry.test.ts and, from stage 7, by
 * `npm run check:pending` to read each item's priority and status.
 */

/** Legend on line 5 of pending-data.md. */
export const PRIORITY_MARKERS = {
  "🔴": "blocks-launch",
  "🟠": "phase-1-build",
  "🟡": "phase-2",
  "⚪": "phase-3-optional",
} as const;

export type PendingPriority = (typeof PRIORITY_MARKERS)[keyof typeof PRIORITY_MARKERS];
export type PendingStatus = "Requested" | "Received" | "Approved";

export interface PendingDocItem {
  readonly id: string;
  /** All markers in the row, most urgent first. Empty when the row has none (e.g. D3). */
  readonly priorities: readonly PendingPriority[];
  /** `null` for tables without a Status column (section H). */
  readonly status: PendingStatus | null;
}

const ROW = /^\| ([A-Z][0-9]+) \|/;
const STATUSES: readonly PendingStatus[] = ["Requested", "Received", "Approved"];
const SEVERITY: readonly PendingPriority[] = ["blocks-launch", "phase-1-build", "phase-2", "phase-3-optional"];

export function parsePendingDoc(markdown: string): PendingDocItem[] {
  const items: PendingDocItem[] = [];
  for (const rawLine of markdown.split("\n")) {
    const line = rawLine.replace(/\r$/, "");
    const match = ROW.exec(line);
    if (!match) continue;

    const cells = line.replace(/^\| /, "").replace(/ \|$/, "").split(" | ");
    const lastCell = cells[cells.length - 1].trim();
    const status = STATUSES.find((s) => s === lastCell) ?? null;

    const found = new Set<PendingPriority>();
    for (const [marker, priority] of Object.entries(PRIORITY_MARKERS)) {
      if (line.includes(marker)) found.add(priority);
    }
    const priorities = SEVERITY.filter((p) => found.has(p));

    items.push({ id: match[1], priorities, status });
  }
  return items;
}
