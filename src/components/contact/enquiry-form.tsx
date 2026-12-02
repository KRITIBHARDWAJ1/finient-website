"use client";

/**
 * Enquiry form (T8, LEAD-04…06). India: two steps; US Taxation: its own
 * fields (brief p.37–38). Validated in the browser step by step and again on
 * the server (submitEnquiry).
 *
 * Accessibility: every field has a visible label; errors are tied to their
 * field (aria-describedby, aria-invalid) and listed in a summary that takes
 * focus; chips are real checkboxes; the consent box is never pre-ticked.
 *
 * Honesty (preview): delivery is not connected (E1), so the form says so
 * before and after submitting, and never claims the enquiry reached Finient.
 */
import { startTransition, useActionState, useEffect, useId, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/app/contact/actions";
import {
  CONSENT_TEXT,
  NEEDS,
  SERVICE_NEED,
  TURNOVER_BANDS,
  US_TIME_ZONES,
  isServiceSlug,
  turnoverRequired,
  validateIndiaStep1,
  type Errors,
} from "@/lib/lead/enquiry";
import { buttonClasses } from "@/components/ui/button";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { SmartLink } from "@/components/ui/smart-link";

const INPUT =
  "mt-2 block min-h-12 w-full rounded-xs border border-navy/25 bg-white px-4 text-base text-navy placeholder:text-navy/40 transition-colors focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-[#b42318]";
const ERROR = "mt-2 text-sm text-[#b42318]";

function Field({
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

const describedBy = (id: string, error?: string, hint?: string) =>
  [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

export function EnquiryForm() {
  const params = useSearchParams();
  const service = params.get("service");
  const us = service === "us-tax-outsourcing";
  return us ? <UsForm /> : <IndiaForm preselect={isServiceSlug(service) ? SERVICE_NEED[service] : undefined} />;
}

function ErrorSummary({ errors, refEl }: { errors: Errors; refEl: RefObject<HTMLDivElement | null> }) {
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

function PreviewNote() {
  return (
    <p className="mt-4 text-sm leading-6 text-navy/60">
      Preview: your answers are checked, but this form is not connected yet, so nothing is sent or stored.
    </p>
  );
}

function PreviewDone({ onReset }: { onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="border-l-2 border-gold bg-cream px-7 py-8 focus:outline-none sm:px-9">
      <p className="flex items-center gap-3 font-display text-[1.75rem] leading-tight tracking-[-0.01em]">
        <CheckIcon className="size-6 text-gold" strokeWidth={2} />
        Your details are complete.
      </p>
      <p className="mt-4 max-w-xl text-[1.0625rem] leading-8 text-navy/80">
        This is a preview of the enquiry form. It is not connected yet, so nothing has been sent to Finient and nothing has been
        stored.
      </p>
      <button type="button" onClick={onReset} className={buttonClasses("secondary", "light", "mt-6")}>
        Start again
      </button>
    </div>
  );
}

/**
 * Form state: the server action's result, whether the preview confirmation is
 * showing (derived: a "preview" result the visitor hasn't dismissed), and a
 * key that resets the form. `onResult` runs inside the action, not an effect.
 */
function useFormState(onResult?: (result: EnquiryState) => void) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(async (prev, fd) => {
    const result = await submitEnquiry(prev, fd);
    onResult?.(result);
    return result;
  }, { status: "idle" });
  const [dismissed, setDismissed] = useState<EnquiryState | null>(null);
  const [reset, setReset] = useState(0);
  const done = state.status === "preview" && dismissed !== state;
  // Submit through onSubmit rather than <form action>: React resets a form after
  // an action, which would wipe what the visitor typed when there are errors.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    startTransition(() => action(fd));
  };
  return {
    state,
    onSubmit,
    pending,
    reset,
    done,
    again: () => {
      setDismissed(state);
      setReset((n) => n + 1);
    },
  };
}

function ConsentField({ error }: { error?: string }) {
  const id = useId();
  return (
    <div>
      <div className="flex gap-3">
        <input
          id={id}
          name="consent"
          type="checkbox"
          value="yes"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 size-5 shrink-0 accent-navy"
        />
        <label htmlFor={id} className="text-[0.9375rem] leading-7">
          {CONSENT_TEXT}{" "}
          <SmartLink href="/privacy" className="underline decoration-gold underline-offset-4" unavailableClassName="no-underline">
            Privacy notice
          </SmartLink>
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className={ERROR}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Hidden from people (and from assistive technology); bots fill it in. */
function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

const STEP_1_FIELDS = ["name", "mobile", "email", "company", "city"];

function IndiaForm({ preselect }: { preselect?: string }) {
  const [step, setStep] = useState<1 | 2>(1);
  // A server error on a step-1 field sends the visitor back to step 1.
  const { state, onSubmit, pending, reset, done, again } = useFormState((result) => {
    if (result.status === "invalid" && STEP_1_FIELDS.some((k) => result.errors[k])) setStep(1);
  });
  const [stepErrors, setStepErrors] = useState<Errors>({});
  // Chosen needs, tracked so the turnover field can say when it is optional (home loans and LAP only).
  const [needs, setNeeds] = useState<string[]>(preselect ? [preselect] : []);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const serverErrors = state.status === "invalid" ? state.errors : {};
  const errors = { ...serverErrors, ...stepErrors };

  useEffect(() => {
    if (state.status === "invalid") summaryRef.current?.focus();
  }, [state]);

  useEffect(() => {
    if (Object.keys(stepErrors).length) summaryRef.current?.focus();
  }, [stepErrors]);

  if (done) {
    return (
      <PreviewDone
        onReset={() => {
          setStep(1);
          setStepErrors({});
          setNeeds(preselect ? [preselect] : []);
          again();
        }}
      />
    );
  }

  const next = () => {
    const fd = new FormData(formRef.current!);
    const e = validateIndiaStep1({
      name: String(fd.get("name") ?? ""),
      mobile: String(fd.get("mobile") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      city: String(fd.get("city") ?? ""),
    });
    setStepErrors(e);
    if (!Object.keys(e).length) {
      setStep(2);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("#step-2-heading")?.focus());
    }
  };

  return (
    <form key={reset} ref={formRef} onSubmit={onSubmit} noValidate className="relative">
      <input type="hidden" name="form" value="india" />
      <Honeypot />
      <ol aria-label="Progress" className="mb-8 flex gap-6 text-sm">
        {["Your details", "What you need"].map((label, i) => (
          <li key={label} aria-current={step === i + 1 ? "step" : undefined} className={`flex items-center gap-2 ${step === i + 1 ? "text-navy" : "text-navy/70"}`}>
            <span className={`flex size-6 items-center justify-center rounded-full border text-xs ${step === i + 1 ? "border-gold bg-gold text-navy" : "border-navy/25"}`}>
              {i + 1}
            </span>
            {label}
          </li>
        ))}
      </ol>

      <ErrorSummary errors={errors} refEl={summaryRef} />

      <fieldset hidden={step !== 1} className="grid gap-6 sm:grid-cols-2">
        <legend className="sr-only">Step 1 of 2: your details</legend>
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" className={INPUT} aria-invalid={!!errors.name} aria-describedby={describedBy("name", errors.name)} />
        </Field>
        <Field id="mobile" label="Mobile (WhatsApp)" error={errors.mobile}>
          <input id="mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={INPUT} aria-invalid={!!errors.mobile} aria-describedby={describedBy("mobile", errors.mobile)} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" className={INPUT} aria-invalid={!!errors.email} aria-describedby={describedBy("email", errors.email)} />
        </Field>
        <Field id="company" label="Company" error={errors.company}>
          <input id="company" name="company" autoComplete="organization" className={INPUT} aria-invalid={!!errors.company} aria-describedby={describedBy("company", errors.company)} />
        </Field>
        <Field id="city" label="City" error={errors.city}>
          <input id="city" name="city" autoComplete="address-level2" className={INPUT} aria-invalid={!!errors.city} aria-describedby={describedBy("city", errors.city)} />
        </Field>
        <div className="sm:col-span-2">
          <button type="button" onClick={next} className={buttonClasses("primary", "light")}>
            Continue
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      </fieldset>

      <fieldset hidden={step !== 2} className="space-y-8">
        <legend id="step-2-heading" tabIndex={-1} className="sr-only">
          Step 2 of 2: what you need
        </legend>
        <div>
          <p id="needs-label" className="text-[0.9375rem] font-medium">
            What do you need?
          </p>
          <p className="mt-1 text-sm text-navy/60">Choose all that apply.</p>
          <div role="group" aria-labelledby="needs-label" aria-describedby={errors.needs ? "needs-error" : undefined} className="mt-3 flex flex-wrap gap-2">
            {NEEDS.filter((n) => n.id !== "us-tax").map((n) => (
              <label key={n.id} className="group relative cursor-pointer">
                <input
                  type="checkbox"
                  name="needs"
                  value={n.id}
                  defaultChecked={preselect === n.id}
                  onChange={(e) => setNeeds((cur) => (e.target.checked ? [...cur, n.id] : cur.filter((x) => x !== n.id)))}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-11 items-center gap-2 rounded-xs border border-navy/25 px-4 text-[0.9375rem] transition-colors group-hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                  {n.label}
                </span>
              </label>
            ))}
          </div>
          {errors.needs ? (
            <p id="needs-error" className={ERROR}>
              {errors.needs}
            </p>
          ) : null}
          <p className="mt-3 text-sm text-navy/60">
            For US tax outsourcing,{" "}
            <SmartLink href="/contact?service=us-tax-outsourcing" className="underline decoration-gold underline-offset-4">
              use the US firm form
            </SmartLink>
            .
          </p>
        </div>

        <Field
          id="turnover"
          label={turnoverRequired(needs) ? "Turnover band" : "Business turnover band (optional for home loans and LAP)"}
          error={errors.turnover}
        >
          <select id="turnover" name="turnover" defaultValue="" className={INPUT} aria-invalid={!!errors.turnover} aria-describedby={describedBy("turnover", errors.turnover)}>
            <option value="" disabled>
              Choose a band
            </option>
            {TURNOVER_BANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>

        <Field id="message" label="Message (optional)" error={errors.message}>
          <textarea id="message" name="message" rows={4} maxLength={1000} className={`${INPUT} py-3`} aria-invalid={!!errors.message} aria-describedby={describedBy("message", errors.message)} />
        </Field>

        <ConsentField error={errors.consent} />

        <div className="flex flex-wrap items-center gap-4">
          <button type="button" onClick={() => setStep(1)} className={buttonClasses("secondary", "light")}>
            Back
          </button>
          <button type="submit" disabled={pending} className={buttonClasses("primary", "light", "disabled:opacity-60")}>
            {pending ? "Checking…" : "Book my call"}
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
        <PreviewNote />
      </fieldset>
    </form>
  );
}

function UsForm() {
  const { state, onSubmit, pending, reset, done, again } = useFormState();
  const summaryRef = useRef<HTMLDivElement>(null);
  const errors = state.status === "invalid" ? state.errors : {};

  useEffect(() => {
    if (state.status === "invalid") summaryRef.current?.focus();
  }, [state]);

  if (done) return <PreviewDone onReset={again} />;

  return (
    <form key={reset} onSubmit={onSubmit} noValidate className="relative">
      <input type="hidden" name="form" value="us" />
      <Honeypot />
      <p className="mb-8 text-[0.9375rem] text-navy/70">
        For US CPA firms, Enrolled Agents and accounting firms.{" "}
        <SmartLink href="/contact" className="underline decoration-gold underline-offset-4">
          Indian business? Use the main form
        </SmartLink>
        .
      </p>
      <ErrorSummary errors={errors} refEl={summaryRef} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" className={INPUT} aria-invalid={!!errors.name} aria-describedby={describedBy("name", errors.name)} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" className={INPUT} aria-invalid={!!errors.email} aria-describedby={describedBy("email", errors.email)} />
        </Field>
        <Field id="firm" label="Firm name" error={errors.firm}>
          <input id="firm" name="firm" autoComplete="organization" className={INPUT} aria-invalid={!!errors.firm} aria-describedby={describedBy("firm", errors.firm)} />
        </Field>
        <Field id="returns" label="Returns filed last season (optional)" error={errors.returns}>
          <input id="returns" name="returns" inputMode="numeric" className={INPUT} aria-invalid={!!errors.returns} aria-describedby={describedBy("returns", errors.returns)} />
        </Field>
        <Field id="software" label="Tax software (optional)" error={errors.software}>
          <input id="software" name="software" className={INPUT} aria-invalid={!!errors.software} aria-describedby={describedBy("software", errors.software)} />
        </Field>
        <Field id="seats" label="Seats needed" error={errors.seats}>
          <input id="seats" name="seats" inputMode="numeric" className={INPUT} aria-invalid={!!errors.seats} aria-describedby={describedBy("seats", errors.seats)} />
        </Field>
        <Field id="timeZone" label="Time zone" error={errors.timeZone}>
          <select id="timeZone" name="timeZone" defaultValue="" className={INPUT} aria-invalid={!!errors.timeZone} aria-describedby={describedBy("timeZone", errors.timeZone)}>
            <option value="" disabled>
              Choose a time zone
            </option>
            {US_TIME_ZONES.map((z) => (
              <option key={z} value={z}>
                {z}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Message (optional)" error={errors.message}>
            <textarea id="message" name="message" rows={4} maxLength={1000} className={`${INPUT} py-3`} aria-invalid={!!errors.message} aria-describedby={describedBy("message", errors.message)} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <ConsentField error={errors.consent} />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" disabled={pending} className={buttonClasses("primary", "light", "disabled:opacity-60")}>
            {pending ? "Checking…" : "Book a discovery call"}
            <ArrowRightIcon className="size-4" />
          </button>
          <PreviewNote />
        </div>
      </div>
    </form>
  );
}
