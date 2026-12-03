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
import { CalculatorLayout, ResultHero, ResultPanel } from "./tool-ui";

const FY_MONTHS = ["April", "May", "June", "July", "August", "September", "October", "November", "December", "January", "February", "March"];

type Entity = (typeof COMPLIANCE_CALENDAR.entityTypes)[number];

const FIELD = "mt-2 block min-h-12 w-full rounded-xs border border-navy/25 bg-white px-4 text-lg text-navy";
const HATCH = "bg-[repeating-linear-gradient(135deg,rgb(238_234_226/0.22)_0_2px,transparent_2px_7px)]";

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
    <CalculatorLayout
      ticker={{ label: "Kinds of filing in scope", value: String(scope.length) }}
      inputs={
        <div className="grid gap-9">
          <Choice label="Entity type" options={COMPLIANCE_CALENDAR.entityTypes} value={entity} onChange={setEntity} columns />
          <Choice label="GST return frequency" options={COMPLIANCE_CALENDAR.gstFrequencies} value={gst} onChange={setGst} />
          <div className="grid gap-9 sm:grid-cols-2">
            <Choice label="Do you deduct TDS?" options={["Yes", "No"]} value={tds ? "Yes" : "No"} onChange={(v) => setTds(v === "Yes")} />
            <Choice label="Employees on PF or ESI?" options={["Yes", "No"]} value={pf ? "Yes" : "No"} onChange={(v) => setPf(v === "Yes")} />
          </div>
          <div>
            <label htmlFor={`${id}-state`} className="text-base font-semibold">
              State
            </label>
            <p className="mt-1 text-[0.9375rem] leading-6 text-graphite">For professional tax.</p>
            <input id={`${id}-state`} value={state} onChange={(e) => setState(e.target.value.slice(0, 40))} autoComplete="address-level1" className={FIELD} />
          </div>
        </div>
      }
      result={
        <div className="space-y-8">
          <ResultPanel title="Your compliance year">
            <ResultHero value={`${scope.length} kinds of filing`} sub={`In scope for a ${entity.toLowerCase()}, April to March.`} />
            <div className="mt-8">
              <div aria-hidden="true" className="grid grid-cols-12 gap-1 sm:ml-[40%]">
                {FY_MONTHS.map((m) => (
                  <span key={m} className="text-center text-[0.9375rem] font-semibold text-cream/80">
                    {m[0]}
                  </span>
                ))}
              </div>
              <ul aria-label="Filings in scope, April to March" className="mt-2 divide-y divide-cream/10">
                {scope.map((s) => (
                  <li key={s} className="grid gap-2 py-3 sm:grid-cols-[40%_1fr] sm:items-center sm:gap-0">
                    <span className="text-[0.9375rem] leading-6 text-white sm:pr-4">
                      {s}
                      <span className="sr-only">: dates awaiting verification</span>
                    </span>
                    <span aria-hidden="true" className="grid grid-cols-12 gap-1">
                      {FY_MONTHS.map((m) => (
                        <span key={m} className={`h-7 rounded-md ${HATCH}`} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex items-center gap-3 text-[0.9375rem] text-cream/80">
              <span aria-hidden="true" className={`size-5 shrink-0 rounded ${HATCH}`} />
              Date awaiting verification
            </div>
            <p className="mt-6 border-t border-cream/15 pt-5 text-base leading-7 text-white">
              Due dates: <PendingMark value={COMPLIANCE_CALENDAR.dueDates} />
            </p>
            <p className="mt-2 text-[0.9375rem] leading-6 text-cream/75">
              This calendar shows no dates until Finient has verified them. A wrong date does more harm than no date.
            </p>
          </ResultPanel>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" disabled className={buttonClasses("secondary", "light", "cursor-not-allowed opacity-50")}>
                Add to Google or Outlook (.ics)
              </button>
              <button type="button" disabled className={buttonClasses("secondary", "light", "cursor-not-allowed opacity-50")}>
                Monthly reminders
              </button>
            </div>
            <p className="mt-3 text-[0.9375rem] leading-6 text-graphite">The calendar file and reminders switch on once the dates are verified.</p>
            <div className="mt-8">
              <PrimaryCtaLink />
            </div>
          </div>
        </div>
      }
    />
  );
}

function Choice<T extends string>({ label, options, value, onChange, columns = false }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void; columns?: boolean }) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-base font-semibold">{label}</legend>
      <div className={`mt-2 gap-2 ${columns ? "grid sm:grid-cols-2" : "flex flex-wrap"}`}>
        {options.map((option) => (
          <label
            key={option}
            className={`flex min-h-12 min-w-20 cursor-pointer items-center justify-center rounded-full border px-5 text-base font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy ${value === option ? "border-navy bg-navy text-white" : "border-navy/20 text-navy/80 hover:border-navy"}`}
          >
            <input type="radio" name={name} className="sr-only" checked={value === option} onChange={() => onChange(option)} />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
