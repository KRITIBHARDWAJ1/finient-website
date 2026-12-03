"use client";

/**
 * Finance Health Check (brief p.26, CALC-13/14). Twelve questions in four
 * areas, Yes / Partly / No = 10 / 5 / 0; score = total ÷ 120 × 100, shown on
 * screen at once with its band (0–49 At risk, 50–74 Needs work, 75–100 In
 * control). The detailed report is gated (name, email, mobile); delivery is
 * not connected yet, and the form says so.
 */
import { useId, useState } from "react";
import { HEALTH_POINTS, healthBand, healthScore, type HealthAnswer } from "@/lib/finance/calculators";
import { HEALTH_AREAS } from "@/content/tools";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { HorizontalBars } from "@/components/charts/chart-kit";
import { GatedDownload } from "@/components/contact/gated-download";
import { ResultPanel, ShareOnWhatsApp } from "./tool-ui";

const ANSWERS: readonly { id: HealthAnswer; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "partly", label: "Partly" },
  { id: "no", label: "No" },
];
const QUESTIONS = HEALTH_AREAS.flatMap((a) => a.questions.map((q) => ({ area: a.area, q })));

export function HealthCheck() {
  const [answers, setAnswers] = useState<(HealthAnswer | null)[]>(() => QUESTIONS.map(() => null));
  const base = useId();
  const answered = answers.filter((a): a is HealthAnswer => a !== null);
  const complete = answered.length === QUESTIONS.length;
  const score = complete ? healthScore(answered) : null;
  const band = score !== null ? healthBand(score) : null;
  const byArea = HEALTH_AREAS.map((a, i) => ({
    label: a.area,
    value: answers.slice(i * 3, i * 3 + 3).reduce((s, x) => s + (x ? HEALTH_POINTS[x] : 0), 0),
  }));
  const weakest = complete
    ? QUESTIONS.map((q, i) => ({ ...q, a: answers[i]! }))
        .filter((x) => x.a !== "yes")
        .sort((x, y) => HEALTH_POINTS[x.a] - HEALTH_POINTS[y.a])
        .slice(0, 3)
    : [];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-12 lg:col-span-7">
        {HEALTH_AREAS.map((area, ai) => (
          <fieldset key={area.area}>
            <legend className="font-display text-[1.75rem] leading-tight">
              <span className="numeral mr-3 text-base text-navy/70">{String(ai + 1).padStart(2, "0")}</span>
              {area.area}
            </legend>
            <div className="mt-4 divide-y divide-navy/10 border-y border-navy/12">
              {area.questions.map((question, qi) => {
                const index = ai * 3 + qi;
                return (
                  <div key={question} role="radiogroup" aria-labelledby={`${base}-q${index}`} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p id={`${base}-q${index}`} className="text-[1.0625rem] leading-7 sm:max-w-md">
                      {question}
                    </p>
                    <div className="inline-flex shrink-0 self-start rounded-xs border border-navy/20 p-0.5 sm:self-auto">
                      {ANSWERS.map((ans) => (
                        <label
                          key={ans.id}
                          className={`flex min-h-11 min-w-[4.5rem] cursor-pointer items-center justify-center rounded-[2px] px-3 text-[0.9375rem] has-focus-visible:outline-2 has-focus-visible:outline-navy ${answers[index] === ans.id ? "bg-navy text-white" : "text-navy/75 hover:bg-cream"}`}
                        >
                          <input
                            type="radio"
                            className="sr-only"
                            name={`${base}-q${index}`}
                            value={ans.id}
                            checked={answers[index] === ans.id}
                            onChange={() => setAnswers((prev) => prev.map((p, i) => (i === index ? ans.id : p)))}
                          />
                          {ans.label}
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="lg:col-span-5">
        <div className="space-y-8 lg:sticky lg:top-8">
          <ResultPanel title="Your score">
            {score !== null && band ? (
              <>
                <p className="font-display text-[4rem] leading-none tabular-nums text-white">
                  {score}
                  <span className="text-2xl text-cream/60"> / 100</span>
                </p>
                <p className="mt-3 inline-flex rounded-xs border border-gold/60 px-2.5 py-1 text-sm font-medium text-white">{band}</p>
                {weakest.length ? (
                  <div className="mt-6 border-t border-cream/12 pt-5">
                    <p className="text-sm text-cream/70">Start with</p>
                    <ul className="mt-2 space-y-2 text-[0.9375rem] leading-6 text-cream/90">
                      {weakest.map((w) => (
                        <li key={w.q}>
                          <span className="text-cream/60">{w.area}:</span> {w.q}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="mt-6 flex flex-wrap gap-3">
                  <PrimaryCtaLink surface="dark" />
                  <CtaButton cta={{ kind: "enquiry", label: "Book a call to go through your score", service: "cfo-services" }} surface="dark" />
                  <ShareOnWhatsApp text={`My Finance Health Check score: ${score}/100 (${band}).`} />
                </div>
              </>
            ) : (
              <p className="text-[1.0625rem] leading-7 text-cream/80">
                {answered.length} of {QUESTIONS.length} answered. Your score appears as soon as all twelve are answered.
              </p>
            )}
          </ResultPanel>

          <div>
            <p className="text-[0.9375rem] font-semibold">Points by area (out of 30)</p>
            <div className="mt-3">
              <HorizontalBars rows={byArea} max={30} format={(x) => `${x}`} ariaLabel={`Points by area: ${byArea.map((a) => `${a.label} ${a.value} of 30`).join(", ")}.`} />
            </div>
          </div>

          {complete ? (
            <div className="border border-navy/10 bg-cream p-6 sm:p-8">
              <h2 className="font-sans text-lg font-semibold leading-snug tracking-normal">Get the detailed report</h2>
              <p className="mt-2 text-[0.9375rem] leading-7 text-navy/75">Score by area, your three weakest answers, and what to fix first.</p>
              <div className="mt-6">
                <GatedDownload download="health-check-report" buttonLabel="Request the report" />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
