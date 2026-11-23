# Development roadmap — Finient Growth Advisory website

> **RECONSTRUCTED DOCUMENT — not an exact recovered copy.**
> The original `development-roadmap.md` (230 lines, created 2026-11-23) was lost when the duplicate folder `Desktop\finient-website` was permanently deleted.
> This version was rebuilt on 2026-11-23 from the brief's phasing (p.45), the recovered `requirements-checklist.md` v1.0 and `pending-data.md` v1.0, and these surviving facts about the original:
> - task numbering T1–T14 for Phase 1
> - T1's exact scope line
> - project constants are used in the layout and footer from **T3**
> - copy is applied page by page from **T5**
> - the real homepage is **T10**
> - the noindex switch is flipped in **T14**
>
> Every other task boundary was re-planned during reconstruction and may differ from the original.

---

## 1. How we work

- **One task = one branch = one PR** (`chore/t1-foundation`, `feat/t5-service-pages` …). `main` is protected; CI must pass (NFR-03, NFR-04).
- **CI on every PR:** lint → typecheck → unit tests → copy check → build.
- **Every PR lists the requirement IDs it covers** and updates their status in `requirements-checklist.md`.
- **Status rule:** *Built* = code done and the checks that could run have passed. *Verified* = acceptance test passed on the Vercel preview with CI green.
- **End of every session:** add an entry to `daily-progress.md`, including a short client update.
- **Commit and push at least once per session**, so work never lives only on one disk.

## 2. Phase 1 — Launch (weeks 1–6)

| # | Task | Main requirement IDs | Depends on client input |
|---|---|---|---|
| T1 | **Project foundation:** repo, Next 16 + TS + Tailwind v4, brand tokens, fonts (temporary), logo assets in `public/images/brand`, CLAUDE.md, CI (typecheck/lint/test/build), banned-words test, `.env.example`, noindex, Vercel preview — *built locally 2026-11-23, all checks green; awaiting commit, first CI run and preview* | NFR-02/03/04/06, BRD-01/02, GEN-06/11/15/16/17/18 | Repo/Vercel ownership (E9) |
| T2 | **Sanity setup:** project and dataset, Studio at `/studio`, schemas (site settings, stats, service, industry, person, FAQ, lender, download, legal page), validation rules, webhook revalidation, draft preview, editor roles with 2FA | TECH-01/08/09, PRF-01, GEN-20, SEO-02 | Sanity account owner (E9) |
| T3 | **Site shell:** root layout, desktop header with mega-menu, mobile header, sticky bottom bar, WhatsApp button, footer with legal block, 404 page | NAV-01…09, LEG-01/02, LEAD-02, GEN-01/18 | Contact details (D6), LLPIN/GSTIN/address (D4), WhatsApp number |
| T4 | **Design system components:** buttons, section bands, placeholder component, tables (mobile-safe), step lists, FAQ accordion with FAQPage schema, note box, tabs, cards | NFR-01, NFR-05, GEN-07, SVC-03 | Fonts (D2) |
| T5 | **Service page template + six service pages** (copy applied page by page from here) | SVC-01…03, CFO-*, CAP-*, CMP-*, IPO-*, FUN-01…04, US-* | Section A of `pending-data.md` |
| T6 | **Company pages:** Industries, About, Team, Careers, Contact, Lending Partners | IND-01/02, ABT-*, TEAM-*, CO-01…03 | People (C1–C8), lender list (B11) |
| T7 | **Legal pages and disclosures:** Privacy, Terms, Disclaimer, Grievance Redressal, loan disclosure, cookie notice if needed | LEG-03…07, LEG-09/11/14, CAP-08 | Legal review (D8), grievance officer (D9), pixels (D10) |
| T8 | **Lead capture:** LeadForm variants, Server Actions, Turnstile, rate limit, CRM integration and routing, auto-reply, booking links, US form | LEAD-01…13, US-11, LEG-06/07 | CRM (E1), booking (E2), routing (E3), email domain (E6) |
| T9 | **Calculators:** EMI, business loan, home loan, working capital, `/tools` index, WhatsApp share | TOOL-01…05, CALC-01…09 | Defaults (A15), TD-11 sign-off |
| T10 | **Homepage:** 14 bands, sample MIS hero card, trust counters (server-rendered) | HOME-01…18, FEAT-01 | Numbers (B1–B5) |
| T11 | **Sample MIS showcase:** `/sample-mis` with ECharts, views, industry/month switch, before/after slider, gated Excel/PDF pack | MIS-01…18, MIS-20/21, DL-01 (MIS pack) | Demo company + dataset + pack (F1–F5) |
| T12 | **SEO:** metadata per page, JSON-LD (Organization, FinancialService, Service, FAQPage, Person, BreadcrumbList), sitemap, robots, canonical, OG images, redirects from finientcapital.com | SEO-01…05, SEO-07, TECH-10 | Domain + old URL list (A9), GBP (E5) |
| T13 | **Analytics, consent and QA:** GTM/GA4/Clarity behind consent, conversion events, accessibility (axe), performance (LCP < 2.5 s mobile), link check, copy check over CMS content | TECH-03…07, TECH-06, MIS-18, NFR-01, REF-02 | Google accounts (E4) |
| T14 | **Launch:** client content sign-off, legal and ICAI sign-offs, DNS, flip noindex → index, production checks, backups scheduled | PH-01, NFR-06, LEG-12/14, TECH-08 | ICAI (C7), legal (D8), domain (A9) |

**Launch blockers** (cannot go live without): LEG-10 fee policy, LEG-12 ICAI confirmation, D8 legal review, D4 legal identifiers, B11 lender list, E1 CRM.

## 3. Phase 2 — Grow (weeks 7–12), outline

- Finance Health Check with emailed PDF (CALC-10…12)
- Compliance calendar with `.ics` and reminders (CALC-13…15)
- Case studies and `/results` (CO-04/05)
- Insights and articles (SEO-08), `llms.txt` and AI-readiness features (FEAT-05)
- Projection playground (MIS-22…24)
- Work samples gallery (MIS-25)
- Walkthrough video (MIS-26)
- "Send us your numbers" with secure upload (MIS-27, FEAT-03, LEG-08)
- Google Ads landing pages (SEO-09)
- Remaining gated downloads (DL-01)
- Monthly digest (FEAT-04)
- WhatsApp API (FEAT-02)
- Google rating widget (PRF-04)
- Industry and city pages (IND-03, SEO-06) if approved

## 4. Phase 3 — Deepen (months 4–6), outline

- Client login (FEAT-07)
- AI site assistant (FEAT-08)
- E-sign and payment (FEAT-09)
- Regional-language loan pages (FEAT-10)
- Automatic Tally-export reading (MIS-28)

## 5. Definition of done (every task)

1. Requirement IDs listed in the PR, and checklist statuses updated.
2. `npm run check` passes locally, and CI is green.
3. Checked on the Vercel preview at 360px, 390px and desktop widths.
4. No invented client values; every pending value uses the placeholder.
5. A `daily-progress.md` entry has been written.
