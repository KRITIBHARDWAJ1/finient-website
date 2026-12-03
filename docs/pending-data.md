# Pending client inputs — Finient Growth Advisory website

Everything we need from Finient to finish the site. The layout can be built without these. Until each value arrives it shows as a clearly marked placeholder, stored in the typed content files under `src/content/` and updated in code when the value arrives. **No value will be invented.**

> *Updated 2026-11-23 (no-CMS architecture):* D11 reworded, D12 added, E9 updated, section I added. The site has no CMS (`technical-decisions.md` TD-01).
>
> *Updated 2026-11-24 (PDF compliance audit, `docs/pdf-compliance-audit.md`):* added A16 and B12–B15, five bracketed values in the brief that had no item. D11 updated: the client has confirmed the code-based, no-CMS approach; written confirmation is still to be filed. Total items: 90.
>
> *Updated 2026-11-27 (client Addenda 2 and 3, 26 Nov 2026, in `docs/`):* added B16 (as-of date for homepage figures) and C9 (Niket Gandhi). Total items: 92. **Received in the addenda:** LLPIN ADD-8940 and registered office (D4; GSTIN still to follow); partner Kashyap Joshi and all partner bios and one-liners (C1, C2); associate names Sagar Kapadia and Ankita Gandhi (C3, C4; years still pending); CFO and compliance pricing (A1); CFO lock-in (A4); **loan fees: none to appear anywhere on the site** (replaces A3 / LEG-10); homepage figures 14+, ₹750 Cr+, 500+, 100%, 25+ (B1–B6 superseded for the homepage; "[30]+" stays pending under B4); demo company "Demo Manufacturing Co." and part of its data (F1, F2); the FAQ set (Addendum 3). **Testimonials:** drafts exist (`docs/Testimonials.docx`), but nothing may be shown until Finient confirms each client's written approval (B9). Item rows are updated when each section's page is built.
>
> *Reconciled 2026-11-27 (requirements reconciliation before T5):* every row the addenda answer or supersede now has its status and a dated note: A1–A4, A6, A11–A13, B1–B6, B11–B15, C1–C5, D4, D6, F1, F2. No IDs added or removed. **Still blocking a launch build** (they render on the homepage or in the shared header and footer): D6, A11, B4, B16, A8, D4, D7.

**Priority:** 🔴 blocks Phase 1 launch · 🟠 needed during Phase 1 build (weeks 1–6) · 🟡 Phase 2 · ⚪ Phase 3 / optional
**Owner** column: who at Finient should supply it (to be confirmed).
**Status:** Requested / Partly received / Received / Approved. *Received* also covers an item a client addendum has superseded (the note says which). All rows below were *Requested* on 2026-11-23 (once the list is sent to the client).

---

## A. Commercial decisions — settle first (p.44). These block the most copy

