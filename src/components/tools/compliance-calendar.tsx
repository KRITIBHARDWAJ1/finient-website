"use client";

/**
 * Compliance calendar (brief p.28, CALC-15): the interface only.
 *
 * The brief: "a wrong date on this tool does more harm than having no tool."
 * Due dates come only from Finient's verified sheet with a named owner (F7,
 * I3), which has not arrived, so this shows no dates at all: the inputs, the
 * kinds of filing each answer brings into scope, and a month grid that says
 * plainly the dates are awaiting verification. The calendar file (.ics) and
 * reminders stay off until then. A launch build fails while F7 is pending.
 */
import { useId, useState } from "react";
import { COMPLIANCE_CALENDAR } from "@/content/tools";
import { PendingMark } from "@/components/content/pending";
import { PrimaryCtaLink, buttonClasses } from "@/components/ui/button";

const FY_MONTHS = ["April", "May", "June", "July", "August", "September", "October", "November", "December", "January", "February", "March"];

type Entity = (typeof COMPLIANCE_CALENDAR.entityTypes)[number];

const SELECT = "mt-2 block min-h-12 w-full rounded-xs border border-navy/25 bg-white px-4 text-base text-navy";

export function ComplianceCalendar() {
  const id = useId();
  const [entity, setEntity] = useState<Entity>(COMPLIANCE_CALENDAR.entityTypes[0]);
  const [gst, setGst] = useState<string>(COMPLIANCE_CALENDAR.gstFrequencies[0]);
  const [tds, setTds] = useState(true);
  const [pf, setPf] = useState(true);
  const [state, setState] = useState("");

  // What each answer brings into scope, by kind of filing only. No dates.
  const scope = [
    `GST returns, filed ${gst.toLowerCase()}`,
    tds ? "TDS deposits and quarterly TDS returns" : null,
    pf ? "PF and ESI contributions and returns" : null,
    state ? `Professional tax, where ${state} levies it` : null,
    "Income tax: advance tax and the annual return",
    entity === "Private limited company" ? "ROC annual filings for a company" : entity === "LLP" ? "ROC annual filings for an LLP" : null,
  ].filter((s): s is string => s !== null);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
      <div className="grid content-start gap-7 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        <div>
          <label htmlFor={`${id}-entity`} className="text-[0.9375rem] font-medium">
            Entity type
          </label>
          <select id={`${id}-entity`} value={entity} onChange={(e) => setEntity(e.target.value as Entity)} className={SELECT}>
            {COMPLIANCE_CALENDAR.entityTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-gst`} className="text-[0.9375rem] font-medium">
            GST return frequency
          </label>
          <select id={`${id}-gst`} value={gst} onChange={(e) => setGst(e.target.value)} className={SELECT}>
            {COMPLIANCE_CALENDAR.gstFrequencies.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <YesNo label="Do you deduct TDS?" value={tds} onChange={setTds} />
        <YesNo label="Employees on PF or ESI?" value={pf} onChange={setPf} />
        <div className="sm:col-span-2 lg:col-span-1">
          <label htmlFor={`${id}-state`} className="text-[0.9375rem] font-medium">
            State
          </label>
          <p className="mt-1 text-sm text-navy/65">For professional tax.</p>
          <input id={`${id}-state`} value={state} onChange={(e) => setState(e.target.value.slice(0, 40))} autoComplete="address-level1" className={`${SELECT}`} />
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="border border-navy/12 bg-cream p-6 sm:p-8">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-navy/70">Filings in scope</p>
          <ul className="mt-3 space-y-2 text-[1.0625rem] leading-7">
            {scope.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-gold" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-navy/12 pt-5 text-[0.9375rem] leading-7 text-navy/80">
            Due dates: <PendingMark value={COMPLIANCE_CALENDAR.dueDates} />
          </p>
          <p className="mt-2 text-sm leading-6 text-navy/65">
            This calendar shows no dates until Finient has verified them. A wrong date does more harm than no date.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-2 gap-px border border-navy/10 bg-navy/10 sm:grid-cols-3 xl:grid-cols-4" aria-label="Months of the financial year, April to March">
          {FY_MONTHS.map((m) => (
            <li key={m} className="min-h-24 bg-white p-4">
              <p className="text-sm font-medium">{m}</p>
              <p className="mt-2 text-xs leading-5 text-navy/70">Dates awaiting verification</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" disabled className={buttonClasses("secondary", "light", "cursor-not-allowed opacity-50")}>
            Add to Google or Outlook (.ics)
          </button>
          <button type="button" disabled className={buttonClasses("secondary", "light", "cursor-not-allowed opacity-50")}>
            Monthly reminders
          </button>
        </div>
        <p className="mt-3 text-sm text-navy/65">The calendar file and reminders switch on once the dates are verified.</p>
        <div className="mt-8">
          <PrimaryCtaLink />
        </div>
      </div>
    </div>
  );
}

function YesNo({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-[0.9375rem] font-medium">{label}</legend>
      <div className="mt-2 inline-flex rounded-xs border border-navy/20 p-0.5">
        {[true, false].map((v) => (
          <label
            key={String(v)}
            className={`flex min-h-11 min-w-[4.5rem] cursor-pointer items-center justify-center rounded-[2px] px-4 text-[0.9375rem] has-focus-visible:outline-2 has-focus-visible:outline-navy ${value === v ? "bg-navy text-white" : "text-navy/75 hover:bg-cream"}`}
          >
            <input type="radio" name={name} className="sr-only" checked={value === v} onChange={() => onChange(v)} />
            {v ? "Yes" : "No"}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
