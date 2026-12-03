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
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { formatINRShort } from "@/lib/format/inr";
import { SLIDER_STEPS, sliderPosition, sliderValue, type SliderScale } from "@/lib/ui/slider-scale";
import { CALCULATOR_DISCLAIMER } from "@/content/tools";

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
  "block min-h-12 w-full rounded-xs border border-navy/25 bg-white text-lg tabular-nums text-navy transition-colors focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-[#b42318]";

const SMALL = "text-[0.9375rem] leading-6";

export interface Preset {
  readonly label: string;
  readonly value: number;
}

export function NumberField({
  label,
  value,
  onChange,
  unit,
  error,
  hint,
  aside,
  scale,
  presets,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit: Unit;
  error?: string;
  hint?: ReactNode;
  /** Extra line under the field, e.g. a pending-default marker. */
  aside?: ReactNode;
  /** Adds a slider under the field. */
  scale?: SliderScale;
  /** Adds one-tap values under the field. */
  presets?: readonly Preset[];
}) {
  const id = useId();
  const n = parseNumber(value);
  const echo = unit === "rupees" && n !== null && n >= 100_000 && !error ? formatINRShort(n) : null;
  const suffix = unit === "percent" ? "%" : unit === "years" ? "years" : unit === "age" ? "years" : unit === "ratio" ? "×" : null;
  const describedBy = [hint ? `${id}-hint` : "", echo ? `${id}-echo` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
  const write = (next: number) => onChange(unit === "rupees" ? groupIndian(next) : String(next));
  return (
    <div>
      <label id={`${id}-label`} htmlFor={id} className="text-base font-semibold">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className={`mt-1 ${SMALL} text-graphite`}>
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
          <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 right-4 flex items-center ${SMALL} text-navy/70`}>
            {suffix}
          </span>
        ) : null}
      </div>
      {echo ? (
        <p id={`${id}-echo`} className="mt-1.5 text-base font-semibold tabular-nums">
          {echo}
        </p>
      ) : null}
      {scale ? <Slider labelledBy={`${id}-label`} value={n} unit={unit} scale={scale} onChange={write} /> : null}
      {presets ? <Presets label={label} presets={presets} current={n} unit={unit} onPick={write} /> : null}
      {error ? (
        <p id={`${id}-error`} className={`mt-1.5 ${SMALL} text-[#b42318]`}>
          {error}
        </p>
      ) : null}
      {aside ? <div className={`mt-1.5 ${SMALL} text-graphite`}>{aside}</div> : null}
    </div>
  );
}

function spoken(value: number, unit: Unit): string {
  if (unit === "rupees") return formatINRShort(value);
  if (unit === "percent") return `${value}%`;
  if (unit === "ratio") return `${value} times`;
  return `${value} years`;
}

function Slider({ labelledBy, value, unit, scale, onChange }: { labelledBy: string; value: number | null; unit: Unit; scale: SliderScale; onChange: (n: number) => void }) {
  const position = sliderPosition(value ?? scale.min, scale);
  return (
    <input
      type="range"
      min={0}
      max={SLIDER_STEPS}
      step={1}
      value={position}
      onChange={(e) => onChange(sliderValue(Number(e.target.value), scale))}
      aria-labelledby={labelledBy}
      aria-valuetext={value === null ? undefined : spoken(value, unit)}
      className="range-input mt-1"
      style={{ "--fill": `${(position / SLIDER_STEPS) * 100}%` } as CSSProperties}
    />
  );
}

