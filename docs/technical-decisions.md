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

## TD-26 — Homepage hero film — **Decided** (2026-12-01)

- **Asset:** a Google Veo film supplied for the hero (1280×720, 16:9, 7.9 s, 24 fps, H.264 with an AAC track, 4.23 MB, about 4.3 Mbps). The master stays in `docs/` (kept out of Git by `.gitignore`). The site serves a **byte-identical copy** at `public/videos/finient-hero.mp4`. The poster `public/videos/finient-hero-poster.webp` (67 KB) is the film's first frame, so the loop starts where the poster ends.
- **Replaced 2026-12-02 with a watermark-free export.**
  - Master: `docs/video_no_watermark.mp4`, also kept out of Git.
  - Properties: same 1280×720, 16:9, 7.93 s, 24 fps; H.264 High profile, level 3.1, with an AAC stereo 48 kHz track; 5.98 MB, about 6.0 Mbps.
  - Its index (`moov`) is at the start, so it can start playing before it has fully downloaded. It carries no C2PA content credentials and no visible watermark (checked frame by frame in the old mark's corner).
  - The site serves a byte-identical copy at `public/videos/finient-hero-clean.mp4`, with a new first-frame poster `finient-hero-clean-poster.webp` (64 KB). Layout, masks, panel, motion and playback rules are unchanged.
  - The size budget test is raised from 5 to 6 MiB for this file. With no credentials to preserve, re-encoding is now possible: H.264 CRF about 24–26, audio removed, would bring it to roughly 1.5–2 MB.
  - The previous files (`finient-hero.mp4`, `finient-hero-poster.webp`) are no longer referenced.
- **Watermark and provenance are left intact.** The film carries a visible "Veo" mark (bottom right) and Google-signed C2PA content credentials marking it as AI-generated. Any re-encode, remux or audio strip would invalidate the credentials, so the file is not altered. The layout never crops or covers the mark: the film keeps its own 16:9 ratio with `object-fit: contain` and square corners; its edge masks are fully opaque at the bottom-right corner; and the card, copy and card shadow keep clear of that corner (checked at 360–1440px).
- **Composition** *(redesigned 2026-12-01 after review; the first version, a framed film under the buttons, read as an embedded player)*. The hero is a deep navy stage (brand navy, deepening towards the film's own blue-navy backdrop), with cream and white copy, a gold eyebrow and the gold-on-navy primary button.
  - **From 1280px** (the desktop-navigation breakpoint): the film is a backdrop layer anchored to the hero's bottom-right corner (84% of the width, 76% from 1536px). An elliptical mask centred on that corner dissolves it towards the top-left, so it has no visible edge and stays clear of the copy column. The Sample MIS card (HOME-03), unchanged in content, floats on the right in front of it with a soft neutral shadow and a faint gold ring.
  - **Below 1280px:** no overlap. Copy and buttons first, then the film edge to edge (top edge dissolved only), then the card.
  - **Entrance:** copy and card fade and rise 14px (0.7s, card 0.15s later); the film fades in. Defined only under `prefers-reduced-motion: no-preference`, so reduced-motion visitors see everything at once.
  - No glows, particles or extra animation; the trust strip below keeps its own navy band, separated by a faint gold hairline.
- **Playback** (`HeroVideo`, client component):
  - always muted (attribute and property), looping, inline, no controls, no picture-in-picture, hidden from assistive technology (decorative)
  - no `autoplay` attribute: code starts playback only after the page `load` event, when the film is on screen, the visitor has not asked for reduced motion and the browser is not in Save-Data mode; it pauses when scrolled away or when reduced motion is switched on
  - `preload="none"`, so the 4.2 MB file never competes with the hero text, fonts or card; a refused `play()` or no JavaScript leaves the poster
- **Compression (recommended, not done):** a smaller file needs re-encoding, which would break the content credentials. When a clean, authorised export is available (ideally without the watermark), export H.264 at CRF about 24–26 with the audio track removed and `+faststart` (the current file's index sits at the end), aiming at 1.2–1.8 MB, and replace the file under the same name. A test fails if the film grows past 5 MB.
- **Before launch:** the client should approve the film, since it is AI-generated imagery (generic offices, people and a trading-floor screen; no client data, names or claims), and decide whether a watermark-free export replaces it.

## TD-27 — Visual design system: editorial, restrained — **Proposed** (2026-12-02, awaiting client design sign-off, BRD-05)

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
