import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { runInNewContext } from "node:vm";
import { PRIMARY_CTA } from "../src/lib/brand.ts";
import { ctaHref, ctaLabel, ctaVariant } from "../src/lib/ui/cta.ts";
import { assertTableShape } from "../src/lib/ui/table.ts";
import { nextTabIndex, prePaintTabScript, resolveActiveTab, tabDomIds } from "../src/lib/ui/tabs.ts";
import { hasPending, visibleFaqItems } from "../src/lib/content/faq.ts";
import { faqPageJsonLd, serializeJsonLd } from "../src/lib/seo/json-ld.ts";
import { INTERNAL_ROUTES, internalRoutesEnabled } from "../src/lib/internal-routes.ts";
import { PRIMARY_CTA_HREF, HEADER_NAV, FOOTER_COLUMNS, LEGAL_LINKS } from "../src/content/navigation.ts";
import { SERVICES } from "../src/content/services/index.ts";
import { HOME_FAQ } from "../src/content/faqs/home.ts";
import { pending } from "../src/lib/content/field.ts";
import type { Cta } from "../src/content/types/common.ts";

describe("CtaButton logic (GEN-18)", () => {
  it("labels every primary button with PRIMARY_CTA and gives it the primary style", () => {
    const cta: Cta = { kind: "primary", service: "compliance" };
    assert.equal(ctaLabel(cta), PRIMARY_CTA);
    assert.equal(ctaVariant(cta), "primary");
    assert.equal(ctaHref(cta), `${PRIMARY_CTA_HREF}?service=compliance`);
    assert.equal(ctaHref({ kind: "primary" }), PRIMARY_CTA_HREF);
  });

  it("sends enquiry buttons to the enquiry form with their service, styled secondary (T8)", () => {
    const enquiry: Cta = { kind: "enquiry", label: "Book an IPO readiness check", service: "ipo-readiness" };
    assert.equal(ctaHref(enquiry), `${PRIMARY_CTA_HREF}?service=ipo-readiness`);
    assert.equal(ctaVariant(enquiry), "secondary");
    assert.equal(ctaLabel(enquiry), enquiry.label);
  });

  it("points download buttons at their gated download, never at the contact page (no file implied)", () => {
    const download: Cta = { kind: "download", label: "Download a sample MIS pack", download: "sample-mis-pack" };
    // The sample pack has its gated form on /sample-mis (preview: no file is sent); the others stay unavailable.
    assert.equal(ctaHref(download), "/sample-mis#download");
    assert.equal(ctaHref({ kind: "download", label: "Download the SME IPO checklist", download: "sme-ipo-checklist" }), "/downloads/sme-ipo-checklist");
    assert.notEqual(ctaHref(download), PRIMARY_CTA_HREF);
    assert.equal(ctaVariant(download), "secondary");
  });

  it("keeps secondary links on their own internal path", () => {
    assert.equal(ctaHref({ kind: "secondary", label: "Check loan eligibility", href: "/tools/business-loan-eligibility" }),
      "/tools/business-loan-eligibility");
  });

  it("gives only 'Talk to a partner' the primary style across every service hero", () => {
    for (const s of SERVICES) {
      for (const cta of s.hero.ctas) {
        assert.equal(ctaVariant(cta) === "primary", ctaLabel(cta) === PRIMARY_CTA, `${s.slug}: ${ctaLabel(cta)}`);
      }
    }
  });
});

describe("DataTable shape check", () => {
  it("accepts matching rows and rejects mismatched ones", () => {
    assert.doesNotThrow(() => assertTableShape(["", "A", "B"], [["x", "1", "2"]]));
    assert.throws(() => assertTableShape(["", "A", "B"], [["x", "1"]]), RangeError);
    assert.throws(() => assertTableShape(["only"], []), RangeError);
  });
});

