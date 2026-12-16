# Technical decisions log — Finient Growth Advisory website

> **RECONSTRUCTED DOCUMENT — not an exact recovered copy.**
> The original `technical-decisions.md` (created 2026-11-23) was lost when the duplicate folder `Desktop\finient-website` was permanently deleted. This version was rebuilt on 2026-11-23 from the brief, the recovered `requirements-checklist.md` v1.0, and the architecture agreed in the planning sessions.
> **Numbering:** the recovered checklist refers to **TD-01** (stack) and **TD-11** (business-loan range rule), and both keep those numbers here. The other TD numbers were reassigned during reconstruction and may not match the lost original.

**Status values:** Decided · Proposed (needs sign-off) · Open (waiting on client) · Superseded (kept for history)

> **Architecture change, 2026-11-23: no CMS.** The project no longer uses Sanity or any other CMS. All content is maintained in typed TypeScript files under `src/content/`. TD-01, TD-02, TD-04, TD-05, TD-08, TD-10 and TD-15 were revised; TD-16, TD-17 and TD-18 were added. The earlier Sanity-based versions of TD-01 and TD-02 are kept below, marked **Superseded**, so the history stays readable.

---

## TD-01 — Stack: Next.js 16, no CMS — **Decided** · client confirmed 2026-11-24 · written confirmation pending (D11)

> **2026-11-24:** the client has confirmed the decision to build the website from scratch in code, with no CMS (recorded as reported by the developer). No written confirmation is on file yet; D11 stays open until it is filed. The client's acceptance of losing self-editing (TECH-01, CALC-15, MIS-14) is a separate item, D12, and is **not** covered by this confirmation.

- **Context:** the brief (p.39) suggests WordPress or Webflow, and requires that the client's team edit text, case studies, articles and compliance dates without a developer (TECH-01).
- **Decision (2026-11-23):** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · GitHub · Vercel. **No CMS of any kind** (no Sanity, Payload, WordPress or other headless CMS) and no content database. Content lives in typed TypeScript files under `src/content/` (TD-02).
- **Consequence:** the client's team does not edit the site themselves. Content changes are made in code on the client's request (TD-16). This departs from three brief requirements (TECH-01, CALC-15, MIS-14), which need the client's written acceptance (`pending-data.md` D12).
- **Follow-up:** file the client's written confirmation of this architecture in `docs/` (TECH-02, D11).

> **Superseded (2026-11-23) — previous TD-01:** "Stack: Next.js 16 + Sanity instead of WordPress/Webflow. Decision: Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Sanity CMS · GitHub · Vercel. Why: the custom tools suit a code-based site; Sanity meets the 'editable without a developer' requirement." Next.js + Sanity had been agreed with the client in discussions; no written confirmation was received before the change. No Sanity packages were installed and no Sanity integration was built.

## TD-02 — Content in typed TypeScript files — **Decided**

- **Location:** `src/content/`, split by concern, with shared types in `src/content/types.ts`. Planned files (created in T2 onwards, placeholders only until client data arrives):
  - `site.ts`: site settings (contact details, legal identifiers, hours, tagline), all pending
  - `stats.ts`: published numbers, each with value, `asOf` date and source note (PRF-01, GEN-20)
  - `services/*`, `industries.ts`, `team.ts`, `faqs/*`, `lenders.ts`, `testimonials.ts`, `case-studies/*`, `downloads.ts`, `work-samples.ts`
  - `compliance-dates.ts` (CALC-15), `mis/*` demo datasets (MIS-14), `insights/*` (Phase 2, format per TD-17)
- **In code elsewhere:** calculator formulas (`src/lib/calc/*`), layouts and components.
- **Validation:** TypeScript types plus `tests/content.test.ts`, which fails CI if:
  - an SEO title is 60+ characters or a description 155+ (SEO-02)
  - a testimonial is over 40 words or lacks a consent date and consent reference (PRF-02, HOME-13)
  - a number lacks an `asOf` date or source (GEN-20, PRF-01)
  - a lender logo is shown without a permission flag (PRF-05)
  - an MIS chart has no "What this tells you" note (MIS-09)
  - associate profiles are not behind their single visibility flag (TEAM-03)
- Pages import content directly, so every content value has one source and numbers can't contradict each other (REF-02).

> **Superseded (2026-11-23) — previous TD-02:** "Sanity holds content; code holds logic", with validation in Sanity Studio and "never in Sanity" for personal data. Replaced by this decision and by TD-05.

## TD-03 — Hosting: Vercel, server functions in Mumbai (`bom1`) — **Proposed**

Accounts should be owned by Finient, with the developer as a member (`pending-data.md` E9).

## TD-04 — Rendering and caching — **Decided**

- `cacheComponents: true` stays on (already in `next.config.ts`); pages are static by default.
- Content is imported from `src/content/` at build time, so content pages are fully static. **No `'use cache'`/`cacheTag()` for content, no revalidation webhook, no `revalidateTag`, and no `draftMode()` preview** are needed. A content change reaches the site through a new deployment (TD-16).
- Request-time features that still need care under `cacheComponents` (e.g. form Server Actions in T8): read `node_modules/next/dist/docs/` before using any of these APIs (AGENTS.md).
- *Revised 2026-11-23:* the previous version used Sanity webhooks, `cacheTag()` revalidation and draft mode.

## TD-05 — Forms: Server Actions → CRM — **Decided** (CRM choice Open)

- One `LeadForm` component with variants (two-step, closing band, gated download, US form), so field sets stay consistent.
- Server-side validation, Turnstile token check, rate limiting (LEAD-12, LEAD-13).
- Leads go to Zoho CRM or HubSpot (E1), tagged with source and route. The email auto-reply goes from Finient's own domain (E6).
- Never ask for PAN, Aadhaar or bank account numbers (LEAD-11).
- **No personal data in the repository** (DPDP, LEG-09). Enquiries go to the CRM; uploaded documents go to the chosen secure upload service (MIS-27). For testimonials, the repo stores only the published text, the consent date and a consent reference; the signed consent stays with the client. *(Revised 2026-11-23: replaces "never in Sanity".)*

## TD-06 — Charts: Apache ECharts, loaded on demand — **Decided** (named in the brief, p.33)

