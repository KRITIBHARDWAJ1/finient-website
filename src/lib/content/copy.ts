/**
 * Turn `Copy` (text that may contain pending values) into a plain string.
 * Pending values become the brief's own bracketed text, or "[pending <ID>]"
 * when the brief gives none. Used for SEO length checks (SEO-02) and, later,
 * for metadata that must be a plain string.
 */
import type { Copy, Field, PendingValue } from "../../content/types/common.ts";

/**
 * Use a Field inside Copy: its value once confirmed, otherwise the pending
 * marker itself, so it renders as a placeholder.
 */
export function fieldPart<T>(field: Field<T>, format: (value: T) => string): string | PendingValue {
  return field.kind === "confirmed" ? format(field.value) : field;
}

export function pendingText(value: PendingValue): string {
  return value.briefText ?? `[pending ${value.id}]`;
}

export function copyToText(copy: Copy): string {
  if (typeof copy === "string") return copy;
  return copy.map((part) => (typeof part === "string" ? part : pendingText(part))).join("");
}
