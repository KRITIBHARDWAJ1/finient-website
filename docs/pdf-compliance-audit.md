# PDF compliance audit — Finient Growth Advisory website

**Date:** 2026-11-24 · **Source of truth:** `docs/content-brief.pdf` (47 pages, 17 Nov 2026)
**Compared against:** `docs/requirements-checklist.md`, `sitemap.md`, `development-roadmap.md`, `pending-data.md`, `technical-decisions.md`; all of `src/content/`; all components and pages on `main` + T4 (`b0d5b64`).
**Scope:** audit only. No website content was changed.

## How to read this

- **MATCH**: implemented as the brief asks, or correctly modelled and waiting only for client data.
- **MISSING**: not implemented yet. *Scheduled* means a roadmap task covers it. *Unplanned* means nothing covers it yet.
- **DEVIATION**: implemented differently from the brief.
- **CLIENT CONFIRMATION REQUIRED**: cannot be closed without a client decision or data.
- **Client req / Tech decision**: whether the point comes from the brief itself, or from a later project decision (TD-xx).

**Limits of this audit**
1. **Three diagram pages could not be visually verified: p.4 (sitemap), p.31 (sample-MIS wireframe) and p.38 (lead flow).** They are images, and no PDF renderer is installed on the development machine. Each is marked "— (unverified)" below and counted separately in the totals. Items that depend on them are checked against the surrounding text only. See "Diagram verification" below.
2. **The ₹ sign does not exist in the PDF's text layer** (0 occurrences in 47 pages). Wherever the brief shows "[X Cr]" or "Cr of loans", a ₹ may appear in the visual PDF.
3. **Item separators.** "·" is assumed for the brief's list separator (e.g. the homepage eyebrow); the character does not survive text extraction.

---

## A. Global rules, positioning, voice (p.1–3)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 1 | Entity | "Finient Growth Advisory LLP". Not a CA firm | `LEGAL_NAME` in brand.ts; footer disclaimer; copy check blocks "Chartered Accountants" except the approved disclaimer | — | — | No | MATCH |
| 1 | Six services | CFO, Capital Advisory, Compliance, SME IPO & DD, Equity Fundraising, US Taxation | `src/content/services/` (6, brief order); nav + footer | — | — | No | MATCH |
| 1 | Not offered | No audit/attestation, MFs, FDs, insurance | Not present in any content | GEN-03 acceptance names an automated "banned-terms" lint; the copy check has no rule for these offerings | Add a GEN-03 rule that flags offering language (e.g. "we provide statutory audit", "mutual funds") while allowing the required negations ("We don't provide…") | No | MISSING (unplanned) |
| 1 | Retail loans | Home loans, BT with top-up, LAP only | Capital card ticks "Home loans and LAP" | Capital page content not built | Enforce in T5 content and the lead-form chips (T8) | No | MATCH (so far) |
| 1, 23 | People | Partners Bhavik Doshi (CA) + [Partner 2]; associates CA Ankita Doshi, CA Sagar [surname], **full profiles** | team.ts; associates `associateProfiles: "hidden"` | The brief says full associate profiles; the project hides them until ICAI confirmation (approved decision, LEG-12) | Show only after C7 written confirmation | **Yes (C7)** | CLIENT CONFIRMATION REQUIRED |
| 1, 24 | Proof | Hard numbers, client logos (written permission), named testimonials, anonymised case studies | stats.ts (7, pending B1–B7). No lender, testimonial or case-study content model | Logos, testimonials and case studies not modelled | Finish T2 stage 5 (lenders, testimonials, case studies) | Data: B8–B11 | MISSING (approved T2 plan, not built) |
| 1 | Brand | "Coin Stack" F logo; colours and fonts per the logo file | 8 supplied PNGs used unchanged; navy/gold/cream tokens (pixel-verified); Geist font temporary | Fonts unknown; no SVG/transparent logo | Await D1 (SVG) and D2 (fonts) | **Yes (D1, D2)** | CLIENT CONFIRMATION REQUIRED |
| 2 | Audience / conventions | Indian English, lakh/crore, "FY 2026-27"; phone-first | inr.ts (tested); shell and T4 components verified at 360/390 | Pages not built yet | Apply per page | No | MATCH |
| 2 | Positioning statement | Internal, not for the site | Not in content | — | — | No | MATCH |
| 2 | Tagline | 4 options; option 1 recommended | `site.tagline` pending A10; homepage H1 uses the brief's own H1 copy | — | Await A10 | **Yes (A10)** | CLIENT CONFIRMATION REQUIRED |
| 2 | One-line description | Meta, LinkedIn, GBP | Default meta description (verbatim) | — | — | No | MATCH |
| 2–3 | Three message pillars | Every page supports one | Pillar column in sitemap.md | Applied page by page from T5 | Check per page | No | MATCH (planning) |
| 3 | Voice rules / banned words | 16 banned words; no "best/leading/No. 1/lowest rate/guaranteed approval"; no loan promises | Copy check: 28 rules, runs in CI | — | — | No | MATCH |