describe("Tabs helpers (CAP-02)", () => {
  const ids = ["manufacturing", "logistics", "trading"];

  it("builds linked tab and panel ids", () => {
    assert.deepEqual(tabDomIds("ind", "logistics"), { tab: "ind-tab-logistics", panel: "ind-panel-logistics" });
  });

  it("selects the tab named in the URL, or the default", () => {
    assert.equal(resolveActiveTab("logistics", ids, "manufacturing"), "logistics");
    assert.equal(resolveActiveTab("nope", ids, "manufacturing"), "manufacturing");
    assert.equal(resolveActiveTab(null, ids, "manufacturing"), "manufacturing");
  });

  it("moves with arrow keys (wrapping) and Home/End", () => {
    assert.equal(nextTabIndex(0, "ArrowRight", 3), 1);
    assert.equal(nextTabIndex(2, "ArrowRight", 3), 0);
    assert.equal(nextTabIndex(0, "ArrowLeft", 3), 2);
    assert.equal(nextTabIndex(1, "Home", 3), 0);
    assert.equal(nextTabIndex(1, "End", 3), 2);
    assert.equal(nextTabIndex(1, "Enter", 3), null);
  });

  /** Runs the pre-paint script against a minimal fake page. */
  const runPrePaint = (search: string) => {
    const els = new Map<string, { attrs: Record<string, string>; tabIndex: number; hidden: boolean }>();
    for (const id of ids) {
      const first = id === ids[0];
      els.set(`ind-tab-${id}`, { attrs: { "aria-selected": String(first) }, tabIndex: first ? 0 : -1, hidden: false });
      els.set(`ind-panel-${id}`, { attrs: {}, tabIndex: 0, hidden: !first });
    }
    const document = {
      getElementById: (id: string) => {
        const el = els.get(id);
        return el ? Object.assign(el, { setAttribute: (k: string, v: string) => { el.attrs[k] = v; } }) : null;
      },
    };
    runInNewContext(prePaintTabScript("ind", "tab", ids), { document, location: { search }, URLSearchParams });
    return els;
  };

  it("applies a ?tab= link to the static markup before React loads (no default-tab flash)", () => {
    const els = runPrePaint("?tab=trading");
    assert.equal(els.get("ind-tab-trading")?.attrs["aria-selected"], "true");
    assert.equal(els.get("ind-tab-trading")?.tabIndex, 0);
    assert.equal(els.get("ind-panel-trading")?.hidden, false);
    assert.equal(els.get("ind-tab-manufacturing")?.attrs["aria-selected"], "false");
    assert.equal(els.get("ind-panel-manufacturing")?.hidden, true);
  });

  it("leaves the default tab alone for unknown or missing values", () => {
    for (const search of ["", "?tab=unknown", "?other=1"]) {
      const els = runPrePaint(search);
      assert.equal(els.get("ind-panel-manufacturing")?.hidden, false, search);
      assert.equal(els.get("ind-panel-trading")?.hidden, true, search);
    }
  });

  it("escapes values so the script can't be broken out of", () => {
    const script = prePaintTabScript("a</script><b", "tab", ["x"]);
    assert.ok(!script.includes("</script>"));
  });
});

describe("FAQ visibility and FAQPage data (SVC-03, TD-20)", () => {
  it("shows every homepage question (the loan-fee question is deleted, Addendum 2 §5)", () => {
    assert.deepEqual(visibleFaqItems(HOME_FAQ).map((q) => q.id),
      ["about-what-we-do", "about-ca-firm-audits", "about-location", "about-getting-started", "cfo-vs-accountant", "cfo-cost"]);
  });

  it("still hides an item that has hiddenUntil", () => {
    const set = { id: "home" as const, items: [{ id: "a", question: "A?", answer: "x" }, { id: "b", question: "B?", answer: "y", hiddenUntil: "A1" as const }] };
    assert.deepEqual(visibleFaqItems(set).map((q) => q.id), ["a"]);
  });

  it("detects pending values inside Copy", () => {
    assert.equal(hasPending("plain"), false);
    assert.equal(hasPending(["in ", pending("A8", "[Mumbai]")]), true);
  });

  it("puts only approved, final answers into FAQPage data", () => {
    const data = faqPageJsonLd(HOME_FAQ);
    assert.ok(data);
    assert.equal(data["@type"], "FAQPage");
    // No homepage answer holds a pending value any more, so all six qualify.
    assert.deepEqual(data.mainEntity.map((q) => q.name), [
      "What does Finient do?",
      "Are you a CA firm? Do you do audits?",
      "Where are you based? Do you work outside Mumbai?",
      "How do we get started?",
      "What does a virtual CFO do that my accountant doesn't?",
      "What does it cost?",
    ]);
    for (const q of data.mainEntity) assert.ok(!/\[|pending/i.test(q.acceptedAnswer.text), q.name);
  });

  it("returns null when nothing is publishable yet", () => {
    assert.equal(faqPageJsonLd({ id: "home", items: [{ id: "x", question: "Q?", answer: [pending("A1", "[X]")] }] }), null);
  });

  it("escapes '<' when serialising", () => {
    const out = serializeJsonLd({ text: "</script><script>alert(1)</script>" });
    assert.ok(!out.includes("<"));
    assert.deepEqual(JSON.parse(out), { text: "</script><script>alert(1)</script>" });
  });
});

describe("internal routes (TD-19)", () => {
  it("are blocked only on the production deployment", () => {
    assert.equal(internalRoutesEnabled("production"), false);
    assert.equal(internalRoutesEnabled("preview"), true);
    assert.equal(internalRoutesEnabled("development"), true);
    assert.equal(internalRoutesEnabled(undefined), true);
  });

  it("are never linked from the header, footer or legal links", () => {
    const hrefs = [
      ...HEADER_NAV.flatMap((i) => (i.kind === "link" ? [i.href] : [...i.items, ...(i.overview ? [i.overview] : [])].map((l) => l.href))),
      ...FOOTER_COLUMNS.flatMap((c) => c.links.map((l) => l.href)),
      ...LEGAL_LINKS.map((l) => l.href),
    ];
    for (const route of INTERNAL_ROUTES) assert.ok(!hrefs.includes(route), route);
  });
});