Client component, imported only when the chart area is reached. A static image and text summary are shown first (MIS-15).

## TD-07 — Testing without extra dependencies at T1 — **Decided**

- Unit tests use Node's built-in test runner (`node --test`) with TypeScript type stripping, so T1 adds no packages.
- Calculator formulas live in `src/lib/calc/*` as pure functions with tests (CALC-01…15, MIS-23).
- Revisit if component tests are needed (e.g. Vitest + Testing Library); adding them would be its own decision.

## TD-08 — Automated copy check — **Decided**

A script (`scripts/check-copy.mjs`) scans everything under `src/`, which includes the content files in `src/content/`, for the brief's banned words (GEN-17), unprovable claims (GEN-15), loan promises (GEN-16) and reference-site mistakes (REF-02). It runs in CI and fails the build. *(Revised 2026-11-23: no separate CMS-content scan is needed.)*

## TD-09 — Single light theme — **Decided**

- The brand is navy, gold and cream; the site does not switch to dark mode automatically.
- The starter's `prefers-color-scheme: dark` rule is removed in T1.
- Dark bands (e.g. a navy footer) are a design choice, not a theme.

## TD-10 — Pending client values shown as visible placeholders — **Decided**

- Bracketed brief values are stored in content files as a typed pending marker that points to its `pending-data.md` item (for example `{ pending: "B2" }`), and render through one placeholder component that is visibly marked (NFR-05).
- A planned `npm run check:pending` script (T2) lists every pending value with its `pending-data.md` ID. Launch (T14) requires zero pending values in P0 content.
- Sections that need proof, such as testimonials and case studies, hide themselves until approved content exists (HOME-12, HOME-13).

## TD-11 — Business loan "indicative range" (low–high) rule — **Open**

- **Context:** CALC-05 asks for "Indicative range: ₹[low]–₹[high]", but the brief's formula (CALC-03) gives one figure.
- **Proposal for Finient to approve:** high = the formula at the user's target DSCR and rate; low = the same at DSCR + 0.20 and rate + 1 percentage point. Round both down to the nearest ₹1 lakh.
- If the result is ≤ 0, show a "no headroom for a new loan at these numbers" message, not a negative amount.
- **Needs:** Bhavik's sign-off before CALC-05 is built.

## TD-12 — Logo use until SVG or transparent files arrive — **Decided (temporary)**

- All 8 supplied PNGs have solid white or navy backgrounds. Header and footer backgrounds must match exactly (`#FFFFFF` or `#13212C`), or the logo shows a box.
- Light header: horizontal colour PNG. Dark areas: horizontal or stacked reversed (navy) PNG.
- Favicon and Apple icon: generated from the supplied mark, not redrawn.
- Replace all of these when SVGs arrive (BRD-04, D1).

## TD-13 — Fonts — **Open** (temporary choice in T1)

- No font names or files were supplied (BRD-03, D2).
- T1 uses a clean sans-serif through `next/font` as a stand-in, defined as one token so swapping it is a one-line change.
- *Updated 2026-12-02 (TD-27):* Newsreader is added as a temporary display face for H1 and H2, also one token (`--font-display`). Both stand-ins are replaced when the brand fonts arrive (D2).

## TD-14 — Search indexing blocked until launch — **Decided**

- The root layout sets `robots: noindex, nofollow` (with the same for `googleBot`) until T14 (NFR-06).
- **No `robots.txt` `Disallow` before launch** (revised in T1, 2026-11-23). A crawler blocked by `robots.txt` never fetches the page, so it can't see the `noindex` tag, and the URL can still be listed if linked from elsewhere. The meta tag alone is the reliable signal. Vercel preview deployments also send their own `X-Robots-Tag: noindex` header.
- `src/app/robots.ts` is added with the sitemap in T12 (SEO-07).

## TD-15 — Package versions — **Decided**

- Versions are pinned as installed: `next` 16.4.6, `react` / `react-dom` 19.3.0, `tailwindcss` 4.3.3.
- No CMS, database or headless-content packages (TD-01). Any new dependency needs its own recorded decision. *(Revised 2026-11-23: the Sanity compatibility note was removed.)*

## TD-16 — Content updates by request, through pull requests — **Decided** (client written acceptance pending, D12)

- Every content change follows the same path: the client's named approver sends a request → the developer edits the content file on a branch → CI runs → a Vercel preview link is shared → the client's approver confirms → merge → automatic production deployment.
- Git history on GitHub is the change log and the content backup (TECH-08). There is no separate content database to export.
- **Complimentary content handling, 3 months from the production go-live date:** the developer has made an independent commitment to handle routine content updates free of charge for three months after the production go-live date. The following are **not yet agreed in writing** and must be settled with the client (`pending-data.md` D12, I1–I7):
  - scope of "routine content updates", and what is excluded
  - response and turnaround times, including a faster turnaround for compliance deadline extensions (CALC-15)
  - the request channel
  - the client's named content approver(s)
  - the arrangement after the three months
- See `development-roadmap.md` §5 for the draft scope.

## TD-17 — Long-form content format — **Decided** for legal pages, **Open** for Insights

- Legal pages (T7) are written as TSX components with text from the approved legal drafts. No new dependency.
- The format for Insights articles (Phase 2, SEO-08) is decided before that work starts. MDX would add packages, so it needs its own decision under TD-15.

## TD-18 — Website branding: client brand only, no other identities — **Decided** (2026-11-23, corrected the same day)

- **The website carries the client's approved branding**, as the brief requires: the company name Finient Growth Advisory LLP, the supplied "Coin Stack" logo files and the brand colours (GEN-01, BRD-01, BRD-02, LEG-01/02). The existing T1 branding in `src/app/layout.tsx`, `src/app/page.tsx` and `src/lib/brand.ts` stays as it is.
- **Not allowed anywhere in website content** (copy, headings, metadata, footer, branding, placeholders or sample content):
  - the developer's own business name, or any unrelated company name
  - the developer's personal name or independent business identity
  - any invented alternative brand identity for the client
- **Fictional demo company (MIS-01…03):** the brief requires a fictional company for the sample MIS and other showcase pieces. Its name is supplied by the client and checked on the MCA portal (`pending-data.md` F1). It is never invented by the developer.
- The developer's complimentary content handling (TD-16) is a documentation matter only and is not credited on the website.

