/**
 * Visible placeholders for client input that hasn't arrived (TD-10, NFR-05).
 * Shows the brief's own bracketed text when it has one, otherwise
 * "<label> pending". `data-pending` lets QA find every placeholder on a page.
 *
 * Shown on dev and preview builds only: a launch build (SITE_LAUNCH=true)
 * fails if any pending value would render (TD-23), so placeholders never
 * reach the public production site.
 */
import type { Copy, Field, PendingValue } from "@/content/types/common";
import { assertNotPendingAtLaunch } from "@/lib/launch";

export function PendingMark({ value, label }: { value: PendingValue; label?: string }) {
  assertNotPendingAtLaunch(value.id);
  const text = value.briefText ?? `${label ?? "Details"} pending`;
  return (
    <span
      data-pending={value.id}
      title={`Pending client input: ${value.id} (docs/pending-data.md)`}
      className="inline-flex items-center rounded border border-dashed border-gold bg-gold/10 px-1.5 py-px text-[max(0.85em,0.9375rem)] leading-snug"
    >
      {text}
      <span className="sr-only"> (pending client input {value.id})</span>
    </span>
  );
}

/** Renders Copy: plain text with any pending parts shown as placeholders. */
export function CopyText({ copy }: { copy: Copy }) {
  if (typeof copy === "string") return copy;
  return copy.map((part, i) =>
    typeof part === "string" ? part : <PendingMark key={`${part.id}-${i}`} value={part} />,
  );
}

/**
 * Renders a Field: the formatted value once confirmed, otherwise a placeholder
 * labelled with `label` (e.g. a phone number or a statistic).
 */
export function FieldValue<T>({
  field,
  format,
  label,
}: {
  field: Field<T>;
  format: (value: T) => string;
  label: string;
}) {
  return field.kind === "pending" ? <PendingMark value={field} label={label} /> : format(field.value);
}
