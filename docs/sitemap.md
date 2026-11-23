# Sitemap and navigation — Finient Growth Advisory website

> **RECONSTRUCTED DOCUMENT — not an exact recovered copy.**
> The original `sitemap.md` (created 2026-11-23) was lost when the duplicate folder `Desktop\finient-website` was permanently deleted. This version was rebuilt on 2026-11-23 from the text of `docs/content-brief.pdf` (p.3–4, 8, 21–25, 28–35, 41–42, 45) and the recovered `requirements-checklist.md` v1.0.
> **Limitation:** the sitemap diagram on PDF p.4 is an image. It could not be rendered in the reconstruction session, so this file follows the brief's written text and the checklist (NAV-01). Re-check it against p.4 when a PDF viewer is available.

---

## 1. Six page groups under Home (NAV-01)

1. **Services (India):** five India services + Industries
2. **US Taxation:** its own top-level group (different buyer: US CPA firms) (NAV-02)
3. **Tools & sample work:** calculators, sample MIS, work samples
4. **Company:** About, Team, Results, Careers, Contact, Lending Partners
5. **Insights:** articles
6. **Legal & ad pages:** legal pages and Google Ads landing pages

## 2. Route list

All URLs short and lowercase, as given in the brief's page headings (NAV-07).
**Ph** = phase the page goes live. **Pillar** = message pillar(s) the page supports (GEN-12): **Cl** Clarity · **Ca** Capital · **Co** Control.

| Route | Page | Group | Ph | Pillar | Main req IDs |
|---|---|---|---|---|---|
| `/` | Home (14 bands) | — | 1 | Cl Ca Co | HOME-01…18 |
| `/cfo-services` | CFO Services | Services | 1 | Cl | CFO-01…09 |
| `/capital-advisory` | Capital Advisory (tabs: businesses · home loans & LAP) | Services | 1 | Ca | CAP-01…09 |
| `/compliance` | Compliance | Services | 1 | Co | CMP-01…06 |
| `/ipo-readiness` | SME IPO Readiness & Due Diligence | Services | 1 | Cl Co | IPO-01…06 |
| `/fundraising` | Equity Fundraising Support | Services | 1 | Ca | FUN-01…05 |
| `/industries` | Industries (8 sectors, anchors per sector) | Services | 1 | Cl | IND-01…02 |
| `/industries/[slug]` | Sector landing page | Services | 2 (proposed) | Cl | IND-03 |
| `/us-tax-outsourcing` | US Taxation | US Taxation | 1 | — (separate audience) | US-01…12 |
| `/tools` | Tools index | Tools | 1 | Cl Ca Co | TOOL-01 |
| `/sample-mis` | Interactive sample MIS | Tools | 1 | Cl | MIS-01…18, MIS-20, MIS-21 |
| `/tools/emi-calculator` | EMI calculator | Tools | 1 | Ca | CALC-01 |
| `/tools/business-loan-eligibility` | Business loan eligibility | Tools | 1 | Ca | CALC-02…05 |
| `/tools/home-loan-eligibility` | Home loan eligibility | Tools | 1 | Ca | CALC-06…07 |
| `/tools/working-capital-cycle` | Working capital cycle | Tools | 1 | Ca Cl | CALC-08…09 |
| `/tools/finance-health-check` | Finance Health Check | Tools | 2 | Cl Co | CALC-10…12 |
| `/tools/compliance-calendar` | Compliance calendar | Tools | 2 | Co | CALC-13…15 |
| `/tools/projection-playground` | Projection playground | Tools | 2 | Ca Cl | MIS-22…24 |
| `/our-work` | Work samples gallery | Tools / Company | 2 | Cl | MIS-25 |
| `/about` | About | Company | 1 | Cl Ca Co | ABT-01…04 |
| `/team` | Team | Company | 1 | — | TEAM-01…04 |
| `/careers` | Careers | Company | 1 (inferred) | — | CO-01 |
| `/contact` | Contact | Company | 1 | — | CO-02 |
| `/lending-partners` | Lending Partners | Company / Legal | 1 | Ca | CO-03, LEG-03 |
| `/results` | Results index | Company | 2 | Cl Ca Co | CO-04 |
| `/results/[slug]` | Case study | Company | 2 | Cl Ca Co | CO-04…05 |
| `/insights` | Insights index | Insights | 2 | varies | SEO-08 |
| `/insights/[slug]` | Article (ends with matching tool or form) | Insights | 2 | varies | SEO-08, FEAT-05 |
| `/privacy` | Privacy Notice (DPDP) | Legal | 1 | — | LEG-03, LEG-05 |
| `/terms` | Terms of Use | Legal | 1 | — | LEG-03 |
| `/disclaimer` | Disclaimer | Legal | 1 | — | LEG-03 |
| `/grievance-redressal` | Grievance Redressal | Legal | 1 | — | LEG-03 |
| `/lp/virtual-cfo` | Ads landing page (noindex, no main menu) | Ad pages | 2 | Cl | SEO-09 |
| `/lp/working-capital-loan` | Ads landing page | Ad pages | 2 | Ca | SEO-09 |
| `/lp/home-loan-transfer` | Ads landing page | Ad pages | 2 | Ca | SEO-09 |
| `/lp/us-tax-outsourcing` | Ads landing page | Ad pages | 2 | — | SEO-09 |
| `/[city]` | City pages (only for places actually served) | — | 2 (proposed) | — | SEO-06 |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Metadata routes | — | 1 (`llms.txt` 2) | — | SEO-07, FEAT-05, NFR-06 |

The legal page URLs (`/privacy`, `/terms`, `/disclaimer`, `/grievance-redressal`) are **our proposal**. The brief names the pages but not their URLs.

**Rule for Phase-2 links shown on Phase-1 pages** (HOME-14, CMP-01, MIS-13): link to the nearest live page (e.g. `/tools`) or open the lead form. Never a dead link or `#` (REF-02).

## 3. Header (desktop) (NAV-03)

Logo · **Services ▾** (mega-menu: the five India services and Industries, one line each) · **US Taxation** · **Tools ▾** (Sample MIS first, NAV-09) · **Insights** · **About ▾** (About, Team, Results, Careers) · phone number · **Talk to a partner** button

## 4. Header (mobile) (NAV-04, NAV-05)

- Top: Logo · WhatsApp icon · call icon · menu
- Sticky bottom bar: **WhatsApp** · **Talk to a partner**, fixed on every page under 768px, including `/sample-mis`
- Open point: the brief also asks for a floating WhatsApp button on every page (LEAD-02). On mobile this would repeat the bottom-bar button. Proposal: floating button on desktop only.

## 5. Footer (NAV-06, LEG-01)

Four columns: **Services** · **Tools** · **Company** · **Contact** (address, phone, email, hours, map link), then LinkedIn and other social links, then the legal block on every page, including `/lp/*` pages.

## 6. Cross-links (NAV-08)

| Service page | Matching tool |
|---|---|
| `/cfo-services` | `/sample-mis` (+ Finance Health Check in Phase 2) |
| `/capital-advisory` | `/tools/business-loan-eligibility`; home loan tab → `/tools/home-loan-eligibility`, `/tools/emi-calculator` |
| `/compliance` | `/tools/compliance-calendar` (Phase 2; until then `/tools`) |
| `/ipo-readiness` | SME IPO checklist (gated download) |
| `/fundraising` | Data room checklist (gated); `/tools/projection-playground` (Phase 2) |
| `/us-tax-outsourcing` | Seat pricing anchor; US enquiry form |

Every tool result ends with **Talk to a partner** (TOOL-04).