> **Correction (2026-11-23):** the first version of TD-18 said no company or brand identity should be added to website content, and flagged the existing client branding as a conflict. That was wrong. The restriction covers only the developer's identities and invented brands; the client's approved branding must stay on the public website.

## TD-19 — Internal design-system preview route — **Decided** (T4, 2026-11-24)

- `/design-system` shows every shared component with real content from `src/content/`. No invented copy.
- **Not linked** from the header, footer or legal links (unit-tested). Listed in `INTERNAL_ROUTES` (`src/lib/internal-routes.ts`) so the sitemap in T12 can exclude it.
- **noindex** (page metadata, as well as the site-wide pre-launch noindex).
- **Unavailable on production:** a server-side check of Vercel's `VERCEL_ENV` returns 404 when it is `production`, in both the page and its `generateMetadata`. The metadata also has to be gated, because a static `metadata` export still put the page title into the production 404. Available locally (`VERCEL_ENV` unset) and on Vercel Preview (`preview`).
- Verified locally by building with `VERCEL_ENV=production` (404, no page title or content in the response) and `VERCEL_ENV=preview` (200). Still to confirm on a real Vercel Preview deployment.

## TD-20 — FAQPage structured data: approved answers only — **Decided** (T4)

- `FaqAccordion` emits FAQPage JSON-LD built by `faqPageJsonLd()` (`src/lib/seo/json-ld.ts`).
- Left out: questions with `hiddenUntil` (e.g. fee answers, LEG-10) and any answer that still contains a pending value, so placeholders never reach search engines. The page itself still shows pending answers as marked placeholders.
- Serialised with `<` escaped as `\u003c`, per the Next.js JSON-LD guide.
- Homepage set today: 6 questions, 4 shown on the page, 3 in the structured data.

## TD-21 — Deep-linkable tabs without a default-tab flash — **Decided** (T4)

- `Tabs` (server) wraps `TabsClient` in a Suspense boundary. `TabsClient` reads the active tab with `useSearchParams` and updates `?<param>=` with `history.replaceState`, which Next.js keeps in sync. The rest of the page stays statically prerendered (`/design-system` builds as static).
- The Suspense fallback is the full static tab markup (every panel present for search engines and no-JS visitors), followed by a small inline script that applies `?<param>=` during HTML parsing, before first paint and before React loads. Direct links to a non-default tab never flash the default tab. Verified by loading `?industry=logistics` with Next.js scripts blocked: the right tab was already selected.
- WAI-ARIA tabs pattern: tablist/tab/tabpanel, `aria-selected`, `aria-controls`, roving tabindex, ArrowLeft/ArrowRight (wrapping), Home/End, automatic activation. Choosing the default tab removes the parameter.

## TD-22 — Only "Talk to a partner" uses the primary button style — **Decided** (T4)

- `CtaButton` renders every content button (`Cta`). Destination, label and style come from `src/lib/ui/cta.ts`.
- Only `kind: "primary"` (always `PRIMARY_CTA`) gets the filled primary style. Download, enquiry and link buttons are secondary, so the one primary action looks the same everywhere (GEN-18). For example, both IPO hero buttons are secondary, because neither is "Talk to a partner".
- Until T8, download and enquiry buttons go to `PRIMARY_CTA_HREF` (`/contact`). No download files or booking flows exist yet.

## TD-23 — Pending values never reach the public site (launch guard) — **Decided** (2026-11-27)

- Before launch, pending client values render as visible, identifiable markers (`PendingMark`, `data-pending`) on dev and Vercel Preview builds.
- **At launch** (T14), the production deployment sets `SITE_LAUNCH=true`. A build that would render any pending value then **fails**, naming the `pending-data.md` item (`src/lib/launch.ts`). Unfinished bracketed placeholders can't be published, and nothing is invented to fill them.
- Pending phone and WhatsApp actions are guarded the same way. Exception: the grey testimonial placeholder blocks (Addendum 2 §6) are shown in every build, including launch, until approved testimonials are supplied. They contain no bracketed or invented text (no quotes, names or ratings), so they do not trigger the guard. *Correction 2026-11-27 (Session 10): an earlier version of this decision hid them in launch builds; that was not requested by the client and contradicted Addendum 2 §6.* Partner photos (C1, C2) are not guarded either: until real photos arrive, the partner cards show monogram initials, which are acceptable at launch (client decision 2026-11-27). The initials are decorative (`aria-hidden`); the partner's name is in the card heading, so nothing implies a real photograph is shown.
- **No internal notes reach visitors** *(reconciliation, 2026-11-27)*. Placeholders that are allowed at launch carry no status wording, tooltips or item IDs that a visitor can see or hear: the testimonial blocks show only their service tag (the line "Testimonial awaiting client approval" was removed), and the partner monograms no longer have a "Photo to follow (C1)" tooltip or a screen-reader "Photo to follow" line. The `data-pending` attributes stay for QA; they are not displayed.
- The legal-review requirement (D8) is internal only and is no longer shown in the footer.

## TD-25 — One source for published numbers — **Decided** (2026-11-27)

- `src/content/stats.ts` holds every published figure: Addendum 2 §2's six confirmed figures with their exact labels, and the brief's numbers still pending for later pages (B2, B5, B7). Each confirmed figure records the client document it came from.
- All confirmed figures share one as-of date (`STATS_AS_OF`, pending B16, "Figures as of [31 October 2026]"). The as-of line is built from it and shown wherever the figures appear, so the proof rule (p.24, GEN-20) holds and a launch build can't publish undated figures.
- The homepage trust strip, the hero sub-head, the homepage FAQ and the SEO descriptions read the figures and the lender count ("[30]+", B4) from this file, so the same claim reads the same everywhere (Addendum 2 §2) and the counter can be kept equal to the Lending Partners page.
- Replaces the earlier model (T2), which held the brief's seven bracketed numbers while the homepage defined its own copies.

## TD-24 — Route registry: no dead links — **Decided** (2026-11-27)

