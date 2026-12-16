/**
 * US Tax Preparation, sold to US CPA firms, EAs and accounting firms; prices in USD (US-01).
 * Card: brief p.6. Hero: p.19. Trust strip, returns table, seat pricing,
 * security block and FAQ: T5. The forms named on the card must match the
 * forms the team prepares today (US-05, pending-data.md G4).
 */
import type { Service } from "../types/services.ts";

export const usTaxOutsourcing: Service = {
  slug: "us-tax-outsourcing",
  href: "/us-tax-outsourcing",
  audience: "us",
  card: {
    // Client rename (Additional Info, 9 Dec 2026): "US Tax Preparation". The URL stays /us-tax-outsourcing.
    title: "US Tax Preparation",
    oneLine: "Dedicated US tax preparers for CPA firms.",
    summary: "Dedicated preparers for US CPA firms, working in the firm's own tax software.",
    ticks: ["1040, 1065, 1120, 1120S", "FBAR and 5471/5472", "Works in your tax software", "White-label, under your brand"],
  },
  hero: {
    h1: "US tax preparers for your firm, without hiring for the season.",
    subhead:
      "Dedicated preparers who work in your tax software, follow your review process and deliver review-ready returns under your brand. Monthly pricing, no long-term contract.",
    ctas: [
      { kind: "enquiry", label: "Book a discovery call", service: "us-tax-outsourcing" },
      // Jumps to the seat pricing section on the same page (US-02).
      { kind: "secondary", label: "See seat pricing", href: "/us-tax-outsourcing#seat-pricing" },
    ],
  },
  brief: { pages: [6, 19], reqs: ["HOME-07", "US-01", "US-02"] },
};
