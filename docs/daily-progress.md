# Daily progress log — Finient Growth Advisory website

Newest entry first. A feature is only listed as complete when it has been implemented **and** tested.

> **RECONSTRUCTED DOCUMENT — partly restored, not a recovered file.**
> The original `daily-progress.md` was lost when the duplicate folder `Desktop\finient-website` was permanently deleted on 2026-11-23. It was never committed to Git.
> - The **Session 1** and **Session 2** entries below are restored from the full text of the original, which was read during the 2026-11-23 inspection. They should match closely, but they are a restoration, not a recovered file. Notes marked *[Restoration note]* were added afterwards.
> - **Session 3** onwards is written fresh in this folder.

---

## DATE: 2026-12-16 (Session 19: client content update, "Additional Info" of 9 Dec 2026)

Branch `review/latest-main`. Not committed or pushed: for review first. Decision recorded in TD-37.

**WORK COMPLETED:**
- **Company profile:**
  - Short version: footer and default meta description (GEN-11).
  - Medium version: About introduction (ABT-01).
  - Full version: About body, word for word.
- **Services:** the client's one line per service is now shown in the homepage index, cards, mega-menu, related services and Service JSON-LD (new `card.summary`).
- **US Tax Preparation:** replaces "US Taxation" in the header, footer, cards, FAQ group and enquiry form. The URL `/us-tax-outsourcing` is unchanged.
- **Partners:** short profiles added on the homepage and About page. Designations confirmed as "Partner · …"; "Director" is not used anywhere. Associates are unchanged (Team page only, hidden in a launch build until C7).
- **Facts:**
  - 30+ lenders confirmed (B4). The Lending Partners page lists 30 names.
  - Compliance record year FY 2025-26 (B6).
  - Wider team line "25+" (C5).
  - LLPIN, incorporation date and office address were already confirmed and are unchanged.
- **Excluded services:** no statutory audit, tax audit, certification, mutual funds, fixed deposits or insurance offering was added. The existing "we don't provide" notes remain.

**TESTS PERFORMED:**
- `npm run lint`, `npm run typecheck`, `npm run check:copy` (148 files) and `npm run build` (26 pages) pass.
- `npm test`: 212/216. The 4 failures predate this session and are Windows-only test issues: `illustrations.test.ts` builds `C:\C:\…` paths from `URL.pathname`, and the hero film test's regex expects LF line endings in a CRLF file. Neither touches content.
- Production server: all 15 changed or affected routes return 200 and keep `noindex`. New copy checked in the HTML. No "US Taxation" remains except an associate's Addendum 2 role line.

**PUBLIC-CONTENT CLEANUP (same day, TD-38):**
- Every bracketed placeholder is removed from public copy by rewriting the sentence without the value. Nothing is invented. This covers the homepage, the six service pages, FAQ, sample MIS, Team (associate years), Contact (pending details hidden), the calculators (default-rate hints) and SEO.
- The mobile field's example "98765 43210" was an HTML placeholder hint, not a prefilled value or Finient's number. It now reads "10-digit mobile number".
- Homepage figures: each shows once; the second copy in the markup is screen-reader-only.
- Checks: lint, typecheck, copy check and build pass. Tests 214/218; the same 4 Windows-only failures. A re-crawl of 21 routes finds no bracketed or "pending" text; `noindex` is unchanged.

**BLOCKERS AND CLIENT INPUT:**
- `pending-data.md` is not in this working copy: B4, B6 and C5 need marking as supplied (9 Dec 2026).
- The client's document still brackets "[FY 2025-26]". It is published as supplied on the owner's instruction; confirm with the client.
- Unchanged: contact details (D6), GSTIN (D4), social links (D7), photos (C1–C4, C9), as-of date (B16), ICAI position for associates (C7).

---

## DATE: 2026-12-03 (Session 18: homepage concept C, "The Bar Stack")