- `src/lib/routes.ts` lists the built public pages (`LIVE_ROUTES`, only `/` today).
- `SmartLink` (text links, menus, chips, cards) and `ButtonLink` (buttons) link only to live routes. Before then:
  - text renders unlinked, with no hover cues
  - buttons render as visibly unavailable (`aria-disabled`, dimmed, not clickable)
  - arrow links ("Explore the full sample MIS", "Meet the team") are hidden

  No link 404s, and no button suggests a download, form or tool that isn't live.
- When a page ships, add its route to `LIVE_ROUTES`. Every link to it across the header, footer and content switches on automatically.

## TD-26 — Homepage hero film — **Decided** (2026-12-01, hero treatment replaced 2026-12-03 with concept C)

- **History.** The first film (Google Veo export with a visible mark and C2PA credentials) was served unaltered at `public/videos/finient-hero.mp4` because a re-encode would break its credentials. On 2026-12-02 a watermark-free export without credentials replaced it (`finient-hero-clean.mp4`, 5.98 MB, served byte-identical). Both files and their posters are now removed from `public/videos/`.
- **Master.** `docs/finient-hero-master.mp4`, a byte copy of the watermark-free export (1280×720, 16:9, 7.92 s, 24 fps). Kept out of Git and never edited; every served file is encoded from it.
- **Encodes (2026-12-03, ffmpeg 6.1, libx264, preset slow, High profile, yuv420p, audio removed, `+faststart`):**
  - `public/videos/finient-hero-1280.mp4`: 1280×720, CRF 25, 1,810,993 bytes (budget 2 MB).
  - `public/videos/finient-hero-960.mp4`: 960×540, CRF 26, 968,523 bytes (budget 1 MB; CRF 24 and 25 were over).
  - First-frame posters: `finient-hero-1280-poster.webp` (47 KB) and `finient-hero-960-poster.webp` (32 KB).
  - Paths and sizes live in `src/content/home.ts`; `tests/site-rules.test.ts` checks the size, width, ratio and posters of each file.
- **Branding.** The film is tinted to the brand: a navy layer with `mix-blend-mode: color` makes it a navy duotone, a gradient shade darkens the side the copy sits on, and a slow scale drift (1 → 1.06 over 24 s) runs only while the film plays and only under `prefers-reduced-motion: no-preference`.
- **Composition (concept C).**
  - From 1024px: the film is full-bleed behind the hero. Copy sits on the left over the darkest part of the shade; the Sample MIS card (HOME-03) sits on the right as a glass panel.
  - Below 1024px: the film fills a box at the top (5:6, at most 58% of the viewport height; 16:9 from 768px), the H1 overlaps its bottom on a navy fade, then the subhead, offer pills, buttons and card. The box is reserved by its aspect ratio and shows the poster first, so nothing shifts.
- **Opening sequence** (first visit in a browser session only):
  - Navy cover; the logo's six stacked bars grow in, then sweep right as a mask that uncovers the film (about 1.2 s). The H1 lines then rise one by one and the card settles; its customer bars draw in. Total about 2.2 s.
  - Never blocking: the subhead, buttons and navigation are visible and usable throughout, and there is no skip control to find. The cover takes no pointer events.
  - A small inline script decides before first paint (session storage, reduced motion, Save-Data), so no visitor sees the cover flash. CSS reveals everything after 3 s if the script runs but JavaScript fails. The sequence is skipped if the page took more than 2.5 s to hydrate.
- **Playback (`HeroFilm`, client component):** muted (attribute and property), loop, `playsInline`, `autoPlay`, `preload="metadata"`, no controls, no picture-in-picture or remote playback, `aria-hidden`, not focusable. The `src` is set by code (960 encode below 768px), so with reduced motion or Save-Data no video is downloaded and only the poster shows, with no opening sequence. Playback pauses when the film leaves the screen and when reduced motion is switched on.
- **Contrast.** Measured on every quarter-second frame of the film with the text hidden, at 1440, 768 and 390px (99th-percentile background luminance under each text box): the lowest result is 5.56:1, for the H1 at 1440px; body copy is 5.4:1 or better. All pass WCAG AA.
- **Before launch:** the client should approve the film, since it is AI-generated imagery (generic offices, people and a trading-floor screen; no client data, names or claims).

## TD-27 — Visual design system: editorial, restrained — **Superseded** by TD-32 (2026-12-03)

*Kept for the record. The type, palette and homepage parts below are replaced by concept C (TD-32); the accessibility rules still apply.*

Applies across the site through the shared components, so later pages inherit it. No content, figures, links or behaviour change.

- **Type:**
  - Newsreader (an editorial serif, loaded with the built-in `next/font`, no new package) for H1 and H2 at a light weight with tight tracking.
  - Geist for everything functional: body copy is 15–17px, larger than before.
  - Element defaults sit in `@layer base`, so component utilities always win.
