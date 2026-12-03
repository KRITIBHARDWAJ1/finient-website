"use client";

/**
 * Shared calculator controls (brief p.25: tools run in the browser, store
 * nothing, and offer "Share on WhatsApp" for the result).
 *
 * Number fields keep what the visitor types (commas allowed), show the value
 * back in Indian form under the field (₹25 lakh, ₹1.25 Cr), and explain any
 * problem in plain words. Results update as the visitor types; there is no
 * submit step, so nothing leaves the browser.
 */
import { useId, useState, type ReactNode } from "react";
import { formatINRShort } from "@/lib/format/inr";

export type Unit = "rupees" | "percent" | "years" | "ratio" | "age";

export interface FieldRule {
  readonly min?: number;
  readonly max?: number;
  /** Must be greater than zero (not just non-negative). */
  readonly positive?: boolean;
  readonly integer?: boolean;
}

/** Parse "12,50,000" or "10.5" to a number; null when it isn't one. */
export function parseNumber(raw: string): number | null {
  const cleaned = raw.replace(/[,\s₹%]/g, "");
  if (cleaned === "" || !/^-?\d*\.?\d+$/.test(cleaned)) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

/** 12,50,000: Indian digit grouping for an amount field (keeps up to 2 decimals). */
export function groupIndian(n: number): string {
  return n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

const UNIT_WORD: Record<Unit, string> = { rupees: "amount", percent: "rate", years: "number of years", ratio: "ratio", age: "age" };

export function checkField(raw: string, rule: FieldRule, unit: Unit): string | undefined {
  const n = parseNumber(raw);
  if (raw.trim() === "") return `Please enter the ${UNIT_WORD[unit]}.`;
  if (n === null) return "Please enter a number, using digits only.";
  if (n < 0) return "This can't be negative.";
  if (rule.positive && n === 0) return "This needs to be more than zero.";
  if (rule.integer && !Number.isInteger(n)) return "Please enter a whole number.";
  if (rule.min !== undefined && n < rule.min) return `Please enter at least ${rule.min.toLocaleString("en-IN")}.`;
  if (rule.max !== undefined && n > rule.max) return `Please enter no more than ${rule.max.toLocaleString("en-IN")}.`;
  return undefined;
}

/** Form state for a calculator: raw strings, parsed values and per-field errors. */
export function useCalculatorFields<K extends string>(spec: Record<K, { initial: number; rule: FieldRule; unit: Unit }>) {
  const keys = Object.keys(spec) as K[];
  const [raw, setRaw] = useState<Record<K, string>>(
    () => Object.fromEntries(keys.map((k) => [k, spec[k].unit === "rupees" ? groupIndian(spec[k].initial) : String(spec[k].initial)])) as Record<K, string>,
  );
  const errors = Object.fromEntries(keys.map((k) => [k, checkField(raw[k], spec[k].rule, spec[k].unit)])) as Record<K, string | undefined>;
  const values = Object.fromEntries(keys.map((k) => [k, parseNumber(raw[k]) ?? Number.NaN])) as Record<K, number>;
  const valid = keys.every((k) => !errors[k]);
  const set = (k: K) => (value: string) => setRaw((r) => ({ ...r, [k]: value }));
  return { raw, set, errors, values, valid };
}

const INPUT =
  "block min-h-12 w-full rounded-xs border border-navy/25 bg-white text-base tabular-nums text-navy transition-colors focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-[#b42318]";

export function NumberField({
  label,
  value,
  onChange,
  unit,
  error,
  hint,
  aside,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit: Unit;
  error?: string;
  hint?: ReactNode;
  /** Extra line under the field, e.g. a pending-default marker. */
  aside?: ReactNode;
}) {
  const id = useId();
  const n = parseNumber(value);
  const echo = unit === "rupees" && n !== null && n >= 100_000 && !error ? formatINRShort(n) : null;
  const suffix = unit === "percent" ? "%" : unit === "years" ? "years" : unit === "age" ? "years" : unit === "ratio" ? "×" : null;
  const describedBy = [hint ? `${id}-hint` : "", echo ? `${id}-echo` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="text-[0.9375rem] font-medium">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm leading-6 text-navy/65">
          {hint}
        </p>
      ) : null}
      <div className="relative mt-2">
        {unit === "rupees" ? (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-navy/70">
            ₹
          </span>
        ) : null}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          // Amounts are regrouped the Indian way when the visitor leaves the field.
          onBlur={() => {
            if (unit === "rupees" && n !== null && n >= 0) onChange(groupIndian(n));
          }}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`${INPUT} ${unit === "rupees" ? "pl-9" : "pl-4"} ${suffix ? "pr-16" : "pr-4"}`}
        />
        {suffix ? (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-navy/70">
            {suffix}
          </span>
        ) : null}
      </div>
      {echo ? (
        <p id={`${id}-echo`} className="mt-1.5 text-sm tabular-nums text-navy/65">
          {echo}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-[#b42318]">
          {error}
        </p>
      ) : null}
      {aside ? <div className="mt-1.5 text-xs text-navy/65">{aside}</div> : null}
    </div>
  );
}

/** Result area: announced politely to screen readers as it updates. */
export function ResultPanel({ children, title = "Your result" }: { children: ReactNode; title?: string }) {
  return (
    <div className="surface-dark relative bg-ink p-6 text-cream sm:p-8">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-gold/0 via-gold/80 to-gold/0" />
      <h2 className="font-sans text-[0.6875rem] font-semibold uppercase leading-normal tracking-[0.18em] text-gold">
        {title}
      </h2>
      <div aria-live="polite" className="mt-5">
        {children}
      </div>
    </div>
  );
}

export function ResultFigure({ label, value, note }: { label: string; value: string; note?: ReactNode }) {
  return (
    <div className="border-t border-cream/12 py-4">
      <p className="text-sm text-cream/70">{label}</p>
      <p className="mt-1 text-[1.75rem] font-medium leading-tight tabular-nums text-white sm:text-[2rem]">{value}</p>
      {note ? <p className="mt-1 text-sm leading-6 text-cream/70">{note}</p> : null}
    </div>
  );
}

export function ResultPrompt({ children = "Fill in the highlighted fields to see your result." }: { children?: ReactNode }) {
  return <p className="text-[1.0625rem] leading-7 text-cream/80">{children}</p>;
}

/**
 * "Share on WhatsApp" (p.25). Opens WhatsApp's own share page with the
 * result text and this page's address; nothing is sent until the visitor
 * chooses a chat and sends it themselves.
 */
export function ShareOnWhatsApp({ text, disabled = false }: { text: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        const url = `https://wa.me/?text=${encodeURIComponent(`${text} ${window.location.origin}${window.location.pathname}`)}`;
        window.open(url, "_blank", "noopener,noreferrer");
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-xs border border-cream/35 px-4 text-sm font-medium text-cream transition-colors hover:border-cream hover:bg-cream hover:text-navy disabled:pointer-events-none disabled:opacity-40"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
      </svg>
      Share on WhatsApp
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </button>
  );
}

/** Two-column calculator layout: inputs on the left, the sticky result on the right from lg. */
export function CalculatorLayout({ inputs, result }: { inputs: ReactNode; result: ReactNode }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6 xl:col-span-7">{inputs}</div>
      <div className="lg:col-span-6 xl:col-span-5">
        <div className="lg:sticky lg:top-8">{result}</div>
      </div>
    </div>
  );
}
