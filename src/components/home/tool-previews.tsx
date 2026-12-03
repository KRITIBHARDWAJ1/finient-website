/**
 * Homepage entry points to the free tools. Each card previews the tool's own
 * result for the example figures it opens with, worked out by the same
 * calculator code, so the preview and the tool always agree.
 */
import type { ReactNode } from "react";
import type { ToolLink } from "@/content/tools";
import { CALCULATOR_DEFAULTS } from "@/content/tools";
import { businessLoan, businessLoanRange, emi, homeLoan, workingCapitalCycle } from "@/lib/finance/calculators";
import { BUSINESS_LOAN_EXAMPLE, EMI_EXAMPLE, HOME_LOAN_EXAMPLE, WORKING_CAPITAL_EXAMPLE } from "@/lib/finance/examples";
import { formatINR, formatINRShort } from "@/lib/format/inr";
import { SmartLink } from "@/components/ui/smart-link";
import { ArrowRightIcon } from "@/components/ui/icons";

const D = CALCULATOR_DEFAULTS;

export interface Preview {
  readonly figure: string;
  readonly caption: string;
  readonly visual: ReactNode;
}

const share = (part: number, whole: number) => `${Math.max(0, Math.min(1, part / whole)) * 100}%`;

function Track({ children }: { children: ReactNode }) {
  return <div className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-ash/60">{children}</div>;
}

function healthPreview(): Preview {
  return {
    figure: "12 questions",
    caption: "Your score out of 100 and the area to fix first",
    visual: (
      <div className="grid grid-cols-3 gap-1.5 text-center text-[0.9375rem] font-medium">
        {["At risk", "Needs work", "In control"].map((band) => (
          <span key={band} className="rounded-full bg-white py-1.5">
            {band}
          </span>
        ))}
      </div>
    ),
  };
}

function businessLoanPreview(): Preview {
  const input = { ...BUSINESS_LOAN_EXAMPLE, ratePct: D.businessLoanRate.value, targetDscr: D.targetDscr.value };
  const result = businessLoan(input)!;
  const range = businessLoanRange(input)!;
  return {
    figure: `${formatINRShort(range.low)}–${formatINRShort(range.high)}`,
    caption: `Term-loan range for an example: ${formatINRShort(input.cashProfit)} cash profit, ${formatINRShort(input.existingRepayments)} existing repayments`,
    visual: (
      <Track>
        <span className="bg-navy/40" style={{ width: share(input.existingRepayments, input.cashProfit) }} />
        <span className="bg-gold" style={{ width: share(result.annualCapacity, input.cashProfit) }} />
        <span className="flex-1" />
      </Track>
    ),
  };
}

function homeLoanPreview(): Preview {
  const r = homeLoan({ ...HOME_LOAN_EXAMPLE, ratePct: D.homeLoanRate.value, foirPct: D.foir.value, ageCap: D.ageCap.value });
  if (!r || "error" in r) throw new Error("Home loan example has no result");
  const max = Math.max(r.incomeBasedLoan, r.ltvCap);
  return {
    figure: formatINRShort(r.eligibleLoan),
    caption: `Eligibility for an example: ${formatINRShort(HOME_LOAN_EXAMPLE.netMonthlyIncome)} a month take-home, the lower of two limits`,
    visual: (
      <div className="space-y-1.5">
        {[r.incomeBasedLoan, r.ltvCap].map((v, i) => (
          <div key={i} className="h-3 rounded-full bg-ash/60">
            <div className={`h-full rounded-full ${v === r.eligibleLoan ? "bg-gold" : "bg-navy/40"}`} style={{ width: share(v, max) }} />
          </div>
        ))}
      </div>
    ),
  };
}

