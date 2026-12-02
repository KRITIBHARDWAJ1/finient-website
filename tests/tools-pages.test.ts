/**
 * Tools pass: /tools, /sample-mis, the six tools, the gated downloads and the
 * footer. Source-level checks for the rules that are easy to break quietly.
 */
import { strict as assert } from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { CALCULATOR_DEFAULTS, CALCULATOR_DISCLAIMER, HEALTH_AREAS, SAMPLE_MIS_LINK, TOOLS } from "../src/content/tools.ts";
import { HEADER_NAV } from "../src/content/navigation.ts";
import { isRouteLive } from "../src/lib/routes.ts";
import { FIELD_NAMES, validateDownload } from "../src/lib/lead/enquiry.ts";

const src = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

describe("tool routes", () => {
  it("every tool, the sample MIS and /tools have a page and are live", () => {
    for (const href of ["/tools", SAMPLE_MIS_LINK.href, ...TOOLS.map((t) => t.href)]) {
      assert.ok(existsSync(new URL(`../src/app${href}/page.tsx`, import.meta.url)), `${href}: no page file`);
      assert.equal(isRouteLive(href), true, href);
    }
  });
  it("puts the sample MIS first in the Tools menu (p.29)", () => {
    const menu = HEADER_NAV.find((i) => i.kind === "menu" && i.id === "tools");
    assert.ok(menu && menu.kind === "menu");
    assert.equal(menu.items[0].href, "/sample-mis");
  });
  it("has the brief's twelve Health Check questions in four areas", () => {
    assert.deepEqual(HEALTH_AREAS.map((a) => a.area), ["Reporting", "Cash", "Compliance", "Control"]);
    assert.equal(HEALTH_AREAS.flatMap((a) => a.questions).length, 12);
  });
});

describe("calculator wording and defaults (p.26–28)", () => {
  it("uses the brief's result text and button for business loans", () => {
    assert.equal(CALCULATOR_DISCLAIMER, "This is an estimate, not a loan offer. Lenders decide on their own assessment.");
    const c = src("src/components/tools/business-loan.tsx");
    assert.match(c, /Indicative range: /);
    assert.match(c, /Get a free eligibility review/);
  });
  it("discloses the low-range DSCR assumption with every result, as an assumption, not an approved method", () => {
    const c = src("src/components/tools/business-loan.tsx");
    assert.match(c, /{BUSINESS_LOAN_RANGE_ASSUMPTION}/);
    assert.match(src("src/content/tools.ts"), /DSCR 0.25 higher. This is an illustrative assumption, not a lender's rule or an approved method./);
    assert.match(src("src/app/tools/business-loan-eligibility/page.tsx"), /illustrative assumption/);
  });
  it("marks the bracketed defaults pending (A15) and keeps DSCR 1.30 and FOIR 50%", () => {
    assert.equal(CALCULATOR_DEFAULTS.businessLoanRate.pending.id, "A15");
    assert.equal(CALCULATOR_DEFAULTS.homeLoanRate.pending.id, "A15");
    assert.equal(CALCULATOR_DEFAULTS.ccRate.pending.id, "A15");
    assert.equal(CALCULATOR_DEFAULTS.ageCap.pending.id, "A15");
    assert.equal(CALCULATOR_DEFAULTS.targetDscr.value, 1.3);
    assert.equal(CALCULATOR_DEFAULTS.foir.value, 50);
  });
  it("offers Share on WhatsApp on every calculator result", () => {
    for (const f of ["business-loan", "home-loan", "emi", "working-capital", "health-check"]) {
      assert.match(src(`src/components/tools/${f}.tsx`), /<ShareOnWhatsApp/, f);
    }
  });
  it("shows no due dates in the compliance calendar until Finient's sheet is verified (F7)", () => {
    const c = src("src/components/tools/compliance-calendar.tsx");
    assert.match(c, /COMPLIANCE_CALENDAR\.dueDates/);
    assert.ok(!/\b\d{1,2}(st|nd|rd|th)\b|\bdue (on|by) \d/i.test(c), "no dates in the calendar source");
    assert.match(src("src/content/tools.ts"), /dueDates: pending\("F7"/);
  });
});

describe("gated downloads: honest preview, minimal data (DL-01, LEAD-11)", () => {
  const base = { name: "Asha Mehta", email: "a@example.com", mobile: "9876543210", company: "", turnover: "", consent: true };
  it("asks name, email and mobile; company and turnover band only for the sample pack", () => {
    assert.deepEqual(validateDownload(base, false), {});
    assert.deepEqual(Object.keys(validateDownload(base, true)).sort(), ["company", "turnover"]);
    assert.deepEqual(validateDownload({ ...base, company: "Mehta Industries", turnover: "₹5–25 Cr" }, true), {});
    assert.ok(validateDownload({ ...base, consent: false }, false).consent);
  });
  it("never claims a file was sent, and sends nothing", () => {
    const form = src("src/components/contact/gated-download.tsx");
    assert.match(form, /no file is sent/);
    assert.match(form, /no file has been sent/);
    assert.ok(!/\bhref=|download=|sent to your (inbox|email)|check your (inbox|email)/i.test(form));
    const action = src("src/lib/lead/download-action.ts");
    assert.ok(!/fetch\(|sendMail|resend|nodemailer/i.test(action));
    for (const name of FIELD_NAMES) assert.ok(!/^(pan|aadhaa?r|bank\w*|account\w*|ifsc)$/i.test(name), name);
  });
});

describe("footer (NAV-06, LEG-01/02)", () => {
  const footer = src("src/components/site/site-footer.tsx");
  it("shows no pending badges but keeps the launch guard for the details it leaves out", () => {
    assert.ok(!/PendingMark|CopyText/.test(footer));
    assert.match(footer, /assertNotPendingAtLaunch/);
  });
  it("keeps the legal paragraphs (non-CA disclaimer, loan facilitator) and links only live pages", () => {
    assert.match(footer, /FOOTER_LEGAL\.paragraphs/);
    assert.match(footer, /isRouteLive/);
    assert.ok(!/SmartLink/.test(footer), "footer links are real links to live pages only");
  });
});
