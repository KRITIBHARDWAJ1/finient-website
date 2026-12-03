/** Working capital cycle (/tools/working-capital-cycle; brief p.27–28, CALC-11/12). */
import type { Metadata } from "next";
import { TOOLS } from "@/content/tools";
import { ToolPage } from "@/components/tools/tool-page";
import { WorkingCapitalCalculator } from "@/components/tools/working-capital";

const tool = TOOLS.find((t) => t.href === "/tools/working-capital-cycle")!;

export const metadata: Metadata = {
  title: "Working Capital Cycle Calculator",
  description: tool.summary,
  alternates: { canonical: tool.href },
};

export default function WorkingCapitalCyclePage() {
  return (
    <ToolPage
      tool={tool}
      h1="Working capital cycle calculator"
      intro="How many days your cash is tied up, and what collecting faster is worth."
      method={[
        "Debtor days = debtors ÷ revenue × 365. Inventory days = inventory ÷ cost of goods sold × 365. Creditor days = creditors ÷ cost of goods sold × 365.",
        "Cash cycle = debtor days + inventory days − creditor days.",
        "Cash released if debtor days fall by 10 = revenue ÷ 365 × 10. Interest saved a year = that amount × your CC interest rate.",
      ]}
    >
      <WorkingCapitalCalculator />
    </ToolPage>
  );
}