## B. Navigation and sitemap (p.3–4)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 3–4 | Six page groups (diagram) | Sitemap diagram p.4 | sitemap.md (reconstructed from text) | **Diagram not viewable**; group structure unverified (the surrounding text on p.3–4 matches sitemap.md) | Render p.4 (install poppler, or share an image) and re-check NAV-01 | No | — (unverified; text matches) |
| 4 | Desktop header | Logo · Services (mega-menu) · US Taxation · Tools · Insights · About (About, Team, Results, Careers) · phone · Talk to a partner | Same order, but **Insights and Results hidden** until Phase 2 (`LIVE_PHASE`) | Brief header lists Insights/Results; the brief's phasing (p.45) puts both in Phase 2. Project chose to hide them so there are no dead links | Keep hidden, or show at launch with a holding page | **Yes** | DEVIATION (tech decision) |
| 4 | Mega-menu | Five India services **and Industries, one line each** | Services have one-liners; Industries has none | Brief gives no line for Industries | Client supplies a line, or approve using the Industries sub-head (p.21) | **Yes** | CLIENT CONFIRMATION REQUIRED |
| 4 | Phone number in header | Shown | Pending placeholder (D6) | — | Await D6 | Data: D6 | MATCH (pending) |
| 4 | Mobile header + sticky bottom bar | Logo, WhatsApp icon, call icon, menu; bar with WhatsApp + Talk to a partner | Implemented (T3); icons are pending placeholders | — | Await D6 | Data: D6 | MATCH (pending) |
| 4 | Footer | 4 columns incl. Contact (address, phone, email, hours, map), social, legal block | Implemented; contact and social pending; Company column contents chosen by the project | Brief does not list the Company column | — | No | MATCH |
| 4 | URLs | Short, lowercase, as in page headings | All routes follow the brief's headings | Legal page URLs (`/privacy` etc.) are a project proposal; the brief gives none | — | No | MATCH |
| 4 | Service ↔ tool links | Every service page links to its tool; every tool result ends with Talk to a partner | `relatedTool` on 4 services | IPO and US Taxation have no matching tool in the brief | Approve "no tool" for IPO/US (their lead magnets are the checklist / seat pricing) | **Yes** | CLIENT CONFIRMATION REQUIRED |
| 29 | Tools menu contents | Sample MIS first; Projection playground in Tools menu (Ph 2) | Sample MIS first ✓. Projection playground **not in navigation data** | Phase 2 item missing from nav data | Add to Tools menu as phase 2 | No | MISSING (unplanned; small) |
| 29 | About menu contents | Work samples gallery `/our-work` in About menu (Ph 2) | Not in navigation data | Phase 2 item missing | Add to About menu as phase 2 | No | MISSING (unplanned; small) |
| — | Links to unbuilt pages | (Brief: no dead links, REF-02) | Header/footer link Phase 1 pages that don't exist yet → 404 on preview | Expected until T5–T7 | Build pages; T13 link check | No | MISSING (scheduled T5–T7) |

