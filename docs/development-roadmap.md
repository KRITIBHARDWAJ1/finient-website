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

> **Revised 2026-11-23: no-CMS architecture.** T2 changed from "Sanity setup" to "Content model and content files", T13 and T14 were updated, and §5 (complimentary content handling) was added. See `technical-decisions.md` TD-01, TD-02 and TD-16.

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
| T1 | **Project foundation:** repo, Next 16 + TS + Tailwind v4, brand tokens, fonts (temporary), logo assets in `public/images/brand`, CLAUDE.md, CI (typecheck/lint/test/build), banned-words test, `.env.example`, noindex, Vercel preview — *built 2026-11-23; merged to `main` via PR #1; Vercel preview still to be set up* | NFR-02/03/04/06, BRD-01/02, GEN-06/11/15/16/17/18 | Repo/Vercel ownership (E9) |
| T2 | **Content model and content files (no CMS):** `src/content/` structure and shared types; typed pending marker and placeholder component; `npm run check:pending`; `tests/content.test.ts` validation (SEO lengths, testimonial consent and length, `asOf` dates, logo permissions, chart notes); site-settings and stats files with **placeholders only**. No external services, no new dependencies | TECH-01 (revised, D12 pending), PRF-01, GEN-20, SEO-02, NFR-05 | None to start; real values arrive via `pending-data.md` |
| T3 | **Site shell:** root layout, desktop header with mega-menu, mobile header, sticky bottom bar, WhatsApp button, footer with legal block, 404 page | NAV-01…09, LEG-01/02, LEAD-02, GEN-01/18 | Contact details (D6), LLPIN/GSTIN/address (D4), WhatsApp number |
| T4 | **Design system components:** buttons, section bands, placeholder component, tables (mobile-safe), step lists, FAQ accordion with FAQPage schema, note box, tabs, cards | NFR-01, NFR-05, GEN-07, SVC-03 | Fonts (D2) |
| T5 | **Service page template + six service pages** (copy applied page by page from here) | SVC-01…03, CFO-*, CAP-*, CMP-*, IPO-*, FUN-01…04, US-* | Section A of `pending-data.md` |
| T6 | **Company pages:** Industries, About, Team, Careers, Contact, Lending Partners | IND-01/02, ABT-*, TEAM-*, CO-01…03 | People (C1–C8), lender list (B11) |
| T7 | **Legal pages and disclosures:** Privacy, Terms, Disclaimer, Grievance Redressal, loan disclosure, cookie notice if needed | LEG-03…07, LEG-09/11/14, CAP-08 | Legal review (D8), grievance officer (D9), pixels (D10) |
| T8 | **Lead capture:** LeadForm variants, Server Actions, Turnstile, rate limit, CRM integration and routing, auto-reply, booking links, US form | LEAD-01…13, US-11, LEG-06/07 | CRM (E1), booking (E2), routing (E3), email domain (E6) |
| T9 | **Calculators:** EMI, business loan, home loan, working capital, `/tools` index, WhatsApp share | TOOL-01…05, CALC-01…09 | Defaults (A15), TD-11 sign-off |
| T10 | **Homepage:** 14 bands, sample MIS hero card, trust counters (server-rendered) — *built 2026-11-27 with Addenda 2 and 3 (PR #7); reconciled against the brief and addenda before T5* | HOME-01…18, FEAT-01 | Numbers: received in Addendum 2 except [30]+ (B4) and the as-of date (B16) |
| T11 | **Sample MIS showcase:** `/sample-mis` with ECharts, views, industry/month switch, before/after slider, gated Excel/PDF pack | MIS-01…18, MIS-20/21, DL-01 (MIS pack) | Demo company + dataset + pack (F1–F5) |
| T12 | **SEO:** metadata per page, JSON-LD (Organization, FinancialService, Service, FAQPage, Person, BreadcrumbList), sitemap, robots, canonical, OG images, redirects from finientcapital.com | SEO-01…05, SEO-07, TECH-10 | Domain + old URL list (A9), GBP (E5) |
| T13 | **Analytics, consent and QA:** GTM/GA4/Clarity behind consent, conversion events, accessibility (axe), performance (LCP < 2.5 s mobile), link check, copy check over all content files | TECH-03…07, TECH-06, MIS-18, NFR-01, REF-02 | Google accounts (E4) |
| T14 | **Launch:** client content sign-off, legal and ICAI sign-offs, DNS, flip noindex → index, production checks, zero P0 pending values (`check:pending`); set `SITE_LAUNCH=true` on production (TD-23); **handover:** `docs/content-updates.md` (how a request becomes a live change), production go-live date recorded as the start of the complimentary handling period (§5) | PH-01, NFR-06, LEG-12/14, TECH-08 | ICAI (C7), legal (D8), domain (A9), handling terms (D12, I1–I7) |

**Launch blockers** (cannot go live without): LEG-12 ICAI confirmation, D8 legal review, D4 GSTIN, B11 final lender list, E1 CRM, and every pending value that renders on a launched page (TD-23; today D6, A11, B4, B16, A8, D4, D7). *LEG-10 (fee policy) was settled by Addendum 2 §5: no loan fees appear anywhere.*

### Client addenda (26 Nov 2026): work assigned to later tasks

Recorded during the requirements reconciliation (2026-11-27) so nothing in Addenda 2 and 3 is dropped. Content already in `src/content/` is noted; nothing below is built as a partial page.

| Task | From the addenda |
|---|---|
| T5 | Service FAQs from Addendum 3 groups 2–7 (CFO Q7–Q14, Business Loans Q15–Q23, Home Loans and LAP Q24–Q28, Compliance Q29–Q33, IPO Q34–Q37, Fundraising Q38–Q41), one source shared with `/faq`; the six homepage items move into their groups and the homepage set is derived (see `faqs/home.ts`). US Taxation keeps the brief's FAQ. End each group with "Still have a question? Talk to a partner". · Pricing (Addendum 2 §5): CFO Essential ₹50,000 / Growth ₹1,00,000 / Strategic quoted; lock-in; Compliance "Plans from ₹10,000 a month plus GST…"; US seat prices stay pending (A5). · Capital Advisory: delete the fee sentence and "[Fee policy as decided.]"; no fee question. · Compliance line "Every return we filed in [FY 2025-26] went in by its due date." (B6). · Testimonial placeholders: four CFO Services slots on /cfo-services, three loan slots on /capital-advisory; none on US Taxation, Compliance, IPO or Fundraising. · The brief's CFO SEO description says "MIS by the 10th" while the day is pending (A11): resolve before the page ships. |
| T6 | `/faq` page: seven groups as tabs (dropdown on mobile), search box, accordions closed, an anchor per question, FAQPage data. · Industries: line under the H1 from Addendum 2; sector table pending A17. · About: Addendum 2 story and milestones. · Team: Partners row then Associates row; card = photo, name, role line, 3–5 tags, LinkedIn; card opens full bio; never "Partner" on an associate card (data in `team.ts`). · Lending Partners: Addendum 2 §4 H1, intro, 30 names in four columns (one on mobile), disclaimer under the list, names as text, grievance links when supplied; add a test that the homepage counter equals the number of names. |
| T8 | Closing-band form (HOME-18) and every "Talk to a partner" destination. |
| T11 | Sample MIS per Addendum 2 §7: "Full year" view, "Ties to Tally" badge at the top, cost structure, loans and cash, customer concentration and issues log blocks, grey/green month headers with legend, 14-tab Excel pack. |
| T12 | Organization data with the Addendum 2 LLP details; never the LLP's PAN or TAN. |
| Phase 3 | Chat assistant: must never mention loan fees, charges or commissions (Addendum 2 §5). |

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

## 5. Post-launch: complimentary content handling (3 months)

The developer has made an **independent commitment** to handle routine content updates free of charge for **three months starting from the production go-live date**. The site has no CMS, so the client's team does not edit content directly (TD-01, TD-16).

**Not yet agreed in writing.** Everything below is a draft until the client confirms it (`pending-data.md` D12 and I1–I7):

| Item | Draft | Status |
|---|---|---|
| Start | Production go-live date (recorded at T14) | To confirm |
| Scope: included | Routine updates to existing content: text, numbers and their "as of" dates, FAQs, team entries, lender list, testimonials and case studies (with consent on file), compliance due dates, sample MIS demo data, downloadable files, and legal text already approved by the client's legal advisor | To agree |
| Scope: excluded | New pages, new features or tools, design changes, Phase 2 and Phase 3 development, content writing from scratch | To agree |
| Request channel | [to agree] | Pending (I2) |
| Client approver | [named person(s) at the client] | Pending (I1) |
| Turnaround: standard | [X working days] | Pending (I6) |
| Turnaround: compliance deadline extensions (CALC-15) | [faster than standard] | Pending (I6, I3) |
| After 3 months | [paid arrangement, per-request, or handover] | Pending (I4) |

**Points to raise with the client:**
- Phase 2 (weeks 7–12) build work runs during the handling period. Handling covers content updates only, not Phase 2 development.
- The brief plans Insights at two articles a month for six months (SEO-08). That runs past a three-month window, so the arrangement for the later months must be agreed.
- Compliance calendar safeguard (CALC-15): the tool shows "last reviewed on [date]" and hides itself automatically if the dates have not been reviewed within an agreed period, so stale dates are never shown after the handling period ends.

## 6. Definition of done (every task)

1. Requirement IDs listed in the PR, and checklist statuses updated.
2. `npm run check` passes locally, and CI is green.
3. Checked on the Vercel preview at 360px, 390px and desktop widths.
4. No invented client values; every pending value uses the placeholder.
5. A `daily-progress.md` entry has been written.
6. Each new page's route is added to `LIVE_ROUTES` in `src/lib/routes.ts` (TD-24).
