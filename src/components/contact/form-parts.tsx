/**
 * Form building blocks shared by the enquiry form and the gated download
 * form: input and error styles, a labelled field with its hint and error, and
 * the error summary that takes focus. Plain components (no client hooks), so
 * any form can use them.
 */
import type { ReactNode, RefObject } from "react";
import type { Errors } from "@/lib/lead/enquiry";

export const INPUT =
  "mt-2 block min-h-12 w-full rounded-xs border border-navy/25 bg-white px-4 text-base text-navy placeholder:text-navy/40 transition-colors focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-[#b42318]";
export const ERROR = "mt-2 text-sm text-[#b42318]";

export function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.9375rem] font-medium">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-navy/60">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className={ERROR}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const describedBy = (id: string, error?: string, hint?: string) =>
  [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

export function ErrorSummary({ errors, refEl }: { errors: Errors; refEl: RefObject<HTMLDivElement | null> }) {
  const list = Object.values(errors).filter(Boolean);
  if (!list.length) return null;
  return (
    <div ref={refEl} tabIndex={-1} role="alert" className="mb-8 border-l-2 border-[#b42318] bg-[#fdf3f2] px-5 py-4 text-sm text-navy">
      <p className="font-semibold">Please check {list.length === 1 ? "one detail" : `${list.length} details`}:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {list.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    </div>
  );
}

