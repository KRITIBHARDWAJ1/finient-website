# Requirements Traceability Checklist — Finient Growth Advisory website

**Source of truth:** `docs/content-brief.pdf` — "Finient Growth Advisory — Website Content Brief", Nov 17, 2026, Bhavik Doshi, 47 pages.
**Checklist version:** v1.0 · created 2026-11-23 · built from a full read of all 47 pages, including the 3 diagram pages (p.4 sitemap, p.31 sample-MIS wireframe, p.38 lead flow).
**Stack (revised 2026-11-23; written client confirmation pending, see `pending-data.md` D11; replaces the brief's WordPress/Webflow suggestion on p.39):** Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · GitHub · Vercel. **No CMS.** Content lives in typed TypeScript files under `src/content/` (`technical-decisions.md` TD-01, TD-02). *Earlier plan: Next.js + Sanity, agreed in discussions, never confirmed in writing and never built.*

## How to read this file

| Column | Meaning |
|---|---|
| **ID** | Stable reference used in commits, PRs and daily progress (e.g. `HOME-03`) |
| **Requirement** | What the brief asks for, condensed but not changed. Exact copy lives in the PDF and is moved into the typed content files under `src/content/` at build time |
| **Src** | PDF page number(s) |
| **Affects** | Route, component, tool or system affected |
| **Ph** | Phase: **1** = Launch (weeks 1–6) · **2** = Grow (weeks 7–12) · **3** = Deepen (months 4–6), per the phasing table on p.45. **1\*** = phase inferred by us because the brief doesn't state it (reason given in the requirement text) |
| **Pri** | **P0** = launch blocker or legal/compliance must · **P1** = core Phase deliverable · **P2** = enhancement / optional |
| **Status** | `Not started` · `In progress` · `Built` (code done) · `Verified` (tested against acceptance) · `Blocked`. **PENDING CLIENT INPUT** = cannot be completed without data/decision from Finient (see `pending-data.md`) |
| **Acceptance** | How we test it before ticking it off |

Bracketed values like `[25+]`, `[10th]`, `[₹X]` in the brief are client data still to come. We build them as **visible placeholders in the typed content files** and never invent the values.

**Totals at v1.0:** 246 requirements — by starting phase: Phase 1 = 213 · Phase 2 = 27 · Phase 3 = 6 (a few rows span phases and say so) · 0 Built · 0 Verified · 98 carry PENDING CLIENT INPUT · 8 need LEGAL REVIEW · 2 Blocked (LEG-10 fee policy, LEG-12 ICAI confirmation) · TECH-02 Decided.

**v1.1 (2026-11-23, documentation recovery):** this file was recovered byte-for-byte from the v1.0 copy in Downloads. The 246 client-brief requirements in sections 1–29 are unchanged. One **additional project requirement** (not from the client brief) was added in section 30: NFR-06. Total tracked: **246 client requirements + 1 project requirement = 247 rows**.

**Status after T1 (2026-11-23, rebuilt in the main folder, not yet committed):** Built 5 (GEN-11, GEN-17, BRD-02, NFR-04, NFR-06) · In progress 13 · Not started 220 · Blocked 2 (LEG-10, LEG-12) · Decided 1 (TECH-02) · 6 summary rows (IN-01…06) PENDING CLIENT INPUT · **Verified 0**. "Built" means local `lint`, `typecheck`, `test`, `check:copy` and `build` all pass. "Verified" needs a green GitHub CI run and a Vercel preview.

**Status after T4 (2026-11-24, design system components, not yet committed):** Built 6 (adds GEN-18) · In progress 15 (adds NFR-05, GEN-07, SVC-03; NFR-01 updated) · Not started 217 · Blocked 2 · Decided 1 · 6 summary rows PENDING CLIENT INPUT · **Verified 0**. Page-level rows that will use T4 components (e.g. CAP-02 tabs, HOME-08 table, HOME-17 FAQ) stay unchanged until their pages are built.

**v1.2 (2026-11-23, no-CMS architecture):** the site will not use any CMS (`technical-decisions.md` TD-01). Only the **Affects, Status and Acceptance** columns of 29 rows were updated to point at typed content files instead of Sanity. **The Requirement column of all 246 client-brief rows is unchanged.** Three brief requirements assume the client's team edits content directly. They are marked **CHANGE REQUESTED · CLIENT WRITTEN ACCEPTANCE PENDING (D12)** and are not completed or approved: **TECH-01** (p.39), **CALC-15** (p.28), **MIS-14** (p.32). TECH-02's Requirement text still describes the earlier Sanity plan; its Status explains the revision. FEAT-10's "CMS language plug-in" (brief p.37) will be handled with localised routes in code; the row's wording does not mention a CMS, so it is unchanged.

---

## 1. Global rules, positioning and voice (p.1–3)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| GEN-01 | Entity is "Finient Growth Advisory LLP" ("Finient"). Never present it as a firm of Chartered Accountants | 1, 42–43 | All copy, logo lock-ups, schema, footer | 1 | P0 | In progress · `LEGAL_NAME` in `src/lib/brand.ts`; copy check blocks "Chartered Accountants" outside the approved disclaimer (T1). Schema and footer from T3/T12 | Site-wide search finds no "Chartered Accountants" in firm name/logo/tagline; Organization schema name matches exactly |
| GEN-02 | Exactly six services shown: CFO Services · Capital Advisory · Compliance · SME IPO Readiness & DD · Equity Fundraising Support · US Taxation | 1 | Nav, home cards, footer, `src/content/services/*` | 1 | P0 | Built (T2–T10) · exactly six services in `src/content/services/`, rendered in the header, footer and homepage cards; test enforces the list and order · *2026-12-16 (Additional Info, 9 Dec 2026):* the sixth service is shown as "US Tax Preparation" (URL /us-tax-outsourcing unchanged); each service carries the client's one-line description (`card.summary`) | Six service docs exist; no other service appears anywhere |
| GEN-03 | Never offer or imply: statutory audit, tax audit, attestation/certificate work, mutual funds, fixed deposits, insurance | 1, 9, 15–16, 42 | All copy, forms, chips, FAQ | 1 | P0 | In progress · no such service in nav, cards or copy; homepage FAQ and footer state Finient is not a CA firm and does no statutory audit, tax audit or certification (Addendum 3 Q3); form options checked in T8 | Copy lint (banned-terms check) passes; no form option for these |
| GEN-04 | Retail loans limited to: home loans, home loan balance transfer with top-up, loan against property | 1, 14 | Capital Advisory home-loan tab, home loan tool, lead chips | 1 | P0 | Not started | No other retail product (personal loan, car loan, etc.) appears |
| GEN-05 | Audience: Indian SMEs / promoter-led businesses ≈ ₹5–500 Cr turnover; individuals for home loans & LAP | 2 | Copy tone, turnover bands | 1 | P1 | Not started | Content review sign-off |
| GEN-06 | Indian English; ₹ with lakh/crore; financial year written "FY 2026-27" | 2 | All copy, number formatting utilities, calculators | 1 | P0 | In progress · `src/lib/format/inr.ts` built, unit tests pass (T1); applied to copy page by page from T5 | Unit tests for `formatINR()` (lakh/crore grouping, e.g. ₹12,50,000 / ₹1.25 Cr); copy review |
| GEN-07 | Mobile-first: every page scannable on a phone (visitors arrive from WhatsApp/LinkedIn links) | 2 | All templates | 1 | P0 | In progress · T3 shell and T4 components verified at 360/390/1280px: no horizontal scroll, tables stack on phones, tap targets ≥ 44px; each page still to be reviewed as it is built | Every page reviewed at 360px & 390px width; no horizontal scroll; tap targets ≥ 44px |
| GEN-08 | Positioning: "the team preparing your loan file is the same team running your books and MIS" — every page should come back to it | 2 | All page copy | 1 | P1 | Not started | Each page contains at least one reference to the joined-up promise (content review) |
| GEN-09 | Positioning statement is internal — must NOT appear on the site | 2 | Content | 1 | P0 | Not started | Search confirms text absent from site |
| GEN-10 | Tagline: choose from 4 options; brief recommends "From books to bank to board." | 2 | Hero, meta, OG image | 1 | P1 | Not started · PENDING CLIENT INPUT (final tagline confirmation) | Tagline stored once in `src/content/site.ts`; changed by a content-file update, not in page code |
| GEN-11 | One-line description: "Finient Growth Advisory is a Mumbai-based finance partner for growing businesses: outsourced CFO, business and home loans, and tax compliance under one roof." Used for meta, LinkedIn, Google Business Profile | 2 | `src/content/site.ts`, default meta | 1 | P1 | Built (T1) · default meta description in `layout.tsx`, confirmed in built HTML · *2026-12-16 (Additional Info, 9 Dec 2026):* replaced by the client's short company profile, word for word (footer and default meta) | Present as default meta description fallback |
| GEN-12 | Three message pillars — Clarity, Capital, Control — every page supports at least one, with the stated proof | 2–3 | All pages | 1 | P1 | Not started | Pillar mapped per page in `sitemap.md`; content review |
| GEN-13 | Voice: short sentences, one idea each; lead with numbers (₹, days, counts); promoter vocabulary (CC limit, MIS, GST notice, bank renewal, cash flow) | 3 | All copy | 1 | P1 | Not started | Content review |
| GEN-14 | Explain DSCR, CMA and similar terms once, in brackets | 3 | Copy, glossary handling | 1 | P2 | Not started | First use of each term on a page has a bracketed explanation |
| GEN-15 | No unprovable claims: no "best", "leading", "India's No. 1", "lowest interest rate", "guaranteed approval" | 3, 43 | All copy + ads | 1 | P0 | In progress · copy check over code passes and fails on planted claims (T1); content files under `src/content/` are covered automatically from T2 | Automated banned-phrase test over all of `src/` (code and `src/content/`) passes |
| GEN-16 | No loan promises ("we approach lenders that fit your profile", never "sanctioned in 48 hours") | 3, 43 | Capital pages, tools, LPs | 1 | P0 | In progress · copy check over code passes and fails on planted loan promises (T1); content files under `src/content/` are covered automatically from T2 | Banned-phrase test passes |
| GEN-17 | Banned words: unlock, elevate, seamless, empower, holistic, synergy, cutting-edge, robust, leverage, world-class, one-stop solution, tailor-made, end-to-end, journey, navigate, game-changer | 3 | All copy, alt text, meta | 1 | P0 | Built (T1) · `scripts/check-copy.mjs`, all 16 words unit-tested; runs in `npm run check` and CI | Automated banned-word test passes on build |
| GEN-18 | Same primary button text everywhere: "Talk to a partner" | 5, 4 | `Button` / CTA component | 1 | P0 | Built (T3–T4) · every primary button renders `PRIMARY_CTA` through `PrimaryCtaLink` / `CtaButton`; the `Cta` type gives primary buttons no label field, and only they get the primary style (TD-22) | All primary CTAs use one shared constant |
| GEN-19 | "Dev note:" lines are build instructions and never appear on the site | 1 | Content migration | 1 | P0 | In progress · copy check blocks "Dev note:" text (T1); applies to content migrated from T5 | Search confirms no "Dev note" text on site |
| GEN-20 | Proof rule: publish only what Finient can show from its own records, round down, date-stamp ("as of March 2026") | 24 | Counters, results, numbers | 1 | P0 | Built (T10, homepage) · `src/content/stats.ts` is the one source for published numbers; each confirmed figure records its source (Addendum 2 §2) and all share one as-of date, shown with them · PENDING CLIENT INPUT (as-of date B16; a launch build fails until it is supplied, TD-23) | Every published number has a required `asOf` field in its typed content entry; `tests/content.test.ts` fails without it |

## 2. Brand and design (p.1, 49 + logo files + approved brief)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| BRD-01 | Use finalised "Coin Stack" F logo | 1 | Header, footer, favicon, OG images | 1 | P0 | In progress · supplied PNGs used unchanged; favicon and Apple icon downscaled from the supplied square mark, not redrawn (T1); header/footer use from T3 | Only supplied logo files used; never redrawn |
| BRD-02 | Colours per logo file: Navy #13212C · Gold #B8892E · Cream #F7F5F0 (verified by pixel sampling of all 8 PNGs) | 1 + logo files | Tailwind v4 theme tokens | 1 | P0 | Built (T1) · navy/gold/cream defined once in Tailwind `@theme` (`globals.css`), present in built CSS; contrast notes recorded | Tokens defined once in `@theme`; colour contrast AA checked (gold on cream fails for body text — gold for accents/large text only) |
| BRD-03 | Fonts "per the logo file" | 1 | Typography tokens | 1 | P0 | In progress · Geist used as a temporary font token (TD-13) · PENDING CLIENT INPUT (font names/files) | Fonts self-hosted via `next/font`; no layout shift |
| BRD-04 | Logo files in SVG and PNG | 44 | Header (needs transparent/vector) | 1 | P0 | Not started · PENDING CLIENT INPUT (SVG). Supplied: 8 PNGs, all on solid white or navy, none transparent | Header logo is SVG or transparent PNG, crisp at 2x/3x |
| BRD-05 | Premium, credible, modern; strong typography; no excessive gradients, gratuitous animation or meaningless infographics | Approved brief | Design system | 1 | P1 | Not started · *Concept C 2026-12-03 (TD-32):* palette, Archivo and bar motif proposed for the homepage; awaiting client design sign-off | Design review sign-off by client |
| BRD-06 | Same photo background and crop for all team photos | 23, 44 | Team cards | 1 | P1 | Not started · PENDING CLIENT INPUT (photos) | Visual check |

## 3. Navigation, header, footer (p.3–4)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| NAV-01 | Six page groups under Home: Services (India) · US Taxation · Tools & sample work · Company · Insights · Legal & ad pages | 3–4 | Information architecture | 1 | P0 | In progress · header and footer follow the p.4 groups (T3); Insights and Results are Phase 2 and hidden until live; pages arrive in T5–T14 | Matches p.4 diagram (see `sitemap.md`) |
| NAV-02 | US Taxation is its own top-level menu item, not among India services | 3, 19 | Header | 1 | P0 | Built (T3) · US Taxation is its own top-level item on desktop and in the mobile menu · *2026-12-16 (Additional Info, 9 Dec 2026):* labelled "US Tax Preparation" | Visible as separate menu item on desktop and mobile |
| NAV-03 | Desktop header: Logo · Services ▾ (mega-menu: 5 India services + Industries, one line each) · US Taxation · Tools ▾ · Insights · About ▾ (About, Team, Results, Careers) · phone number · "Talk to a partner" button | 4 | `Header`, `MegaMenu` | 1 | P0 | Built (T3, T10) · mega-menu with the five India services and Industries, one line each (the brief gives no line for Industries); full desktop nav from 1280px; links to unbuilt pages show as text (TD-24); Insights hidden until Phase 2 · PENDING CLIENT INPUT (phone D6) · *2026-12-03:* the desktop phone number appears only once confirmed; the header shows no pending marker, and a launch build fails while it is pending (TD-23) · PENDING CLIENT INPUT (D6) | Keyboard-navigable menus (Esc closes, focus visible); matches spec order |
| NAV-04 | Mobile header: Logo, WhatsApp icon, call icon, menu | 4 | `MobileHeader` | 1 | P0 | Built (T3) · logo, WhatsApp icon, call icon and menu below 1280px · PENDING CLIENT INPUT (numbers D6) · *2026-12-03:* the mobile WhatsApp and call icons appear only once each number is confirmed (no placeholder buttons); a launch build fails while either is pending (TD-23) · PENDING CLIENT INPUT (D6) | Tested at 360px; icons have accessible labels |
| NAV-05 | Mobile sticky bottom bar with two buttons: WhatsApp and Talk to a partner; stays fixed (incl. on /sample-mis) | 4, 31, 33 | `StickyBottomBar` | 1 | P0 | Built (T3) · sticky bar below 1280px with matching body padding · PENDING CLIENT INPUT (WhatsApp D6); Talk to a partner is unavailable until the lead form (T8) · *2026-12-03:* the WhatsApp number is pending (D6), so the bar shows Call when a phone number is confirmed, otherwise only Talk to a partner at full width; no placeholder button. A launch build fails while the WhatsApp number is pending (TD-23) · PENDING CLIENT INPUT (D6) | Visible on all pages < 768px; does not cover content (body padding) |
| NAV-06 | Footer: 4 columns — Services · Tools · Company · Contact (address, phone, email, hours, map link); LinkedIn + other social; then the legal block | 4, 42 | `Footer` | 1 | P0 | Built (T3, T10) · four columns, social row and legal block; office address and LLP line confirmed (Addendum 2 §1) · PENDING CLIENT INPUT (phone, email, hours, map link D6; social links D7; GSTIN D4) · *Tools pass 2026-12-02 (TD-31):* redesigned: brand block plus Services, Tools (Sample MIS and six tools) and Company columns; only live links; pending contact details, social links and GSTIN are left out (launch guard kept) instead of shown as badges | All links resolve (no `#` links — see REF-AVOID) |
| NAV-07 | Short lowercase URLs exactly as given in page headings | 4 | Routing | 1 | P0 | In progress · route registry `LIVE_ROUTES` (TD-24); only `/` is built | Route list matches `sitemap.md` |
| NAV-08 | Every service page links to its matching tool; every tool result ends with "Talk to a partner" | 4 | Service template, tool template | 1 | P0 | In progress (T5) · service pages built; their tool links show as text until the tools exist (T9, Phase 2), TD-24 | Link check per page |
| NAV-09 | Tools menu: Sample MIS is the first item | 29 | Tools dropdown | 1 | P1 | Built (T3) · Sample MIS is the first item in the Tools menu and footer column | Order check |

## 4. Homepage — 14 bands (p.5–9)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| HOME-01 | 14 bands in order; each band ends with one action | 5 | `/` | 1 | P0 | Built (T10) · 14 bands in the brief's order (band 8 hidden until B8); pain cards, why one firm, how we start, inbox, tools, industries, people, FAQ and closing bands each end with one action; the trust strip and testimonial placeholders are proof bands with none | Band order matches; each band has exactly one CTA |
| HOME-02 | Band 1 Hero: eyebrow "CFO SERVICES · BUSINESS & HOME LOANS · COMPLIANCE"; H1 "From books to bank to board. One finance partner for your business."; sub-head (with [25+] lenders); buttons Talk to a partner (primary) · Check loan eligibility (secondary); small print "A partner calls back within one working day. No obligation." | 5 | `HeroHome` | 1 | P0 | Built (T10) · hero copy with Addendum 2's sub-head; buttons unavailable until /contact (T8) and the loan tool (T9) exist · *2026-12-16 (Additional Info, 9 Dec 2026):* lender count confirmed as 30+ (B4) · *Concept C 2026-12-03 (TD-26, TD-32):* film hero with a once-per-session bars reveal; copy unchanged; subhead and buttons visible throughout | Copy matches brief; single H1 on page |
| HOME-03 | Hero right side: animated "Sample MIS" card — Revenue vs Target (bar), Gross Margin %, EBITDA, Working capital days, Debtors > 90 days, GST/TDS filed on time; labelled "Sample MIS"; illustrative numbers only; link "Explore the full sample MIS →" /sample-mis | 5, 36 | `SampleMisHeroCard` | 1 | P0 | Built (T10) · animated card for Demo Manufacturing Co., FY 2025-26 (Addendum 2 §7), labelled demonstration data; the "Explore the full sample MIS" link appears when /sample-mis is built · PENDING CLIENT INPUT (Revenue vs Target, working capital days and GST/TDS tiles need the 12-month dataset, F2) · *Concept C 2026-12-03:* glass card over the film; customer-share bars draw in after the hero sequence; motion off under reduced motion | Label visible; respects `prefers-reduced-motion`; does not delay LCP (text is LCP element) |
| HOME-04 | Band 2 Trust strip: 5 counters — Since 2014 · [X] businesses served · [₹X Cr] loans arranged · [25+] lending partners · [X] filings a year | 5 | `TrustCounters` | 1 | P0 | Built (T10) · Addendum 2's six counters with exact labels, from `stats.ts`; server-rendered final values, count up once on first view · *2026-12-16 (Additional Info, 9 Dec 2026):* 30+ confirmed (B4) · PENDING CLIENT INPUT (as-of date B16) · *Concept C 2026-12-03:* numbers and labels only, large on navy; no decorative bars | Values server-rendered (never show "0" before JS — REF avoid); each has "as of" date |
| HOME-05 | Trust strip: scrolling logo strip — lending partners row; client logos row (written permission only) | 5, 25 | `LogoMarquee` | 1 | P1 | Not started · PENDING CLIENT INPUT (final lender list B11; logo permissions; client logos B10). Addendum 2 §4: no lender logos until written permission | Pauses on hover/focus; reduced-motion = static; falls back to plain lender names if no logo permission |
| HOME-06 | Band 3 "Sound familiar?": six pain cards (exact copy p.5) + line "If two of these apply to you, we should talk. → Talk to a partner" | 5 | `PainCards` | 1 | P0 | Built (T10) · six cards and closing line match p.5, ending with Talk to a partner · *Concept C 2026-12-03:* the six pains are a checklist; the six-bar meter turns gold at two ticks and the closing line leads to Talk to a partner | Copy matches |
| HOME-07 | Band 4 "What we do": six service cards — title, one line, four ticks, link (table p.6) | 6 | `ServiceCard` grid | 1 | P0 | Built (T10) · six cards (title, line, four ticks) from `services/`; card links show as text until the service pages exist (T5) · *Concept C 2026-12-03:* an accordion list of the six services with bar markers; each opens to its four ticks and link | 6 cards, links resolve |
| HOME-08 | Band 5 "Why one firm for all three": heading, body, comparison table Typical set-up vs With Finient (5 rows) | 6–7 | `ComparisonTable` | 1 | P0 | Built (T10) · heading, body and five-row table match p.6–7 · PENDING CLIENT INPUT ([10th], A11) | Table readable on mobile (stacked cards or scroll with sticky first column) |
| HOME-09 | Band 5 also hosts the Before/After slider (showcase #2) | 29 | `BeforeAfterSlider` | 1 | P1 | Not started · see MIS-20 · PENDING CLIENT INPUT (Before/After images, F5) | — |
| HOME-10 | Band 6 "How we start": 4 steps (20-min call · free health check · proposal in [2] days · onboarding in [2] weeks, first MIS by [date]) | 7 | `StepList` | 1 | P0 | Built (T10) · four steps match p.7 · PENDING CLIENT INPUT ([2], [2], [date], A11) · *Concept C 2026-12-03:* step bars fill 25/50/75/100% as the band scrolls into view | Copy matches |
| HOME-11 | Band 7 "What lands in your inbox every month": 6 items + button "Download a sample MIS pack" (gated: name, email, mobile) | 7–8 | `DeliverablesList`, `GatedDownload` | 1 | P0 | Built (T10, list) · six items match p.7; the download button is unavailable until the gated pack (T11) and its files (F4) exist · PENDING CLIENT INPUT ([10th], A11) | Gate submits to CRM; file delivered by email |
| HOME-12 | Band 8 Results: three case-study cards (industry & turnover band · problem · what we did · result as a number) | 8, 24 | `CaseStudyCard` | 1 | P1 | Built (T10) · band hidden until at least one approved case study exists · PENDING CLIENT INPUT (B8) | Cards render from `src/content/case-studies/*`; band auto-hides when empty |
| HOME-13 | Band 9 What clients say: 2–3 named testimonials, name, designation, company, photo (written consent) | 8, 25 | `Testimonial` | 1 | P1 | Built (T10) · Addendum 2 §6 replaces "band hidden": three grey placeholder blocks (two CFO Services, one Capital Advisory) in every build, with only a service tag; no quotes, names, ratings or status text (TD-23) · PENDING CLIENT INPUT (approved text, B9) | Each testimonial entry requires a consent date and consent reference (signed consent kept by the client, not in the repo); `tests/content.test.ts` fails without them |
| HOME-14 | Band 10 Free tools: six tiles — Finance Health Check · Business Loan Eligibility · Home Loan Eligibility · EMI Calculator · Working Capital Cycle · Compliance Calendar | 8 | `ToolTiles` | 1 | P1 | Built (T10) · six tiles in the brief's order; no tool is built yet, so tiles show without links (TD-24) until T9 and Phase 2 · *Tools pass 2026-12-02 (TD-31):* Sample MIS featured first, six tools with one line each, all live · *Flagship pass 2026-12-03 (TD-35):* each tile previews its tool's result for the example figures, worked out by the same code | Phase-2 tools show as tile linking to /tools until built (no dead links) |
| HOME-15 | Band 11 Industries: 8 chips linking to /industries | 8 | `IndustryChips` | 1 | P1 | Built (T10) · Addendum 2's five sectors (Manufacturing, Services, Logistics, Education, Performing arts) replace the brief's eight chips; chips link once /industries is built (T6) · PENDING CLIENT INPUT (Industries page list, A17) · *Tools pass 2026-12-02 (TD-31):* grid; brief's "What we watch" lines for Manufacturing, Logistics, Education, linking to their /industries rows | Chips link to anchors on /industries |
| HOME-16 | Band 12 People: photos + one line each for partners and associates; link Meet the team | 8 | `TeamStrip` | 1 | P1 | Built (T10) · Addendum 2 §3: the two partners with their one-liners; monogram initials until photos arrive, accepted for launch; "Meet the team" appears with /team (T6) · *2026-12-16 (Additional Info, 9 Dec 2026):* each partner card adds the client's short profile (also on /about) · PENDING CLIENT INPUT (photos, LinkedIn: C1, C2) | — |
| HOME-17 | Band 13 FAQ: six questions (exact text p.8–9), FAQPage schema | 8–9 | `Faq` | 1 | P0 | Built (T10) · Addendum 3's six homepage questions replace the brief's; loan-fee question deleted (Addendum 2 §5); each question has its own anchor; FAQPage data carries only answers without pending values (TD-20) · *2026-12-16 (Additional Info, 9 Dec 2026):* 30+ confirmed (B4), so Q1 now joins the FAQPage data · PENDING CLIENT INPUT (cities A8, [2] A11) | Accordion accessible; JSON-LD validates |
| HOME-18 | Band 14 Closing band with form: heading; fields Name · Mobile (WhatsApp) · Company · Turnover band · What do you need? (multi-select chips) · consent tick; button "Book my call"; small print | 9 | `LeadForm` (closing variant) | 1 | P0 | In progress · heading, button and small print built (T10); the button now opens the enquiry form on /contact (T8) rather than an inline form · PENDING CLIENT INPUT (CRM, E1) · *Concept C 2026-12-03:* the closing band now shows the enquiry form inline, with "Book my call" as its submit button; the preview form sends nothing until the CRM is connected (E1) | See LEAD-*; validates; consent unticked by default |

## 5. Service page template (p.9)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| SVC-01 | One reusable template, same 8 bands: hero · who it's for · what's included · how it works · engagement options · proof · FAQ · closing form. Pages only swap copy | 9 | `ServicePageTemplate`, `src/content/services/*` | 1 | P0 | Built (T5) · six pages from shared blocks (`components/service/`) with distinct band orders per the brief (p.9–21); the brief's single template is adapted so each page carries only its own sections (TD-28) | All 6 service pages render from one template; bands optional per page |
| SVC-02 | Each service page links its matching tool | 4 | Template | 1 | P0 | In progress (T5) · no tool is built yet, so tool buttons show as unavailable (TD-24); they switch on with T9 | Link present |
| SVC-03 | Each service page carries Service schema; FAQPage schema where FAQ exists | 41 | Template | 1 | P1 | Built (T5) · Service JSON-LD (name, approved description, provider) on all six pages; one FAQPage per page with only answers free of pending values (TD-20) | Rich Results Test passes |

## 6. CFO Services `/cfo-services` (p.9–12)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| CFO-01 | H1, sub-head, buttons Talk to a partner · Download a sample MIS pack | 9 | Hero | 1 | P0 | Built (T5) · the download button is unavailable until the gated pack exists (T11, F4) | Copy matches |
| CFO-02 | "Who it's for": 6 bullets | 9–10 | Band | 1 | P0 | Built (T5) · six bullets match p.9–10 | — |
| CFO-03 | "When you don't need us" trust block (under ₹[3] Cr → Compliance plan) — must be kept | 10 | Band | 1 | P0 | Built (T5) · trust block with a link to Compliance · PENDING CLIENT INPUT (₹[3] Cr, A11) | Present |
| CFO-04 | "What's included" table: Reporting · Planning · Working capital · Banking · Controls · Decisions | 10 | Table | 1 | P0 | Built (T5) · six areas match p.10 · PENDING CLIENT INPUT ([10th], A11) | — |
| CFO-05 | "Your first 90 days": 3 stages (month-end close by day [7]) | 10 | Timeline | 1 | P0 | Built (T5) · three stages · PENDING CLIENT INPUT ([7], A11) | — |
| CFO-06 | Engagement options table: Essential · Growth (most chosen) · Strategic — 8 rows incl. Fee | 11 | `PricingTiers` | 1 | P0 | Built (T5) · three plans, eight rows; fees from Addendum 2 §5 (₹50,000 / ₹1,00,000 / quoted), "plus GST"; turnover bands in Addendum 3 Q10 wording (A2 to confirm) | If fees not published, Fee row reads "Fixed fee, quoted after a free health check" — controlled by one typed flag in the CFO Services content file |
| CFO-07 | Full-time CFO vs Finient comparison block (5 rows) | 11 | `ComparisonTable` | 1 | P0 | Built (T5) · five rows · *2026-12-16 (Additional Info, 9 Dec 2026):* 30+ lenders confirmed (B4) · PENDING CLIENT INPUT ([2] weeks A11) | — |
| CFO-08 | FAQ (5 Qs) | 12 | `Faq` | 1 | P0 | Built (T5) · Addendum 3 group 2 (Q7–Q14), one source with the homepage · PENDING CLIENT INPUT ([10th], A11) | — |
| CFO-09 | Before/After slider and walkthrough video placement; sample MIS link; gated pack | 29–30, 35 | Page | 1 (video 2) | P1 | Not started · Before/After slider, video and sample MIS link come with /sample-mis (T11, F5, F10); four testimonial placeholders shown (Addendum 2 §6) | — |

## 7. Capital Advisory `/capital-advisory` (p.12–14)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| CAP-01 | H1, sub-head ([25+]), buttons Check loan eligibility · Talk to a partner | 12 | Hero | 1 | P0 | Built (T5) · Addendum 2 sub-head; figures panel from stats.ts with its as-of line · *2026-12-16 (Additional Info, 9 Dec 2026):* 30+ confirmed (B4) · PENDING CLIENT INPUT (as-of B16) | — |
| CAP-02 | Two tabs: "For businesses" (default) and "For home loans and LAP" | 12 | `Tabs` (URL-addressable, e.g. `?tab=home-loans`) | 1 | P0 | Built (T5) · deep-linkable tabs (?tab=home-loans), businesses by default | Accessible tabs (arrow keys); deep-linkable |
| CAP-03 | Business products table: 11 products (CC/OD, invoice/bill discounting incl. TReDS, export finance, BG/LC, term loans, CGTMSE, LAP, LRD, vehicle & equipment, balance transfer, project finance) | 12–13 | Table | 1 | P0 | Built (T5) · eleven products match p.12–13 | — |
| CAP-04 | "What we prepare for the lender" paragraph | 13 | Band | 1 | P0 | Built (T5) | — |
| CAP-05 | How it works: 6 steps ([3] working days; [3–5] lenders) | 13 | `StepList` | 1 | P0 | Built (T5) · six steps · PENDING CLIENT INPUT ([3], [3–5], A11) | — |
| CAP-06 | "What lenders check" SEO explainer: DSCR (~1.25), current ratio & leverage, GST vs books, banking conduct, credit scores (CMR, CIBIL), collateral cover | 13–14 | Band | 1 | P1 | Built (T5) · six checks match p.13–14 | — |
| CAP-07 | Home loans & LAP tab: products, copy ([X] lenders, fee wording), buttons Home loan eligibility · EMI calculator | 14 | Tab panel | 1 | P0 | Built (T5) · fee sentence deleted (Addendum 2 §5); tool buttons unavailable until T9 · PENDING CLIENT INPUT ([X] lenders, A16) | — |
| CAP-08 | Loan disclosure on this page (and footer): facilitator for lenders on Lending Partners page; lender decides approval/rate/terms; never collect EMIs; [fee policy] | 14, 42 | `LoanDisclosure` | 1 | P0 | Built (T5) · Addendum 2 wording without the fee bracket; Lending Partners link appears with that page (T6) · LEGAL REVIEW (D8) | Present on page and in footer |
| CAP-09 | FAQ (6 Qs) | 14 | `Faq` | 1 | P0 | Built (T5) · Addendum 3 groups 3 and 4 (Q15–Q28) under their group titles; no fee question · *2026-12-16 (Additional Info, 9 Dec 2026):* 30+ confirmed (B4) · PENDING CLIENT INPUT (timelines A12) | — |

## 8. Compliance `/compliance` (p.15–16)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| CMP-01 | H1, sub-head, buttons See your compliance calendar · Talk to a partner | 15 | Hero | 1 | P0 | Built (T5) · "See your compliance calendar" is unavailable until the Phase 2 tool | Calendar button links to /tools/compliance-calendar (Phase 2) — until live, links to /tools with note |
| CMP-02 | Note box near top: no statutory audit, tax audit or certification | 15 | `NoteBox` | 1 | P0 | Built (T5) · note box directly under the hero | Visible above fold on desktop |
| CMP-03 | "What we handle" table: 8 areas (Accounting, GST, TDS/TCS, Income tax incl. Income-tax Act 2025, ROC/MCA, Payroll & labour, Notices, Registrations) with frequency | 15–16 | Table | 1 | P0 | Built (T5) · eight areas with "How often" match p.15–16 | — |
| CMP-04 | "How we keep it on time" (WhatsApp reminder [7] days before) | 16 | Band | 1 | P0 | Built (T5) · with Addendum 2's on-time line and the 100% figure · *2026-12-16 (Additional Info, 9 Dec 2026):* FY 2025-26 confirmed (B6) · PENDING CLIENT INPUT ([7] A11; as-of B16) | — |
| CMP-05 | Fees paragraph; optional "Plans from ₹X/month" | 16 | Band | 1 | P1 | Built (T5) · "Plans from ₹10,000 a month plus GST, fixed by entity type and transaction volume." (Addendum 2 §5) | Typed flag in the Compliance content file |
| CMP-06 | FAQ (5 Qs) | 16 | `Faq` | 1 | P0 | Built (T5) · Addendum 3 group 5 (Q29–Q33) · PENDING CLIENT INPUT ([7], A11) | — |

## 9. SME IPO Readiness & DD `/ipo-readiness` (p.16–17)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| IPO-01 | H1, sub-head (BSE SME / NSE Emerge), buttons Book an IPO readiness check · Download the SME IPO checklist (gated) | 16 | Hero | 1 | P0 | Built (T5) · both buttons unavailable until the enquiry form (T8) and the checklist file (F6) exist | — |
| IPO-02 | Who it's for (₹[25–250] Cr, 12–36 months) | 16 | Band | 1 | P0 | Built (T5) · PENDING CLIENT INPUT (₹[25–250] Cr, A13) | — |
| IPO-03 | How we get you ready: 5 steps ([2–4] weeks, [3–9] months, [7] days) | 17 | `StepList` | 1 | P0 | Built (T5) · five stages · PENDING CLIENT INPUT ([2–4], [3–9] A13; [7] A11) | — |
| IPO-04 | Due diligence table: Buyers & investors · Sellers · Lenders & IPO bankers | 17 | Table | 1 | P0 | Built (T5) · three audiences: what we cover, what you get | — |
| IPO-05 | Note box: not a merchant banker or SEBI-registered intermediary | 17 | `NoteBox` | 1 | P0 | Built (T5) | Present |
| IPO-06 | FAQ (3 Qs) ([12–24] months) | 17 | `Faq` | 1 | P0 | Built (T5) · Addendum 3 group 6 (Q34–Q37) · PENDING CLIENT INPUT ([12–24], A13) | — |

## 10. Equity Fundraising Support `/fundraising` (p.18)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| FUN-01 | H1, sub-head, buttons Talk to a partner · Download the data room checklist (gated) | 18 | Hero | 1 | P0 | Built (T5) · download button unavailable until the checklist file (F6) and gated download exist | — |
| FUN-02 | Who it's for; What's included (8 bullets); How it works (4 steps) | 18 | Bands | 1 | P0 | Built (T5) · who it's for, eight items, four stages match p.18 | — |
| FUN-03 | FAQ Q1 — investor introductions: client must pick one of two answers | 18 | `Faq` | 1 | P0 | Built (T5) · Addendum 3 Q39 hidden until Finient chooses its answer · PENDING CLIENT INPUT (A6) | — |
| FUN-04 | FAQ Q2–Q3 ([3–5] weeks) | 18 | `Faq` | 1 | P0 | Built (T5) · superseded by Addendum 3 group 7 (Q38, Q40, Q41); A14 no longer appears on the page | — |
| FUN-05 | Links to projection playground (Phase 2) | 29 | Page | 2 | P2 | Not started · Phase 2 (projection playground) | — |

## 11. US Taxation `/us-tax-outsourcing` (p.19–21)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| US-01 | Audience US CPA firms, EAs, accounting firms; prices in USD; own top-level menu item; US-style FAQs; modelled on Finsmart | 16, 19 | Page | 1 | P0 | Built (T5) · own top-level menu item; prices in USD; no India cross-links or testimonials | USD formatting used on this page only |
| US-02 | H1, sub-head, buttons Book a discovery call · See seat pricing (anchor) | 19 | Hero | 1 | P0 | Built (T5) · "See seat pricing" jumps to #seat-pricing; discovery-call button unavailable until the US form (T8) | — |
| US-03 | Trust strip: [X] returns last season · active PTINs · [X] hours' overlap with US Eastern · NDA for every preparer | 19 | Strip | 1 | P0 | Built (T5) · NDA line confirmed · PENDING CLIENT INPUT (returns B7; PTINs G1; overlap hours G5) | — |
| US-04 | Who it's for | 19 | Band | 1 | P0 | Built (T5) | — |
| US-05 | Returns table: list ONLY forms the team prepares today (1041/706, 990/990-EZ marked "confirm") | 19 | Table | 1 | P0 | Built (T5) · confirmed forms listed; trusts and non-profits forms pending · PENDING CLIENT INPUT (G4) | Each row has a typed `confirmed` flag in the US Taxation content file; unconfirmed rows are not shown |
| US-06 | Seat pricing: Tax Associate · Tax Senior · Tax Manager ($[X]/month) + note (volume pricing [100+], per-return pricing if offered) | 19–20 | `SeatPricing` | 1 | P0 | Built (T5) · three seats with roles; notes · PENDING CLIENT INPUT (prices, volume threshold A5); per-return pricing left out | Finsmart prices are a benchmark only — never shown |
| US-07 | How it works: 4 steps ([24–48] hours) | 20 | `StepList` | 1 | P0 | Built (T5) · four steps · PENDING CLIENT INPUT ([24–48] hours, G5) | — |
| US-08 | Software list — only what the team has used; document/workflow tools | 20 | Band | 1 | P0 | Built (T5) · both lists pending until confirmed · PENDING CLIENT INPUT (G4) | — |
| US-09 | Security & IRS rules block: WISP (Pubs 4557, 5708, FTC Safeguards), MFA/named logins/NDA, Section 7216 consent (template; SSNs masked), filed under firm's EFIN, SOC2/ISO only if obtained | 20 | Band | 1 | P0 | Built (T5) · MFA, named logins, NDA, EFIN and the Section 7216 consent requirement stated; WISP and consent template pending; SOC 2/ISO left out · PENDING CLIENT INPUT (G2, G3, G6) | SOC2/ISO line hidden unless confirmed |
| US-10 | FAQ (6 Qs) incl. contract terms [X] | 20–21 | `Faq` | 1 | P0 | Built (T5) · the brief's six questions · PENDING CLIENT INPUT (overlap hours G5; contract term A5; consent template G3) | — |
| US-11 | Separate US enquiry form: Firm name · Returns filed last season · Tax software · Seats needed · Time zone | 4, 38 | `UsLeadForm` | 1 | P0 | Built (T8, preview) · /contact?service=us-tax-outsourcing: Firm name · Returns filed last season · Tax software · Seats needed · Time zone, with name, email and consent | Routes to US desk lead |
| US-12 | Open question: NRI / US-founder block — include or leave out | 21, 44 | Page | 1 | P2 | Decided by default: left out until Finient asks for it · PENDING CLIENT INPUT (A7) | — |

## 12. Industries `/industries` (p.21–22)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| IND-01 | H1, sub-head; table of 8 sectors × What we watch × Typical work | 21–22 | Page, `src/content/industries.ts` | 1 | P0 | Built (T6) · H1, sub-head, Addendum 2's line and the brief's eight-sector table · PENDING CLIENT INPUT (which sectors stay, A17) | Each sector has an anchor (#manufacturing etc.) for homepage chips |
| IND-02 | No client names unless written agreement | 21 | Content | 1 | P0 | Built (T6) · no client names anywhere on the page | — |
| IND-03 | Later: each sector becomes its own landing page (e.g. /industries/logistics) with one anonymised case study | 22 | `/industries/[slug]` | 1\* (later; not phased — proposed Phase 2) | P2 | In progress (T6) · each sector has an anchor (/industries#logistics) ready for later landing pages | Dynamic route ready; only published when content exists |

## 13. About `/about` (p.22)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| ABT-01 | H1; ~120-word story ([2014]; line on combined experience/businesses) | 22 | Page | 1 | P0 | Built (T6) · Addendum 2's story, word for word (/about) · *2026-12-16 (Additional Info, 9 Dec 2026):* replaced by the client's company profile: medium version as the introduction, full version as the body, word for word | — |
| ABT-02 | Milestones: [2014] Finient Capital · [Year] CFO practice · [2026] LLP formed | 22 | `Timeline` | 1 | P0 | Built (T6) · Addendum 2's four milestones as a timeline | — |
| ABT-03 | How we work: 4 principles | 22 | Band | 1 | P0 | Built (T6) · the brief's four principles | — |
| ABT-04 | Office photos | 44 | Page | 1 | P2 | Not started · PENDING CLIENT INPUT (office photos, D5); no photos shown meanwhile | — |

## 14. Team `/team` (p.23)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| TEAM-01 | Card layout (like FinAlign): photo, name, credential, role, 3–4 expertise tags, LinkedIn | 23 | `PersonCard`, `src/content/team.ts` | 1 | P0 | Built (T6) · card: monogram until photos arrive, name, credential, role line, tags, full bio on demand; LinkedIn icon appears once links are supplied · PENDING CLIENT INPUT (photos C6; LinkedIn C1–C4, C9) | Person schema JSON-LD on each card |
| TEAM-02 | Partners: Bhavik Doshi, CA (bio with [X] years; optional PortWhizz line) · [Partner 2] (bio) | 23 | Content | 1 | P0 | Built (T6) · Addendum 2 §3 partners and bios · PENDING CLIENT INPUT (photos, LinkedIn: C1, C2) | — |
| TEAM-03 | Associates: CA Ankita Doshi · CA Sagar [surname] — full profiles | 23 | Content | 1 | P0 | In progress (T6) · Addendum 2 §3 associates with intro line, shown on preview builds only; a launch build leaves them out while the ICAI position is pending (LEG-12, C7) · PENDING CLIENT INPUT (years, photos, LinkedIn: C3, C4, C9) | Associate profiles controlled by one typed flag in `src/content/team.ts` so they can be hidden instantly if ICAI advice is negative |
| TEAM-04 | Wider team line ([X] people) → Careers link | 23 | Band | 1 | P1 | Built (T6) · Careers link appears with that page · *2026-12-16 (Additional Info, 9 Dec 2026):* "25+" from the key facts (C5), read from stats.ts | — |

## 15. Careers, Contact, Results, Lending Partners (p.4, 8, 24, 42, 45)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| CO-01 | Careers page (in About ▾ menu and team section) — brief gives no copy | 4, 23 | `/careers` | 1\* (linked from Phase-1 nav) | P2 | Not started · PENDING CLIENT INPUT (content, or confirm a simple "write to us" page) | No dead link |
| CO-02 | Contact page: address, phone, email, hours, map link, form | 4, 45 | `/contact` | 1 | P0 | Built (T8) · enquiry form beside the office details; address confirmed (Addendum 2 §1) · PENDING CLIENT INPUT (phone, WhatsApp, email, hours, map link: D6) | NAP identical to Google Business Profile (SEO-08) |
| CO-03 | Lending Partners page: names of every lender, logos only where allowed | 42, 25 | `/lending-partners`, `src/content/lenders.ts` | 1 | P0 | Built (T6) · Addendum 2 §4: H1, intro, 30 names in four columns (one on phones), disclaimer; names only, no logos; a launch build fails until the final list is confirmed · PENDING CLIENT INPUT (B11; grievance URLs) | Required by disclosure text; must exist at launch |
| CO-04 | Results index + one page per case study at /results/[slug] using the 7-part template (headline with result, client line, situation, what we did, result numbers, optional quote, services-used tags) | 24–25 | `/results`, `/results/[slug]`, `src/content/case-studies/*` | 2 | P1 | Not started · PENDING CLIENT INPUT (3 studies, numbers, permission) | Template enforces required fields; tags link to services |
| CO-05 | Candidate studies listed (logistics, wire harness, non-profit education, arts education, logistics IPO, engineering DD, two loan stories) — publish only with numbers + permission | 25 | Content | 2 | P1 | Not started · PENDING CLIENT INPUT | — |

## 16. Proof: numbers, testimonials, logos (p.24–25)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| PRF-01 | Numbers to publish (7): years since [2014]; businesses served; ₹ Cr arranged; lending partners; filings last FY; on-time rate; US returns last season — each with source of truth | 24 | `src/content/stats.ts` (value + `asOf` date + source note) | 1 | P0 | In progress · homepage figures confirmed by Addendum 2 §2 (`stats.ts`) · PENDING CLIENT INPUT (as-of date B16; businesses served B2, filings B5, US returns B7 for their pages) | Single source in `src/content/stats.ts` reused on every page |
| PRF-02 | Testimonials: named, designation, company, photo, written consent; under 40 words | 25 | `src/content/testimonials.ts` | 1 | P1 | In progress · Addendum 2 §6: CFO Services and loans only; grey placeholder blocks until Finient confirms each client's written approval of the exact text; drafts in `Testimonials.docx` are not used · PENDING CLIENT INPUT (B9) | `tests/content.test.ts`: max 40 words; consent date and reference required |
| PRF-03 | 45-second video testimonials once live | 25 | Testimonial component | 2\* ("once the site is live") | P2 | Not started | Video lazy-loads |
| PRF-04 | Google rating widget once [20+] reviews | 25, 37 | `GoogleRating` | 2 | P2 | Not started · Addendum 2 §6 confirms 20+ real reviews before the Google widget; no star ratings until then | Hidden below threshold |
| PRF-05 | Client logos: written permission only. Lender logos: check brand-use terms; plain names as fallback | 25 | Logo components | 1 | P0 | Not started · PENDING CLIENT INPUT | Each logo has permission flag |

## 17. Free tools — common rules (p.25–26)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| TOOL-01 | Each tool has its own URL under /tools/ (SEO); /tools index page | 25–26 | Routes | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · /tools index and six tool pages under /tools/ · *2026-12-03 (TD-36):* homepage and three service pages suggest one tool once the visitor is halfway down | — |
| TOOL-02 | Runs in the browser; stores nothing unless the user asks for a report | 26 | All tools | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · calculators run in the browser; no network calls on input; reports only through the gated form (preview, sends nothing) | No network calls on input; verified in DevTools |
| TOOL-03 | "Share on WhatsApp" button for each result | 26 | `ShareWhatsApp` | 1 | P1 | Built (tools pass, 2026-12-02, TD-31) · "Share on WhatsApp" on every result; opens wa.me with result text and page URL only | Opens wa.me with pre-filled result text; no personal data in URL |
| TOOL-04 | Every tool result ends with "Talk to a partner" | 4 | `ToolResult` | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · "Talk to a partner" on every result, beside the brief's own button | — |
| TOOL-05 | Calculator results are estimates, not offers of credit (footer + result text) | 27, 42 | Tools | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · brief's disclaimer next to every loan result and in the method notes · *Flagship pass 2026-12-03 (TD-35):* disclaimer kept beside every result panel | Disclaimer visible next to every loan result |

## 18. Calculators (p.26–28)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| CALC-01 | **EMI calculator** `/tools/emi-calculator`: EMI = P·r·(1+r)^n / ((1+r)^n − 1); carry over from finientcapital.com; year-wise amortisation table; principal-vs-interest chart | 28 | Tool | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · EMI, totals, principal-vs-interest chart, year-wise table; 0% and invalid input handled · unit + browser tests · *Flagship pass 2026-12-03 (TD-35):* sliders, quick picks, large live result, "What this means" line | Unit tests: ₹10,00,000 @ 8.5% × 240 months matches bank reference to the rupee; r=0 edge case handled; table sums to P |
| CALC-02 | **Business loan eligibility** `/tools/business-loan-eligibility`: inputs turnover, cash profit (NP + dep + interest), existing annual repayments, tenure, rate (default [10.5]%, editable), target DSCR (default 1.30) | 26 | Tool | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · default rate shown as pending [10.5]% (A15) · PENDING CLIENT INPUT (A15) | — |
| CALC-03 | Term loan: A = CashProfit/DSCR − existing repayments; Loan = (A/12)·((1+r)^n−1)/(r(1+r)^n) | 27 | `lib/calc/businessLoan.ts` | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · A ≤ 0 → "No room for a new term loan"; never negative · unit tests | Unit tests incl. A ≤ 0 → "no headroom" message (not a negative loan) |
| CALC-04 | Working capital (MSE): indicative limit = 20% of projected annual turnover (Nayak Committee, RBI MSME FAQ, limits up to ₹5 Cr) | 27 | Same tool | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · above ₹5 Cr the page says the turnover method no longer applies | Applies only when turnover-based limit ≤ ₹5 Cr; label explains |
| CALC-05 | Result text: "Indicative range: ₹[low]–₹[high]. This is an estimate, not a loan offer. Lenders decide on their own assessment." + button "Get a free eligibility review" | 27 | Result | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · range rule (low = DSCR + 0.25) needs Finient's confirmation (TD-31) | Low/high rule to be defined (see technical-decisions TD-11) |
| CALC-06 | **Home loan eligibility** `/tools/home-loan-eligibility`: inputs net monthly income, existing EMIs, age, property value, tenure (≤30 yrs and ≤ age [60/65]), rate default [8.5]% | 27 | Tool | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · age cap switchable 60/65, marked pending; default rate pending [8.5]% · PENDING CLIENT INPUT (A15) | — |
| CALC-07 | EMI capacity = income × FOIR (default 50%, editable) − existing EMIs; loan via annuity formula; cap at RBI LTV (≤₹30L 90%; ₹30–75L 80%; >₹75L 75%); show the lower and say which limit applied | 27 | `lib/calc/homeLoan.ts` | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · shows the lower limit and which applied · unit + browser tests | Unit tests at slab boundaries (₹30L, ₹75L); message names binding limit |
| CALC-08 | **Working capital cycle** `/tools/working-capital-cycle`: inputs revenue, COGS, debtors, inventory, creditors, CC rate (default [10]%) | 28 | Tool | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · CC rate default pending [10]% · PENDING CLIENT INPUT (A15) | — |
| CALC-09 | Cash cycle = debtor days + inventory days − creditor days (×365 formulas); cash released if debtor days fall 10 = Revenue/365×10; yearly interest saved at CC rate; hook "Cutting 10 debtor days frees ₹[X] lakh." | 28 | `lib/calc/workingCapital.ts` | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · hook "Cutting 10 debtor days frees ₹X", interest saved, visual breakdown · unit + browser tests | Unit tests; output in lakh |
| CALC-10 | **Finance Health Check** `/tools/finance-health-check`: 12 questions, 4 areas (Reporting, Cash, Compliance, Control), Yes/Partly/No = 10/5/0; score = total/120×100 | 26 | Tool | 2 | P0 | Built (tools pass, 2026-12-02, TD-31) · brought forward to phase 1 at Finient's request · *Flagship pass 2026-12-03 (TD-35):* score gauge and live points by area | Unit tests: all Yes = 100; all No = 0 |
| CALC-11 | Health Check bands: 0–49 At risk · 50–74 Needs work · 75–100 In control; score + band shown instantly | 26 | Result | 2 | P0 | Built (tools pass, 2026-12-02, TD-31) · score and band on screen once all 12 are answered · boundary tests | Boundary tests at 49/50/74/75 |
| CALC-12 | Health Check detailed PDF (score by area, three weakest answers, what to fix first) emailed after name, email, mobile; button "Book a call to go through your score" | 26 | PDF generation + email | 2 | P1 | In progress · gated form built (preview: nothing sent or stored); PDF generation and email pending (E6, E1) | PDF received in test inbox; lead in CRM |
| CALC-13 | **Compliance calendar** `/tools/compliance-calendar`: inputs entity type (Pvt Ltd, LLP, partnership, proprietorship), GST frequency, TDS applicable, PF/ESI employees, state (professional tax) | 28 | Tool | 2 | P1 | Built (tools pass, 2026-12-02, TD-31) · interface only · *Flagship pass 2026-12-03 (TD-35):* larger inputs and a year board of the filings in scope, still with no dates (F7) | — |
| CALC-14 | Calendar output: month view of applicable due dates; .ics download for Google/Outlook; opt-in for monthly email + WhatsApp reminders | 28 | Tool | 2 | P1 | In progress · month grid shown with no dates; .ics and reminders disabled until verified dates exist · PENDING CLIENT INPUT (F7, I3) | .ics imports correctly into Google & Outlook |
| CALC-15 | Due dates kept in a CMS table editable by Finient; one named owner; wrong date is worse than no tool | 28 | `src/content/compliance-dates.ts` | 2 | P0 | Not started · **CHANGE REQUESTED: no CMS; dates are updated in code on the client's request (TD-16) · CLIENT WRITTEN ACCEPTANCE PENDING (D12)** · PENDING CLIENT INPUT (dates sheet + owner name, F7, I3) | Tool shows "last reviewed on" date; hidden if data stale > 45 days (proposal) |

## 19. Gated downloads (p.28)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| DL-01 | Gate (name, email, mobile) on: Sample MIS pack · business & home loan document checklists · SME IPO checklist · data room checklist · month-end closing checklist | 28 | `GatedDownload`, `src/content/downloads.ts` | 1 (MIS pack) / 2 (others, with Insights) | P0 | In progress · gated form built for the sample MIS pack and the Health Check report (preview: validates, sends and stores nothing); files (F4) and delivery (E1, E6) pending; other downloads stay unavailable | File emailed (not a public URL); lead logged with source |

## 20. Showcase — sample MIS & projections (p.28–35)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| MIS-01 | All showcase pieces built on a fictional demo company, never client files | 28 | All showcase | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · Demo Manufacturing Co. plus a drafted logistics company; no client data | — |
| MIS-02 | Label "Fictional company, illustrative numbers" on every screen, image and download | 30 | All showcase | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · "Fictional company — illustrative numbers" on the explorer, slider and pack | Label visible in every view & export |
| MIS-03 | Demo company name checked on MCA portal so it matches no real company | 30 | Content | 1 | P0 | In progress · Finient supplied "Demo Manufacturing Co." (Addendum 2 §7) · PENDING CLIENT INPUT (MCA portal check confirmation, F1) | — |
| MIS-04 | Show only what is delivered (no Power BI unless clients get it); real client work only with written consent, figures changed, described as partners' work (done under GrowthCrate) | 30 | Content | 1 | P0 | Not started | — |
| MIS-05 | `/sample-mis` H1, sub-head, buttons "Get this for your business" · "Download the Excel version" | 30 | Page | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · PENDING CLIENT INPUT ([10th] A11, [manufacturing] F3, sub-head line F12) | — |
| MIS-06 | Top bar (per wireframe): "Fictional company · illustrative numbers · clients get this pack every month"; Industry ▾, Month ▾, Promoter view / Full MIS toggle, Download Excel | 31 | Controls | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · Industry, Month, Promoter view / Full MIS / Full year; Download Excel button in the hero | State in URL (e.g. `?industry=logistics&month=2026-03&view=full`) |
| MIS-07 | 6 KPI tiles: Revenue vs Target (month & YTD, % achieved) · Gross margin % (and change vs last month) · EBITDA (₹ and %) · Cash and CC limit used · Debtors 90+ (₹ and %) · Cash cycle days | 31–32 | `KpiTile` | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) | Values computed from dataset, unit-tested |
| MIS-08 | Charts: Revenue vs Target by month · Debtors ageing (0–30/31–60/61–90/90+) with top 5 debtors · 13-week cash flow vs CC limit · EBITDA budget→actual (waterfall) · Creditors ageing (Full MIS only) | 31–32 | ECharts components | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · inline SVG, not ECharts (TD-31) | Charts render on mobile; accessible text summary per chart |
| MIS-09 | "What this tells you" note under every chart (finding + action); no chart goes live without one | 32 | `ChartNote` | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · notes drafted by rule from the data on screen; wording PENDING CLIENT INPUT (F2) | Build fails / chart hidden if note empty |
| MIS-10 | Industry panel: Logistics · Manufacturing · Trading · Education metrics | 32 | `IndustryPanel` | 1 | P1 | Built (tools pass, 2026-12-02, TD-31) · Manufacturing and Logistics panels; Trading and Education later (MIS-17) | — |
| MIS-11 | Compliance tracker for the month: GST, TDS, PF/ESI, ROC — Filed / Due / Overdue | 31–32 | `ComplianceTracker` | 1 | P1 | Built (tools pass, 2026-12-02, TD-31) · statuses drafted (F2); text and icon, not colour alone | Status shown with text, not colour alone |
| MIS-12 | Two views: Promoter (6 tiles + 4 charts) and Full MIS (+ P&L, balance sheet summary, creditors ageing) | 32 | View toggle | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · plus the Addendum 2 Full year view | — |
| MIS-13 | Closing CTA band "Want this for your business? Built from your own Tally or Zoho books" → Get a free health check | 31 | CTA | 1 | P1 | Not started | Until Health Check (Ph2) is live, CTA opens lead form |
| MIS-14 | Data: one dataset per industry × 12 months, editable by team without a developer (fields listed p.32) | 32 | `src/content/mis/*` (typed data files) | 1 | P0 | Not started · **CHANGE REQUESTED: no CMS or published sheet; data is updated in code on the client's request (TD-16) · CLIENT WRITTEN ACCEPTANCE PENDING (D12)** · PENDING CLIENT INPUT (12-month demo dataset + note text) | A requested number change is made in the data file, shown on the pull-request preview and confirmed by the client's approver before merge (pending D12) |
| MIS-15 | Charts with Apache ECharts; loaded below the fold; static image + short text summary until charts load (SEO) | 33 | Loading strategy | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) with a deviation · inline SVG, no ECharts dependency (TD-31); server-rendered text and table views | LCP unaffected; text visible with JS disabled |
| MIS-16 | Mobile: tiles in two columns, charts stacked, swipe between charts, bottom bar fixed | 33 | Responsive | 1 | P0 | Built (tools pass, 2026-12-02, TD-31) · tiles two columns, charts stacked at 390px; no swipe carousel | Tested at 360px |
| MIS-17 | Launch with two industries [Manufacturing and Logistics]; Trading and Education later | 33 | Data | 1 (2 inds) / 2 (others) | P1 | In progress · Manufacturing and Logistics built · PENDING CLIENT INPUT (F3) | — |
| MIS-18 | Tracking: industry switch, month change, view toggle, Excel download, "Get this for your business" clicks | 33 | GA4 events | 1 | P1 | Not started | Events visible in GA4 DebugView |
| MIS-19 | Optional Power BI tab "See it in Power BI" via Publish to web — demo data only, never client data | 33 | Tab | 2\* (optional) | P2 | Not started · PENDING CLIENT INPUT (do clients get Power BI?) | — |
| MIS-20 | Before/After slider: left "What most owners get: a Tally P&L and trial balance export"; right "What Finient sends…"; same demo company & month; drag handle works on touch; two hi-res images with alt text | 33 | `BeforeAfterSlider` | 1 | P1 | Built (tools pass, 2026-12-02, TD-31) · rendered from the same data instead of images (F5 can replace); native range slider, touch and keyboard · *2026-12-03:* below 640px a two-option switch (Tally export / Finient MIS) shows one whole side at a time, because half a page is unreadable at phone width; the drag slider stays from 640px | Keyboard-operable (arrow keys); alt text present |
| MIS-21 | Downloadable sample pack: Excel (cover, KPI summary, P&L vs budget, BS summary, cash flow, ageing, notes & actions, working formulas) + PDF; gate name, email, mobile, company, turnover band; email sends files; CRM logs lead under CFO Services | 33 | `GatedDownload` | 1 | P0 | In progress · gate built (preview); Excel and PDF files pending (F4) | — |
| MIS-22 | **Projection playground** `/tools/projection-playground`: sliders (Y1 revenue, growth %, GM %, fixed costs + yearly increase, debtor/inventory/creditor days, Y1 capex, term loan, rate, tenure); defaults set by team | 34 | Tool | 2 | P1 | Not started · PENDING CLIENT INPUT (defaults) | — |
| MIS-23 | Playground calcs Y1–5: EBITDA; depreciation = capex/[10]; interest on opening balance; equal principal; tax [25.17]% of PBT, nil in loss year; working capital formula; DSCR = (PAT+Dep+Int)/(Principal+Int) | 34 | `lib/calc/projection.ts` | 2 | P0 | Not started | Unit tests vs a hand-checked spreadsheet |
| MIS-24 | Playground outputs: revenue & EBITDA bars, DSCR line with dashed 1.25, summary table (P&L, cash flow, funding gap); automatic DSCR<1.25 note; buttons Get your projections built · Check loan eligibility; disclaimer "Simplified illustration. Not a forecast, valuation or loan offer." | 34 | Tool | 2 | P0 | Not started | — |
| MIS-25 | **Work samples gallery** `/our-work`: card per deliverable (10 deliverables listed p.34–35): thumbnail, one line, who for, how often, 2–3 preview images, gated full sample | 34–35 | Page, `src/content/work-samples.ts` | 2 | P1 | Not started · PENDING CLIENT INPUT (sample files) | — |
| MIS-26 | **Walkthrough video** 60–90 s (script on p.35); burned-in captions; YouTube unlisted / Vimeo; player loads only on click | 35 | `LiteVideo` | 2 | P1 | Not started · PENDING CLIENT INPUT (video) | No third-party JS until click |
| MIS-27 | **"Send us your numbers"**: upload P&L/BS/TB; team returns one-page MIS + 3 observations in [3] working days; limit [10]/month shown; secure upload with expiring links; delete after [30] days; consent tick for this use only | 35 | Upload flow | 2 | P1 | Not started · PENDING CLIENT INPUT ([3], [10], [30]) + LEGAL REVIEW | Files not publicly accessible; deletion job verified |
| MIS-28 | Automatic Tally-export reading → instant one-pager | 35 | Upload flow | 3 | P2 | Not started | — |

## 21. Lead capture and integrations (p.36–38)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| LEAD-01 | Every enquiry answered within a minute and with the right partner the same day | 36 | System | 1 | P0 | Not started | End-to-end test: submit → auto-reply < 60 s |
| LEAD-02 | Floating WhatsApp click-to-chat on every page, pre-filled message by page ("Hi, I'm on the Capital Advisory page…") | 36 | `WhatsAppButton` | 1 | P0 | Not started · PENDING CLIENT INPUT (WhatsApp Business number) | Message text varies by route |
| LEAD-03 | Call booking: 20-minute slots, calendar picked by service (Calendly / Zoho Bookings / Cal.com) | 36 | Booking embed/link | 1 | P0 | Not started · PENDING CLIENT INPUT (tool choice + account) | Embed lazy-loaded |
| LEAD-04 | Two-step lead form on all "Talk to a partner" buttons. Step 1: Name · Mobile (WhatsApp) · Email · Company · City | 37 | `LeadForm` | 1 | P0 | Built (T8, preview) · step 1 Name · Mobile (WhatsApp) · Email · Company · City; every Talk to a partner button opens it, with the service preselected from service pages | Indian mobile validation; step 1 saved even if step 2 abandoned (proposal) |
| LEAD-05 | Step 2: needs chips (7, multi-select) · turnover band (5 bands) · message optional | 38 | `LeadForm` | 1 | P0 | Built (T8, preview) · seven need chips (real checkboxes), five turnover bands, optional message. Turnover is optional when the only need is a home loan or LAP (individuals, Addendum 3 Q2), enforced on the server too (TD-30) | Chips keyboard-accessible |
| LEAD-06 | Consent unticked by default with exact wording + Privacy notice link; separate optional digest tick | 38, 42 | `LeadForm` | 1 | P0 | Built (T8) · the brief's consent wording, unticked by default; Privacy notice link appears with that page (D8). The optional digest tick is left out until a digest exists (FEAT-04, E8) | Cannot submit without enquiry consent; digest optional and separate |
| LEAD-07 | Routing: CFO/IPO/DD/fundraising → Bhavik · loans → [Partner 2] · compliance → [Associate] · US → [US desk lead] | 38 | CRM rules | 1 | P0 | Not started · needs the CRM and routing names · PENDING CLIENT INPUT (E1, E3) | Test submissions land with correct owner |
| LEAD-08 | Instant acknowledgement by email + WhatsApp within a minute with partner's name, photo and next step | 36 | CRM automation | 1 | P0 | Not started · PENDING CLIENT INPUT (E1, E6, E7) | — |
| LEAD-09 | Four ways in (form, WhatsApp, call booking, tool/download) all land in one CRM; no enquiry in a personal inbox | 38 | Integration | 1 | P0 | Not started · PENDING CLIENT INPUT (CRM, E1) | Each source tagged in CRM |
| LEAD-10 | Lead flow after call: right-fit decision → free review → proposal in 2 days → onboarding; not a fit → say so | 38 | Business process (CRM pipeline stages) | 1 | P2 | Not started | Pipeline stages created in CRM |
| LEAD-11 | Never ask PAN, Aadhaar or bank account numbers on any website form | 43 | All forms | 1 | P0 | Built (T8) · no PAN, Aadhaar or bank fields; a test checks every field name | Form field audit |
| LEAD-12 | Bot protection: Cloudflare Turnstile or reCAPTCHA v3 on forms | 39 | All forms | 1 | P0 | In progress (T8) · honeypot field now; Turnstile once keys are set (`.env.example`) | Server-side token verification |
| LEAD-13 | Spam/abuse: server-side validation and rate limiting on form endpoint | 39 (security) | API route | 1 | P0 | In progress (T8) · server-side validation in the server action; rate limiting comes with delivery (E1) | — |

## 22. New-age features (p.36–37)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| FEAT-01 | Animated Sample MIS hero (custom JS or Lottie) | 36 | = HOME-03 | 1 | P0 | Not started | — |
| FEAT-02 | WhatsApp API provider later (Interakt, WATI, AiSensy) | 36 | Integration | 2\* ("later") | P2 | Not started · PENDING CLIENT INPUT | — |
| FEAT-03 | Secure document upload (Zoho WorkDrive file requests or expiring cloud links); auto-delete after [30] days | 37 | = MIS-27 | 2 | P1 | Not started | — |
| FEAT-04 | Monthly compliance digest (Zoho Campaigns / Mailchimp), email + WhatsApp opt-in | 37 | Integration | 2 | P1 | Not started · PENDING CLIENT INPUT (tool) | Double opt-in; unsubscribe works |
| FEAT-05 | AI search readiness: FAQ schema on every page, `llms.txt`, "Summarise with ChatGPT / Perplexity" buttons on long articles | 37 | SEO | 2 | P2 | Not started | `/llms.txt` served |
| FEAT-06 | Google reviews widget | 37 | = PRF-04 | 2 | P2 | Not started | — |
| FEAT-07 | Client login: MIS dashboard, document vault, compliance tracker (Zoho, TaxDome or embedded Power BI) | 37 | Portal | 3 | P1 | Not started | — |
| FEAT-08 | AI site assistant: answers from site content, books calls, hands over to WhatsApp; never gives tax or loan advice | 37 | Chat widget | 3 | P1 | Not started | Red-team test: refuses tax/loan advice |
| FEAT-09 | E-sign and payment: accept proposals online; pay for fixed-fee compliance packages (Zoho Sign, Razorpay) | 37 | Integration | 3 | P1 | Not started | — |
| FEAT-10 | Regional languages: Hindi, Marathi or Gujarati versions of home loan & LAP pages | 37 | i18n | 3 | P1 | Not started · PENDING CLIENT INPUT (which languages; translations) | hreflang tags |

## 23. Tech, performance, tracking, security (p.39)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| TECH-01 | Finient team edits text, case studies, articles and compliance dates without a developer | 39 | Typed content files in `src/content/`; changes made in code on request (TD-16) | 1 | P0 | Not started · **CHANGE REQUESTED: no CMS; the client's team does not edit directly · CLIENT WRITTEN ACCEPTANCE PENDING (D12)** | Pending D12. Proposed: the client's approver requests a FAQ change, sees it on the pull-request preview, confirms it, and it is live after merge |
| TECH-02 | Platform: brief suggests WordPress/Webflow; **Next.js + Sanity agreed with the client in discussions instead (written confirmation pending, D11)** | 39 | Architecture | 1 | P0 | Decided (see TD-01; **revised 2026-11-23: no CMS** — the Requirement wording above records the earlier Sanity plan and is kept unchanged) · **client confirmed the code-based, no-CMS build (2026-11-24); no written confirmation on file** · PENDING CLIENT INPUT (written confirmation, D11) | Written approval email saved in `docs/` |
| TECH-03 | Core Web Vitals pass on mobile; LCP < 2.5 s on 4G | 39 | All pages | 1 | P0 | Not started | Lighthouse mobile ≥ 90 perf on key pages; field data via Vercel Speed Insights |
| TECH-04 | Images WebP (or AVIF), lazy-loaded below the fold | 39 | `next/image` | 1 | P0 | Not started | — |
| TECH-05 | GA4 via Google Tag Manager; Microsoft Clarity heatmaps | 39 | Analytics | 1 | P0 | Not started · PENDING CLIENT INPUT (GA4/GTM/Clarity accounts) | Loaded only per cookie consent if required (LEG-08) |
| TECH-06 | Separate conversions: form submits, WhatsApp clicks, call clicks, bookings, tool completions, downloads | 39 | GTM events | 1 | P0 | Not started | Each event in GA4 DebugView |
| TECH-07 | SSL | 39 | Vercel | 1 | P0 | Not started | HTTPS + HSTS |
| TECH-08 | Daily backups | 39 | Git history on GitHub + Vercel deployments (no separate content database) | 1 | P0 | Not started | Repository and deployment history confirmed recoverable; no content database to export |
| TECH-09 | Admin logins with two-factor authentication | 39 | Vercel, GitHub, CRM | 1 | P0 | Not started | 2FA enforced on all admin accounts |
| TECH-10 | Domain to be confirmed; if finientcapital.com retired, 301-redirect its pages to matching new pages | 39, 44 | `next.config` redirects | 1 | P0 | Not started · PENDING CLIENT INPUT (domain; old-site URL list) | Every old URL returns 301 to the right page |

## 24. SEO (p.39–41)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| SEO-01 | Each main page targets one search intent | 39 | Pages | 1 | P1 | Not started | — |
| SEO-02 | Titles < 60 chars, descriptions < 155 chars | 39 | Metadata | 1 | P0 | Not started | `tests/content.test.ts` enforces limits |
| SEO-03 | Title, meta, keywords for: Home, CFO, Capital, Compliance, SME IPO & DD, Fundraising, US Taxation, Tools (business-loan calculator) — exact values p.39–41 | 39–41 | `generateMetadata` | 1 | P0 | In progress · Home title tag from p.39 set as default title (T1); other pages from T5 | Values match table |
| SEO-04 | Structured data: Organization, FinancialService (address, opening hours), Service per service page, FAQPage wherever FAQ, Person on team profiles, BreadcrumbList site-wide | 41 | JSON-LD helpers | 1 | P0 | Not started | Google Rich Results Test passes |
| SEO-05 | Verified Google Business Profile (Mumbai office); same NAP everywhere | 41 | Off-site + footer | 1 | P1 | Not started · PENDING CLIENT INPUT | — |
| SEO-06 | City pages only for places actually served ([Mumbai, Thane, Navi Mumbai, Pune]), each with real local content | 41 | `/[city]` pages | 1\* (not phased; proposed Phase 2) | P2 | Not started · PENDING CLIENT INPUT (cities + local content) | No duplicated copy across city pages |
| SEO-07 | XML sitemap, robots.txt, canonical URLs, OG/Twitter images | implied by SEO section | Next.js metadata routes | 1 | P0 | Not started | — |
| SEO-08 | Insights (`/insights`): two articles a month for first six months; each ends with matching tool or form; 12 starter topics (p.41) | 41 | `src/content/insights/*` (format per TD-17), `/insights`, `/insights/[slug]` | 2 | P1 | Not started · PENDING CLIENT INPUT (articles) | Article template forces a related tool/form |
| SEO-09 | Google Ads landing pages: /lp/virtual-cfo, /lp/working-capital-loan, /lp/home-loan-transfer, /lp/us-tax-outsourcing — no main menu, form above the fold, one testimonial, three FAQs, WhatsApp button, `noindex` | 4, 41 | `LandingPageTemplate` | 2 | P1 | Not started | `noindex` meta present; excluded from sitemap |

## 25. Legal, regulatory and privacy (p.42–43)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| LEG-01 | Footer legal block on every page: name · LLPIN · registered office · GSTIN; not-a-CA-firm statement; general information disclaimer; loan facilitator text; calculator estimate text; US services statement (exact draft p.42) | 42 | `FooterLegal` | 1 | P0 | Built (T3, T10) · footer legal block on every page; LLPIN and registered office confirmed (Addendum 2 §1); no PAN or TAN shown · PENDING CLIENT INPUT (GSTIN D4) + LEGAL REVIEW (D8) | Present on every route incl. /lp pages |
| LEG-02 | LLP Act: name, registration number, registered office on the site | 42 | Footer | 1 | P0 | Built (T10) · Addendum 2's LLP line from `site.ts` · PENDING CLIENT INPUT (GSTIN, D4) | — |
| LEG-03 | Launch pages: Privacy Notice · Terms of Use · Disclaimer · Lending Partners · Grievance Redressal (named officer, email, phone, response time) | 42 | Legal routes | 1 | P0 | Not started · PENDING CLIENT INPUT (texts, grievance officer) + LEGAL REVIEW | — |
| LEG-04 | Cookie notice only if marketing pixels are used, with a real "Decline" option | 42 | `CookieBanner` | 1 | P0 | Not started · PENDING CLIENT INPUT (will Meta/LinkedIn/Google Ads pixels be used?) | Decline blocks non-essential scripts |
| LEG-05 | DPDP privacy notice in plain language: what data, why, retention, withdrawing consent, privacy contact, how to complain to the Data Protection Board | 42 | `/privacy` | 1 | P0 | Not started · LEGAL REVIEW | — |
| LEG-06 | Consent boxes never pre-ticked; marketing consent separate from enquiry consent | 42 | Forms | 1 | P0 | Built (T8) · consent never pre-ticked (tested); no marketing tick until a digest exists | = LEAD-06 |
| LEG-07 | Collect only what the enquiry needs (data minimisation) | 43 | Forms | 1 | P0 | Built (T8) · only the fields the brief lists; nothing stored or sent until a CRM is connected | = LEAD-11 |
| LEG-08 | Uploads: encrypted storage, expiring links, auto-delete after [30] days unless client engages | 43 | Upload flow | 2 | P0 | Not started | = MIS-27 |
| LEG-09 | Build to DPDP Rules 2025 now (phased commencement) to avoid rework; consent withdrawal mechanism | 43 | Forms, CRM | 1 | P0 | Not started · LEGAL REVIEW | Withdrawal route documented in privacy notice |
| LEG-10 | Loan fee policy: settle before fee FAQ goes live; business-client fees only for advisory under separate engagement letter, disclosed to lender | 43 | FAQ copy (HOME-17, CAP-09) | 1 | P0 | In progress · decided by Addendum 2 §5: loan fees, charges and commissions appear nowhere on the site (pages, FAQs, ad pages, calculators, chat assistant). Homepage FAQ question deleted and tested (T10); service pages follow in T5 | FAQ fee answers hidden until approved |
| LEG-11 | No digital lending / loan offers / applications on lender's behalf at launch (keeps RBI Digital Lending Directions 2025 out of scope); plain enquiry → offline process | 43 | Capital pages, tools | 1 | P0 | Built (T8) · plain enquiry form, no loan offers or applications | No "apply now" to a lender anywhere |
| LEG-12 | ICAI Code of Ethics (13th ed., from 1 Apr 2026): get written confirmation from ICAI Ethical Standards Board / ethics advisor on associate profiles and any partner holding a CoP before go-live; no testimonials linked to practising CAs | 43 | Team page, testimonials | 1 | P0 | Blocked · PENDING CLIENT INPUT (ICAI confirmation) | Go-live checklist item |
| LEG-13 | Keep "Chartered Accountants" out of firm name, logo lock-ups and taglines | 43 | Brand | 1 | P0 | Not started | = GEN-01 |
| LEG-14 | All legal text is a working draft — final version checked by client's legal advisor | 42 | All legal copy | 1 | P0 | Not started · LEGAL REVIEW | Sign-off recorded before go-live |

## 26. Reference sites — borrow / avoid (p.46–47)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| REF-01 | Borrow (already mapped above): animated KPI hero, catalogue with ticks, method steps, traditional-vs-us contrast, company-type chips in forms, partner cards with tags, "proposal within two business days", pain cards, first-90-days, tiers, honest "you may only need an accountant", CTA after every band, CFO-vs-us table, deliverables list, problem-led navigation, named profiles, free assessment, WhatsApp, industry tiles, articles, city pages, loan product table, process with timelines, lender ratios FAQ, seat pricing, software list, PTIN/security FAQ, white-label, supervised first batch, EMI calculator, Banking Partners page, pre/post-funding split | 46–47 | Various | 1–2 | P1 | Not started | Covered by the IDs above |
| REF-02 | Avoid: counters showing 0 before JS · same testimonials repeated · outcomes with no numbers · superlative claims · industry tiles linking nowhere · 60-logo wall with no names · contradicting figures on one page · vagueness about where US work is done · placeholder testimonials ("Customer Name") · links to "#" · "Investment Advisory" wording · "One Stop Solution"/"Affordable" claims · no named people/proof | 46–47 | QA checklist | 1 | P0 | In progress · copy check blocks `#` links, placeholder text, "one stop", "affordable", "Investment Advisory" (T1); link checker and counter checks in T13 | Pre-launch QA: automated link checker (no `#`), banned-phrase test, counters SSR, single source for each number (no contradictions) |
| REF-03 | Finient Capital Mulund office details (borrow) | 47 | Contact | 1 | P2 | Not started · PENDING CLIENT INPUT (confirm current office address) | — |

## 27. Client inputs listed in the brief (p.43–45)

All tracked in detail in `pending-data.md`. Summary IDs:

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| IN-01 | Commercial decisions (8 items) | 44 | Many | 1 | P0 | PENDING CLIENT INPUT | — |
| IN-02 | Numbers & proof (4 groups) | 44 | Many | 1 | P0 | PENDING CLIENT INPUT | — |
| IN-03 | People (4 items) | 44 | Team | 1 | P0 | PENDING CLIENT INPUT | — |
| IN-04 | Brand, legal & contact (5 items) | 44 | Global | 1 | P0 | PENDING CLIENT INPUT | — |
| IN-05 | Lead magnets & tools (4 items) | 45 | Tools, MIS | 1–2 | P0 | PENDING CLIENT INPUT | — |
| IN-06 | US desk (4 items) | 45 | US page | 1 | P0 | PENDING CLIENT INPUT | — |

## 28. Phasing (p.45)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| PH-01 | Phase 1 Launch (weeks 1–6): Home, six service pages, Industries, About, Team, Contact, Lending Partners, legal pages; lead form, WhatsApp, booking, CRM; EMI, home loan, business loan, working capital calculators; interactive sample MIS, before/after slider, Excel sample pack; analytics and SEO basics | 45 | Release 1.0 | 1 | P0 | Not started | All Phase-1 rows Verified |
| PH-02 | Phase 2 Grow (weeks 7–12): Health Check + PDF, compliance calendar + reminders, case studies, Insights, projection playground, work samples gallery, walkthrough video, "Send us your numbers", Google Ads landing pages, document upload, monthly digest | 45 | Release 2.0 | 2 | P1 | Not started | All Phase-2 rows Verified |
| PH-03 | Phase 3 Deepen (months 4–6): client login, AI site assistant, e-sign & online payment, regional-language loan pages | 45 | Release 3.0 | 3 | P1 | Not started | All Phase-3 rows Verified |

## 29. Non-functional (from approved project brief + brief standards)

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| NFR-01 | Accessibility: WCAG 2.2 AA target — labelled inputs, focus states, keyboard-usable sliders/tabs/menus, alt text, colour not sole signal | 33 (alt text), approved brief | All | 1 | P0 | In progress · visible focus outline and reduced-motion rule in `globals.css` (T1); T4 components keyboard-tested (tabs: arrows/Home/End, roving tabindex; accordion: Enter/Space); axe check in CI from T13 | axe-core automated check in CI: 0 serious issues |
| NFR-02 | No secrets in Git; env vars in Vercel only; `.env*` ignored | Approved brief | Repo | 1 | P0 | In progress · `.env*` ignored, `.env.example` has names only (T1) · GitHub secret scanning still to be enabled | `.gitignore` check; secret scanning enabled on GitHub |
| NFR-03 | Feature branches + PRs; preview deploy per PR; `main` protected | Approved brief | Workflow | 1 | P0 | In progress · PR template added (T1) · branch protection on `main` still to be enabled in GitHub settings | Branch protection on |
| NFR-04 | CI on every PR: typecheck, lint, unit tests, build | Approved brief | GitHub Actions | 1 | P0 | Built (T1) · `.github/workflows/ci.yml` (lint, typecheck, tests, copy check, build); all steps pass locally · first GitHub run pending | Red CI blocks merge |
| NFR-05 | Never invent logos, testimonials, figures, achievements, certifications or credentials | Approved brief, p.24 | Content | 1 | P0 | In progress · `PendingMark` / `FieldValue` placeholder components (T3–T4) mark every pending value rendered so far; re-checked page by page as pages are built | Placeholder component visibly marks every pending value |

## 30. Additional project requirements (added by the developer; not in the client brief)

These rows protect the build and launch. They are tracked separately so the 246 client-brief requirements above stay exactly as recorded at v1.0.

| ID | Requirement | Src | Affects | Ph | Pri | Status | Acceptance |
|---|---|---|---|---|---|---|---|
| NFR-06 | Unfinished site kept out of search results until launch (`robots: noindex, nofollow`); switched to indexable only at go-live | Project requirement (launch safety); relates to p.45 phasing and SEO-07 | Root `layout.tsx` metadata, `robots.ts`, launch checklist (T14) | 1 | P0 | Built (T1) · `robots: noindex, nofollow` in root layout, confirmed in built HTML · flipped in T14 | Page source shows `<meta name="robots" content="noindex, nofollow">` on every preview; flipped in T14 and re-checked on production |