function emiPreview(): Preview {
  const months = EMI_EXAMPLE.tenureYears * 12;
  const instalment = emi(EMI_EXAMPLE.principal, EMI_EXAMPLE.ratePct, months)!;
  const total = instalment * months;
  return {
    figure: formatINR(instalment),
    caption: `Monthly EMI for an example: ${formatINRShort(EMI_EXAMPLE.principal)} at ${EMI_EXAMPLE.ratePct}% for ${EMI_EXAMPLE.tenureYears} years`,
    visual: (
      <Track>
        <span className="bg-navy/40" style={{ width: share(EMI_EXAMPLE.principal, total) }} />
        <span className="flex-1 bg-gold" />
      </Track>
    ),
  };
}

function workingCapitalPreview(): Preview {
  const r = workingCapitalCycle({ ...WORKING_CAPITAL_EXAMPLE, ccRatePct: D.ccRate.value });
  if (!r || "error" in r) throw new Error("Working capital example has no result");
  const span = Math.max(r.inventoryDays + r.debtorDays, r.creditorDays);
  return {
    figure: formatINRShort(r.cashReleasedBy10Days),
    caption: `Cash freed by cutting 10 debtor days, for an example with ${formatINRShort(WORKING_CAPITAL_EXAMPLE.revenue)} revenue`,
    visual: (
      <div className="space-y-1.5">
        <Track>
          <span className="bg-navy/40" style={{ width: share(r.inventoryDays, span) }} />
          <span className="bg-gold" style={{ width: share(r.debtorDays, span) }} />
        </Track>
        <div className="h-3 rounded-full bg-ash/60">
          <div className="h-full rounded-full bg-navy/25" style={{ width: share(r.creditorDays, span) }} />
        </div>
      </div>
    ),
  };
}

function compliancePreview(): Preview {
  return {
    figure: "April to March",
    caption: "The filings that apply to your business, month by month. Dates appear once verified.",
    visual: (
      <div className="grid grid-cols-12 gap-1">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="h-6 rounded bg-[repeating-linear-gradient(135deg,rgb(19_33_44/0.18)_0_2px,transparent_2px_7px)]" />
        ))}
      </div>
    ),
  };
}

const PREVIEWS: Readonly<Record<string, () => Preview>> = {
  "/tools/finance-health-check": healthPreview,
  "/tools/business-loan-eligibility": businessLoanPreview,
  "/tools/home-loan-eligibility": homeLoanPreview,
  "/tools/emi-calculator": emiPreview,
  "/tools/working-capital-cycle": workingCapitalPreview,
  "/tools/compliance-calendar": compliancePreview,
};

/** The example result a tool opens with, for previews of it elsewhere. */
export function toolPreview(href: string): Preview | null {
  return PREVIEWS[href]?.() ?? null;
}

/** Wide cards for the first two, three across for the next three, the calendar as a strip. */
const SPAN = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-6"];

export function ToolPreviewGrid({ tools }: { tools: readonly ToolLink[] }) {
  return (
    <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {tools.map((tool, i) => {
        const preview = toolPreview(tool.href);
        const wide = SPAN[i] === "lg:col-span-6";
        return (
          <li key={tool.href} className={`${SPAN[i] ?? ""} ${wide ? "sm:col-span-2" : ""}`}>
            <SmartLink
              href={tool.href}
              className={`group grid h-full gap-5 rounded-[1.75rem] bg-cream p-6 transition-colors hover:bg-[#e6e1d6] sm:p-8 ${wide ? "lg:grid-cols-[1fr_1.3fr] lg:items-center" : "content-between"}`}
            >
              <span className="flex items-start justify-between gap-4">
                <span className="text-2xl font-bold leading-tight tracking-[-0.02em] [font-stretch:112%] lg:text-[1.75rem]">{tool.label}</span>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy text-white transition-colors group-hover:bg-gold group-hover:text-navy">
                  <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
              {preview ? (
                <span aria-hidden="true" className="block">
                  <span className="block text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-none tracking-[-0.03em] tabular-nums text-navy [font-stretch:112%]">
                    {preview.figure}
                  </span>
                  <span className="mt-2 block text-[0.9375rem] leading-6 text-graphite">{preview.caption}</span>
                  <span className="mt-5 hidden sm:block">{preview.visual}</span>
                </span>
              ) : null}
            </SmartLink>
          </li>
        );
      })}
    </ul>
  );
}