Branch `feat/design-c-homepage`, cut from `main` at `51eceb5` (after PR #12). Not committed or pushed: for review first. Decisions recorded in TD-26 (updated), TD-32 and TD-33.

**WORK COMPLETED:**
- **Before the branch:** `chore/untrack-client-files` rebased onto `main`, checked and merged as PR #12. The uncommitted 1 December redesign is kept as the stash `dec1-redesign-backup` and not applied.
- **Design tokens (TD-32, proposed):** concept C palette under the existing token names, plus `ash` and `graphite`. Archivo replaces Newsreader and Geist. Fully rounded buttons, gold primary on every surface.
- **Hero (TD-26):**
  - Film re-encoded from the untouched master: 1280px (1.81 MB) and 960px (0.97 MB), no audio, fast start, first-frame WebP posters. Navy duotone, shade and slow drift.
  - Once-per-session opening: logo bars grow and sweep to uncover the film, the H1 lines rise, the card settles (about 2.2 s). The page stays usable throughout. Poster only with reduced motion or Save-Data.
  - Desktop: full-bleed film, copy left, glass Sample MIS card right. Mobile: film box at the top with the H1 overlapping its fade.
- **Bands rebuilt from `src/content`:** trust strip, "Sound familiar?" checklist with the six-bar meter (gold at two ticks), services accordion with bar markers, comparison table and before/after, "How we start" bars filling 25/50/75/100%, inbox list, three testimonial placeholders (service tag only), six live tools, industries (name only where no line is approved), partners, FAQ accordion, closing band with the enquiry form inline and "Book my call".
- **GSAP (TD-33):** the only new dependency, used in client components only.
- **After review:**
  - Trust strip: the equal bars are removed; numbers and labels only.
  - Phone action bar: the WhatsApp number is pending (D6), so the bar shows Call when a phone number exists, otherwise only Talk to a partner at full width. A launch build fails while the WhatsApp number is pending.
  - Mobile header: the WhatsApp and call icons appear only once each number exists, from the same helper as the bar (`src/lib/ui/contact-actions.ts`). A launch build fails while either is pending.
  - Desktop header: the phone number appears only once confirmed, with no pending marker. Pending markers stay in body content.
  - Before and after: below 640px a two-option switch shows one whole side at a time; the drag slider stays from 640px.

**TESTS PERFORMED:**
- `npm run check`: lint, typecheck, **191/191 tests** (new: the once-per-session intro script, the checklist meter threshold, and the header and phone-bar contact actions; the film test now checks both encodes and the playback rules), copy check (136 files) and build.
- Hero sequence captured at 1440, 768 and 390px (first frame, about 0.8 s, settled) and full pages at 1440 and 390px, in `design/review/` (not in Git). No horizontal overflow.
- Contrast on every quarter-second film frame at 1440, 768 and 390px with the text hidden: lowest 5.56:1 (H1, desktop). All AA.
- Mobile vitals (local production build, headless Chrome, 4× CPU, 150 ms RTT, 1.6 Mbps): CLS 0; LCP about 2.0 s (the poster) in 4 of 5 runs. In 1 of 5, Chrome re-reported LCP at the video's first frame (about 3.35 s). Lighthouse itself was not run.

**BLOCKERS AND CLIENT INPUT:**
- Client design sign-off for concept C (BRD-05) and approval of the AI-generated film.
- Everything pending from earlier sessions is unchanged (lender count B4, CRM E1, testimonials B9 and so on).

---

## DATE: 2026-12-02 (Session 17: free tools, interactive sample MIS, homepage and footer)

Branch `feat/page-experience`, on top of `790b855`. Not committed or pushed: for review first. Decisions recorded in TD-31.

**WORK COMPLETED:**
- **`/sample-mis`:**
  - Industry (Manufacturing, Logistics), month and view (Promoter view, Full MIS, Full year) selectors. Six KPI tiles.
  - Charts: revenue vs target, debtors ageing with top 5, 13-week cash flow against the CC limit, EBITDA budget-to-actual waterfall, and creditors ageing in Full MIS. Each chart has a "What this tells you" note drafted from the numbers on screen.
  - Industry panel, compliance tracker, P&L, balance-sheet lines and issues log.
  - Before/after slider and a gated pack form (preview).
  - The manufacturing year ties exactly to Addendum 2 §7. The monthly split and the logistics company are a marked draft (F1, F2).
- **`/tools` and the six tools:**
  - Business loan, home loan, EMI (chart plus year-wise table), working capital cycle, and the Finance Health Check (with a gated report form).
  - Compliance calendar as an interface only, with no dates (F7).
  - Defaults A15 are marked pending. Each result has the disclaimer, "Talk to a partner", the brief's button and "Share on WhatsApp".
- **Homepage:**
  - Before/after in band 5.
  - Free tools band with the Sample MIS featured.
  - Industries as a grid, with the brief's "What we watch" lines and links to the matching /industries rows.
  - Hero unchanged; its Sample MIS link now appears because the page exists.
- **CFO page:** Sample MIS band with the before/after slider. "Download a sample MIS pack" opens the gated form.
- **Footer:**
  - Redesigned with brand, Services, Tools and Company columns. Only live links appear.
  - No placeholder badges; launch guards are kept for the details left out.
  - Registered office, non-CA disclaimer and loan-facilitator disclosure are kept.

**TESTS PERFORMED:**
- `npm run check`: lint, typecheck, **178/178 tests** (39 new: calculators against independent figures, sample MIS totals and arithmetic, EBITDA bridge, tool and footer rules), copy check and build. Every route is static.
- Production build in headless Chrome:
  - 21 routes × 1440/768/390: one H1, no overflow, all 80 links resolve, no console or hydration errors, still noindex.
  - 45 interaction checks pass: selectors update tiles, charts and notes; views; slider by keyboard; pack form errors and honest preview; zero, negative and non-number inputs; 0% EMI; age and 30-year caps; LTV case; health-check bands; calendar shows no dates; homepage links; reduced motion.
- Contrast: small labels raised to AA. The only flags left are disabled buttons, which WCAG exempts.
- Not re-run this session: a `SITE_LAUNCH=true` build. The new pending items (A15, F1, F2, F3, F7, F12) use the same guard as the existing ones.

**BLOCKERS AND CLIENT INPUT:**
- A15 calculator defaults and age cap.
- F1 logistics name; F2 approval of every number and note; F3 launch industries.
- F4 pack files; F5 optional images; F7 due-date sheet and owner; F12 sub-head line.
- E1/E6 CRM and email for the gated downloads.
- Confirm the business-loan range rule (TD-31).

---

## DATE: 2026-12-02 (Session 16: page-by-page experience pass)

Branch `feat/page-experience` (from `feat/t5-service-pages`). Not committed or pushed: for review first.

**REVIEW:** page content already follows the brief and addenda word for word. The gaps were usability on long or dense pages: no section navigation, static multi-stage processes, a 3×8 plan table, a dense compliance table, an 8-row industries wall, 30 lender names with no way to search, no "what happens next" on Contact.

**WORK COMPLETED (TD-30), page by page:**
- **Service pages:** sticky in-page navigation with scroll-spy and the page's action, on all six.
  - CFO: interactive first 90 days and a plan finder.
  - Capital Advisory: who each tab is for (Addendum 3 Q2) and interactive six steps.
  - Compliance: a frequency filter.
  - IPO and US: interactive stages.
- **Industries:** sector explorer.
- **Lending Partners:** search and type filter.
- **FAQ:** question counts per topic.
- **Contact:** "How we start"; turnover optional for home-loan-only enquiries.
- **Site-wide:** subtle scroll reveal on section headings.
- **Homepage and hero:** unchanged apart from the heading reveal.

**TESTS PERFORMED:**
- `npm run check`: lint, typecheck, **139/139 tests** (4 new), copy check, build.
- Production build in headless Chrome: every interaction (clicks, arrow keys, hash links, filters, search, conditional field); no console errors.
- 13 routes × 1440/768/390: no overflow, one H1, all 38 unique links resolve.
- Enquiry form end to end; hero video playing, muted and looping, with reduced motion respected.
- Contrast: two new labels fixed; the only remaining flag is a disabled "Previous" button, which WCAG exempts.
- Fixed during testing: the scroll-spy now marks the right section after a jump; FAQ tab names are announced cleanly.

---

## DATE: 2026-12-02 (Session 15: T6 company pages, T8 contact and enquiry form)

Branch `feat/t5-service-pages` (with T5, not yet committed). Not committed: for review first.

**WORK COMPLETED (TD-29):**
- `/about`: Addendum 2 story and milestones, "How we work", the partners.
- `/team`: partners and associates per Addendum 2 §3. Associates show on preview only until the ICAI confirmation (C7).
- `/industries`: the brief's H1, sub-head and eight-sector table, with Addendum 2's line and per-sector anchors.
- `/faq`: all 41 Addendum 3 questions, with tabs (a dropdown on phones), search and an anchor per question.
- `/lending-partners`: Addendum 2's 30 names, names only. A launch build is blocked until the list is confirmed (B11).
- `/contact`: the enquiry form (two steps; a US firm form from the US page) beside the office details.
  - The form validates in the browser and on the server, but sends and stores nothing (no CRM yet, E1), and says so.
  - A launch build is blocked until delivery is connected.
- **Buttons:** Talk to a partner and enquiry buttons now open the form with the service preselected. Download buttons stay unavailable (no files yet). FAQ is added to the footer, and an "All questions" link to the service-page FAQ bands.

**TESTS PERFORMED:**
- `npm run check`: lint, typecheck, **135/135 tests** (13 new), copy check, build (all 16 routes static).
- Browser on 13 routes × 1440/768/390: one H1 each, no overflow, no internal wording, no missing anchors; all 21 unique links resolve (200).
- Enquiry form end to end at 390px:
  - errors on empty steps, with a focused summary
  - values kept after an invalid submission (found and fixed: React reset the form after an action)
  - consent not pre-ticked; service preselected from service pages
  - the confirmation says nothing was sent
  - the US form works
- WCAG contrast audit on all pages: fixed small labels in the shared data table, Industries, About and the form steps; 0 failures at 1440 and 390px.

**NOT DONE:** CRM delivery, booking, auto-replies (E1–E3, E6, E7); legal pages (D8); Careers (C8); tools (T9); sample MIS (T11).

---

## DATE: 2026-12-02 (Session 14: T5, six service pages)

Branch `feat/t5-service-pages` (from `main` after PR #9). Not committed: for review first.

**SOURCES READ:** `content-brief.pdf` p.9–21 (tables read in reading order), Addendum 2 (pricing, figures, testimonials), Addendum 3 (all 41 FAQs), `pending-data.md`, `requirements-checklist.md`, `sitemap.md`, `technical-decisions.md`.

**WORK COMPLETED (TD-28):**
- Six pages, each with the brief's own sections and a distinct layout:
  - `/cfo-services`: who it's for with "When you don't need us", what's included, first 90 days, engagement options (fees per Addendum 2), full-time CFO comparison, four testimonial placeholders, FAQ.
  - `/capital-advisory`: figures panel, two deep-linkable tabs (businesses; home loans and LAP), 11 products, lender pack, six steps, what lenders check, disclosure without any fee wording, three testimonial placeholders, two FAQ groups.
  - `/compliance`: note box, what we handle (8 areas), how we keep it on time with the on-time record, fees (₹10,000 a month plus GST), FAQ.
  - `/ipo-readiness`: five-stage path, due diligence by audience, not-a-merchant-banker note, FAQ.
  - `/fundraising`: who it's for, eight items, four stages, FAQ (Q39 hidden, A6).
  - `/us-tax-outsourcing`: trust strip, who it's for, returns table, seat pricing (USD, #seat-pricing), how it works, software, security and IRS rules, the brief's FAQ.
- **FAQs:** one source for all 41 Addendum 3 questions; the homepage now picks its six from it.
- **Metadata and structured data:** the brief's SEO titles and descriptions, canonical paths, Service and FAQPage data.
- **Navigation:** routes added to `LIVE_ROUTES`, so the header, mobile menu, footer and homepage index now link to all six.

**TESTS PERFORMED:**
- `npm run check`: lint, typecheck, **122/122 tests** (11 new), copy check, build (all six pages static).
- Browser on 7 routes × 1440/768/390:
  - one H1 each, no horizontal overflow, no internal wording, no missing anchors
  - every link resolves (200), including all six services and #seat-pricing
  - Service and FAQPage JSON-LD on each service page; noindex kept
- Found and fixed: a stale Turbopack dev cache (`.next/dev`) was serving an old stylesheet. The production build was correct.

**NOT DONE:** forms, tools, downloads and Lending Partners (T6, T8, T9, T11), so their buttons stay unavailable. Client inputs: see pending-data notes dated T5.

---

## DATE: 2026-12-02 (Session 13: site-wide visual redesign)

Branch `feat/visual-redesign` (from `feat/hero-video`, which is not yet merged). Not committed: for local review first. T5 not started.

**AUDIT (main weaknesses):**
1. One temporary sans at one heading style, small body text.
2. The same heading-plus-rounded-card-grid layout in five bands, with the same rhythm everywhere.
3. Pills and rounded-2xl shapes throughout.
4. A white MIS slab on the dark hero, and the trust strip merging with the hero.
5. Sparse industries and tools bands.
6. Generic nav dropdowns and a flat footer.
7. No custom 404.

**WORK COMPLETED (TD-27; no content, figures, links or behaviour changed):**
- **Type system:** Newsreader display serif for H1/H2 (built-in `next/font`, no new package), Geist for text, eyebrow and numeral styles, element defaults in `@layer base`.
- **Shared components:** buttons, cards, service card, tick list, step timeline, note box, data table (dark-surface support and an emphasised column), underline tabs, FAQ accordion with a plus/minus icon, section and section heading.
- **Header and navigation:** typographic links with a gold underline; refined dropdown and mega-menu panels; a mobile sheet menu.
- **Homepage:** a new layout for every band (see TD-27). The hero MIS card is now a dark instrument panel; the trust strip is a hairline ledger.
- **Footer:** brand statement, link columns, contact strip, legal block.
- **404 page:** added.

**TESTS PERFORMED:**
- Browser at 360/390/768/1024/1280/1440:
  - no horizontal overflow; only the skip link and home are live links, none dead
  - all homepage content present: 5 sector chips, 3 testimonial placeholders, 6 FAQ anchors
  - no internal wording visible
- Hero: video muted, looping, no controls; card and copy never on the watermark corner.
- WCAG contrast audit of all text at 360/768/1440: 0 failures after one fix (trust-strip footnote).
- Reduced motion: entrance animation off.

**NOT DONE:** client design sign-off (BRD-05); brand fonts still pending (D2).

**UPDATE (same day): watermark-free hero film (TD-26).**
- `docs/video_no_watermark.mp4`: 1280×720, 16:9, 7.93 s, 24 fps, H.264 High 3.1 with AAC stereo, 5.98 MB; no watermark, no content credentials.
- Copied unchanged to `public/videos/finient-hero-clean.mp4`, with a new first-frame poster; the hero reference is switched to it. Layout, panel, animation and playback rules are unchanged.
- The test size budget is raised to 6 MiB for this file (compression is recommended).
- Verified at 360–1440px: plays muted, looping and inline with no controls; 16:9 with nothing cropped or stretched; same geometry as before; reduced motion shows the new poster. The old film and poster are no longer referenced.

---

## DATE: 2026-12-01 (Session 12: homepage hero film)

Branch `feat/hero-video` (from `main` after PR #8). T5 not started.

**WORK COMPLETED** (TD-26):
- The Veo film from `docs/` is served unchanged from `public/videos/finient-hero.mp4` (byte-identical; watermark and C2PA credentials intact). The first frame is the poster (67 KB WebP). The master stays in `docs/`, kept out of Git.
- `HeroVideo`: muted, looping, inline, no controls. Plays only after page load, when on screen, without reduced motion or Save-Data; otherwise the poster shows.
- First placement (a framed film under the buttons) was rejected in review: it read as an embedded player.
- **Redesigned hero (TD-26):**
  - A deep navy stage with cream and white copy, a gold eyebrow and the gold-on-navy primary button.
  - From 1280px the film is a backdrop anchored bottom-right, dissolving towards the top-left through an elliptical mask; the Sample MIS card floats in front with a soft shadow and a faint gold ring.
  - Below 1280px: copy, then the film edge to edge, then the card, with no overlap.
  - Restrained entrance fade and rise, off under reduced motion.
  - Hero copy, buttons and Sample MIS content are unchanged; the watermark corner is never masked, cropped or covered.
- Committed and pushed on `feat/hero-video` for review (2026-12-01).

**TESTS PERFORMED:**
- `npm run check` (see commit). New tests: film and poster exist, the 16:9 ratio, a 5 MB budget, and muted/loop/inline with no controls or autoplay attribute.
- Headless Chrome at 360/390/768/1024/1280/1440:
  - plays and advances, muted, loop wraps (7.4 s → 1.2 s), no controls, 16:9 with no cropping, no horizontal overflow
  - the MP4 is never requested before page load
  - "Veo" mark fully visible in the corner at every width
- Reduced motion: stays paused on the poster and the MP4 is never downloaded.

**NOT DONE:**
- Compression: re-encoding would break the content credentials. Recommended settings are in TD-26 for a clean export.
- Client approval of the AI-generated film.

---

## DATE: 2026-11-27 (Session 11: client-requirements reconciliation before T5)

Branch `fix/t10-requirements-reconciliation` (from `main` after PR #7). Sources re-read and confirmed unchanged: `content-brief.pdf` (homepage p.4–9, legal p.42–43, numbers p.24), Addendum 2, Addendum 3, `Testimonials.docx`. T5 not started.

**ALREADY CORRECT:** hero copy and Addendum 2 sub-head; Sample MIS card (Demo Manufacturing Co., labelled demonstration data); six trust figures with exact labels; pain cards; six service cards; comparison table; four steps; inbox list; results hidden; testimonial placeholders; tools; five industry chips; partner cards; Addendum 3's six homepage FAQs with confirmed pricing and no loan-fee question; closing copy; footer LLP line, address and legal block; header, mega-menu, mobile header and bottom bar; no draft testimonials, fee wording, banned services or CA-firm claims anywhere in `src/`.

**CORRECTED:**
1. **One source for numbers (GEN-20, TD-25):** the trust strip defined its own figures while `stats.ts` still held the brief's superseded placeholders. `stats.ts` now holds Addendum 2's figures with their source and one shared as-of date (B16); the trust strip, hero, homepage FAQ and SEO descriptions read the figures and "[30]+" from it.
2. **HOME-01:** "Why one firm" and "How we start" now end with Talk to a partner, like the other bands.
3. **FAQ anchors (Addendum 3):** each homepage question has its own anchor (`/#cfo-cost`), with group-prefixed IDs.
4. **Internal notes visible to visitors (TD-23):** removed "Testimonial awaiting client approval" from the grey blocks and the "Photo to follow (C1)" tooltip and screen-reader text from the partner monograms.
5. Stale comments (Capital Advisory "since 2014", homepage band notes).
6. **Docs:** 51 requirement Status cells reconciled (requirement wording untouched; HOME, NAV, LEG, PRF and the T5–T6 rows the addenda change); 28 pending-data rows marked received, partly received or superseded with dated notes; roadmap records every addenda item for T5, T6, T8, T11, T12 and Phase 3; LEG-10 removed from launch blockers (settled by Addendum 2 §5).

**TESTS PERFORMED:**
- `npm run check`: lint, typecheck, **108/108 tests**, copy check, build.
- New tests: stats set and exact figures; as-of date pending or valid; date format; one lender count across hero, FAQ and SEO; HOME-01 band actions.
- Browser at 360/390/768/1024/1280/1440: no horizontal overflow; 3 links (`#main`, `/`), none dead, no `href="#"`; 9 unavailable buttons as designed; five chips; three grey blocks showing only service tags; no tooltip on monograms; six FAQ anchors; no internal wording visible.
- `SITE_LAUNCH=true npm run build`: still fails on D6, as designed; blockers unchanged (D6, A11, B4, B16, A8, D4, D7).

**NOT DONE:** the Vercel preview can't be read from here.

---

## DATE: 2026-11-27 (Session 10: T10 homepage content clarifications)

**WORK COMPLETED** (all other Session 9 corrections unchanged):
1. **Industries (HOME-15):** the homepage chips now show the five sectors Addendum 2 names, in its order and wording: Manufacturing, Services, Logistics, Education, Performing arts (`HOMEPAGE_SECTORS`). This replaces Session 9's mapping to brief labels ("Logistics and EXIM", "Education and non-profits", "Professional services"), which substituted wording the client had not confirmed. The brief's eight-row table is unchanged for the Industries page (T6); A17 updated.
2. **Testimonials (Addendum 2 §6):** the grey placeholder blocks are now shown in every build, including launch. Session 9 hid them in a launch build. That was the developer's own decision, not requested by the client, and it contradicted Addendum 2 §6. It is reverted and recorded in TD-23 as a documented exception to the launch guard (the blocks contain no bracketed or invented text).

**TESTS PERFORMED:** `npm run check` (see commit). Test added: homepage sectors equal Addendum 2's list exactly; the brief's table keeps eight rows.

**LAUNCH BUILD CHECK (`SITE_LAUNCH=true npm run build`):** exits 1 on the first pending value (D6), as designed. Pending values that would block launch on the homepage and 404 page: D6, A11, B4, B16, A8, D4, D7. Testimonial placeholders (B9), the five industry chips and the no-dead-links behaviour are unchanged; no bracketed text in metadata or JSON-LD.

**DECISIONS RECORDED (docs only, no code change):**
- C1/C2: monogram initials stand in for partner photos and are acceptable at launch; no launch guard for photos (TD-23, pending-data C1/C2).
- B9: the outdated "band hidden until then" wording removed from pending-data; the grey placeholders stay visible in every build until written client-approved testimonials arrive.

---

## DATE: 2026-11-27 (Session 9: T10 homepage corrections after review)

**WORK COMPLETED** (design, typography, colours, spacing, section order and FAQ accordion behaviour unchanged):
1. **Navigation breakpoint:** the full desktop navigation now starts at 1280px (`xl`); the mobile/tablet menu is used below it. The desktop nav was clipped after "About" at narrower widths. The bottom action bar and body padding follow the same breakpoint.
2. **Footer:** the visible "Legal review of this text pending" notice was removed. D8 is still tracked internally.
3. **Launch guard (TD-23):** markers stay visible on dev and preview. A `SITE_LAUNCH=true` build fails if any pending value would render, naming the item, so placeholders can never be published; the testimonial placeholder band is hidden in a launch build. Verified: the launch build failed on D6, as intended.
4. **Industries:** the homepage shows only the sectors Addendum 2 / Addendum 3 Q2 confirm (Manufacturing, Logistics and EXIM, Education and non-profits, Professional services). The other four stay in the data, pending **A17** (also covers performing arts and the meaning of "services").
5. **No dead links (TD-24):** a route registry (`LIVE_ROUTES`, only `/` today).
   - Links to unbuilt pages render as unlinked text.
   - Buttons render as visibly unavailable.
   - Arrow links are hidden.

   No download, form or tool appears live before it exists.

**TESTS PERFORMED:**
- `npm run check`: lint and typecheck clean · **104/104 tests** · copy check · build.
- Browser at 360/390/768/900/1024/1280/1440:
  - no side-scroll, header overflow, overlap or clipped nav items
  - mobile menu up to 1024, desktop nav from 1280
  - **0 links to unbuilt pages** at every width
  - footer notice gone; 4 industry chips

**NOT DONE:** the Vercel preview URL can't be read from here (no GitHub CLI or Vercel access on this machine); it is generated by the push.

---

## DATE: 2026-11-27 (Session 8: T10 Homepage, built with client Addenda 2 and 3)

**CONTEXT:**
- Priority change from the client side: homepage first (T10), before T5.
- Branch `feat/t10-homepage` from `main` (`ccb4548`).
- New client documents in `docs/`, all three read in full; where they differ from the brief, they win:
  - `Addtional Info for website.docx` (Addendum 2: company details, numbers, team, pricing, testimonials rules, sample MIS)
  - `FAQs.docx` (Addendum 3: FAQ)
  - `Testimonials.docx` (draft quotes awaiting client approval)

**WORK COMPLETED:**
- **Homepage built:** the brief's 14 bands in order, from the T4 components. Results (band 8) stay hidden until case studies are approved.
- **Content from the addenda:**
  - LLP line: LLPIN ADD-8940 and the Mulund registered office; GSTIN to follow
  - Six trust counters with their exact labels; "[30]+" and the as-of date pending
  - Hero "[30]+"
  - Partners Bhavik Doshi and Kashyap Joshi with their one-liners; photos pending, shown as initials, never stock photos
  - Three associates; profiles still hidden pending ICAI (C7)
  - Addendum 3's six homepage FAQs, including the confirmed CFO pricing
  - The loan-fee question deleted: no loan fees anywhere
  - Capital Advisory sub-head replaced
- **Sample MIS card:** only Demo Manufacturing Co. figures from Addendum 2 §7, labelled "Demonstration data · Fictional company, illustrative numbers". Tiles without supplied figures are left out.
- **Testimonials:** grey placeholder blocks only (Addendum 2 §6). The draft quotes are **not** used.
- **Counters:** count up once on first view. Final values are server-rendered, and nothing animates for reduced-motion visitors.
- **Pending items:** B16 and C9 added (92 items).
- **Other changes:**
  - Brief-text placeholders may now end after the bracket ("[30]+")
  - Copy check allows Addendum 2's associates intro sentence only
  - FAQ answers can carry a list

**TESTS PERFORMED:**
- `npm run check`: lint and typecheck clean · **98/98 tests** · copy check passed · build passed (homepage static)
- Browser, at 1280/390/360px: no horizontal overflow; one h1; counters correct in the server HTML; FAQPage data has only the 3 fully confirmed answers.

**NOT DONE:**
- Lead form in the closing band (T8)
- Before/after slider (needs F5 images)
- Lender logo strip (lender list unconfirmed; no logo permissions)
- "Addendum 1" is cited by Addendum 2 but is not in `docs/`

**NEXT WORKING SESSION PLAN:** Review the PR and Vercel preview → T5 service pages, using Addenda 2–3.

---

## DATE: 2026-11-24 (Session 7: PDF compliance audit preserved; pending-data gaps closed)

**CONTEXT:** T4 merged as PR #5 (`1406b40`). Branch `docs/pdf-compliance-audit` from `main`. Documentation and the pending registry only; no components, pages or functionality changed. T5 not started.

**WORK COMPLETED:**
- **Audit preserved** as `docs/pdf-compliance-audit.md`: a full read of the 47-page brief compared with the docs, all content files and all components.
  - **95 findings:** MATCH 31 · MATCH for content with the page scheduled 3 · MISSING (scheduled) 21 · MISSING (unplanned or approved-but-unbuilt) 17 · DEVIATION 6 · CLIENT CONFIRMATION REQUIRED 14 · not visually verifiable 3.
  - *Correction:* the first version reported 94 findings and 16 unplanned. The counting script skipped a row whose page number was in bold (homepage band 5 before/after slider).
- **Diagram discrepancy reconciled:** the diagrams on **p.4 (sitemap), p.31 (sample-MIS wireframe) and p.38 (lead flow) could not be visually verified**; no PDF renderer is installed. All three are now marked unverified, the p.4 row is no longer counted as MATCH, and a "Diagram verification" section lists the requirements that are text-verified only (NAV-01, MIS-06…12, LEAD-07/09/10). It also notes that the reconstructed Session 1 entry's claim to have read the diagrams cannot be confirmed.
- **Five missing pending items added**, quoting the brief, no values invented:
  - A16: home-loan lender count "[X]", p.14
  - B12: About line on combined years and businesses served, p.22
  - B13: "[Year]" CFO practice starts, p.22
  - B14: "[2026]" LLP formed, p.22
  - B15: "[20+]" review threshold, p.25

  Registry updated (90 IDs). Checklist rows ABT-01, ABT-02, PRF-04 and CAP-07 now point to them (Status cells only).
- **Decision recorded:** the client has confirmed the code-based, no-CMS build (2026-11-24). **No written confirmation is on file**, so D11 stays open. D12 (self-editing trade-off) is not covered by this confirmation. Updated in `pending-data.md` (D11), TD-01, TECH-02 (Status cell) and `project-overview.md`.
- **Corrective-action plan** for the 17 findings, plus a **client-dependent blockers** section (go-live blockers, stage blockers, small confirmations), added to the audit document.

**TESTS PERFORMED:**
- `npm run check`: lint 0 problems · typecheck 0 errors · **94/94 tests** (1 new) · copy check passed · build passed (same routes as `main`).
- The new test keeps the five audit items in both the document and the registry, each quoting the brief.
- Registry sync tests confirm `pending-data.md` and the registry match exactly (90 IDs, same order).
- Checklist: only Status cells changed; Requirement text is identical to `main` and to the first committed checklist (`fb34ecc`) for all 247 rows.

**NOT DONE:** no website changes; nothing pushed (awaiting review).

**NEXT WORKING SESSION PLAN:** Review → commit and PR this branch → decide on the T2 follow-up (T2-F) before T5 → send the client the go-live blocker list (C7 first).

---

## DATE: 2026-11-24 (Session 6: T4 Design System Components)

**CONTEXT:**
- Branch `feat/t4-design-system`, created from `main` at `d8f5769` (T2 merged as PR #3, T3 as PR #4).
- The branch was first created as `feat/t4-homepage` and renamed. The roadmap numbering is unchanged: T4 = design system components, T10 = homepage.

**WORK COMPLETED:**
- **Pure logic, unit-tested** (Node, no new dependencies):
  - `src/lib/ui/cta.ts` (button destination, label, style)
  - `src/lib/ui/table.ts` (table shape check)
  - `src/lib/ui/tabs.ts` (ids, URL → tab, arrow keys, pre-paint script)
  - `src/lib/content/faq.ts` (visible items, pending detection)
  - `src/lib/seo/json-ld.ts` (FAQPage builder, safe serialisation)
  - `src/lib/internal-routes.ts` (production gate)
- **Components:**
  - `CtaButton` (in `button.tsx`), `FieldValue` (in `pending.tsx`), `SectionHeading`
  - `Card`, `ServiceCard` (whole card clickable), `TickList`, `StepList`
  - `DataTable` (a table from 640px, labelled stacked cards on phones), `NoteBox`
  - `FaqAccordion` (native details/summary plus FAQPage JSON-LD), `JsonLd`
  - `Tabs` / `TabsClient` / `TabsView` (Suspense plus `useSearchParams`; an inline script prevents a default-tab flash)
  - `CheckIcon`, `InfoIcon`
- **`/design-system` preview page:** real content from `src/content/` only; not linked; noindex; returns 404 on the production deployment (TD-19).
- **Decisions recorded:** TD-19 (internal route), TD-20 (FAQPage: approved answers only), TD-21 (tabs), TD-22 (only "Talk to a partner" is styled primary).

**CLIENT REQUIREMENTS FULFILLED:**
- Built: GEN-18 (one primary button label and style, enforced by type).
- In progress: NFR-05, GEN-07, SVC-03 (from Not started); NFR-01 updated.
- Page-level rows (CAP-02, HOME-08, HOME-17) are unchanged until their pages are built. Verified: none.

**TESTS PERFORMED:**
- `npm run check`: lint 0 problems · typecheck 0 errors · **93/93 tests** (75 earlier + 18 new) · copy check passed (63 files) · build passed. `/design-system` prerenders as static.
- **Production gate**, built locally as Vercel would:
  - `VERCEL_ENV=production`: `/design-system` returns 404. The first attempt still leaked the page `<title>` into the 404; fixed by gating `generateMetadata` too, then re-verified with no title, tabs or copy in the response.
  - `VERCEL_ENV=preview`: returns 200.
- **Browser checks** (headless Chrome, preview-env build):
  - No horizontal overflow at 1280, 390 or 360px; one h1.
  - The table is a table at 1280 and stacked cards at 390 and 360.
  - **No-flash proof:** with Next.js scripts blocked, `?industry=logistics` already shows Logistics selected.
  - Tabs: direct link, click, ArrowRight (moves focus), End, wrap-around and Home all work; the default tab clears the parameter; exactly one tab is in the tab order.
  - FAQ: Enter opens and closes, Space opens; 4 questions visible; FAQPage data holds exactly the 3 approved answers.
  - Service cards: the whole card is the link (4/4 test points per card).
- **Test-method notes:** two first-pass browser "failures" were problems with my test, not the components, and both re-tests passed:
  - Enter sent without a key character
  - a measurement taken during a smooth scroll

**NOT DONE / NOT POSSIBLE IN THIS SESSION:**
- No Vercel Preview inspected: nothing was pushed, by instruction. The production gate was verified with local `VERCEL_ENV` builds instead.
- No axe-core run (planned for T13).

**CURRENT WEBSITE STATUS:** Visible pages are unchanged. The design-system components are available, and `/design-system` exists outside production. All changes are uncommitted on `feat/t4-design-system`.

**NEXT WORKING SESSION PLAN:** Review → commit T4 → push → PR → check `/design-system` on the Vercel Preview (200) and confirm production returns 404 after deployment. Then T5 (service page template and six service pages).

### Client update (shareable)

> Hi [client contact],
>
> Progress on the website: the shared building blocks are ready. These are the buttons, content cards, step-by-step lists, comparison tables that turn into easy-to-read cards on phones, information notes, the expandable FAQ and tabbed sections. They follow your brand colours and are built to work well with a keyboard and on small screens.
>
> Next, we'll use these to build the six service pages.
>
> Regards,
> [name]

---

## DATE: 2026-11-23 (Session 5: Architecture change, no CMS)

**DECISION:** the website will not use any CMS (no Sanity, Payload, WordPress or other headless CMS). The complete site is built in the existing Next.js 16 + React 19 + TypeScript + Tailwind CSS 4 project, deployed through GitHub and Vercel, with content maintained in typed TypeScript files under `src/content/`.

**REASON (as recorded from the project decision):** to build the complete website from scratch in code on the existing stack, with no CMS dependency. Instead of client self-editing, content is maintained in code on request, backed by the developer's independent commitment to three months of complimentary content handling from the production go-live date. No further rationale was recorded.

**WORK COMPLETED (documentation only, branch `docs/no-cms-architecture` from `main` at `3be35ed`):**
- `technical-decisions.md`:
  - TD-01 and TD-02 rewritten for no CMS, with the previous Sanity versions kept and marked Superseded
  - TD-04, TD-05, TD-08, TD-10 and TD-15 revised
  - added TD-16 (content updates by request, through pull requests, plus the complimentary handling commitment), TD-17 (long-form content format) and TD-18 (website carries the client's approved branding only; no developer or unrelated company identities, no invented brands)
- `development-roadmap.md`: T2 is now "Content model and content files (no CMS)"; T13 and T14 updated (handover guide, go-live date starts the handling period); new §5 with the draft handling scope, every term marked "to agree"
- `pending-data.md`: D11 reworded (written approval of the no-CMS architecture); D12 added (written acceptance of the TECH-01, CALC-15 and MIS-14 departures); E9 updated (Sanity removed); section I added (I1–I7: approver, request channel, compliance-extension owner, after-three-months arrangement, go-live date, turnaround times, scope)
- `requirements-checklist.md` v1.2: Affects, Status and Acceptance cells updated in 29 rows (38 cell edits); header stack line and placeholder wording updated. **The Requirement column of all 246 client-brief rows is unchanged.** TECH-01, CALC-15 and MIS-14 are marked CHANGE REQUESTED · CLIENT WRITTEN ACCEPTANCE PENDING (D12)
- `project-overview.md`: stack section revised; new "Content updates and handling" section; working rules 8 (no CMS) and 9 (client branding only)
- `README.md`, `CLAUDE.md`, `.env.example`: Sanity references removed; `CLAUDE.md` gains rules 9–11
- Code comments only: `src/lib/brand.ts`, `scripts/check-copy.mjs`

**NOT CHANGED:**
- website code or content (holding page, metadata, styles)
- `sitemap.md` (it never listed a CMS route)
- the client brief and the logo files
- earlier entries in this log
- no packages installed, no external accounts touched, and the unused Sanity project (if one exists) was not deleted

**CLIENT REQUIREMENTS FULFILLED:** None. Documentation only.

**BRANDING RULE (TD-18, corrected the same session):**
- The website keeps the client's approved branding (company name, logo, colours), as the brief requires. The existing T1 branding is unchanged.
- Not allowed on the website: the developer's business name, any unrelated company name, the developer's personal name or independent business identity, or any invented alternative brand.
- *Correction:* the first draft of TD-18 wrongly treated the client's own branding as something to keep off the site, and flagged the T1 holding page as a conflict. That was corrected before commit; no website code was changed either way.

**TESTS PERFORMED:** See the validation results reported for this session. `npm run check` was run after the edits.

**CURRENT WEBSITE STATUS:** Unchanged from T1. Changes are uncommitted on `docs/no-cms-architecture`.

**PENDING TASKS:** Review and approve these documentation changes → commit and PR (on approval) → client written confirmations D11 and D12 → agree handling terms I1–I7 → then T2 (content model).

### Client update (shareable, draft — fill in names before sending)

> Hi [client contact],
>
> An update on how the website will be built and maintained:
>
> - The site will be built entirely in code on the agreed modern web stack, without a separate content management system. Your content (text, numbers, team details, FAQs, compliance dates and so on) will be kept in organised files within the website's code.
> - Because of this, your team won't edit the site directly. Instead, you send a change request, we share a preview link for you to check, and it goes live once you confirm.
> - For the first three months after the site goes live, routine content updates will be handled free of charge.
>
> To finalise this, we need your written confirmation of:
> 1. The build approach without a content management system.
> 2. That content changes will be made on request rather than by your team (this changes three items in the original brief: self-editing of site content, the compliance calendar dates and the sample MIS data).
> 3. The working details for the three months: who approves changes on your side, how requests are sent, expected turnaround times (including fast updates when compliance deadlines are extended), and what happens after the three months.
>
> Regards,
> [name]

---

## DATE: 2026-11-23 (Session 4: T1 Project Foundation, rebuilt)

**WORK COMPLETED:**
- Rebuilt T1 from scratch in the main folder, in four stages, each explained before any existing file was replaced. No dependencies added; `package-lock.json` unchanged. `next.config.ts`, `eslint.config.mjs` and `AGENTS.md` untouched.
  - **Stage 1 (new files):** `src/lib/brand.ts` (only values the brief fixes), `src/lib/format/inr.ts`, `scripts/copy-rules.mjs` + `scripts/check-copy.mjs`, `tests/inr.test.ts` + `tests/check-copy.test.ts`
  - **Stage 2:** `package.json` (+4 scripts: `typecheck`, `test`, `check:copy`, `check`); `tsconfig.json` (+`allowImportingTsExtensions`, needed for Node-run tests)
  - **Stage 3:**
    - `globals.css`: brand tokens, dark mode removed, starter Arial override removed, focus outline, reduced-motion rule
    - `layout.tsx`: brief's Home title and one-line description, `lang="en-IN"`, noindex, temporary Geist, unused Geist Mono removed
    - `page.tsx`: branded holding page with no pending data
    - `favicon.ico` and new `apple-icon.png`: downscaled from the supplied square mark, not redrawn
  - **Stage 4:**
    - `.gitignore` (+`!.env.example`), `README.md` rewritten
    - New: `.nvmrc` (24), `.env.example` (names only), `CLAUDE.md`, `.github/workflows/ci.yml`, `.github/pull_request_template.md`
- **Decision change:** no `robots.ts` `Disallow` before launch (a blocked crawler can't see `noindex`). TD-14 updated; `robots.ts` moves to T12.
- **Documentation correction (after the pre-commit audit):** the stack is now described as "approved by the client in discussions; written confirmation pending (D11)" in `requirements-checklist.md` (header and the TECH-02 requirement text), `project-overview.md`, `technical-decisions.md` (TD-01) and `pending-data.md` (D11). It previously read as if written approval had been received. Also recorded that the GitHub repository is private and must stay private.
- **Brief conflict found and handled:** "leverage" is a banned word (p.3) but required as a financial term in "Current ratio and leverage" (p.14, CAP-06). The copy check allows that phrase only.

**PAGES/FEATURES DEVELOPED:** Temporary holding page at `/`. The real homepage is T10.

**CLIENT REQUIREMENTS FULFILLED:**
- Built: GEN-11, GEN-17, BRD-02, NFR-04, NFR-06
- In progress: GEN-01, GEN-06, GEN-15, GEN-16, GEN-18, GEN-19, BRD-01, BRD-03, SEO-03, REF-02, NFR-01, NFR-02, NFR-03
- Verified: none. That needs a green GitHub CI run and the Vercel preview.

**TESTS PERFORMED (on this PC, Node 24.20.0, npm 11.19.0):**
- `npm run lint`: pass, 0 problems
- `npm run typecheck` (`next typegen && tsc --noEmit`): pass, 0 errors
- `npm test`: **19/19 pass** (8 number-formatting, 11 copy-check)
- `npm run check:copy`: pass, 5 files, 28 rules. Negative test: a planted file with `href="#"`, "sanctioned in 48 hours", "best" and "seamless" fails with all 4 found (exit 1).
- `npm run build`: pass. Routes `/` (static), `/_not-found`, `/apple-icon.png`.
- Built HTML inspected: `lang="en-IN"`; title "Virtual CFO, Business Loans & Compliance | Finient"; brief description; `robots` and `googlebot` both `noindex, nofollow`; Finient favicon (48px) and Apple icon (180px); logo preloaded; no starter text. Built CSS contains the three brand tokens and no dark-mode rule.
- The copy check caught one real problem during the build (a code comment in `brand.ts` using "Chartered Accountants"); the comment was reworded.

**NOT DONE / NOT RUN:**
- No GitHub CI run and no Vercel preview (nothing committed or pushed, by instruction)
- Page not yet viewed in a browser at 360px / desktop
- Branch protection and secret scanning not yet enabled in GitHub

**CURRENT WEBSITE STATUS:** T1 foundation complete locally, all checks green. **Nothing committed.** The brief, logos, docs and T1 code exist only on this disk.

**PENDING TASKS (to close T1):**
1. Approve the first commit on branch `chore/t1-foundation`, push and open a PR, so CI runs on GitHub
2. Connect the repo to Vercel and check the preview at 360px, 390px and desktop
3. GitHub settings: branch protection on `main` (require CI) and secret scanning
4. Then mark the T1 rows Verified

**BLOCKERS:** None for T1. Brand fonts (D2) and SVG/transparent logos (D1) still pending, with temporary handling in place.

**NEXT WORKING SESSION PLAN:** Close T1 (commit, CI, preview). Start T2 Sanity setup only after separate approval.

### Client update (shareable)

> Hi Bhavik,
>
> Today's progress on the Finient website:
>
> - The technical foundation is in place: your brand colours and logo files are set up, the site title and description come from the brief, and the browser-tab icon uses your logo mark.
> - An automatic check now blocks any wording the brief rules out (for example "seamless", "best", "guaranteed approval" or "sanctioned in 48 hours") before anything can go live.
> - Indian number formatting (₹ lakh/crore and "FY 2026-27") is ready and tested for the calculators and pages.
> - The site stays hidden from Google until launch.
>
> Next: the first preview link, then the content system that lets your team edit text and numbers directly.
>
> Still needed from your side for this stage: the logo as an SVG (or with a transparent background) and the names of your brand fonts.
>
> Regards,
> Kriti

---

## DATE: 2026-11-23 (Session 3: Documentation recovery)

**WORK COMPLETED:**
- Confirmed the only working folder is `C:\Users\LENOVO\Desktop\Client-Projects\finient-website`. The duplicate `Desktop\finient-website` (which held the planning documents and an uncommitted T1 build) was permanently deleted. It was not in the Recycle Bin and had never been pushed to GitHub (the remote has only the starter commit `90abc54`).
- Recovered from `C:\Users\LENOVO\Downloads\` (copied, originals left in place, byte-for-byte identical):
  - `requirements-checklist.md` v1.0: **246 requirements** (246 rows, 246 unique IDs, no duplicates)
  - `pending-data.md` v1.0: 77 items in sections A–H
- Added **NFR-06** (noindex until launch) to the checklist as a separate section 30, "Additional project requirements". The 246 client-brief rows are unchanged. The checklist is now v1.1 (247 rows).
- Rebuilt the five lost documents, each marked as reconstructed at the top: `project-overview.md`, `sitemap.md`, `technical-decisions.md`, `development-roadmap.md`, `daily-progress.md`.

**PAGES/FEATURES DEVELOPED:** None.

**CLIENT REQUIREMENTS FULFILLED:** None. All statuses are reset to the v1.0 state (nothing Built). The T1 work recorded in Session 2 was lost and will be rebuilt.

**FILES CREATED OR MODIFIED:**
- Copied: `docs/requirements-checklist.md`, `docs/pending-data.md`
- Modified: `docs/requirements-checklist.md` (v1.1 note under the totals line + section 30 with NFR-06; no other change)
- New (reconstructed): `docs/project-overview.md`, `docs/sitemap.md`, `docs/technical-decisions.md`, `docs/development-roadmap.md`, `docs/daily-progress.md`
- Not touched: `docs/content-brief.pdf`, the 8 logo PNGs, all code and config files

**TESTS PERFORMED:**
- `cmp` confirmed both recovered files are identical to the Downloads originals before editing.
- Requirement count verified by parsing table rows: 246 unique IDs at v1.0.

**CURRENT WEBSITE STATUS:** Unchanged Create Next App starter. Nothing committed since `90abc54`; the brief, logos and docs are still untracked.

**PENDING TASKS:** Rebuild T1 in this folder (after approval). Then the first commit on `chore/t1-foundation` (after approval).

**BLOCKERS:** None for T1. Same client-input blockers as Session 1.

**RISKS NOTED:**
- The brief, logos and docs exist only on this disk until they are committed. Recommend committing them as soon as T1 is approved.
- `sitemap.md` was rebuilt from the brief's text; the p.4 sitemap diagram could not be rendered in this session and should be re-checked.

**NEXT WORKING SESSION PLAN:** T1 Project foundation, in small stages, explaining each starter file before replacing it.

### Client update (shareable)

> No client update needed. This session was internal housekeeping with no change to the website.

---

## DATE: 2026-11-23 (Session 2: T1 Project Foundation)

> *[Restoration note]* Everything this session built existed only in the deleted folder `Desktop\finient-website` and **was lost**. None of the files listed below exist now. T1 must be rebuilt (see Session 3). The checklist statuses this session set ("Built", "In progress") are **not** carried over.

**WORK COMPLETED:**
- Checked the project folder (`Desktop\finient-website`): a fresh create-next-app project (Next 16.4.6, React 19.3.0, Tailwind 4.3.3, TypeScript 5.9). The Session 1 planning documents were **not** in the project; they existed only in Claude's workspace. They have now been added to `docs/` along with the brief PDF.
- Built T1 Project Foundation without adding any new packages, so `package-lock.json` is unchanged:
  - Brand tokens (navy, gold, cream) in Tailwind v4 `@theme`, single light theme, accessible focus ring, reduced-motion rule
  - Supplied logo files in `public/images/brand/` (unchanged); favicon and Apple icon made from the supplied mark
  - Shared constants (`src/lib/brand.ts`): legal name, "Talk to a partner", one-line description, logo references
  - Indian number formatting (`src/lib/format/inr.ts`): ₹12,50,000 · ₹25 lakh · ₹1.25 Cr · FY 2026-27
  - Automated copy check (`scripts/check-copy.mjs` + `copy-rules.mjs`) for the brief's 16 banned words, unprovable claims, loan-speed promises and reference-site mistakes
  - Unit tests (`tests/`) using Node's built-in test runner
  - CI workflow (lint → typecheck → tests → copy check → build), PR template, `.env.example`, `.nvmrc`, project README and CLAUDE.md
  - Root layout: real title and description from the brief, `lang="en-IN"`, noindex until launch
  - Holding page replacing the Next.js starter page

**PAGES/FEATURES DEVELOPED:** Branded holding page at `/` (temporary; real homepage is T10). Foundation code only.

**CLIENT REQUIREMENTS FULFILLED:**
- Built: GEN-06, GEN-11, GEN-15, GEN-16, GEN-17, BRD-01, BRD-02, NFR-06 (new)
- In progress: GEN-01, GEN-18, BRD-03, SEO-03, NFR-01, NFR-02, NFR-03, NFR-04 (CI file needs adding manually)
- None are marked Verified yet. That needs the full build on Kriti's machine, a green CI run and the Vercel preview.

**FILES CREATED OR MODIFIED:**
- New: `docs/` (8 files), `CLAUDE.md`, `.env.example`, `.nvmrc`, `public/images/brand/` (8 PNGs), `scripts/check-copy.mjs`, `scripts/copy-rules.mjs`, `src/lib/brand.ts`, `src/lib/format/inr.ts`, `src/app/apple-icon.png`, `tests/inr.test.ts`, `tests/check-copy.test.ts`
- Modified (minimal): `package.json` (4 scripts added, no dependency changes) · `tsconfig.json` (1 flag) · `.gitignore` (allow `.env.example`) · `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx` (starter content replaced) · `src/app/favicon.ico` (Next.js logo → Finient mark) · `README.md` (starter text → project README)
- Prepared but **not written**: `.github/workflows/ci.yml` and `.github/pull_request_template.md`. The `.github/` folder is protected from remote writes, so Kriti adds these two files manually (sent as downloads).
- Verified after writing: 11 key files read back from the PC and compared byte for byte with the originals, and all match. The checklist on disk has 247 rows.
- Not touched: `next.config.ts`, `eslint.config.mjs`, `AGENTS.md`, `package-lock.json`, starter SVGs in `public/`

**TESTS PERFORMED (in Claude's workspace):**
- Unit tests: **16/16 pass** (8 number-formatting, 8 copy-checker)
- Copy check on project source: **passes**. Also confirmed it **fails** (exit 1, 3 problems) when banned copy is inserted into the page, then reverted.
- TypeScript typecheck of `src/lib` and `tests` with the project's tsconfig: **0 errors** (one unneeded suppression comment found and removed)
- `package.json` / `tsconfig.json` parse as valid JSON; CI workflow YAML parses; Next 16 APIs checked against the installed docs (`next typegen` exists; `<Image priority>` deprecated → replaced)
- **NOT run (no terminal on Kriti's PC and no package installs in Claude's workspace):** `npm run lint`, full `npm run typecheck` (needs `next typegen`), `npm run build`, the dev server, the first GitHub Actions run, the Vercel preview

**CURRENT WEBSITE STATUS:** Foundation files are in the project folder but **not yet committed to Git or pushed**. No preview deployed yet.

**PENDING TASKS (to close T1):**
0. Kriti: add `.github/workflows/ci.yml` and `.github/pull_request_template.md` (downloads from this session)
1. Kriti: run `npm run check` locally and share any errors
2. Kriti: create branch `chore/t1-foundation`, commit, push, open PR → CI run + Vercel preview
3. Kriti: in GitHub settings enable branch protection on `main` (require CI) and secret scanning
4. Check the preview at 360px and desktop → mark T1 rows Verified

**BLOCKERS:** None for T1 beyond the local run. Brand fonts (D2) and SVG logo (D1) still pending, with temporary handling in place.

**NEXT WORKING SESSION PLAN:** Close T1 (fix anything `npm run check` or CI reports, verify the preview), then start T2 Sanity setup only after T1 is Verified.

### Client update (shareable)

> *[Restoration note]* This update described work that was later lost. Check whether it was sent before reusing it.

> Hi Bhavik,
>
> Today's progress on the Finient website:
>
> - The technical foundation is in place: your brand colours and logo files are set up in the project, the site title and description come from the brief, and a browser-tab icon has been made from your logo mark.
> - I've added an automatic check that flags any wording the brief rules out (for example "seamless", "best", "guaranteed approval" or "sanction in 48 hours") before anything can be published.
> - Indian number formatting is ready (₹ lakh/crore and "FY 2026-27") and tested, for use across the calculators and pages.
> - The site stays hidden from Google until launch.
>
> Next step: a final build check and the first preview link, then the content management system that will let your team edit text and numbers directly.
>
> Still needed from your side for this stage: the logo as an SVG (or with a transparent background) and the names of your brand fonts.
>
> Regards,
> Kriti

---

## DATE: 2026-11-23 (Session 1: Brief analysis and planning)

**WORK COMPLETED:**
- Read the complete 47-page client brief, including the three diagram pages that text extraction misses (p.4 sitemap, p.31 sample-MIS wireframe, p.38 lead flow).
- Inspected all 8 supplied logo PNGs. Verified brand colours by pixel sampling (Navy #13212C, Gold #B8892E, Cream #F7F5F0 match exactly). Found that none of the PNGs has a transparent background and that no font files or font names were supplied.
- Checked brand colour contrast (WCAG): gold on cream 2.9:1 (accents only), navy on cream 15:1, gold on navy 5.2:1.
- Created the project documents: requirements checklist (246 requirements), pending client inputs, sitemap, technical decisions, development roadmap, project overview.

**PAGES/FEATURES DEVELOPED:** None (planning session; no code written yet).

**CLIENT REQUIREMENTS FULFILLED:** None yet. All 246 requirements are logged and traced to PDF pages. TECH-02 (stack) is recorded as Decided.

**FILES CREATED OR MODIFIED:**
> *Correction added in Session 2:* these files were created in Claude's workspace and sent as downloads, not saved in the project folder. They were added to the project's `docs/` in Session 2.
- `docs/requirements-checklist.md` (new)
- `docs/pending-data.md` (new)
- `docs/sitemap.md` (new)
- `docs/technical-decisions.md` (new)
- `docs/development-roadmap.md` (new)
- `docs/project-overview.md` (new)
- `docs/daily-progress.md` (new)

**TESTS PERFORMED:**
- Coverage cross-check: every PDF page (1–47) maps to at least one requirement ID.
- Every bracketed client value in the brief is either in `pending-data.md` or marked PENDING CLIENT INPUT in the checklist.

**CURRENT WEBSITE STATUS:** Not started. No repository code yet.

**PENDING TASKS:** Phase 1 tasks T1–T14 (see roadmap §8).

> *[Restoration note]* The reconstructed roadmap lists T1–T14 in §2, not §8.

**BLOCKERS:**
- None for starting development.
- For launch: 🔴 items in `pending-data.md`, especially fee/loan-fee policy (A1, A3), legal details (D4), logo SVG and fonts (D1, D2), CRM choice (E1), ICAI confirmation (C7) and legal review (D8).

**NEXT WORKING SESSION PLAN:**
- T1 Project foundation: create the Next.js 16 project, Tailwind v4 brand tokens, add logo assets to `public/images/brand/`, CLAUDE.md, `.env.example`, CI workflow (typecheck, lint, unit tests, banned-words test, build), first Vercel preview.

### Client update (shareable)

> Hi Bhavik,
>
> Quick update on the Finient website. Today I completed a full review of the 47-page content brief and the logo files, and set up the project plan:
>
> - Every requirement in the brief (246 items) is now tracked against its page, launch phase and how we'll test it.
> - The Phase 1 plan (weeks 1–6) is set: home page, all six service pages, the four calculators, the interactive sample MIS, lead form with CRM and WhatsApp, and the legal pages.
> - I've put together one list of the information and decisions we need from your side. The most urgent are the fee and loan-fee policy, LLPIN, GSTIN and registered office, the logo as SVG and the brand font names, your CRM choice (Zoho or HubSpot), and the team details and photos. I'll send this list separately.
>
> Development starts with the technical foundation next session. Until each detail arrives, the site will show clearly marked placeholders, and nothing will be published with made-up figures.
>
> Regards,
> Kriti
