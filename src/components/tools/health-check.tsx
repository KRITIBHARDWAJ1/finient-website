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
import { healthMeaning } from "@/lib/finance/explain";
import { HEALTH_AREAS } from "@/content/tools";
import { CtaButton, PrimaryCtaLink } from "@/components/ui/button";
import { GatedDownload } from "@/components/contact/gated-download";
import { AreaBars, ScoreGauge } from "./result-visuals";
import { CalculatorLayout, Meaning, ResultActions, ResultPanel, ShareOnWhatsApp } from "./tool-ui";

const ANSWERS: readonly { id: HealthAnswer; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "partly", label: "Partly" },
  { id: "no", label: "No" },
];
const QUESTIONS = HEALTH_AREAS.flatMap((a) => a.questions.map((q) => ({ area: a.area, q })));
const BANDS = [
  { range: "0–49", label: "At risk" },
  { range: "50–74", label: "Needs work" },
  { range: "75–100", label: "In control" },
] as const;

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
    <CalculatorLayout
      ticker={score !== null && band ? { label: band, value: `${score} / 100` } : { label: "Answered", value: `${answered.length} of ${QUESTIONS.length}` }}
      inputs={
        <div className="space-y-12">
          {HEALTH_AREAS.map((area, ai) => (
            <fieldset key={area.area}>
              <legend className="flex items-baseline gap-3 text-[1.75rem] font-bold leading-tight tracking-[-0.02em] [font-stretch:112%]">
                <span className="numeral text-lg text-graphite">{String(ai + 1).padStart(2, "0")}</span>
                {area.area}
              </legend>
              <div className="mt-4 divide-y divide-navy/10 border-y border-navy/12">
                {area.questions.map((question, qi) => {
                  const index = ai * 3 + qi;
                  return (
                    <div key={question} role="radiogroup" aria-labelledby={`${base}-q${index}`} className="flex flex-col gap-3 py-5 xl:flex-row xl:items-center xl:justify-between">
                      <p id={`${base}-q${index}`} className="text-[1.0625rem] leading-7 xl:max-w-sm">
                        {question}
                      </p>
                      <div className="grid shrink-0 grid-cols-3 gap-1 rounded-full border border-navy/20 p-1 sm:self-start xl:self-auto">
                        {ANSWERS.map((ans) => (
                          <label
                            key={ans.id}
                            className={`flex min-h-12 min-w-[5.5rem] cursor-pointer items-center justify-center rounded-full px-3 text-base font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-navy ${answers[index] === ans.id ? "bg-navy text-white" : "text-navy/80 hover:bg-cream"}`}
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
      }
      result={
        <div className="space-y-8">
          <ResultPanel title="Your score">
            <ScoreGauge score={score} progress={answered.length / QUESTIONS.length} ticks={[50, 75]}>
              {score !== null ? (
                <p className="text-[clamp(3.5rem,9vw,5rem)] font-bold leading-none tracking-[-0.03em] tabular-nums text-white [font-stretch:112%]">
                  {score}
                  <span className="text-2xl font-medium text-cream/70"> / 100</span>
                </p>
              ) : (
                <p className="pb-1 text-[2rem] font-bold leading-none tabular-nums text-white">
                  {answered.length}
                  <span className="text-xl font-medium text-cream/70"> of {QUESTIONS.length} answered</span>
                </p>
              )}
            </ScoreGauge>
            <ul className="mt-6 grid grid-cols-3 gap-2 text-center" aria-label="Score bands">
              {BANDS.map((b) => (
                <li
                  key={b.label}
                  aria-current={band === b.label ? "true" : undefined}
                  className={`rounded-2xl px-2 py-2.5 text-[0.9375rem] leading-5 ${band === b.label ? "bg-gold font-semibold text-navy" : "bg-cream/10 text-cream/80"}`}
                >
                  {b.label}
                  <span className="block tabular-nums opacity-80">{b.range}</span>
                </li>
              ))}
            </ul>
            <AreaBars areas={byArea} max={30} />
            {score !== null && band ? (
              <>
                <Meaning>{healthMeaning(byArea)}</Meaning>
                {weakest.length ? (
                  <div className="mt-6 border-t border-cream/15 pt-5">
                    <p className="text-[0.9375rem] text-cream/75">Start with</p>
                    <ul className="mt-2 space-y-2 text-base leading-6 text-cream/90">
                      {weakest.map((w) => (
                        <li key={w.q}>
                          <span className="text-cream/70">{w.area}:</span> {w.q}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <ResultActions>
                  <PrimaryCtaLink surface="dark" />
                  <CtaButton cta={{ kind: "enquiry", label: "Book a call to go through your score", service: "cfo-services" }} surface="dark" />
                  <ShareOnWhatsApp text={`My Finance Health Check score: ${score}/100 (${band}).`} />
                </ResultActions>
              </>
            ) : (
              <p className="mt-6 text-[1.0625rem] leading-7 text-cream/85">Your score appears as soon as all twelve are answered.</p>
            )}
          </ResultPanel>

          {complete ? (
            <div className="rounded-[1.75rem] bg-cream p-6 sm:p-8">
              <h2 className="font-sans text-lg font-semibold leading-snug tracking-normal [font-stretch:100%]">Get the detailed report</h2>
              <p className="mt-2 text-[0.9375rem] leading-7 text-navy/80">Score by area, your three weakest answers, and what to fix first.</p>
              <div className="mt-6">
                <GatedDownload download="health-check-report" buttonLabel="Request the report" />
              </div>
            </div>
          ) : null}
        </div>
      }
    />
  );
}
