/** Business loan eligibility (/tools/business-loan-eligibility; brief p.26–27, CALC-01…04; SEO row "Tools", p.41). */
import { TOOLS } from "@/content/tools";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { ToolPage } from "@/components/tools/tool-page";
import { BusinessLoanCalculator } from "@/components/tools/business-loan";

export const metadata = pageMetadata("/tools/business-loan-eligibility");

const tool = TOOLS.find((t) => t.href === "/tools/business-loan-eligibility")!;

export default function BusinessLoanEligibilityPage() {
  return (
    <ToolPage
      tool={tool}
      h1="Business loan eligibility calculator"
      intro="Estimate how much your business can borrow from your turnover, cash profit and existing loans."
      method={[
        "Amount available for a new loan each year: A = cash profit ÷ target DSCR − existing annual repayments. Cash profit is net profit + depreciation + interest.",
        "Term loan: the amount that A ÷ 12 a month repays over your tenure at the interest rate, Loan = (A ÷ 12) × ((1 + r)ⁿ − 1) ÷ (r (1 + r)ⁿ), with r the monthly rate and n the number of months.",
        "The range: the higher figure uses your target DSCR; the lower figure assumes a lender asks for a DSCR 0.25 higher. This is an illustrative assumption made for this calculator, not a lender's rule or an approved method; lenders set their own requirement.",
        "Working capital: 20% of projected annual turnover, the turnover method (Nayak Committee) that RBI's MSME FAQs cite for limits up to ₹5 Cr.",
        "This is an estimate, not a loan offer. Lenders decide on their own assessment.",
      ]}
    >
      <BusinessLoanCalculator />
    </ToolPage>
  );
}
