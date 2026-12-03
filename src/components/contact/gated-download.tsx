"use client";

/**
 * Gated download form (brief p.28, DL-01): name, email and mobile, plus
 * company and turnover band for the sample MIS pack (p.33).
 *
 * Honesty: the files and email delivery are not connected yet (F4, E1, E6).
 * The form says so before submitting, checks the details, and afterwards
 * states plainly that no file was sent and nothing was stored. It never
 * links a file or claims one is on its way.
 */
import { startTransition, useActionState, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { requestDownload, type DownloadState } from "@/lib/lead/download-action";
import { DOWNLOAD_CONSENT_TEXT, TURNOVER_BANDS, validateDownload, type Errors } from "@/lib/lead/enquiry";
import { ERROR, ErrorSummary, Field, INPUT, describedBy } from "@/components/contact/form-parts";
import { buttonClasses } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icons";

export type DownloadKind = "sample-mis-pack" | "health-check-report";

export function GatedDownload({ download, buttonLabel }: { download: DownloadKind; buttonLabel: string }) {
  const withCompany = download === "sample-mis-pack";
  const [state, action, pending] = useActionState<DownloadState, FormData>(requestDownload, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<Errors | null>(null);
  const [dismissed, setDismissed] = useState<DownloadState | null>(null);
  const [formKey, setFormKey] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const errors = clientErrors ?? (state.status === "invalid" ? state.errors : {});
  const done = state.status === "preview" && dismissed !== state;

  // Move focus to the error summary after a failed check (server side here; browser side in onSubmit).
  useEffect(() => {
    if (state.status === "invalid") summaryRef.current?.focus();
  }, [state]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const str = (k: string) => String(fd.get(k) ?? "");
    const found = validateDownload(
      { name: str("name"), email: str("email"), mobile: str("mobile"), company: str("company"), turnover: str("turnover"), consent: fd.get("consent") === "yes" },
      withCompany,
    );
    if (Object.keys(found).length) {
      setClientErrors(found);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setClientErrors(null);
    startTransition(() => action(fd));
  };

  if (done) return <Done onReset={() => { setDismissed(state); setFormKey((k) => k + 1); }} />;

  const f = (name: string) => `${id}-${name}`;
  return (
    <form key={formKey} noValidate onSubmit={onSubmit} className="relative" aria-describedby={`${id}-preview`}>
      <ErrorSummary errors={errors} refEl={summaryRef} />
      <input type="hidden" name="download" value={download} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={f("name")} label="Name" error={errors.name}>
          <input id={f("name")} name="name" autoComplete="name" className={INPUT} aria-invalid={!!errors.name} aria-describedby={describedBy(f("name"), errors.name)} />
        </Field>
        <Field id={f("email")} label="Email" error={errors.email}>
          <input id={f("email")} name="email" type="email" autoComplete="email" className={INPUT} aria-invalid={!!errors.email} aria-describedby={describedBy(f("email"), errors.email)} />
        </Field>
        <Field id={f("mobile")} label="Mobile" error={errors.mobile}>
          <input id={f("mobile")} name="mobile" type="tel" inputMode="tel" autoComplete="tel-national" className={INPUT} aria-invalid={!!errors.mobile} aria-describedby={describedBy(f("mobile"), errors.mobile)} />
        </Field>
        {withCompany ? (
          <>
            <Field id={f("company")} label="Company" error={errors.company}>
              <input id={f("company")} name="company" autoComplete="organization" className={INPUT} aria-invalid={!!errors.company} aria-describedby={describedBy(f("company"), errors.company)} />
            </Field>
            <Field id={f("turnover")} label="Turnover band" error={errors.turnover}>
              <select id={f("turnover")} name="turnover" defaultValue="" className={INPUT} aria-invalid={!!errors.turnover} aria-describedby={describedBy(f("turnover"), errors.turnover)}>
                <option value="" disabled>
                  Choose one
                </option>
                {TURNOVER_BANDS.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </Field>
          </>
        ) : null}
      </div>
      <div className="mt-6">
        <div className="flex gap-3">
          <input
            id={f("consent")}
            name="consent"
            type="checkbox"
            value="yes"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? `${f("consent")}-error` : undefined}
            className="mt-1 size-5 shrink-0 accent-navy"
          />
          <label htmlFor={f("consent")} className="text-[0.9375rem] leading-7">
            {DOWNLOAD_CONSENT_TEXT}
          </label>
        </div>
        {errors.consent ? (
          <p id={`${f("consent")}-error`} className={ERROR}>
            {errors.consent}
          </p>
        ) : null}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" disabled={pending} className={buttonClasses("secondary", "light", "mt-8 disabled:opacity-60")}>
        {pending ? "Checking…" : buttonLabel}
      </button>
      <p id={`${id}-preview`} className="mt-4 text-[0.9375rem] leading-6 text-graphite">
        Preview: the download is not connected yet. Your details are checked, but no file is sent and nothing is stored.
      </p>
    </form>
  );
}

function Done({ onReset }: { onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="border-l-2 border-gold bg-white px-6 py-7 focus:outline-none sm:px-8">
      <p className="flex items-center gap-3 font-display text-[1.5rem] leading-tight tracking-[-0.01em]">
        <CheckIcon className="size-6 text-gold" strokeWidth={2} />
        Your details are complete.
      </p>
      <p className="mt-3 max-w-xl leading-7 text-navy/80">
        This download is a preview and is not connected yet, so no file has been sent and nothing has been stored.
      </p>
      <button type="button" onClick={onReset} className={buttonClasses("secondary", "light", "mt-6")}>
        Start again
      </button>
    </div>
  );
}