| # | Item | Where it's used | Req IDs | Pri | Status |
|---|---|---|---|---|---|
| A1 | Publish fees or not? If yes: CFO tier prices (Essential / Growth / Strategic) and compliance plan prices *Reconciled 2026-11-27:* Addendum 2 §5: CFO Essential from ₹50,000 a month, Growth from ₹1,00,000 a month, Strategic quoted after a free health check; compliance plans from ₹10,000 a month; all plus GST. Shown in the homepage FAQ. | CFO tiers, Compliance fees, Home FAQ Q2 | CFO-06, CMP-05, HOME-17 | 🔴 | Received |
| A2 | CFO tier turnover bands: confirm ₹[25] Cr / ₹[25–100] Cr / ₹[100] Cr+ *Reconciled 2026-11-27:* Addendum 3 Q10 gives "up to about ₹25 crore" (₹50,000) and "₹25–100 crore" (₹1,00,000); larger businesses are quoted. Confirm these as the CFO table's bands (T5). *T5 (2026-12-02):* the CFO page shows Addendum 3's wording ("Up to about ₹25 Cr", "₹25–100 Cr", "Larger businesses, or raising capital") rather than the brief's bracketed figures. Confirm or correct. | CFO tiers | CFO-06 | 🔴 | Partly received |
| A3 | Loan fee policy, checked against each lender agreement (business loans success fee [X%]? home loans/LAP "lender pays us"?) *Reconciled 2026-11-27:* decided by Addendum 2 §5: loan fees, charges and commissions appear nowhere on the site; the fee questions and sentences are deleted. | Home FAQ Q3, Capital FAQ Q4, loan disclosure, footer | LEG-10, CAP-08, CAP-09, HOME-17 | 🔴 | Received |
| A4 | CFO lock-in and notice period (draft: 3-month minimum, then 30 days' notice) *Reconciled 2026-11-27:* Addendum 2 §5: three-month minimum, then month to month with 30 days' notice. | CFO FAQ Q4 | CFO-08 | 🔴 | Received |
| A5 | US seat prices (Associate / Senior / Manager, $/month), minimum term, volume threshold [100+], per-return pricing (if any) *T5 (2026-12-02):* the US page shows "$[X]/month" for all three seats, "[100+]" and the contract-term FAQ as pending; per-return pricing is left out. | US seat pricing, US FAQ Q5 | US-06, US-10 | 🔴 | Requested |
| A6 | Investor introductions — pick one: "Where there is a clear fit, we make introductions" OR "We don't introduce investors; we make you ready for the ones you meet." *Reconciled 2026-11-27:* Addendum 3 Q39 still brackets both options. *T5 (2026-12-02):* Fundraising FAQ Q39 is hidden on the page until this is chosen. | Fundraising FAQ Q1 | FUN-03 | 🔴 | Requested |
| A7 | NRI / US-founder block on the US page — yes or no (default: no) | US page | US-12 | 🟠 | Requested |
| A8 | Cities served in person (draft: Mumbai, Thane, Navi Mumbai, Pune) | Home FAQ Q6, city pages | HOME-17, SEO-06 | 🟠 | Requested |
| A9 | Domain for the new site; what happens to finientcapital.com (retire + 301 redirect?) and list of its current URLs | DNS, redirects | TECH-10 | 🔴 | Requested |
| A10 | Final tagline (brief recommends "From books to bank to board.") | Hero, meta | GEN-10 | 🟠 | Requested |
| A11 | Process numbers: proposal in [2] working days · onboarding in [2] weeks · first MIS by [date] · MIS by the [10th] · month-end close by day [7] · WhatsApp reminder [7] days ahead · eligibility review in [3] working days · [3–5] lenders approached · "under ₹[3] Cr" threshold *Reconciled 2026-11-27:* Addendum 3 keeps these bracketed (Q5 [2] days and [2] weeks, Q9 [10th], Q33 [7] days). *T5 (2026-12-02):* pending on the CFO, Capital Advisory, Compliance and IPO pages: [3] Cr, [10th], [7], [2] weeks, [3] working days, [3–5] lenders. | Home, CFO, Capital, Compliance | HOME-08/10/11, CFO-03/05, CAP-05, CMP-04 | 🔴 | Requested |
| A12 | Loan timelines (draft: renewals 3–6 weeks; new term loans 4–10 weeks) *Reconciled 2026-11-27:* Addendum 3 Q19 still brackets [3–6] and [4–10] weeks. | Capital FAQ Q3 | CAP-09 | 🟠 | Requested |
| A13 | IPO page numbers: turnover ₹[25–250] Cr; assessment [2–4] weeks; clean-up [3–9] months; [12–24] months to filing *Reconciled 2026-11-27:* Addendum 3 Q35 still brackets [12–24] months. *T5 (2026-12-02):* pending on the IPO page: ₹[25–250] Cr, [2–4] weeks, [3–9] months, [12–24] months. | IPO page | IPO-02/03/06 | 🟠 | Requested |
| A14 | Fundraising: model + data room in [3–5] weeks *T5 (2026-12-02):* superseded: Addendum 3's Fundraising group (Q38–Q41) replaces the brief's FAQ, and no longer has the "[3–5] weeks" question. | Fundraising FAQ | FUN-04 | 🟠 | Received |
| A15 | Calculator defaults: business loan rate [10.5]%, home loan rate [8.5]%, CC rate [10]%, home loan retirement age cap [60 or 65] *Tools pass 2026-12-02 (TD-31):* the four defaults render as pending markers on the tools; the age cap can be switched 60/65. A launch build fails until confirmed. | Tools | CALC-02/06/08 | 🔴 | Requested |
| A16 | Number of lenders compared for home loans and LAP: "We compare offers from **[X]** lenders" (p.14). *Added 2026-11-24 (PDF audit).* *T5 (2026-12-02):* pending in the Capital Advisory "For home loans and LAP" tab. | Capital Advisory, home loans & LAP tab | CAP-07 | 🟠 | Requested |
| A17 | Industries list. Addendum 2 and Addendum 3 Q2 name "manufacturing, services, logistics, education and the performing arts"; the brief (p.8, p.21–22) also lists Trading and distribution, Life sciences, Real estate and infrastructure, Technology and startups. Confirm: (a) whether those four stay; (b) that "services" means "Professional services and agencies"; (c) sector text ("what we watch", "typical work") for performing arts if it should appear. The homepage shows Addendum 2's five sectors in its wording (Manufacturing, Services, Logistics, Education, Performing arts); the brief's eight-row table is kept unchanged for the Industries page. *Added 2026-11-27; homepage wording corrected 2026-11-27 (Session 10).* *T6/T8 (2026-12-02):* the Industries page shows the brief's eight-sector table, unchanged, under Addendum 2's line; the homepage keeps the five sectors. | Homepage industry chips, Industries page | HOME-15, IND-01 | 🟠 | Requested |

## B. Numbers and proof (p.44) — every number needs a source and an "as of" date

| # | Item | Source of truth (per brief) | Req IDs | Pri | Status |
|---|---|---|---|---|---|
| B1 | Since-year (2014 to confirm) *Reconciled 2026-11-27:* superseded by Addendum 2 §2: "14+ years arranging business and home loans"; lending practice since 2012; Finient Capital set up 2014. | Finient Capital records | HOME-04, PRF-01 | 🔴 | Received |
| B2 | Businesses served [X] *Reconciled 2026-11-27:* no longer on the homepage (Addendum 2 §2 replaced the counter). Needed only if the CFO page shows it (T5). | Client master list | HOME-04 | 🔴 | Requested |
| B3 | ₹ Cr of loans arranged [₹X Cr] *Reconciled 2026-11-27:* Addendum 2 §2: ₹750 Cr+ in loans disbursed; 500+ loans arranged. | Sanction letters / payout statements | HOME-04, CAP | 🔴 | Received |
| B4 | Lending partners count [25+] *Reconciled 2026-11-27:* Addendum 2 §2 still brackets "[30]+"; §4 lists 30 lenders for Finient to confirm. The count must equal the names on the Lending Partners page (one value in `stats.ts`). | Active DSA / tie-up agreements | HOME-02/04, CAP-01 | 🔴 | Requested |
| B5 | Filings handled last FY [X]; filings a year *Reconciled 2026-11-27:* no longer on the homepage (Addendum 2 §2: "100% filings on time"). The Compliance page count is still needed (T5). | Compliance tracker | HOME-04, PRF-01 | 🔴 | Requested |
| B6 | On-time filing rate [X%] *Reconciled 2026-11-27:* Addendum 2 §2: 100%. The Compliance page line "Every return we filed in [FY 2025-26] went in by its due date." still brackets the year. *T5 (2026-12-02):* the year in "Every return we filed in [FY 2025-26] went in by its due date." is pending on the Compliance page. | Compliance tracker | PRF-01 | 🟠 | Partly received |
| B7 | US returns prepared last season [X] *T5 (2026-12-02):* pending in the US page trust strip. | Tax software reports | US-03 | 🔴 | Requested |
| B8 | Three case studies with numbers + written permission | Client records | HOME-12, CO-04/05 | 🟡 (homepage band hidden until then) | Requested |
| B9 | Three named testimonials (≤ 40 words) with photos + written consent. Until written client-approved testimonials are supplied, the three grey placeholder blocks stay visible in every build, including production (Addendum 2 §6, TD-23 exception); no sample quotes, names or ratings. *Updated 2026-11-27.* | Clients | HOME-13, PRF-02 | 🟠 | Requested |
| B10 | Client logo permissions (written) | Clients | HOME-05, PRF-05 | 🟠 | Requested |
| B11 | Lender list (every lender's name) + logo permission per lender agreement *Reconciled 2026-11-27:* Addendum 2 §4: 30 names in four groups, H1, intro and disclaimer; Finient confirms the final list before launch. No logos until each lender's written permission; grievance URLs to follow. *T6/T8 (2026-12-02):* /lending-partners shows Addendum 2's 30 names (names only, no logos); a launch build fails until Finient confirms the final list. | Lender agreements | CO-03, HOME-05 | 🔴 (Lending Partners page is a launch page) | Partly received |
| B12 | About story closing line: "**[Add one line on the partners' combined years of experience and number of businesses served.]**" (p.22). *Added 2026-11-24 (PDF audit).* *Reconciled 2026-11-27:* superseded: Addendum 2 replaces the About story. | Not stated in brief | ABT-01 | 🟠 | Received |
| B13 | About milestone: "**[Year]** CFO practice begins serving SMEs" (p.22). *Added 2026-11-24 (PDF audit).* *Reconciled 2026-11-27:* superseded: Addendum 2 replaces the milestones. | Not stated in brief | ABT-02 | 🟠 | Received |
| B14 | About milestone: "**[2026]** Finient Growth Advisory LLP formed": confirm the year (p.22). The "[2014]" milestone is B1. *Added 2026-11-24 (PDF audit).* *Reconciled 2026-11-27:* Addendum 2: LLP incorporated 5 November 2026. | Not stated in brief | ABT-02 | 🟠 | Received |
| B15 | Review count at which the Google rating widget appears: "once there are **[20+]** reviews" (p.25). *Added 2026-11-24 (PDF audit).* *Reconciled 2026-11-27:* Addendum 2 §6: 20+ real reviews. | Not stated in brief | PRF-04, FEAT-06 | 🟡 | Received |
| B16 | As-of date for the homepage trust-strip figures: "Figures as of **[31 October 2026]**" (Addendum 2 §2). *Added 2026-11-27.* | Not stated | HOME-04, GEN-20 | 🔴 | Requested |

## C. People (p.44)

| # | Item | Req IDs | Pri | Status |
|---|---|---|---|---|
| C1 | Partner 2: full name, role confirmation, bio (incl. prior banking/NBFC experience), photo, LinkedIn. Until the photo arrives, monogram initials are used, acceptable at launch (decision 2026-11-27, TD-23); no stock photo. *Reconciled 2026-11-27:* Addendum 2 §3: Kashyap Joshi, role line, bio, tags and one-liner received. Photo and LinkedIn pending. | TEAM-02, HOME-16 | 🔴 | Partly received |
| C2 | Bhavik Doshi: years of experience [X]; include PortWhizz line yes/no; photo; LinkedIn. Until the photo arrives, monogram initials are used, acceptable at launch (decision 2026-11-27, TD-23); no stock photo. *Reconciled 2026-11-27:* Addendum 2 §3: 14+ years; PortWhizz line included; role line, tags and one-liner received. Photo and LinkedIn pending. | TEAM-02 | 🔴 | Partly received |
| C3 | CA Ankita Doshi: area, years, bio details, tags, photo, LinkedIn *Reconciled 2026-11-27:* Addendum 2 §3: the associate is CA Ankita Gandhi; area, bio and tags received. Years ("[X]+"), photo and LinkedIn pending. | TEAM-03 | 🔴 | Partly received |
| C4 | CA Sagar: surname, area, two-sentence bio, tags, photo, LinkedIn *Reconciled 2026-11-27:* Addendum 2 §3: CA Sagar Kapadia; area, bio and tags received. Years ("[X]+"), photo and LinkedIn pending. | TEAM-03 | 🔴 | Partly received |
| C5 | Wider team size [X] people *Reconciled 2026-11-27:* Addendum 2 states "a team of 25+ finance professionals". Confirm the wording for the Team page line (T6). *T6/T8 (2026-12-02):* the Team page shows "[X] people across accounting, compliance, credit and US tax." as pending. | TEAM-04 | 🟠 | Partly received |
| C6 | All photos with the same background and crop | BRD-06 | 🔴 | Requested |
| C7 | **ICAI confirmation** (Ethical Standards Board or ethics advisor) on associate profiles and any partner holding a Certificate of Practice *T6/T8 (2026-12-02):* associate profiles show on preview builds so the client can review them; a launch build leaves them out until this is confirmed. | LEG-12 | 🔴 go-live blocker | Requested |
| C8 | Careers page: content, or OK to publish a simple "Send your CV to …" page | CO-01 | 🟠 | Requested |
| C9 | Niket Gandhi (associate, Addendum 2 §3): years of experience "**[X]**+", photo, LinkedIn. *Added 2026-11-27.* | TEAM-03 | 🟠 | Requested |

## D. Brand, legal and contact (p.44)

| # | Item | Req IDs | Pri | Status |
|---|---|---|---|---|
| D1 | **Logo as SVG** (horizontal, stacked, mark), or at least PNGs with **transparent** backgrounds. All 8 PNGs we received are on solid white or navy, so they show a white box on the cream (#F7F5F0) background | BRD-04 | 🔴 | Requested |
| D2 | Brand font names and files (licence for web use). The zip contains no font files and no font names | BRD-03 | 🔴 | Requested |
| D3 | Colour codes: **Received**. Navy #13212C, Gold #B8892E, Cream #F7F5F0 (matches the logo files exactly) | BRD-02 | — | Received |
| D4 | LLPIN, GSTIN, registered office address *Reconciled 2026-11-27:* Addendum 2 §1: LLPIN ADD-8940 and registered office received. GSTIN "[to follow]". | LEG-01/02 | 🔴 | Partly received |
| D5 | Office photos *T6/T8 (2026-12-02):* the About page shows no office photos until these arrive. | ABT-04 | 🟡 | Requested |
| D6 | Phone, email, WhatsApp Business number, office hours, map link; confirm Mulund office details *Reconciled 2026-11-27:* Addendum 2 §1: office is the registered office; map pin text "Marathon Millennium, L.B.S. Road, Mulund (West), Mumbai 400080". Phone, WhatsApp and email "[to follow]"; hours still bracketed; map link to come with the Google Business Profile (E5). *T6/T8 (2026-12-02):* the Contact page shows phone, WhatsApp, email, hours and map as pending; the address is confirmed. | NAV-06, LEAD-02, CO-02 | 🔴 | Partly received |
| D7 | Social profile URLs (LinkedIn + others) | NAV-06 | 🟠 | Requested |
| D8 | Legal review of footer text, privacy notice, terms, disclaimer (by Finient's legal advisor) *T6/T8 (2026-12-02):* the consent line on the enquiry form links to the Privacy notice once that page is published. | LEG-01/03/05/14 | 🔴 go-live blocker | Requested |
| D9 | Grievance officer name, email, phone, response time | LEG-03 | 🔴 | Requested |
| D10 | Will marketing pixels be used (Meta, LinkedIn, Google Ads)? Decides whether a cookie banner is needed | LEG-04 | 🟠 | Requested |
| D11 | Written approval of the **code-based Next.js architecture with no CMS** (the brief on p.39 says WordPress/Webflow), to file in the repo. *History: Next.js + Sanity was agreed in discussions; no written confirmation was received. On 2026-11-23 the architecture changed to no CMS, so the written confirmation must cover the no-CMS architecture. **2026-11-24: the client has confirmed the decision to build the website from scratch in code with no CMS (recorded as reported by the developer). No written confirmation is on file yet**, so this item stays open until it is filed. This does not cover D12.* | TECH-02 | 🔴 | Requested |
| D12 | Written acceptance that, because there is no CMS, the client's team will **not** edit the site directly, departing from three brief requirements: TECH-01 (p.39, staff edit text, case studies, articles and compliance dates), CALC-15 (p.28, compliance due dates editable by the team) and MIS-14 (p.32, sample MIS data editable by the team). Content changes are made in code on request (TD-16), with three months of complimentary content handling from the production go-live date, on terms still to be agreed (section I) | TECH-01, CALC-15, MIS-14 | 🔴 | Requested |

## E. Accounts and tools (p.36–39, 45)

| # | Item | Req IDs | Pri | Status |
|---|---|---|---|---|
| E1 | CRM choice: Zoho CRM or HubSpot (free tier), plus admin access or API key handed over securely (never by email/chat) *T6/T8 (2026-12-02):* the enquiry form validates but sends and stores nothing until a CRM is chosen; it says so to visitors, and a launch build fails on /contact until delivery is connected. | LEAD-07/08/09 | 🔴 | Requested |
| E2 | Booking tool: Calendly, Zoho Bookings or Cal.com, with one event per service (20-min) | LEAD-03 | 🔴 | Requested |
| E3 | Routing names and emails: Partner 2 (loans), the compliance associate, the US desk lead *T6/T8 (2026-12-02):* needed to route enquiries by service (LEAD-07) once the CRM is connected. | LEAD-07 | 🔴 | Requested |
| E4 | Google accounts: GA4 property, Tag Manager container, Search Console; Microsoft Clarity project | TECH-05/06 | 🔴 | Requested |
| E5 | Google Business Profile access (Mumbai office) | SEO-05 | 🟠 | Requested |
| E6 | Email-sending domain (for auto-replies and gated downloads), e.g. a Google Workspace/Zoho Mail address and DNS access for SPF/DKIM | LEAD-08, DL-01 | 🔴 | Requested |
| E7 | WhatsApp Business API provider (Interakt / WATI / AiSensy) for automated WhatsApp acknowledgements. Without it, the 1-minute WhatsApp auto-reply isn't possible; email auto-reply still works | LEAD-08, FEAT-02 | 🟠 | Requested |
| E8 | Email digest tool: Zoho Campaigns or Mailchimp *T6/T8 (2026-12-02):* the brief's optional monthly-digest tick is left off the enquiry form until a digest exists. | FEAT-04 | 🟡 | Requested |
| E9 | Owner of the Vercel team and the GitHub repository (should be a Finient-owned account, with the developer as a member). With no CMS, all content lives in the repository, so also agree what access the client receives when the complimentary handling period ends. *(Updated 2026-11-23: Sanity project removed.)* | NFR-02 | 🔴 | Requested |

## F. Lead magnets, showcase and tools (p.45)

| # | Item | Req IDs | Pri | Status |
|---|---|---|---|---|
| F1 | Fictional demo company name, checked on the MCA portal *Reconciled 2026-11-27:* Addendum 2 §7: "Demo Manufacturing Co."; confirm the MCA portal check. *Tools pass 2026-12-02 (TD-31):* a drafted logistics company is shown as "[Demo Logistics Co.]" pending a name from Finient. | MIS-03 | 🔴 | Partly received |
| F2 | 12-month MIS dataset for Manufacturing and Logistics (fields on p.32) + "What this tells you" note text for each chart and month. We can draft a dataset for Finient to correct. **Finient must approve every number and note** *Reconciled 2026-11-27:* Addendum 2 §7: FY 2025-26 summary for Demo Manufacturing Co. (sales, margins, cost structure, customer concentration, loans and cash, wastage, issues log). Still needed: the 12-month dataset, chart notes and the term loan figure "₹[180] lakh". *Tools pass 2026-12-02 (TD-31):* a 12-month draft for Manufacturing (totals match Addendum 2 §7 exactly) and Logistics, plus chart notes drafted from the numbers, is live on /sample-mis as a marked draft. Finient to correct every number and note; launch build fails until approved. | MIS-14, MIS-09 | 🔴 | Partly received |
| F3 | Confirm launch industries (Manufacturing + Logistics) | MIS-17 | 🟠 | Requested |
| F4 | Excel MIS pack (working formulas) + PDF version *Tools pass 2026-12-02 (TD-31):* the gated form exists (preview, nothing sent); the files are still needed. | MIS-21, HOME-11 | 🔴 | Requested |
| F5 | Before/After images: raw Tally P&L/TB export and Finient one-page MIS, same demo company & month, high-res *Tools pass 2026-12-02 (TD-31):* the before/after slider is rendered from the sample data meanwhile; images optional. | MIS-20 | 🟠 | Requested |
| F6 | Checklists: loan documents (business, home), SME IPO readiness, data room, month-end close | DL-01, IPO-01, FUN-01 | 🟠/🟡 | Requested |
| F7 | Compliance calendar due-dates sheet + named owner who keeps it updated *Tools pass 2026-12-02 (TD-31):* /tools/compliance-calendar shows no dates until this sheet arrives; launch build fails while pending. | CALC-15 | 🟡 | Requested |
| F8 | Projection playground slider defaults; confirm tax rate [25.17]% and depreciation life [10] years | MIS-22, MIS-23 | 🟡 | Requested |
| F9 | Work samples (10 deliverables), each on the demo company: thumbnails, 2–3 preview pages, full sample file | MIS-25 | 🟡 | Requested |
| F10 | 90-second walkthrough video (Bhavik), captions burned in | MIS-26 | 🟡 | Requested |
| F11 | "Send us your numbers" limits: [3] working days, [10]/month, delete after [30] days | MIS-27 | 🟡 | Requested |
| F12 | Do Growth/Strategic clients actually get Power BI dashboards? (decides the optional Power BI tab). Also confirm the /sample-mis sub-head line "[Clients receive it as an Excel pack, with a review call with a partner.]" | MIS-19, MIS-04, MIS-05 | 🟠 | Requested |
| F13 | Insights articles: two a month from Phase 2 (who writes, who approves) | SEO-08 | 🟡 | Requested |

## G. US desk (p.45)

| # | Item | Req IDs | Pri | Status |
|---|---|---|---|---|
| G1 | PTIN status for each preparer; reviewer credentials (CPA/EA, if any) *T5 (2026-12-02):* the brief's trust-strip line "Preparers hold active PTINs" is shown as pending on the US page until PTIN status is confirmed. | US-03 | 🔴 | Requested |
| G2 | Written Information Security Plan (WISP) document *T5 (2026-12-02):* the WISP line is shown as pending on the US page until the document exists. | US-09 | 🔴 | Requested |
| G3 | Section 7216 consent template for client firms *T5 (2026-12-02):* "We provide a consent template…" (security block) and "Our template covers it." (FAQ) are pending on the US page until the template exists. | US-09 | 🔴 | Requested |
| G4 | Forms the team prepares today (confirm 1041, 706, 990, 990-EZ) and software actually used (tax + workflow tools) *T5 (2026-12-02):* trusts (1041, 706), non-profits (990, 990-EZ) and both software lists are pending on the US page. | US-05, US-08 | 🔴 | Requested |
| G5 | Hours of overlap with US Eastern time; turnaround [24–48] hours *T5 (2026-12-02):* overlap hours (trust strip, FAQ) and [24–48] hours (how it works) are pending on the US page. | US-03, US-07, US-10 | 🔴 | Requested |
| G6 | SOC 2 / ISO 27001: obtained or not (line hidden unless obtained) | US-09 | 🟠 | Requested |

## H. Phase 3 (not needed now, listed so nothing is dropped)

| # | Item | Req IDs | Pri |
|---|---|---|---|
| H1 | Client-portal platform choice (Zoho, TaxDome or Power BI workspace) | FEAT-07 | ⚪ |
| H2 | AI assistant tool choice (Tidio, Intercom Fin or custom) | FEAT-08 | ⚪ |
| H3 | Zoho Sign / Razorpay accounts; fixed-fee packages to sell online | FEAT-09 | ⚪ |
| H4 | Languages (Hindi / Marathi / Gujarati) and professional translations | FEAT-10 | ⚪ |

## I. Content handling (no CMS) — added 2026-11-23

The site has no CMS, so content changes are made in code on the client's request (`technical-decisions.md` TD-16). The developer has made an independent commitment to three months of complimentary content handling from the production go-live date. **None of the terms below is agreed in writing yet.** Draft scope: `development-roadmap.md` §5.

| # | Item | Req IDs | Pri | Status |
|---|---|---|---|---|
| I1 | Client's named content approver(s): who requests and signs off each content change | TECH-01, D12 | 🔴 | Requested |
| I2 | Request channel for content changes | TECH-01 | 🔴 | Requested |
| I3 | Client-side owner who reports compliance deadline extensions as soon as they are announced (links to F7) | CALC-15 | 🟡 | Requested |
| I4 | Arrangement after the three-month complimentary period (paid arrangement, per request, or handover) | TECH-01, SEO-08 | 🔴 | Requested |
| I5 | Production go-live date, which starts the three-month period (recorded at T14) | PH-01 | 🟠 | Requested |
| I6 | Response and turnaround times: standard changes, and a faster turnaround for compliance deadline extensions | TECH-01, CALC-15 | 🔴 | Requested |
| I7 | Scope of "routine content updates": what is included and excluded (draft in roadmap §5) | TECH-01 | 🔴 | Requested |