## C. Homepage (p.5–9)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 5 | 14 bands in order, one action each | Exact copy | home.ts: 14 bands in order; 136 copy strings checked against the PDF (all verbatim except one marked pending) | Homepage page not built (holding page) | Build in T10 | No | MATCH (content) / MISSING (page, T10) |
| 5 | Hero | Eyebrow, H1, sub-head ([25+]), buttons, small print | Verbatim; [25+] pending B4 | — | — | Data: B4 | MATCH |
| 5 | Sample MIS hero card | 6 tiles, "Sample MIS" label, illustrative numbers, link to /sample-mis | Labels and link modelled; figures pending F2 | Card component not built | T10/T11 | Data: F2 | MATCH (content) |
| 5 | Trust strip | 5 counters + lender / client logo rows | Counters linked to stats.ts (pending B1–B5); logo rows declared | Lender/client logo data model missing | T2 stage 5 | Data: B1–B5, B10–B11 | MATCH (counters) / MISSING (logos) |
| 5 | Pain cards | 6 cards + closing line + CTA | Verbatim | — | — | No | MATCH |
| 6 | Service cards | Title, one line, 4 ticks, link | services/ + `ServiceCard` (T4) | US forms on the card must match forms prepared today (US-05) | Confirm G4 | **Yes (G4)** | MATCH / confirm G4 |
| 6–7 | Why one firm + comparison table | Heading, body, 5-row table ([10th]) | Verbatim; `DataTable` stacks on phones | — | — | Data: A11 | MATCH |
| **29** | **Before/after slider in band 5** | Showcase #2 goes in "Homepage band 5, CFO page" (Phase 1) | **Not referenced in home.ts band 5** | Content model omits it (HOME-09) | Add a slider reference to the band 5 model; component in T11; images F5 | Data: F5 | MISSING (unplanned in model) |
| 7 | How we start | 4 steps ([2], [2], [date]) | Verbatim; `StepList` | — | — | Data: A11 | MATCH |
| 7–8 | Inbox items + gated sample pack | 6 items; gated download (name, email, mobile) | Verbatim; download CTA → /contact until T8 | Gate not built | T8 | Data: F4 | MATCH (content) |
| 8 | Results (3 case studies) | Cards in the p.24 format | Band hides when empty | Case-study model missing | T2 stage 5 | Data: B8 | MISSING (approved T2 plan) |
| 8 | Testimonials | 2–3 named, consent | Band hides when empty | Testimonial model missing | T2 stage 5 | Data: B9 | MISSING (approved T2 plan) |
| 8 | Free tools tiles | 6 tiles under /tools | tools.ts (phase-tagged) | — | — | No | MATCH |
| 8 | Industries chips | 8 chips → /industries | industries.ts | — | — | No | MATCH |
| 8 | People band | Photos + **one line each** + Meet the team | `homeLine` pending for all 4 | Brief does not supply the lines | Client supplies lines | **Yes (C1–C4)** | CLIENT CONFIRMATION REQUIRED |
| 8–9 | Homepage FAQ | 6 Q&A | Verbatim; Q2 hidden until A1, Q3 until A3; Q6 cities pending A8; FAQPage has 3 approved answers | Q2/Q3 hidden (project decision, LEG-10) | Release after A1/A3 | **Yes (A1, A3, A8)** | CLIENT CONFIRMATION REQUIRED |
| 9 | Closing band form | Name · Mobile · Company · Turnover band · needs chips · consent; "Book my call" | Copy modelled; form T8 | The brief's closing form (no email/city) differs from its two-step form (p.37, with email/city) | Client chooses one field set, or confirms two variants | **Yes** | CLIENT CONFIRMATION REQUIRED |

