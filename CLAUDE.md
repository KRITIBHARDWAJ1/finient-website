# Finient Growth Advisory website: project instructions

@AGENTS.md

## Before writing code

- Read the matching guide in `node_modules/next/dist/docs/` before using any Next.js API. This is Next.js 16.4. Examples: `revalidateTag(tag, profile)` takes two arguments; `<Image priority>` is deprecated in favour of `preload`; `cacheComponents` is on.
- Source of truth for content: `docs/content-brief.pdf`. Requirements: `docs/requirements-checklist.md`. Missing client data: `docs/pending-data.md`. Plan: `docs/development-roadmap.md`. Decisions: `docs/technical-decisions.md`.

## Hard rules

1. **Never invent client data**: no figures, phone numbers, addresses, LLPIN/GSTIN, names, testimonials, logos, credentials or certifications. Anything in `[square brackets]` in the brief is pending. Use a visible placeholder and check `pending-data.md`.
2. **Copy rules**: run `npm run check:copy`. No banned words (brief p.3), no "best"/"leading"/"No. 1", no loan promises, no `href="#"`. Never present Finient as a firm of Chartered Accountants.
3. **Primary button text** is always `PRIMARY_CTA` ("Talk to a partner") from `src/lib/brand.ts`.
4. **Logos**: only the supplied files in `public/images/brand/`, never redrawn or edited. Each PNG has a solid white or navy background; place it on exactly that colour (TD-12).
5. **Indian formatting**: use `src/lib/format/inr.ts` (₹12,50,000 · ₹25 lakh · ₹1.25 Cr · FY 2026-27).
6. **No new dependencies** without a recorded decision in `technical-decisions.md`. Don't hand-edit `package-lock.json`.
7. **No personal data in Sanity**. Leads go to the CRM (TD-02, TD-05).
8. The site stays `noindex` until launch (NFR-06).

## Workflow

- Branch per task (`chore/t1-foundation`, `feat/t5-service-pages`). Never commit to `main` directly. Commit, push or open a PR only when the user approves.
- `npm run check` must pass before a PR: lint → typecheck → test → check:copy → build.
- Reference requirement IDs (e.g. `HOME-03`) in commits and PRs, and update their status in `requirements-checklist.md`.
- *Built* = code done and local checks pass. *Verified* = acceptance test passed on the Vercel preview with CI green.
- End each session with an entry in `docs/daily-progress.md`.

## Brand tokens (Tailwind v4, `src/app/globals.css`)

`navy` #13212C · `gold` #B8892E · `cream` #F7F5F0. Gold is for accents and large text only (fails contrast for body text on light backgrounds).