function Presets({ label, presets, current, unit, onPick }: { label: string; presets: readonly Preset[]; current: number | null; unit: Unit; onPick: (n: number) => void }) {
  return (
    <div role="group" aria-label={`${label}: quick picks`} className="mt-1 flex flex-wrap gap-2">
      {presets.map((p) => (
        <button
          key={p.label}
          type="button"
          aria-pressed={current === p.value}
          aria-label={`${label}: ${spoken(p.value, unit)}`}
          onClick={() => onPick(p.value)}
          className="min-h-12 min-w-12 rounded-full border border-navy/20 px-3.5 text-[0.9375rem] font-medium tabular-nums transition-colors hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

/** Result area: announced politely to screen readers as it updates. */
export function ResultPanel({ children, title = "Your result" }: { children: ReactNode; title?: string }) {
  return (
    <div className="surface-dark relative overflow-hidden rounded-[1.75rem] bg-navy p-6 text-cream sm:p-9">
      <h2 className="font-sans text-[0.9375rem] font-semibold uppercase leading-normal tracking-[0.14em] text-gold [font-stretch:100%]">
        {title}
      </h2>
      <div aria-live="polite" className="mt-4">
        {children}
      </div>
    </div>
  );
}

/** "₹2.32 Cr" never breaks between the figure and its unit. */
const keepUnits = (text: string) => text.replace(/ (Cr|lakh|kinds|days|years)\b/g, "\u00a0$1");

/** The one number the tool exists to give, set large. */
export function ResultHero({ label, value, sub }: { label?: string; value: string; sub?: ReactNode }) {
  return (
    <div>
      {label ? <p className="text-base text-cream/80">{label}</p> : null}
      <p className="mt-1 text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] tabular-nums text-balance text-white [font-stretch:112%]">
        {keepUnits(value)}
      </p>
      {sub ? <p className="mt-2 text-base leading-7 text-cream/80">{sub}</p> : null}
    </div>
  );
}

export function Meaning({ children }: { children: ReactNode }) {
  return (
    <div className="mt-6 border-l-2 border-gold pl-4">
      <p className="text-[0.9375rem] font-semibold uppercase tracking-[0.12em] text-gold">What this means</p>
      <p className="mt-1 text-[1.0625rem] leading-7 text-white">{children}</p>
    </div>
  );
}

/** Kept beside every result: an estimate, and the lender decides. */
export function Disclaimer({ children = CALCULATOR_DISCLAIMER }: { children?: ReactNode }) {
  return <p className="mt-5 text-[0.9375rem] leading-6 text-cream/75">{children}</p>;
}

export function ResultFigure({ label, value, note }: { label: string; value: string; note?: ReactNode }) {
  return (
    <div className="border-t border-cream/15 py-4">
      <p className="text-[0.9375rem] text-cream/75">{label}</p>
      <p className="mt-1 text-2xl font-semibold leading-tight tabular-nums text-white">{value}</p>
      {note ? <p className="mt-1 text-[0.9375rem] leading-6 text-cream/75">{note}</p> : null}
    </div>
  );
}

export function ResultPrompt({ children = "Fill in the highlighted fields to see your result." }: { children?: ReactNode }) {
  return <p className="text-[1.0625rem] leading-7 text-cream/85">{children}</p>;
}

export function ResultActions({ children }: { children: ReactNode }) {
  return <div className="mt-7 flex flex-wrap gap-3">{children}</div>;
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
      className="inline-flex min-h-12 items-center gap-2 rounded-xs border border-cream/35 px-4 text-[0.9375rem] font-medium text-cream transition-colors hover:border-cream hover:bg-cream hover:text-navy disabled:pointer-events-none disabled:opacity-40"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
      </svg>
      Share on WhatsApp
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </button>
  );
}

/**
 * Inputs on the left, the sticky result on the right from lg. Below lg the
 * result sits under the inputs, so a slim bar pinned to the top of the
 * calculator keeps the headline figure in sight while the visitor drags.
 */
export function CalculatorLayout({ inputs, result, ticker }: { inputs: ReactNode; result: ReactNode; ticker?: { label: string; value: string } | null }) {
  return (
    <div>
      {ticker ? (
        <div aria-hidden="true" className="sticky top-0 z-20 -mx-4 mb-8 grid grid-cols-[2fr_3fr] items-baseline gap-3 bg-navy px-4 py-3 text-white sm:-mx-6 sm:px-6 lg:hidden">
          {/* Fixed columns, so neither box moves when the web font swaps in. */}
          <span className="text-[0.9375rem] leading-5 text-cream/80">{ticker.label}</span>
          <span className="whitespace-nowrap text-[1.375rem] font-bold tabular-nums [font-stretch:110%] sm:text-2xl">{ticker.value}</span>
        </div>
      ) : null}
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 xl:col-span-6">{inputs}</div>
        <div className="lg:col-span-6 xl:col-span-6">
          <div className="lg:sticky lg:top-8">{result}</div>
        </div>
      </div>
    </div>
  );
}
