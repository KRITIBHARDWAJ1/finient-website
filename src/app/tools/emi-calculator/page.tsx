/** EMI calculator (/tools/emi-calculator; brief p.27, CALC-09/10). */
import type { Metadata } from "next";
import { TOOLS } from "@/content/tools";
import { ToolPage } from "@/components/tools/tool-page";
import { EmiCalculator } from "@/components/tools/emi";

const tool = TOOLS.find((t) => t.href === "/tools/emi-calculator")!;

export const metadata: Metadata = {
  title: "EMI Calculator",
  description: tool.summary,
  alternates: { canonical: tool.href },
};

export default function EmiCalculatorPage() {
  return (
    <ToolPage
      tool={tool}
      h1="EMI calculator"
      intro="Your monthly instalment, the total interest, and how each year's payments split between principal and interest."
      method={[
        "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), with P the loan amount, r the monthly rate (annual rate ÷ 12) and n the number of months.",
        "At a 0% rate the EMI is simply the loan amount ÷ the number of months.",
        "Each month's interest is charged on the balance still outstanding; the rest of the EMI repays principal. The table adds the months up by year.",
        "Lenders may round EMIs differently, so your lender's schedule can differ slightly.",
      ]}
    >
      <EmiCalculator />
    </ToolPage>
  );
}
