/** Compliance calendar (/tools/compliance-calendar; brief p.28, CALC-15): interface only until the verified due-date sheet arrives (F7). */
import type { Metadata } from "next";
import { TOOLS } from "@/content/tools";
import { ToolPage } from "@/components/tools/tool-page";
import { ComplianceCalendar } from "@/components/tools/compliance-calendar";

const tool = TOOLS.find((t) => t.href === "/tools/compliance-calendar")!;

export const metadata: Metadata = {
  title: "Compliance Calendar",
  description: tool.summary,
  alternates: { canonical: tool.href },
};

export default function ComplianceCalendarPage() {
  return (
    <ToolPage
      tool={tool}
      h1="Compliance calendar"
      intro="Tell us your entity type and set-up, and see which filings apply to you, month by month."
      method={[
        "Your answers decide which kinds of filing apply: GST by return frequency, TDS, PF and ESI, professional tax by state, income tax, and ROC filings for companies and LLPs.",
        "Due dates will come from a sheet Finient keeps up to date when deadlines are extended. Until it is verified, the calendar shows no dates.",
      ]}
    >
      <ComplianceCalendar />
    </ToolPage>
  );
}
