# Technical decisions log — Finient Growth Advisory website

> **RECONSTRUCTED DOCUMENT — not an exact recovered copy.**
> The original `technical-decisions.md` (created 2026-11-23) was lost when the duplicate folder `Desktop\finient-website` was permanently deleted. This version was rebuilt on 2026-11-23 from the brief, the recovered `requirements-checklist.md` v1.0, and the architecture agreed in the planning sessions.
> **Numbering:** the recovered checklist refers to **TD-01** (stack) and **TD-11** (business-loan range rule), and both keep those numbers here. The other TD numbers were reassigned during reconstruction and may not match the lost original.

**Status values:** Decided · Proposed (needs sign-off) · Open (waiting on client)

---

## TD-01 — Stack: Next.js 16 + Sanity instead of WordPress/Webflow — **Decided** (approved by the client in discussions; written confirmation pending, D11)

- **Context:** the brief (p.39) suggests WordPress or Webflow. Its real requirement is that Finient staff edit text, case studies, articles and compliance dates without a developer (TECH-01).
- **Decision:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · Sanity CMS · GitHub · Vercel.
- **Why:** the calculators, the interactive sample MIS and the projection playground are custom interactive tools, which a page builder handles poorly. Sanity meets the "editable without a developer" requirement.
- **Follow-up:** file the client's written approval in `docs/` (TECH-02, `pending-data.md` D11).

## TD-02 — Sanity holds content; code holds logic — **Decided**

- **In Sanity:** site settings (contact, NAP, LLPIN, GSTIN, hours, tagline); published numbers with value, "as of" date and source (PRF-01); services; industries; people; case studies; testimonials (consent flag required); FAQs; lenders (logo-permission flag); downloads; compliance due dates (owner and last-reviewed date); sample MIS datasets; US seat pricing; legal pages; landing pages; articles.
- **In code:** calculator formulas, layouts and components, the legal footer renderer, validation rules.
- **Validation in Studio:** SEO title < 60 and description < 155 characters (SEO-02); testimonial ≤ 40 words and consent ticked (PRF-02); every number has an "as of" date (GEN-20); associate profiles behind one toggle (TEAM-03).
- **Never in Sanity:** enquiries, uploaded documents or any personal data. These go to the CRM or WorkDrive (DPDP, LEG-09).

## TD-03 — Hosting: Vercel, server functions in Mumbai (`bom1`) — **Proposed**

Accounts should be owned by Finient, with the developer as a member (`pending-data.md` E9).

## TD-04 — Rendering and caching — **Decided**

- `cacheComponents: true` (already in `next.config.ts`): pages are static by default; CMS reads use `'use cache'` + `cacheTag()`.
- A Sanity webhook calls `/api/revalidate` (shared secret), which calls `revalidateTag(tag, 'max')`. Note: in this Next version `revalidateTag` takes a second argument.
- Draft previews use Next's `draftMode()`.
- Read `node_modules/next/dist/docs/` before using any of these APIs (AGENTS.md).

## TD-05 — Forms: Server Actions → CRM — **Decided** (CRM choice Open)

- One `LeadForm` component with variants (two-step, closing band, gated download, US form), so field sets stay consistent.
- Server-side validation, Turnstile token check, rate limiting (LEAD-12, LEAD-13).
- Leads go to Zoho CRM or HubSpot (E1), tagged with source and route. The email auto-reply goes from Finient's own domain (E6).
- Never ask for PAN, Aadhaar or bank account numbers (LEAD-11).

## TD-06 — Charts: Apache ECharts, loaded on demand — **Decided** (named in the brief, p.33)

Client component, imported only when the chart area is reached. A static image and text summary are shown first (MIS-15).

## TD-07 — Testing without extra dependencies at T1 — **Decided**

- Unit tests use Node's built-in test runner (`node --test`) with TypeScript type stripping, so T1 adds no packages.
- Calculator formulas live in `src/lib/calc/*` as pure functions with tests (CALC-01…15, MIS-23).
- Revisit if component tests are needed (e.g. Vitest + Testing Library); adding them would be its own decision.

## TD-08 — Automated copy check — **Decided**

A script (`scripts/check-copy.mjs`) scans source and, from T2, Sanity content for the brief's banned words (GEN-17), unprovable claims (GEN-15), loan promises (GEN-16) and reference-site mistakes (REF-02). It runs in CI and fails the build.

## TD-09 — Single light theme — **Decided**

- The brand is navy, gold and cream; the site does not switch to dark mode automatically.
- The starter's `prefers-color-scheme: dark` rule is removed in T1.
- Dark bands (e.g. a navy footer) are a design choice, not a theme.

## TD-10 — Pending client values shown as visible placeholders — **Decided**

- Bracketed brief values render through one placeholder component that is visibly marked in previews (NFR-05).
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

## TD-14 — Search indexing blocked until launch — **Decided**

- The root layout sets `robots: noindex, nofollow` (with the same for `googleBot`) until T14 (NFR-06).
- **No `robots.txt` `Disallow` before launch** (revised in T1, 2026-11-23). A crawler blocked by `robots.txt` never fetches the page, so it can't see the `noindex` tag, and the URL can still be listed if linked from elsewhere. The meta tag alone is the reliable signal. Vercel preview deployments also send their own `X-Robots-Tag: noindex` header.
- `src/app/robots.ts` is added with the sitemap in T12 (SEO-07).

## TD-15 — Package versions — **Decided**

- Versions are pinned as installed: `next` 16.4.6, `react` / `react-dom` 19.3.0, `tailwindcss` 4.3.3.
- Before adding Sanity packages (T2), confirm their stated support for Next 16.4 and React 19.3.