## D. Service pages (p.9–21)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 9 | One 8-band template | Hero, who for, included, how it works, options, proof, FAQ, closing form | Card + hero data only (approved scope split) | Bands, template and pages | T5 | No | MISSING (scheduled T5) |
| 9–12 | CFO Services | Hero, who for, not-for-you, included table, 90 days, tiers (fee toggle), CFO-vs-Finient, FAQ | Hero verbatim | Rest of page | T5; fees A1, tier bands A2, lock-in A4 | **Yes (A1, A2, A4)** | MISSING (T5) |
| 12 | Capital hero | "We've arranged … since 2014 through [25+] …" | "since **[2014]**" shown as pending B1 | Project marked an unbracketed year as pending (B1 "2014 to confirm") | Keep pending until B1, or restore "2014" verbatim | **Yes (B1)** | DEVIATION |
| 12–14 | Capital page | Two tabs, 11 products, prepare-for-lender, 6 steps, what lenders check, home-loan tab, disclosure, FAQ | Hero; `Tabs` component ready | Rest of page | T5; fee policy A3/LEG-10; "[X] lenders" (home tab) | **Yes (A3)** | MISSING (T5) |
| 14 | Loan disclosure | On page + footer, with "[Fee policy as decided.]" | Footer text present (verbatim, without the fee bracket, as the brief's footer version has none) | Page disclosure in T5 | T5; A3 | **Yes (A3)** | MATCH (footer) / MISSING (page) |
| 15–16 | Compliance | Hero, note box, 9-area table, on-time block, fees, FAQ | Hero verbatim; `NoteBox`, `DataTable` ready | "See your compliance calendar" links to a **Phase 2** tool; the brief's rule is to link /tools until it is live (CMP-01) | T5 must apply the `LIVE_PHASE` fallback | No | MISSING (T5) |
| 16–17 | SME IPO & DD | Hero, who for, 5 steps, DD table, note box, FAQ | Hero verbatim; both buttons secondary style (TD-22) | Neither IPO button is "Talk to a partner", so neither is styled primary | Approve, or style "Book an IPO readiness check" as primary | **Yes** | CLIENT CONFIRMATION REQUIRED |
| 18 | Fundraising | Hero, included, 4 steps, FAQ (investor intro choice) | Hero verbatim | Rest; A6 | T5 | **Yes (A6)** | MISSING (T5) |
| 19–21 | US Taxation | Own menu, USD, trust strip, forms table, seat pricing, software, security/IRS block, FAQ, US form | Own menu item; hero verbatim | Rest; PTINs G1, WISP G2, 7216 G3, forms G4, overlap G5, SOC2 G6, prices A5, NRI block A7 | T5 | **Yes (A5, A7, G1–G6)** | MISSING (T5) |

## E. Industries, About, Team, Careers, Contact (p.21–23)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 21–22 | Industries page | H1, sub-head, 8-row table, anchors | Table data verbatim (industries.ts) | H1/sub-head not in content; page not built | T6 | No | MISSING (T6) |
| 22 | About | H1, story, milestones, 4 principles | Not in content | **pending-data.md lacks** "[Year] CFO practice", "[2026] LLP formed" and "[Add one line on the partners' combined years…]" | Add these to pending-data.md (new IDs); build in T6 | **Yes** | MISSING (pending-data gap) |
| 23 | Team | Cards: photo, name, credential, role, tags, LinkedIn | team.ts (only brief facts; brackets pending C1–C5) | Bhavik's bio says "is a Chartered Accountant" and his profile is visible; LEG-12 covers any partner holding a CoP | Decide whether partner CA credential/bio may show before ICAI confirmation | **Yes (C7)** | CLIENT CONFIRMATION REQUIRED |
| 4, 23 | Careers | Linked; no copy in brief | Linked from About menu/footer | No content | C8 | **Yes (C8)** | CLIENT CONFIRMATION REQUIRED |
| 4, 45 | Contact page | Address, phone, email, hours, map, form | Not built; "Talk to a partner" points here (interim) | — | T6/T8; D6 | Data: D6 | MISSING (T6) |

## F. Proof (p.24–25)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 24 | 7 numbers, sourced and dated | Round down, date-stamp | stats.ts: value + as-of + source required together (types) | — | — | Data: B1–B7 | MATCH |
| 24–25 | Case-study template (7 parts) | /results/[slug] | No model | Approved T2 stage 5 not built | Build model | Data: B8 | MISSING |
| 25 | Testimonials | Named, ≤40 words, consent | No model | Same | Build model | Data: B9 | MISSING |
| 25 | Google rating widget | Show once there are **[20+]** reviews | Not modelled; **[20+] threshold not in pending-data.md** | Pending-data gap | Add a pending-data item | **Yes** | MISSING (pending-data gap) |
| 25 | Logos | Client logos with written permission; lender logos per agreement | No model | Same | Build model | Data: B10, B11 | MISSING |

## G. Tools and calculators (p.25–28)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 25–26 | Common rules | Own URL, in-browser, nothing stored, WhatsApp share, Talk to a partner | URLs in tools.ts | Tools not built | T9 | No | MISSING (T9) |
| 26 | Health Check | 12 Qs, 10/5/0, ÷120×100, bands 0–49/50–74/75–100, PDF by email | Checklist CALC-10…12 **matches the PDF** | Phase 2 | Phase 2 | No | MATCH (spec) / MISSING (Ph 2) |
| 26–27 | Business loan eligibility | DSCR formula; 20% turnover (≤₹5 Cr); range text | Checklist CALC-02…05 matches the PDF | The low/high range rule is not defined in the brief | TD-11 proposal | **Yes (TD-11, A15)** | CLIENT CONFIRMATION REQUIRED |
| 27 | Home loan eligibility | FOIR 50%; tenure cap 30 y and age [60/65]; LTV 90/80/75% by ≤30L / 30–75L / >75L | Checklist CALC-06/07 matches the PDF | Defaults pending | T9 | **Yes (A15)** | CLIENT CONFIRMATION REQUIRED |
| 27 | EMI calculator | EMI formula; amortisation table; chart | CALC-01 matches | — | T9 | No | MATCH (spec) / MISSING (T9) |
| 27–28 | Working capital cycle | Debtor + inventory − creditor days; cash freed by 10 days; interest saved | CALC-08/09 matches | — | T9 | Data: A15 | MATCH (spec) / MISSING (T9) |
| 28 | Compliance calendar | Due dates in "a sheet or CMS table that the Finient team can update" | No-CMS architecture: dates in code, updated on request | Departs from the brief | Written acceptance; agree fast turnaround (I3, I6) | **Yes (D12)** | DEVIATION |
| 28 | Gated downloads (5 items) | Name/email/mobile gate | `DownloadId` (6 ids) only | Catalogue not built (approved T2 plan) | Build catalogue; forms T8 | Data: F4, F6 | MISSING |

## H. Showcase: sample MIS and projections (p.28–35)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 28–30 | Ground rules | Fictional company, labelled, MCA-checked, only what is delivered | Rules captured (MIS-01…04); nothing built | — | T11 | Data: F1 | MATCH (spec) |
| 30–33 | /sample-mis | H1, sub-head, controls, 6 KPIs, 5 charts, notes, industry panel, tracker, two views | Not built; **no MIS data model** (approved T2 stage 6 not built, incl. the approved optional 13-week and industry-panel fields) | — | Build model, then T11 | Data: F2, F3, F12 | MISSING |
| 31 | Wireframe (diagram) | Layout | **Not viewable** | Unverified | Render p.31 | No | — (unverified) |
| 32 | Data editable by team | "Google Sheet … or JSON file so the team can change numbers without a developer" | No-CMS: typed data files changed on request | Departs from the brief | Written acceptance | **Yes (D12)** | DEVIATION |
| 33 | Charts | Apache ECharts, lazy, static image + summary first | TD-06 matches | — | T11 (adds a dependency: needs your approval) | No | MATCH (decision) |
| 33 | Before/after slider | Touch drag, alt text, same demo month | Not built; not in home.ts | See section C | T11 | Data: F5 | MISSING |
| 33 | Downloadable pack | Excel + PDF; gate with company + turnover; CRM tag | Download id only | — | T8/T11 | Data: F4 | MISSING |
| 33–34 | Projection playground | Inputs, formulas (EBITDA, dep ÷[10], tax [25.17]%, WC, DSCR), outputs, note, disclaimer | MIS-22…24 match the PDF | Phase 2 | Phase 2 | Data: F8 | MATCH (spec) |
| 34–35 | Work samples, video, "Send us your numbers" | Phase 2 | Specified | Phase 2 | Phase 2 | Data: F9–F11 | MATCH (spec) |

## I. Lead capture and features (p.36–38)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 36 | Floating WhatsApp button, pre-filled per page | Every page | Mobile header icon + bottom bar (pending D6); **no floating desktop button**; no per-page message | — | T8 | Data: D6 | MISSING (T8) |
| 36 | Call booking | 20-min slots by service | — | — | T8 | **Yes (E2)** | MISSING (T8) |
| 37–38 | Two-step lead form | Step 1/2 fields, 7 chips, 5 turnover bands, exact consent wording, digest tick | "Talk to a partner" → /contact (interim, approved) | Form not built | T8; reuse the brief's exact consent text | No | DEVIATION (interim, approved) |
| 38 | US form, routing, 1-minute acknowledgement | As specified | — | — | T8 | **Yes (E1, E3, E6, E7)** | MISSING (T8) |
| 38 | Lead flow (diagram) | 4 ways in, 4 routes, 1 decision | **Not viewable** | Unverified | Render p.38 | No | — (unverified) |

## J. Tech, SEO, legal (p.39–43)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 39 | Platform / editing | WordPress or Webflow; team edits text, case studies, articles, dates **without a developer** | Next.js, no CMS; edits by request (TD-01, TD-16) | Departs from the brief | Written confirmations | **Yes (D11, D12)** | DEVIATION |
| 39 | Speed, tracking, security, domain | LCP < 2.5s on 4G; GA4/GTM/Clarity; Turnstile; daily backups; 2FA; 301s from finientcapital.com | Static pages so far; noindex; backups = Git history (TD-16) | Analytics, Turnstile, redirects not built | T8, T12, T13; domain A9 | **Yes (A9, E4)** | MISSING (scheduled) |
| 39–41 | Titles, descriptions, keywords | 8 rows | seo.ts verbatim (lengths within limits) | Titles already end "\| Finient" but the layout template appends "\| Finient" too | Pages must use absolute titles (T5) | No | MATCH (data) |
| 41 | Structured data | Organization, FinancialService, Service, FAQPage, Person, BreadcrumbList | FAQPage builder (T4) | Others | T5, T6, T12 | Data: D4, D6 | MISSING (scheduled) |
| 41 | Local search, city pages, Insights (12 topics), ad landing pages | As listed | Specified in checklist | Phase 2 / T12 | — | **Yes (A8, E5, F13)** | MISSING (scheduled) |
| 42 | Footer legal block | Exact draft text | Verbatim (tested); LLPIN/office/GSTIN pending D4; legal-review marker D8 | — | — | **Yes (D4, D8)** | MATCH |
| 42 | Launch legal pages | Privacy, Terms, Disclaimer, Lending Partners, Grievance Redressal; cookie notice only with marketing pixels | Linked from footer; not built | GA4 + Clarity are planned, so a cookie notice is likely needed | T7; decide D10 | **Yes (D8, D9, D10, B11)** | MISSING (T7) |
| 42–43 | DPDP | Plain notice, unticked consent, data minimisation, 30-day deletion | Specified (LEG-05…09); TD-05 no personal data in repo | — | T7/T8 | Legal review | MISSING (scheduled) |
| 43 | RBI / loans | Fee policy before fee FAQ; no digital lending; no promises | Fee FAQs hidden; copy check blocks promises | — | — | **Yes (A3, LEG-10)** | MATCH (safeguards) |
| 43 | ICAI | Written confirmation before go-live | Associates hidden; LEG-12 blocked | See section E | — | **Yes (C7)** | CLIENT CONFIRMATION REQUIRED |

## K. Client inputs, phasing, reference sites (p.43–47)

| Page | Requirement | Client asked for | Current implementation | Gap / difference | Corrective action | Client? | Status |
|---|---|---|---|---|---|---|---|
| 43–45 | Inputs list | Commercial, numbers, people, brand/legal, magnets, US desk | pending-data.md: 85 items; registry synced by test | **5 bracketed values not tracked:** "[Year]" CFO practice start (p.22), "[2026]" LLP formed (p.22), partners' combined-years line (p.22), "[20+]" reviews (p.25), "[X] lenders" home-loan tab (p.14) | Add items (e.g. C9, C10, B12, B13, A16) | No (doc fix) | MISSING |
| 45 | Phasing | Phase 1 / 2 / 3 lists | Roadmap and checklist phases match p.45 | — | — | No | MATCH |
| 46–47 | Reference sites: avoid list | No counters at 0 before JS, no "#" links, no placeholder testimonials, etc. | Copy check covers "#" links, placeholders, "one stop", "affordable" | Server-rendered counters in T10; link checker T13 | — | No | MATCH (partial, scheduled) |

---

## Diagram verification (reconciled 2026-11-24)

| Page | Diagram | Visually verified? | What was checked instead | Requirements affected |
|---|---|---|---|---|
| 4 | Sitemap: "six page groups under Home" | **No** | Text on p.3–4 (header, mobile header, footer, URLs) | NAV-01 |
| 31 | `/sample-mis` desktop wireframe | **No** | Text on p.30–33 (blocks, two views, dev notes) | MIS-06…12 |
| 38 | Lead flow: "4 ways in, 4 routes, 1 decision" | **No** | Text on p.37–38 (form fields, routing, service promise) | LEAD-07, LEAD-09, LEAD-10 |

**Conflicting earlier claims.** The reconstructed `daily-progress.md` (Session 1) and the header of `requirements-checklist.md` v1.0 say the planning session read "the three diagram pages". That session's working environment no longer exists, and this audit could not reproduce the check. Until the diagrams are viewed again, treat NAV-01, MIS-06…12 and LEAD-07/09/10 as **text-verified only**.

**To close:** render the three pages (e.g. install poppler on the development machine; it is not a project dependency) or share screenshots of them, then update these rows.

## Totals

Counted from the tables above (**95 rows**). *Correction (2026-11-24): the first version of this audit reported 94 findings and 16 unplanned items. The counting script skipped the band-5 before/after row because its page number is in bold. The correct figures are below.*

| Status | Rows |
|---|---|
| MATCH | 31 |
| MATCH for spec/content, page still scheduled | 3 |
| MISSING, scheduled by the roadmap (T5–T13, Phase 2) | 21 |
| MISSING, not covered by any plan, or approved but not built | 17 |
| DEVIATION | 6 |
| CLIENT CONFIRMATION REQUIRED | 14 |
| Not visually verifiable (diagrams on p.4, p.31, p.38) | 3 |

Rows with two parts (e.g. "MATCH (content) / MISSING (page)") are counted once, by their first status.

## Highest-priority discrepancies

1. **Client confirmations that block whole areas** (DEVIATION): no CMS (D11); loss of self-editing for content, compliance dates and MIS data (D12: TECH-01, CALC-15, MIS-14).
2. **pending-data.md is missing 5 bracketed values** from the brief, so code can't link them to the registry. **Resolved 2026-11-24:** added as A16 and B12–B15 (see the corrective-action plan). Document fix only.
3. **The approved T2 plan was stopped after stage 4.** Not built: lenders, testimonials, case studies, downloads catalogue, compliance-calendar structure, MIS data structure (incl. the approved 13-week and industry-panel fields), `check:pending`. T5 (Capital disclosure, US page) and T10 (homepage proof bands) depend on several of these.
4. **Homepage band 5 before/after slider (HOME-09)** is missing from the content model.
5. **Phase-2 targets inside Phase-1 content:** the Compliance hero links the Phase 2 calendar; Fundraising's related tool is the Phase 2 playground. Their live-phase fallback must be applied in T5. Projection playground (Tools menu) and Work samples (About menu) are missing from the navigation data.
6. **GEN-03:** no automated check for the excluded offerings (audit, MFs, FDs, insurance), although the checklist acceptance names one.
7. **SEO title double suffix:** brief titles end "| Finient" and the layout template appends it again unless pages set absolute titles.
8. **Small wording choices to confirm:** Capital hero "since [2014]" vs the brief's "since 2014"; the ₹ sign in "[X Cr]"; the eyebrow separator; Industries mega-menu line; IPO hero button styles.
9. **Three diagram pages unverified** (p.4, p.31, p.38). Rendering them is needed to fully close NAV-01, the MIS wireframe and the lead-flow check.
10. **ICAI exposure on visible partner profile:** Bhavik's bio ("is a Chartered Accountant") is visible while LEG-12 is blocked.

---

## Corrective-action plan: the 17 unplanned or approved-but-unbuilt findings

The audit tables above are the snapshot as found. This plan tracks the response. "T2-F" is a proposed **T2 follow-up branch** to finish the approved T2 content-model plan (stages 5–8) before T5. It needs your approval; the roadmap numbering stays as it is.

| # | Finding (page) | Corrective action | Priority | Proposed in | Needed by | Client data |
|---|---|---|---|---|---|---|
| 1 | Inputs list: 5 bracketed values untracked (p.43–45) | Added A16, B12–B15 to `pending-data.md` and the registry, with a test | — | **Resolved** on `docs/pdf-compliance-audit` | — | Values still pending |
| 2 | About: pending-data gap (p.22) | Gap resolved (B12–B14). About content model and page remain | P2 | Content: T6 | T6 | B1, B12–B14 |
| 3 | Google rating widget threshold (p.25) | Gap resolved (B15). Widget is Phase 2 | P3 | Phase 2 | Phase 2 | B15, E5 |
| 4 | Proof: logos, testimonials, case studies not modelled (p.1, 24) | Add `types/proof.ts` with `Lender`, `Testimonial` (consent date + reference; `mentionsPractisingCa: false`) and `CaseStudy` (7-part template) | **P1** | T2-F | T5 (Capital disclosure), T6 (Lending Partners page), T10 | B8–B11 |
| 5 | Results band: case-study model (p.8) | Covered by #4; band already hides when empty | P1 | T2-F | T10 | B8 |
| 6 | Testimonials band: model (p.8) | Covered by #4 | P1 | T2-F | T10 | B9, C7 |
| 7 | Case-study template (p.24–25) | Covered by #4 | P1 | T2-F | Phase 2 `/results` | B8 |
| 8 | Testimonials rules (p.25) | Covered by #4: ≤ 40 words and consent required (tests) | P1 | T2-F | T10 | B9 |
| 9 | Logos (p.25) | `lenders.ts` (empty, pending B11) with per-lender logo permission; client-logo permission flag | **P1** | T2-F | T6 (`/lending-partners` is a launch page), T10 | B10, B11 |
| 10 | Gated downloads catalogue (p.28) | `downloads.ts`: titles, formats, gate fields, CRM tag, phase; files pending (private storage, never public URLs) | **P1** | T2-F | T5 (CFO/IPO/Fundraising hero buttons), T8 | F4, F6 |
| 11 | Downloadable sample pack (p.33) | Covered by #10 (longer gate: + company, turnover band) | P1 | T2-F | T8, T11 | F4 |
| 12 | `/sample-mis` data model (p.30–33) | `types/mis.ts` + empty pending datasets, incl. the approved optional **13-week cash-flow** and **industry-panel** fields | P1 | T2-F | T10 (hero card), T11 | F1, F2, F3, F12 |
| 13 | Before/after slider (p.33) | Model in T2-F; component in T11 | P2 | T2-F / T11 | T10, T11 | F5 |
| 14 | **Band 5 before/after reference (p.29)** | Add a slider reference to the `whyOneFirm` band in `home.ts` (HOME-09) | P2 | T2-F | T10 | F5 |
| 15 | Tools menu: Projection playground (p.29) | Add to Tools menu data as phase 2 (hidden until live) | P3 | T2-F | Phase 2 | — |
| 16 | About menu: Work samples `/our-work` (p.29) | Add to About menu data as phase 2 | P3 | T2-F | Phase 2 | — |
| 17 | GEN-03: no check for excluded offerings (p.1) | Copy-check rule that flags offering language (statutory/tax audit, attestation, mutual funds, fixed deposits, insurance) while allowing the brief's required negations; tests for both | P2 | T2-F | Before T5 copy lands | — |

**Also part of the approved T2 plan, not counted as separate findings:** the compliance-calendar structure (`types/compliance.ts`, rules pending F7, no invented statutory dates) and the `npm run check:pending` report (report-only now; `--launch` fails on 🔴 items). Both belong in T2-F.

**Related scheduled items to carry into T5** (already in the roadmap, flagged here so they aren't missed):
- Compliance hero "See your compliance calendar" and Fundraising's related tool point at Phase 2 tools. T5 must apply the `LIVE_PHASE` fallback (link `/tools`) so there are no dead links.
- Brief SEO titles already end "| Finient"; pages must set them as absolute titles to avoid a double suffix.

**Suggested order:** #17 and #14–16 (small) → #4–9 → #10–11 → #12–13 → compliance structure → `check:pending`. Then T5.

---

## Client-dependent blockers

### Go-live blockers (the site cannot launch without these)

| Item | What is needed | Blocks |
|---|---|---|
| **C7: ICAI / Certificate of Practice** | Written confirmation from ICAI's Ethical Standards Board or an ethics advisor covering: (a) full associate profiles, (b) any partner who holds a CoP and is a designated partner of this non-CA LLP; Bhavik's visible bio currently says "is a Chartered Accountant", (c) testimonials linked to practising CAs | LEG-12 (Blocked); Team page (T6); homepage people band (T10); testimonials |
| **A3 / LEG-10: loan fee policy** | Fee policy checked against each lender agreement | Homepage FAQ Q3 (hidden); Capital FAQ and disclosure "[Fee policy as decided.]" (T5) |
| **D8: legal review** | Client's legal advisor approves the footer text, Privacy Notice, Terms, Disclaimer | Footer marker; legal pages (T7) |
| **D4: LLP identifiers** | LLPIN, GSTIN, registered office | Footer on every page (LLP Act) |
| **D9: grievance officer** | Name, email, phone, response time | Grievance Redressal page (T7) |
| **B11: lender list** | Every lender's name, plus logo permission per agreement | Lending Partners page (launch page) |
| **D11: written stack confirmation** | Written form of the decision the client has already confirmed | Filing only; the build proceeds |
| **D12 + I1–I7: self-editing trade-off and handling terms** | Written acceptance of TECH-01/CALC-15/MIS-14 departures; approver, channel, turnaround, scope, post-3-month arrangement | Content operations after launch; compliance calendar (Phase 2) |
| **A9 / E9: domain and account ownership** | Domain; who owns the GitHub repo and Vercel | Launch (T14) |

### Stage blockers (pages can be built with placeholders; these complete them)

| Stage | Items |
|---|---|
| T5 service pages | A1, A2, A4 (fees, tiers, lock-in) · A5, A6, A7 (US prices, investor intros, NRI block) · A11–A14 (process numbers) · A16 (home-loan lender count) · B1, B4 · G1–G6 (US desk) |
| T6 company pages | C1–C6, C8 (people, photos, careers) · B12–B14 (About) · D6 (contact) |
| T7 legal pages | D8, D9, D10 (cookie notice: GA4 and Clarity are planned, so one is likely needed) |
| T8 lead capture | E1 CRM, E2 booking, E3 routing names, E6 email domain, E7 WhatsApp API, D6 numbers |
| T9 calculators | A15 defaults · TD-11 loan range rule |
| T10 homepage | B1–B10 · F2 (hero card figures) · homepage people one-liners (C1–C4) |
| T11 sample MIS | F1–F5, F12 |
| Brand (all stages) | D1 (SVG / transparent logo), D2 (brand fonts) |

### Small confirmations (wording and design)

- Capital hero "since [2014]" (pending B1) vs the brief's "since 2014"
- ₹ sign in "[X Cr]" (not present in the PDF's text layer)
- "·" as the homepage eyebrow separator
- Industries one-liner in the Services menu
- IPO hero: both buttons secondary style (TD-22)
- No matching tool for the IPO and US pages
- Closing-band form vs two-step form field sets
- Insights/Results hidden from the header until Phase 2
