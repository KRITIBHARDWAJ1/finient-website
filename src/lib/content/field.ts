/**
 * Helpers for `Field<T>` values (TD-10). Used by content files to mark values
 * as pending or confirmed, and by tests and scripts to inspect them.
 * Relative imports with .ts extensions so Node can run this without a build.
 */
import { isPendingId, type PendingId } from "../../content/pending.ts";
import type { ConfirmedValue, Field, IsoDate, PendingValue } from "../../content/types/common.ts";

/**
 * Mark a value as pending client input.
 * @param id - item in docs/pending-data.md
 * @param briefText - the brief's own bracketed placeholder, if it gives one
 */
export function pending(id: PendingId, briefText?: `[${string}]`): PendingValue {
  // Types already restrict `id`; this also guards plain-JS callers and casts.
  if (!isPendingId(id)) throw new RangeError(`Unknown pending-data.md ID: ${String(id)}`);
  return briefText === undefined ? { kind: "pending", id } : { kind: "pending", id, briefText };
}

/** Mark a value as supplied and approved by the client. */
export function confirmed<T>(value: T): ConfirmedValue<T> {
  return { kind: "confirmed", value };
}

/** Accepts any Field, so it also works when looping over fields of different types. */
export function isPending(field: Field<unknown>): field is PendingValue {
  return field.kind === "pending";
}

export function isConfirmed<T>(field: Field<T>): field is ConfirmedValue<T> {
  return field.kind === "confirmed";
}

/** True for a real calendar date in YYYY-MM-DD form (rejects 2026-02-30). */
export function isIsoDate(value: string): value is IsoDate {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}
