# Finient Growth Advisory — website

Website for **Finient Growth Advisory LLP**: CFO services, capital advisory, compliance, SME IPO readiness, equity fundraising support and US tax outsourcing.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GitHub · Vercel. **No CMS:** content is maintained in typed TypeScript files under `src/content/` (from T2).

**Status:** T1 Project foundation. The site shows a holding page and is `noindex` until launch.

## Getting started

Requires Node 24 (see `.nvmrc`).

```bash
npm ci          # install exactly what package-lock.json specifies
npm run dev     # http://localhost:3000
```

Copy `.env.example` to `.env.local` when a task needs environment variables. Never commit real values.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate Next route types, then `tsc --noEmit` |
| `npm test` | Unit tests (Node's built-in test runner) |
| `npm run check:copy` | Copy check: banned words, unprovable claims, loan promises, `#` links |
| `npm run check` | All of the above, in CI order. Run before every PR |

## Folders

```
docs/                project documents and the client brief (source of truth)
public/images/brand/ supplied logo files — do not edit
scripts/             copy check and its rules
src/app/             routes, layout, global styles, icons
src/content/         typed content files (from T2; no CMS)
src/lib/             shared constants (brand.ts) and helpers (format/inr.ts)
tests/               unit tests
.github/             CI workflow and PR template
```

## Project documents

Files marked *local only* are client files. They are kept on disk locally and are not committed to Git (see `.gitignore`). Get them from the project owner.

| File | Purpose |
|---|---|
| `docs/content-brief.pdf` | Client brief: copy, formulas, SEO, legal text (*local only*) |
| `docs/requirements-checklist.md` | Every requirement with page, phase, priority, status and acceptance test |
| `docs/pending-data.md` | Information and decisions still needed from Finient (*local only*) |
| `docs/*.docx` | Client addenda and draft testimonials (*local only*) |
| `docs/development-roadmap.md` | Task plan (T1–T14 for Phase 1) |
| `docs/technical-decisions.md` | Architecture decisions (TD-xx) |
| `docs/sitemap.md` | Routes and navigation |
| `docs/project-overview.md` | Project summary and working rules |
| `docs/daily-progress.md` | Session log |

## Working rules

- Never invent client data. Bracketed values in the brief are pending and use visible placeholders.
- One branch and one PR per task. `main` is protected and CI must pass.
- See `CLAUDE.md` for the full rules.
