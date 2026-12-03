import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  CONSENT_TEXT,
  ENQUIRY_DELIVERY,
  FIELD_NAMES,
  NEEDS,
  TURNOVER_BANDS,
  normaliseIndianMobile,
  validateIndia,
  validateIndiaStep1,
  validateUs,
} from "../src/lib/lead/enquiry.ts";
import { LENDER_NAME_COUNT, LENDING_PARTNERS } from "../src/content/lenders.ts";
import { FAQ_PAGE_GROUPS } from "../src/content/faqs/index.ts";
import { ABOUT_FAQS } from "../src/content/faqs/addendum3.ts";
import { ABOUT } from "../src/content/about.ts";
import { isRouteLive } from "../src/lib/routes.ts";
import { ctaHref } from "../src/lib/ui/cta.ts";
import { mobileBarAction } from "../src/lib/ui/mobile-bar.ts";

const src = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const validIndia = {
  name: "Asha Mehta",
  mobile: "+91 98765 43210",
  email: "asha@example.com",
  company: "Mehta Engineering",
  city: "Mumbai",
  needs: ["cfo"],
  turnover: "₹25–100 Cr",
  message: "",
  consent: true,
};

describe("enquiry form rules (T8, LEAD-04…06, LEAD-11)", () => {
  it("uses the brief's consent wording, seven needs and five turnover bands", () => {
    assert.equal(CONSENT_TEXT, "I agree to Finient Growth Advisory contacting me by phone, email and WhatsApp about this enquiry.");
    assert.deepEqual(NEEDS.map((n) => n.label), [
      "CFO Services", "Business loan", "Home loan or LAP", "Compliance", "SME IPO or due diligence", "Fundraising", "US tax outsourcing",
    ]);
    assert.equal(TURNOVER_BANDS.length, 5);
  });

  it("never collects PAN, Aadhaar or bank account details (LEAD-11)", () => {
    for (const name of FIELD_NAMES) assert.ok(!/^(pan|aadhaa?r|bankw*|accountw*|ifsc)$/i.test(name), name);
    const form = src("src/components/contact/enquiry-form.tsx");
    assert.ok(!/\bPAN\b|Aadhaar|bank account|IFSC/i.test(form));
  });

  it("accepts a complete Indian enquiry and normalises the mobile", () => {
    assert.deepEqual(validateIndia(validIndia), {});
    assert.equal(normaliseIndianMobile("+91 98765 43210"), "9876543210");
    assert.equal(normaliseIndianMobile("09876543210"), "9876543210");
    assert.equal(normaliseIndianMobile("12345"), null);
  });

  it("explains each problem in plain words", () => {
    const e = validateIndiaStep1({ name: "", mobile: "123", email: "not-an-email", company: "", city: "" });
    assert.deepEqual(Object.keys(e).sort(), ["city", "company", "email", "mobile", "name"]);
    assert.match(e.mobile ?? "", /10-digit/);
    const e2 = validateIndia({ ...validIndia, needs: [], turnover: "lots", consent: false });
    assert.deepEqual(Object.keys(e2).sort(), ["consent", "needs", "turnover"]);
  });

  it("requires consent, never assumes it (LEG-06)", () => {
    assert.ok(validateIndia({ ...validIndia, consent: false }).consent);
    assert.ok(!/defaultChecked\s*=?\s*\{?true|checked\b(?!=)/.test(src("src/components/contact/enquiry-form.tsx").split("ConsentField")[1].split("function")[0]));
  });

  it("validates the US firm form (US-11)", () => {
    const ok = { name: "Dana Ruiz", email: "dana@cpa.example", firm: "Ruiz CPA", returns: "350", software: "", seats: "2", timeZone: "Eastern", message: "", consent: true };
    assert.deepEqual(validateUs(ok), {});
    assert.deepEqual(Object.keys(validateUs({ ...ok, seats: "0", timeZone: "Mars", returns: "lots" })).sort(), ["returns", "seats", "timeZone"]);
  });

  it("says plainly that the preview form sends nothing, and blocks a launch build until a CRM is connected", () => {
    const action = src("src/app/contact/actions.ts");
    assert.ok(!/fetch\(|sendMail|writeFile|console\.log/.test(action), "nothing sent, stored or logged");
    assert.match(src("src/components/contact/enquiry-form.tsx"), /nothing has been sent to Finient and nothing has been\s+stored/);
    // Every page that shows the form carries the guard: /contact and the homepage closing band.
    assert.equal(ENQUIRY_DELIVERY.id, "E1");
    for (const file of ["src/app/contact/page.tsx", "src/components/home/bands.tsx"]) {
      assert.match(src(file), /assertNotPendingAtLaunch\(ENQUIRY_DELIVERY\.id\)/, file);
    }
  });

  it("routes buttons: Talk to a partner and enquiries open the form; downloads without a form stay unavailable", () => {
    assert.equal(isRouteLive("/contact"), true);
    assert.equal(isRouteLive(ctaHref({ kind: "enquiry", label: "Book a discovery call", service: "us-tax-outsourcing" })), true);
    // The sample MIS pack form exists (/sample-mis#download, preview only); the other downloads have none yet.
    assert.equal(isRouteLive(ctaHref({ kind: "download", label: "Download a sample MIS pack", download: "sample-mis-pack" })), true);
    assert.equal(isRouteLive(ctaHref({ kind: "download", label: "Download the SME IPO checklist", download: "sme-ipo-checklist" })), false);
  });
});

describe("company pages (T6)", () => {
  it("lists Addendum 2's thirty lenders in four groups, names only", () => {
    assert.equal(LENDER_NAME_COUNT, 30);
    assert.deepEqual(LENDING_PARTNERS.groups.map((g) => g.lenders.length), [8, 10, 8, 4]);
    assert.match(src("src/app/lending-partners/page.tsx"), /assertNotPendingAtLaunch\(FINAL_LIST\.id\)/);
  });

  it("shows all seven Addendum 3 groups on /faq from the shared source", () => {
    assert.deepEqual(FAQ_PAGE_GROUPS.map((g) => g.items.length), [6, 8, 9, 5, 5, 4, 4]);
    assert.equal(FAQ_PAGE_GROUPS[0].items[0], ABOUT_FAQS.whatWeDo);
  });

  it("uses Addendum 2's About story and milestones", () => {
    assert.match(ABOUT.story[0], /^Our lending practice began in 2012/);
    assert.deepEqual(ABOUT.milestones.map((m) => m.when), ["2012", "2012", "2014", "5 November 2026"]);
  });

  it("keeps associate profiles off a launch build while ICAI confirmation is pending (LEG-12)", () => {
    assert.match(src("src/app/team/page.tsx"), /TEAM\.associateProfiles === "shown" \|\| !isLaunchBuild\(\)/);
  });
});

describe("phone action bar", () => {
  const pendingNumber = { kind: "pending", id: "D6" } as const;
  const number = (value: string) => ({ kind: "confirmed", value }) as const;

  it("shows WhatsApp once its number is confirmed", () => {
    assert.deepEqual(mobileBarAction({ whatsapp: number("+91 90000 00000"), phone: pendingNumber }), {
      channel: "whatsapp",
      number: number("+91 90000 00000"),
    });
  });

  it("falls back to Call, then to Talk to a partner alone, never a dead button", () => {
    assert.equal(mobileBarAction({ whatsapp: pendingNumber, phone: number("+91 22 0000 0000") })?.channel, "call");
    assert.equal(mobileBarAction({ whatsapp: pendingNumber, phone: pendingNumber }), null);
  });

  it("blocks a launch build while the WhatsApp number is pending", () => {
    assert.match(src("src/components/site/mobile-action-bar.tsx"), /assertNotPendingAtLaunch\(whatsapp\.id\)/);
  });
});
