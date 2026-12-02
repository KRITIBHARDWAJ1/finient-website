/** Home loan eligibility (/tools/home-loan-eligibility; brief p.27, CALC-05…07). */
import type { Metadata } from "next";
import { TOOLS } from "@/content/tools";
import { ToolPage } from "@/components/tools/tool-page";
import { HomeLoanCalculator } from "@/components/tools/home-loan";

const tool = TOOLS.find((t) => t.href === "/tools/home-loan-eligibility")!;

export const metadata: Metadata = {
  title: "Home Loan Eligibility Calculator",
  description: tool.summary,
  alternates: { canonical: tool.href },
};

export default function HomeLoanEligibilityPage() {
  return (
    <ToolPage
      tool={tool}
      h1="Home loan eligibility calculator"
      intro="See what your income supports, checked against RBI's loan-to-value limits, and which limit applies to you."
      method={[
        "EMI capacity = net monthly income × FOIR − existing EMIs. FOIR is 50% by default; you can change it.",
        "Income-based loan: the amount that EMI repays over the tenure at the interest rate, Loan = EMI × ((1 + r)ⁿ − 1) ÷ (r (1 + r)ⁿ).",
        "RBI's loan-to-value limits go by loan size: up to ₹30 lakh, up to 90% of the property value; ₹30–75 lakh, up to 80%; above ₹75 lakh, up to 75%.",
        "You see the lower of the two figures and which limit applied. Tenure is capped at 30 years, and so that the loan ends by the age cap.",
        "This is an estimate, not a loan offer. Lenders decide on their own assessment.",
      ]}
    >
      <HomeLoanCalculator />
    </ToolPage>
  );
}
