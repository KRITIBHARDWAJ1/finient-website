/** SME IPO Readiness & Due Diligence. Card: brief p.6. Hero: p.16. Full page content: T5. */
import type { Service } from "../types/services.ts";

export const ipoReadiness: Service = {
  slug: "ipo-readiness",
  href: "/ipo-readiness",
  audience: "india",
  card: {
    title: "SME IPO Readiness & Due Diligence",
    oneLine: "Get listing-ready before you appoint the banker.",
    summary: "Getting listing-ready for BSE SME or NSE Emerge, and financial and tax due diligence for deals.",
    ticks: ["Readiness check", "Restated numbers support", "Governance set-up", "Due diligence"],
  },
  hero: {
    h1: "Get listing-ready before you appoint the merchant banker.",
    subhead:
      "An SME IPO on BSE SME or NSE Emerge needs three years of clean numbers, a working board and controls that hold up in due diligence. We get you there, then work alongside your banker, auditor and lawyers until listing day.",
    ctas: [
      { kind: "enquiry", label: "Book an IPO readiness check", service: "ipo-readiness" },
      { kind: "download", label: "Download the SME IPO checklist", download: "sme-ipo-checklist" },
    ],
  },
  // The brief names no calculator for this page; its lead magnet is the gated checklist.
  brief: { pages: [6, 16], reqs: ["HOME-07", "IPO-01"] },
};
