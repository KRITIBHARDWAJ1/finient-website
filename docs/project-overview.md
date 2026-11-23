# Project overview — Finient Growth Advisory website

> **RECONSTRUCTED DOCUMENT — not an exact recovered copy.**
> The original `project-overview.md` (created 2026-11-23) was lost when the duplicate folder `Desktop\finient-website` was permanently deleted. It was never committed to Git and no other copy was found.
> This version was rebuilt on 2026-11-23 from: `docs/content-brief.pdf`, the recovered `requirements-checklist.md` v1.0 and `pending-data.md` v1.0, and the project record kept during the planning sessions. Wording and structure may differ from the original.

---

## The client

**Finient Growth Advisory LLP** ("Finient"), Mumbai. Not a firm of Chartered Accountants (GEN-01).
Partners: Bhavik Doshi (CA) and [Partner 2]. Associates: CA Ankita Doshi and CA Sagar [surname].
Brief author and main contact: Bhavik Doshi.

## What the site must do

A finance partner's website for Indian promoter-led businesses (≈ ₹5–500 Cr turnover) and home loan / LAP borrowers, plus a separate offer for US CPA firms.

- **Positioning (GEN-08):** the team preparing your loan file is the same team running your books and MIS.
- **Six services (GEN-02):** CFO Services · Capital Advisory · Compliance · SME IPO Readiness & Due Diligence · Equity Fundraising Support · US Taxation.
- **Lead generation:** every page ends in "Talk to a partner" (GEN-18); enquiries reach the right partner the same day (LEAD-01).
- **Free tools and showcase:** calculators, the interactive sample MIS and gated downloads give visitors a reason to leave their details.
- **Compliance-safe copy:** no unprovable claims, no loan promises, no invented figures (GEN-15/16, NFR-05), and the legal footer on every page (LEG-01).

## Source of truth

`docs/content-brief.pdf`: "Finient Growth Advisory — Website Content Brief", 17 Nov 2026, Bhavik Doshi, 47 pages.
Copy in the brief is final unless it is in `[square brackets]`, which marks client data still to come. Those values are built as visible, CMS-editable placeholders and are **never invented** (see `pending-data.md`).

## Agreed stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Sanity CMS · GitHub · Vercel.
The brief (p.39) suggests WordPress or Webflow. The client approved Next.js + Sanity **in discussions**, and it is recorded as decided (TECH-02, TD-01). **Written confirmation has not been received yet** (`pending-data.md` D11).

## Repository

`github.com/KRITIBHARDWAJ1/finient-website` is a **private** repository and must stay private. It holds the client brief and internal documents (positioning statement, commercial decisions, legal questions), which must never be published.

## Brand

- Logo: "Coin Stack" F, 8 supplied PNGs in `public/images/brand/` (do not edit or redraw).
- Colours (pixel-verified): Navy `#13212C` · Gold `#B8892E` · Cream `#F7F5F0`.
- Gold fails WCAG contrast for body text on light backgrounds; use it for accents and large text only.
- Pending: SVG / transparent logo files (D1) and brand font names (D2).

## Phases (brief p.45)

| Phase | Timing | Scope |
|---|---|---|
| 1 Launch | Weeks 1–6 | Home, six service pages, Industries, About, Team, Contact, Lending Partners, legal pages; lead form, WhatsApp, booking, CRM; EMI, home loan, business loan and working capital calculators; interactive sample MIS, before/after slider, Excel sample pack; analytics and SEO basics |
| 2 Grow | Weeks 7–12 | Health Check + PDF, compliance calendar, case studies, Insights, projection playground, work samples, walkthrough video, "Send us your numbers", Google Ads landing pages, document upload, monthly digest |
| 3 Deepen | Months 4–6 | Client login, AI site assistant, e-sign and payment, regional-language loan pages |

## Project documents (`docs/`)

| File | Purpose | Origin |
|---|---|---|
| `content-brief.pdf` | Client brief, source of truth | Supplied by client |
| `requirements-checklist.md` | 246 client requirements + 1 project requirement (NFR-06), each with source page, phase, priority, status and acceptance test | Recovered v1.0 + NFR-06 added (v1.1) |
| `pending-data.md` | Everything Finient still has to supply or decide | Recovered v1.0 |
| `sitemap.md` | Routes, navigation, page groups and message pillars | Reconstructed |
| `technical-decisions.md` | Architecture decisions log (TD-xx) | Reconstructed |
| `development-roadmap.md` | Task plan T1–T14 for Phase 1, then Phases 2–3 | Reconstructed |
| `daily-progress.md` | Session log with a shareable client update per session | Reconstructed + continued |
| `project-overview.md` | This file | Reconstructed |

## Working rules

1. Read the matching guide in `node_modules/next/dist/docs/` before writing Next.js code (see `AGENTS.md`). This Next.js version differs from older ones.
2. Never invent client data. Pending values use the placeholder pattern and are listed in `pending-data.md`.
3. Every commit and PR references requirement IDs (e.g. `HOME-03`).
4. A requirement is **Built** when the code is done and the checks that could run have passed, and **Verified** only after it passes its acceptance test on the Vercel preview with CI green.
5. Work on feature branches; `main` is protected (NFR-03). No secrets in Git (NFR-02).
6. The site stays `noindex` until launch (NFR-06).
7. Commit early and push. The 2026-11-23 loss happened because work existed in only one uncommitted folder.

## Location

Only working copy: `C:\Users\LENOVO\Desktop\Client-Projects\finient-website`
Remote: `github.com/KRITIBHARDWAJ1/finient-website` (`main`)
