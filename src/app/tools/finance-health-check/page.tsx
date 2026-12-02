/** Finance Health Check (/tools/finance-health-check; brief p.26, CALC-13/14). */
import type { Metadata } from "next";
import { TOOLS } from "@/content/tools";
import { ToolPage } from "@/components/tools/tool-page";
import { HealthCheck } from "@/components/tools/health-check";

const tool = TOOLS.find((t) => t.href === "/tools/finance-health-check")!;

export const metadata: Metadata = {
  title: "Finance Health Check",
  description: tool.summary,
  alternates: { canonical: tool.href },
};

export default function FinanceHealthCheckPage() {
  return (
    <ToolPage
      tool={tool}
      h1="Finance Health Check"
      intro="Twelve questions on reporting, cash, compliance and control. Answer Yes, Partly or No."
      method={[
        "Each answer scores Yes 10, Partly 5, No 0. Your score out of 100 = total ÷ 120 × 100.",
        "Bands: 0–49 At risk · 50–74 Needs work · 75–100 In control.",
        "Your answers stay in your browser. Nothing is sent unless you ask for the detailed report.",
      ]}
    >
      <HealthCheck />
    </ToolPage>
  );
}
