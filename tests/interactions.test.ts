import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { turnoverRequired, validateIndia } from "../src/lib/lead/enquiry.ts";
import { COMPLIANCE_PAGE, CFO_PAGE } from "../src/content/services/pages.ts";

const src = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

describe("enquiry form: conditional turnover (TD-30)", () => {
  const base = { name: "Asha Mehta", mobile: "9876543210", email: "a@example.com", company: "Mehta", city: "Pune", message: "", consent: true };

  it("makes turnover optional only when the sole need is a home loan or LAP", () => {
    assert.equal(turnoverRequired(["home-loan"]), false);
    assert.equal(turnoverRequired(["home-loan", "cfo"]), true);
    assert.equal(turnoverRequired([]), true);
    assert.deepEqual(validateIndia({ ...base, needs: ["home-loan"], turnover: "" }), {});
    assert.ok(validateIndia({ ...base, needs: ["cfo"], turnover: "" }).turnover);
    assert.ok(validateIndia({ ...base, needs: ["home-loan"], turnover: "lots" }).turnover, "a band given must still be a real band");
  });
});

describe("compliance frequency filter (TD-30)", () => {
  it("places every area under at least one frequency taken from its own 'How often' text", () => {
    const filters = [/monthly/i, /quarterly/i, /annual/i, /as needed|as events|one-time/i];
    for (const a of COMPLIANCE_PAGE.areas) assert.ok(filters.some((f) => f.test(a.frequency)), a.area);
    const component = src("src/components/service/compliance-areas.tsx");
    for (const f of ["/monthly/i", "/quarterly/i", "/annual/i", "/as needed|as events|one-time/i"]) assert.ok(component.includes(f), f);
  });
});

describe("CFO plan finder (TD-30)", () => {
  it("offers exactly the plans' own turnover bands, one per plan", () => {
    const bands = CFO_PAGE.tiers.rows.find((r) => r.label === "Typical turnover")?.values;
    assert.equal(bands?.length, CFO_PAGE.tiers.columns.length);
    assert.match(src("src/components/service/cfo-plans.tsx"), /rows\.find\(\(r\) => r\.label === "Typical turnover"\)/);
  });
});

describe("interactive components never hide content without JavaScript (TD-30)", () => {
  it("render the full content until hydrated", () => {
    for (const file of [
      "src/components/ui/interactive-steps.tsx",
      "src/components/industries/sector-explorer.tsx",
      "src/components/lenders/lender-directory.tsx",
      "src/components/service/compliance-areas.tsx",
    ]) {
      assert.match(src(file), /useSyncExternalStore\(subscribe, \(\) => true, \(\) => false\)/, file);
    }
    const reveal = src("src/components/ui/reveal.tsx");
    assert.match(reveal, /prefers-reduced-motion: reduce/);
    assert.match(reveal, /already on screen: leave it alone/);
  });
});