- **Colour:** navy, cream and white carry the page. `ink` (#0D1820, the brand navy deepened) is used for the hero stage and the closing band. Gold is only an accent: rules, numerals, the primary button on dark, one data highlight.
- **Shape:** near-square corners (2–4px) and hairline rules replace rounded-2xl cards, pills and round badges. Icon buttons stay circular. No resting shadows on cards; one soft shadow on floating panels.
- **Buttons:** 48px high, near-square. The primary carries an arrow that nudges 3px on hover (none under reduced motion); secondary is a hairline outline that fills on hover. Disabled (not yet live) buttons keep their shape at 50% opacity (TD-24).
- **Navigation:** typographic links with a gold underline that draws in on hover or when a menu is open. Dropdowns are hairline panels with a gold top rule; the mega-menu has two columns with one line each. The mobile menu is a full-width sheet with eyebrow group labels.
- **Homepage art direction:** each band has its own layout instead of a heading over a card grid.
  - Sticky-heading split (pain points, FAQ), numbered editorial index (services), navy statement band with an emphasised comparison column (why one firm), timeline (how we start), paper "pack" (monthly deliverables), hairline grid (tools), large serif type (industries), portrait profiles with a pull-quote (partners), asymmetric ink closing band.
  - Tones alternate white, cream and navy. The trust strip is a white hairline ledger under the hero.
- **Hero (with TD-26):**
  - The Sample MIS card is a translucent ink instrument panel with a hairline grid, white tabular figures and a gold top rule, instead of a white slab.
  - The one data accent: the customer above Addendum 2's 30% concentration threshold is drawn in gold.
  - The film's ratio comes from the asset's own size. Its bottom-right (watermark) corner is never masked, cropped or covered.
- **Footer:** the approved one-line description (GEN-11) as a serif brand statement with the primary action; three link columns; contact details as a labelled strip; social links; a calmer legal block. The text is unchanged and the footer stays exact navy for the reversed logo (TD-12).
- **404 page:** added, in the same system, with plain interface wording only.
- **Accessibility:** all text measured at WCAG AA or better at 360, 768 and 1440px. Focus outlines are kept outside the CSS layers so no utility can remove them. Entrance motion is opt-in (`prefers-reduced-motion: no-preference`).

## TD-28 — Service pages: shared blocks, distinct pages — **Decided** (2026-12-02, T5)

- **Structure.** The brief asks for "one reusable template" (SVC-01), but it also gives each page different sections. The six pages therefore share building blocks (`src/components/service/`: hero, FAQ band, related services, closing, structured data, testimonial band) and each composes its own bands in the brief's order (`src/app/<slug>/page.tsx`). No page carries a section the brief doesn't give it.
- **Content.** Page content lives in `src/content/services/pages.ts`, typed per page (`types/service-pages.ts`), word for word from the brief and updated by Addendum 2. Pending values use the existing pending-data IDs.
  - Claims that depend on a document not yet received (PTINs G1, WISP G2, consent template G3) are shown as pending, not stated.
- **FAQs.** All 41 Addendum 3 questions live once in `faqs/addendum3.ts`. The homepage set picks its six from there, and each service page shows its group(s) (Capital Advisory shows two). US Taxation keeps the brief's own FAQ.
  - Each question keeps an anchor id, and each page emits one FAQPage block.
  - Q39 (investor introductions) stays hidden until A6 is decided.
- **Metadata.** `pageMetadata()` takes the brief's SEO titles (absolute) and descriptions, with a canonical path. The canonical becomes absolute once the domain is set (A9).
  - A description that still contains a pending value fails a launch build (TD-23 extended to metadata).
  - The CFO description's "MIS by the 10th" uses the pending MIS day (A11).
- **Links.** The six routes are added to `LIVE_ROUTES` (TD-24), so the header mega-menu, mobile menu, footer and homepage service index link to them automatically.
  - Tool, contact, download and Lending Partners buttons stay unavailable until those pages exist.
  - A test checks that every live route has a page file.

## TD-29 — Company pages and the enquiry form (preview) — **Decided** (2026-12-02, T6/T8)

- **Pages:** `/about`, `/team`, `/industries`, `/faq`, `/lending-partners` and `/contact`, all in the TD-27 system.
  - Copy is Addendum 2 or the brief, word for word. Where the brief gives no H1 (Team, Contact, FAQ), the page reuses approved copy: the homepage band title, the closing-band heading, and "Frequently asked questions".
  - FAQ sits in the footer, not the header: the brief fixes the About menu (p.4). Service-page FAQ bands link to it ("All questions").
- **FAQ page:** all 41 Addendum 3 questions from the shared source, in seven groups. Tabs on wide screens, a dropdown on phones, a search box, closed accordions and one FAQPage block.
  - A question anchor (/faq#cfo-lock-in) opens its group and the question.
  - Without JavaScript, every group is shown in full.
- **Team:** Addendum 2 §3, Partners then Associates; never "Partner" on an associate card.
  - Associate profiles show on preview builds only; a launch build leaves them out while `TEAM.associateProfiles` is "hidden" (ICAI, C7).
  - Monograms stand in for photos; no LinkedIn icons until links exist.
- **Lending Partners:** names as text, no logos. A launch build fails until Finient confirms the final list (B11), so no unconfirmed lender is ever published.
- **Enquiry form (T8, preview):**
  - Fields are the brief's: two steps for India; a separate US firm form when arriving from US Taxation. Rules live in `src/lib/lead/enquiry.ts`, shared by the browser and a server action.
  - No PAN, Aadhaar or bank fields. Consent wording is the brief's and never pre-ticked. A honeypot catches bots.
  - **No delivery is connected** (no CRM, email or WhatsApp provider configured; E1, E6, E7). The server action validates and returns "preview"; nothing is stored, logged or sent, and the form says so before and after submitting.
  - A launch build fails on `/contact` until delivery is connected (TD-23).
  - Submission goes through `onSubmit` + `startTransition`, not `<form action>`, because React resets a form after an action and would wipe what the visitor typed when there are errors.
- **Buttons:** "Talk to a partner" and enquiry buttons open `/contact`, with the service preselected (`?service=`). Download buttons now point at their gated download, which is not built (`/downloads/<id>`), so they stay unavailable instead of sending people to a form while promising a file.
- **Accessibility:** a contrast audit of every page found small labels below AA in the shared data table and a few page labels; they are fixed (0 failures at 1440 and 390px).

## TD-30 — Purposeful interactions — **Decided** (2026-12-02)

Each interaction answers a specific visitor question; none is decorative.

- **Shared rules for every interaction:**
  - Content is never hidden without JavaScript: client components render the full content until hydrated (`useSyncExternalStore`), and only then add controls.
  - Controls are native (radio groups, checkboxes) or follow the WAI-ARIA tabs pattern with arrow keys.
  - Motion is off under reduced motion.
- **What each interaction does:**
  - **Scroll reveal** (`Reveal`, in every `SectionHeading`): below-the-fold headings fade and rise 12px once. Anything already on screen is never touched.
  - **In-page navigation** (`PageNav`) on the six service pages: a sticky bar of the page's sections with a scroll-spy (the last section whose top has passed the bar) and the page's main action on wide screens. Plain anchors; sections carry `scroll-mt` to clear the bar.
  - **Interactive stages** (`InteractiveSteps`): CFO's first 90 days, Capital Advisory's six steps, the IPO path, US onboarding. A rail of stages with a progress line and a detail panel on wide screens; every stage in full on phones.
  - **CFO plan finder** (`CfoPlans`): the visitor picks a turnover band taken from the plans' own "Typical turnover" row, and the matching plan is highlighted (listed first on phones). Until then the "Most chosen" plan (brief) is highlighted. Nothing is calculated.
  - **Compliance frequency filter** (`ComplianceAreas`): "what happens monthly?" Filters come only from each area's own "How often" text.
  - **Industries sector explorer** (`SectorExplorer`): the brief's eight sectors one at a time, with a list on wide screens. Anchors (`/industries#logistics`) still work.
  - **Lending Partners directory** (`LenderDirectory`): search by name and filter by type across Addendum 2's 30 names.
  - **FAQ:** each topic shows its number of visible questions (announced as "8 questions").
- **Capital Advisory tabs:** each tab opens with who it is for (Addendum 3 Q2, word for word), so business and personal finance read as separate.
- **Contact:** "How we start" (the homepage band, with its pending numbers) shows what happens after an enquiry (LEAD-10).
- **Conditional field:** turnover band is optional when the only need is a home loan or LAP. It is a business question, and Addendum 3 Q2 says those loans serve individuals. The same rule is enforced on the server. This is a small, documented departure from the brief's form, where every field is required.

## TD-31 — Free tools, interactive sample MIS, footer clean-up — **Decided** (2026-12-02)

- **Scope (at Finient's request, 2 Dec 2026):**
  - `/tools`, `/sample-mis` and the six tools are built and live in the route registry (TD-24).
  - The Finance Health Check and Compliance Calendar are brought forward from phase 2. The calendar ships as an interface only.
- **Charts without a dependency:**
  - The brief suggests Apache ECharts (MIS-15). Adding it needs a recorded decision, and the few chart forms used (columns vs target, ageing bars, a line against a limit, a waterfall, stacked columns) are small enough to draw as inline SVG (`src/components/charts/chart-kit.tsx`). So no package is added.
  - Each chart has a legend when it has two series, a hover tooltip, a text summary (`role="img"` + `aria-label`) and a "View as table" disclosure. The server renders the default state, so text is readable before JavaScript runs.
  - Colour: navy carries actuals. `#a67b28`, a deeper brand gold at 3:1 or more on white and cream (palette validator), carries targets, limits and the second series. Slate marks reductions in the waterfall.
  - Navy fails the categorical "chroma floor" check because it is the brand's near-neutral ink. This is accepted: there are never more than three series, and every series is also labelled.
- **Sample MIS data (`src/content/sample-mis.ts`):**
  - The data is typed TS, not a sheet or CMS (TD-01). It covers Manufacturing (Demo Manufacturing Co.) and a drafted Logistics company, whose name is pending (F1).
  - Twelve months, calibrated so the year matches Addendum 2 §7 exactly: sales ₹4,822 lakh, material 65.9%, overheads 21.3%, EBITDA ₹617 lakh (12.8%), finance cost ₹84 lakh, EBTDA ₹533 lakh, CC ₹722 of ₹800 lakh, bank ₹62 lakh, ₹59 lakh past 90 days with Customers C and E. `tests/sample-mis.test.ts` locks these totals.
  - The monthly split, logistics data, budget, 13-week model, compliance statuses and issues are a **draft for Finient to correct (F2)**. The page says so with a pending marker, and a launch build fails until F2 is settled.
  - The "What this tells you" notes are drafted by rule from the numbers on screen (finding, then action), so they always match the selected industry and month. Finient replaces the wording.
- **Before and after:**
  - Both sides are rendered from the same month's data: a Tally-style P&L export in full rupees, and a one-page MIS in ₹ lakh. Finient's own images (F5) can replace them.
  - The slider is a native range input over the panel, so it works with mouse, touch and arrow keys, and has a visible focus ring. It appears on `/sample-mis`, homepage band 5 and the CFO page.
  - *2026-12-03:* below 640px half a page is too narrow to read, so a two-option switch (Tally export / Finient MIS, native radio buttons) shows one whole side at a time. The slider is unchanged from 640px.
- **Calculators (`src/lib/finance/calculators.ts`):**
  - The formulas are the brief's, with unit tests against independently computed figures.
  - The business-loan range is not defined in the brief. "High" uses the target DSCR; "low" uses a DSCR 0.25 stricter. This is explained on the page and needs Finient's confirmation.
  - The bracketed defaults ([10.5]%, [8.5]%, [10]%, age cap [60/65]) show pending markers (A15). The age cap can be switched between 60 and 65.
  - Inputs keep what the visitor types, regroup amounts the Indian way, and explain any invalid, zero or negative value.
  - Every result has the disclaimer, "Talk to a partner" (TOOL-04), the brief's own button, and "Share on WhatsApp". The WhatsApp button opens wa.me with the result text only; nothing is sent until the visitor sends it.
- **Gated downloads (preview):**
  - The sample MIS pack asks name, email, mobile, company and turnover band. The Health Check report asks name, email and mobile.
  - Both share validation with the enquiry form and use a server action that stores and sends nothing. The form says plainly that no file was sent.
  - The pack files (F4), email delivery (E6) and CRM (E1) are pending. "Download a sample MIS pack" buttons now open this form (`/sample-mis#download`); other downloads stay unavailable.
- **Compliance calendar:**
  - It shows inputs and the kinds of filing that apply, never dates. The due-date sheet and its owner (F7, I3) are pending, and a launch build fails while F7 is pending.
  - The .ics file and reminders are disabled until then.
  - CALC-15 stays "client written acceptance pending (D12)".
- **Footer:**
  - It no longer shows placeholder badges.
  - Pending details (phone, email, hours, map, social, GSTIN) are left out, but the launch guard still runs for each, so a launch build cannot publish a footer without them.
  - Links show only when their page is live: Careers, Results, Insights and the unbuilt legal pages are hidden.
  - The registered office (in the identity line), the non-CA disclaimer and the loan-facilitator disclosure stay.
- **Homepage industries:**
  - The five Addendum 2 sectors are now a grid. Manufacturing, Logistics and Education show their own "What we watch" line from the /industries table, word for word, and link to that row.
  - Services and Performing arts have no approved line (A17), so they show the name only and link to /industries.

## TD-32 — Concept C palette and Archivo — **Proposed** (2026-12-03, awaiting client design sign-off, BRD-05)

- **Palette.** Concept C ("The Bar Stack") replaces the theme tokens in `src/app/globals.css`. Existing token names are kept, so other pages pick up the new values without code changes:
  - `navy` #13212C and `gold` #B8892E (brand, unchanged), `ink` #0D1820 (unchanged)
  - `gold-light` #C99A3F (hover on gold), `cream` #EEEAE2 (warm stone band colour, was #F7F5F0)
  - new: `ash` #CBD1D5 (empty bars, quiet rules), `graphite` #4E5A64 (secondary text, AA on white and stone)
  - Gold stays an accent and large-text colour only; body text is never gold on a light ground.
- **Type.** Archivo (variable, with the width axis) via the built-in `next/font`, for both text and display; no package added. Headings use a wider cut (`font-stretch` 108–125%) at weight 650–700. Newsreader and Geist are removed: nothing else used them.
- **Motif.** The logo's stacked bars carry information on the homepage: customer share in the MIS card, the six-bar "Sound familiar?" meter (gold at two ticks), markers on service rows, and the four "How we start" steps filling 25/50/75/100%. The proportions come from `MARK_BARS` in `src/lib/brand.ts`.
- **Buttons.** Fully rounded. The primary button is gold with navy text on both light and dark grounds; this applies across the site through `src/components/ui/button.tsx`. The enquiry form's "Continue" step button became secondary, so only the final submit is primary.
- **Logos.** Logo areas stay exactly #13212C or #FFFFFF (TD-12); the cream change does not touch them.
- **No decorative bars.** A bar appears only where its length means something. The trust strip shows numbers and labels only (BRD-05).
- **Mid-page bands (2026-12-03, second pass).**
  - "How we start": large step numerals on one ledger rule; each step's bar fills its share of a track that stands for all four steps.
  - The monthly inbox is set as the pack itself: a numbered sheet (01–06) on a small stack of earlier months.
  - Industries become a typographic index (large sector names on ledger rules) instead of a card grid. Services carry 01–06 ledger numbers; the trust strip sits on hairline rules.
  - Testimonial placeholders keep only their service tag and grey lines, now with a grey opening quote mark. Partner monograms are larger.
  - A gold ledger rule runs down the left margin through the middle of the page (from 1280px), drawn to match how far the visitor has read. It is decorative (`aria-hidden`), scroll-scrubbed with a transform only, and absent under reduced motion. A second variant (short lead-in rules before each heading) was tried and dropped: too faint to add anything.
  - `gold-deep` (#A67B28, the chart gold from TD-31) is added for large gold text on white or stone: 3.8:1 on white, where brand gold is 3.2:1.
  - Text is at least 15px everywhere on the homepage, including the before/after facsimile, the enquiry form's step labels, pending markers and the footer.
- **Scope.** Only the homepage is redesigned. Other pages keep their layouts with the new tokens, font and buttons.
- **Status.** Proposed until the client signs off the design (BRD-05).

## TD-33 — GSAP for the homepage motion — **Decided** (2026-12-03)

- **What.** `gsap` 3.15.1 (exact version), with its bundled ScrollTrigger plugin. It is the only package added for concept C. Since 3.13 every GSAP plugin is free, including for commercial use.
- **Why.** The opening sequence needs one timeline with overlapping steps (bars grow, sweep as a mask, lines rise, card settles, bars draw) that can be reverted cleanly; scroll-triggered draws need a reliable "once in view" trigger. GSAP does both with transforms and opacity only.
- **Alternatives considered.**
  - *CSS only:* the keyframes and delays are possible, but chaining by offsets, cleaning up after the sequence and running it only once per session become hard to read and fragile.
  - *Motion (Framer Motion):* good for component state, but the hero sequence is imperative and spans server-rendered markup; GSAP's timeline fits it better and avoids wrapping server components in client ones.
- **Rules.**
  - GSAP runs only in client components (`src/lib/motion/gsap.ts` registers ScrollTrigger once). Each component scopes its work in `gsap.context()` and reverts on unmount.
  - Only `transform` and `opacity` are animated. Reduced motion shows the final state with no animation.
  - Outside the hero, motion appears only where it answers the visitor (ticking a checklist row, opening a row) or carries information (bars filling as they come into view, the trust-strip counters).
- **Note on numbering.** The brief for this work named this decision TD-28; that number was already taken by the service pages (2026-12-02), so it is recorded as TD-33.

## TD-34 — Temporary illustrations of people at work — **Decided** (2026-12-03), to be replaced before launch

- **What.** Three photographs of people at work between the data-heavy homepage bands: two people going through printed statements at a desk ("How we start"), a colleague talking two others through a report on a laptop (monthly inbox), and someone reading figures on a tablet beside a factory floor (industries).
- **Source.** AI-generated with Google Stitch for the client preview (several options per scene; the best kept). Originals are in `docs/illustrations-originals/` (kept out of Git); the site serves WebP copies (57–80 KB) from `public/images/illustrations/`.
- **Rules.**
  - Temporary: each entry in `src/content/illustrations.ts` carries `temporary: true`, and real photographs replace them before launch.
  - They show no one from Finient and no client. No caption, and never presented as the team, partners, clients or a testimonial. No "CA" labels, certificates, readable text, logos or brand names (checked at full size).
  - Alt text describes the scene only; a test rejects names, roles, credentials or the firm's name in it.
  - At most three on the homepage, lazy-loaded below the fold in fixed-ratio frames, so nothing shifts while they load.
- **Replacing them.** Overwrite the file of the same name with a WebP of any size (it is cropped to its frame) and set `temporary: false`. No code change. Components use them only through `src/content/illustrations.ts` (tested).
- **Before launch:** the client should approve them like the hero film (TD-26), or supply real photographs.

## TD-35 — The free tools as flagship features — **Decided** (2026-12-03)

- **What.** Each tool page leads with its result. The navy result panel opens with one large figure that updates as the visitor types, drags or taps. Under it are a visual drawn from the calculator's own numbers and a "What this means" sentence, with the disclaimer beside the result.
  - Business loan: where the cash profit goes (existing loans, free for a new loan, the DSCR cushion).
  - Home loan: income limit against the loan-to-value limit, with the one that applies marked.
  - EMI: principal against interest.
  - Working capital: the cash cycle as two timelines and the gap between them.
  - Health Check: a gauge that fills as questions are answered, plus live points by area.
  - Compliance Calendar: a year board of the filings in scope, every month hatched "awaiting verification". It still shows no dates (F7).
- **Inputs.**
  - Amount fields gain a slider: log scale, values rounded to two significant figures.
  - Some fields gain one-tap quick picks (tenure, DSCR, FOIR, loan amount).
  - The number field still takes any exact figure, and the amount is echoed under it in Indian form.
  - Sliders, quick picks and answer buttons are at least 48px tall. Sliders are native range inputs, so arrow keys work.
  - On phones, a slim bar pinned to the top of the calculator keeps the headline figure in view.
- **Logic.**
  - `src/lib/finance/calculators.ts` is unchanged.
  - The "What this means" sentences (`src/lib/finance/explain.ts`) and the slider scale (`src/lib/ui/slider-scale.ts`) are pure functions with tests. They only restate inputs and results.
  - The example figures each tool opens with live in `src/lib/finance/examples.ts`. The homepage and /tools cards preview those same results through the same calculator code, labelled as examples.
- **One wording fix.** The home-loan result no longer prints the LTV band's ratio as "% of the value". For a ₹1 Cr property it showed ₹75 lakh as "80% of the value", which reads wrong. It now says what the loan-to-value rule allows "on this property".
- **Text size.** The 15px floor now covers the tool pages, /tools and the sample MIS:
  - the eyebrow label (site-wide)
  - chart labels and legends (chart padding widened to fit)
  - the MIS explorer's labels and tables
- **Layout shift.**
  - Each tool's result and ticker keep their boxes fixed while the web font swaps in, so CLS is 0 on the calculators.
  - The shared tool-page hero still shifts slightly on a slow first load (Compliance Calendar 0.020, live before this change 0.033). The cause is the wide display heading rewrapping when Archivo replaces its fallback.

## TD-36 — "Try the tool" prompt card — **Decided** (2026-12-03)

- **What.** A small card suggesting one free tool appears at the bottom right once the visitor is halfway down the page. It holds a short line, the tool's name, its example result with a mini chart, "Try it free" and a close button. On phones and tablets (below 1280px) it is a compact pill just above the sticky action bar.
- **Where.** One tool per page, set in `src/lib/ui/tool-prompt.ts`. It is never site-wide and never on a tool's own page (tested).

  | Page | Tool suggested |
  |---|---|
  | Homepage | Finance Health Check |
  | Capital Advisory | Business Loan Eligibility |
  | CFO Services | Finance Health Check |
  | Compliance | Compliance Calendar |
- **Behaviour.**
  - It is not a dialog. It never moves focus and sits in a polite live region.
  - It steps aside whenever the footer or any form is on screen. Pages can mark other areas with `data-prompt-avoid`.
  - Esc or the close button dismisses it for the rest of the visit. This uses session storage only, and the site carries on if storage is blocked.
  - It rises in and its chart draws only when motion is allowed. Under reduced motion it simply appears.
- **"Try it free"** is a secondary button. The primary button text stays "Talk to a partner".

## TD-37 — Client content update from "Additional Info" (9 Dec 2026) — **Decided** (2026-12-16)

- **Source.** `docs/Additional Info 09.12.26.docx` (kept locally, not in Git): company profile in three lengths, one line per service, key facts, partner short profiles and the associate rule.
- **Service descriptions.** A new `card.summary` field holds the client's one line per service, word for word. It is used wherever a service is described: the homepage "What we do" index, service cards, the Services mega-menu, related services and the Service JSON-LD. `card.oneLine` keeps the brief's short tagline for the eyebrow beside each service hero, where a full sentence would not fit the uppercase style. No layout changed.
- **US Tax Preparation.** The visible name replaces "US Taxation" (header, footer, cards, FAQ group, enquiry form). The route stays `/us-tax-outsourcing`, so no redirect is needed. An associate's role line ("Associate · Audit Readiness and US Taxation") is Addendum 2's description of that person's expertise, not the service name, so it is unchanged.
- **Partners.** An optional `shortProfile` on `Person` holds each partner's short profile, shown on the homepage people band and the About page. The Team page keeps the full bios. Associates have none.
- **Confirmed values.** The lender count becomes "30+" (B4). The Lending Partners page lists 30 names, and a test keeps the list at 30 or more. The compliance year becomes FY 2025-26 (B6), even though the client's document still brackets it, on the project owner's instruction. The wider team line uses "25+" (C5) from `stats.ts`.
- **Wording kept as supplied.** The company profile says ₹750 crore "arranged"; the key facts say "disbursed". Each stays where the client used it.
- **pending-data.md.** It is not in this working copy. B4, B6 and C5 must be marked supplied there, with the date, when it is next updated.

## TD-38 — No pending placeholders in public copy — **Decided** (2026-12-16)

- **What.** Copy no longer shows the brief's bracketed values ("[10th]", "[2] weeks", "[31 October 2026]" and so on) as visible placeholders. This replaces the visible-placeholder approach of TD-10 for page copy. Each sentence that relied on an unconfirmed value is rewritten so it stays true without it, or the item is left out until confirmed. No figure, date or timeline is invented.
- **Tracking stays.** A code comment beside each rewrite keeps the brief's wording and its pending-data ID, so the value can be restored once the client confirms it. Fields that are still `pending(...)` but not shown (contact details, the as-of date, the dataset approval, the term loan figure, the compliance due dates, calculator defaults) keep their IDs and launch guards.
- **How it shows.**
  - Contact details render only once confirmed, as in the footer.
  - The as-of line shows the date only once B16 is confirmed.
  - Rows and points that can't be stated without the value are hidden: the US forms rows, the trust points, the WISP point, the term-loan row and "Time to start".
  - FAQ questions whose whole answer is pending use `hiddenUntil`.
- **Kept on purpose.**
  - The grey testimonial blocks (client request, Addendum 2 §6; no text).
  - Monogram initials in place of photos.
  - The honest "preview, not connected" notices on the enquiry and download forms, which must stay until delivery is connected (E1).
  - Screen-reader text "(not yet available)" on links to pages that don't exist yet.
  - The internal `/design-system` page (TD-19).
- **Tests.** Sweep tests fail if any homepage band, service page or visible service FAQ holds a pending value.
