/** CFO Services. Card: brief p.6. Hero: p.9. Full page content: T5. */
import type { Service } from "../types/services.ts";

export const cfoServices: Service = {
  slug: "cfo-services",
  href: "/cfo-services",
  audience: "india",
  card: {
    title: "CFO Services",
    oneLine: "A senior finance head, part-time.",
    summary: "A part-time CFO: monthly MIS, budgets, cash flow, and a partner in your bank and investor meetings.",
    ticks: ["Monthly MIS", "Budgets and cash flow", "Bank and investor meetings", "Review of your accounts team"],
  },
  hero: {
    h1: "A CFO for your business, without the CFO salary.",
    subhead:
      "Monthly MIS you can act on, a cash plan you can trust, and a senior person in the room when the bank or an investor asks hard questions. Part-time, on a fixed monthly fee.",
    ctas: [
      { kind: "primary", service: "cfo-services" },
      { kind: "download", label: "Download a sample MIS pack", download: "sample-mis-pack" },
    ],
  },
  // Sample MIS is shown on the CFO page (p.29).
  relatedTool: "/sample-mis",
  brief: { pages: [6, 9, 29], reqs: ["HOME-07", "CFO-01", "SVC-02"] },
};
