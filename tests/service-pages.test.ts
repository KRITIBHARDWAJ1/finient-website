import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { copyToText } from "../src/lib/content/copy.ts";
import { visibleFaqItems } from "../src/lib/content/faq.ts";
import type { Copy } from "../src/content/types/common.ts";
import {
  ABOUT_FAQS,
  BUSINESS_LOAN_FAQS,
  CFO_FAQS,
  COMPLIANCE_FAQS,
  FUNDRAISING_FAQS,
  HOME_LOAN_FAQS,
  IPO_FAQS,
} from "../src/content/faqs/addendum3.ts";
import { FAQ_SETS, SERVICE_FAQ_GROUPS } from "../src/content/faqs/index.ts";
import { HOME_FAQ } from "../src/content/faqs/home.ts";
import {
  CAPITAL_PAGE,
  CFO_PAGE,
  COMPLIANCE_PAGE,
  FUNDRAISING_PAGE,
  IPO_PAGE,
  US_TAX_PAGE,
} from "../src/content/services/pages.ts";
import { SERVICES } from "../src/content/services/index.ts";

const pendingIds = (copy: Copy): string[] => (typeof copy === "string" ? [] : copy.flatMap((p) => (typeof p === "string" ? [] : [p.id])));
const text = (value: unknown): string => JSON.stringify(value);

describe("Addendum 3 FAQs: one source for every page", () => {
  it("has all 41 questions in Addendum 3's seven groups", () => {
    const counts = [
      Object.keys(ABOUT_FAQS).length,
      Object.keys(CFO_FAQS).length,
      BUSINESS_LOAN_FAQS.length,
      HOME_LOAN_FAQS.length,
      COMPLIANCE_FAQS.length,
      IPO_FAQS.length,
      FUNDRAISING_FAQS.length,
    ];
    assert.deepEqual(counts, [6, 8, 9, 5, 5, 4, 4]);
  });

  it("builds the homepage FAQ from the same objects (no copies)", () => {
    assert.deepEqual(HOME_FAQ.items, [
      ABOUT_FAQS.whatWeDo,
      ABOUT_FAQS.caFirmAudits,
      ABOUT_FAQS.location,
      ABOUT_FAQS.gettingStarted,
      CFO_FAQS.vsAccountant,
      CFO_FAQS.cost,
    ]);
    assert.equal(HOME_FAQ.items[0], ABOUT_FAQS.whatWeDo);
  });

  it("gives every service page its group(s), with unique anchors per page", () => {
    for (const s of SERVICES) {
      const groups = SERVICE_FAQ_GROUPS[s.slug];
      assert.ok(groups.length > 0, s.slug);
      const ids = FAQ_SETS[s.slug].items.map((q) => q.id);
      assert.equal(new Set(ids).size, ids.length, `${s.slug}: duplicate FAQ anchors`);
    }
    assert.deepEqual(SERVICE_FAQ_GROUPS["capital-advisory"].map((g) => g.title), ["Business Loans", "Home Loans and Loans Against Property"]);
  });

  it("keeps the undecided investor-introductions question off the page (A6)", () => {
    const q = FUNDRAISING_FAQS.find((f) => f.id === "fundraising-introductions");
    assert.equal(q?.hiddenUntil, "A6");
    assert.ok(!visibleFaqItems(FAQ_SETS.fundraising).some((f) => f.id === "fundraising-introductions"));
  });
});

describe("service pages: client rules (T5)", () => {
  it("never mentions Finient's own loan fees, charges or commissions (Addendum 2 §5)", () => {
    const all = text([CAPITAL_PAGE, CFO_PAGE, COMPLIANCE_PAGE, IPO_PAGE, FUNDRAISING_PAGE, US_TAX_PAGE, FAQ_SETS]);
    assert.ok(!/commission|success fee|lender pays|no fee to you|fee policy/i.test(all));
    assert.ok(!/fee/i.test(copyToText(CAPITAL_PAGE.homeLoans.body)));
  });

  it("states the confirmed CFO and compliance pricing (Addendum 2 §5)", () => {
    const fee = CFO_PAGE.tiers.rows.find((r) => r.label === "Fee");
    assert.deepEqual(fee?.values, ["From ₹50,000 a month", "From ₹1,00,000 a month", "Quoted after a free health check"]);
    assert.match(CFO_PAGE.tiers.note, /exclude GST/);
    assert.equal(COMPLIANCE_PAGE.fees.body, "Plans from ₹10,000 a month plus GST, fixed by entity type and transaction volume.");
  });

  it("keeps the required disclosures and limits", () => {
    assert.match(COMPLIANCE_PAGE.note, /^We don't provide statutory audit, tax audit or certification services\./);
    assert.match(IPO_PAGE.note, /not a merchant banker or a SEBI-registered intermediary/);
    assert.match(CAPITAL_PAGE.disclosure.body, /loan facilitator.*decided only by the lender\. We never collect EMIs or loan repayments\.$/);
  });

  it("keeps unconfirmed US claims and prices pending, never stated as fact", () => {
    assert.ok(US_TAX_PAGE.seats.every((s) => pendingIds(s.price).includes("A5")));
    assert.deepEqual(pendingIds(US_TAX_PAGE.security[0]), ["G2"]);
    assert.deepEqual(pendingIds(US_TAX_PAGE.trust[1]), ["G1"]);
    assert.ok(!/SOC 2|ISO 27001/.test(text(US_TAX_PAGE)), "SOC 2 / ISO only if obtained (G6)");
  });

  it("keeps the brief's bracketed process numbers pending", () => {
    assert.deepEqual(pendingIds(CFO_PAGE.whenNot.body), ["A11"]);
    assert.deepEqual(pendingIds(IPO_PAGE.whoFor), ["A13"]);
    assert.deepEqual(pendingIds(COMPLIANCE_PAGE.onTime.record), ["B6"]);
    assert.deepEqual(pendingIds(CAPITAL_PAGE.homeLoans.body), ["A16"]);
  });
});
