import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { LIVE_ROUTES, isRouteLive } from "../src/lib/routes.ts";
import { assertNotPendingAtLaunch, isLaunchBuild } from "../src/lib/launch.ts";
import { INDUSTRIES } from "../src/content/industries.ts";
import { INTERNAL_ROUTES } from "../src/lib/internal-routes.ts";

describe("route registry: no dead links (TD-24, REF-02)", () => {
  it("treats only built pages, anchors and external links as live", () => {
    assert.equal(isRouteLive("/"), true);
    assert.equal(isRouteLive("/?utm=x"), true);
    assert.equal(isRouteLive("#main"), true);
    assert.equal(isRouteLive("tel:+910000000000"), true);
    assert.equal(isRouteLive("mailto:x@y.z"), true);
    assert.equal(isRouteLive("https://example.com"), true);
    assert.equal(isRouteLive("/contact"), false);
    assert.equal(isRouteLive("/cfo-services"), false);
    assert.equal(isRouteLive("/industries#logistics"), false);
  });

  it("never lists an internal route as a public link target", () => {
    for (const route of INTERNAL_ROUTES) assert.equal(LIVE_ROUTES.has(route), false, route);
  });
});

describe("launch guard (TD-23)", () => {
  it("is off unless SITE_LAUNCH is exactly 'true'", () => {
    assert.equal(isLaunchBuild(undefined), false);
    assert.equal(isLaunchBuild("false"), false);
    assert.equal(isLaunchBuild("true"), true);
  });

  it("fails a launch build that would publish a pending value, naming the item", () => {
    assert.throws(() => assertNotPendingAtLaunch("B4", true), /B4/);
    assert.doesNotThrow(() => assertNotPendingAtLaunch("B4", false));
  });
});

describe("homepage industries (Addendum 2, A17)", () => {
  it("shows only the sectors the client's addenda confirm", () => {
    assert.deepEqual(
      INDUSTRIES.filter((i) => i.addendumSupported).map((i) => i.chipLabel),
      ["Manufacturing", "Logistics and EXIM", "Education and non-profits", "Professional services"],
    );
  });

  it("keeps the other four in the data, awaiting confirmation", () => {
    assert.deepEqual(
      INDUSTRIES.filter((i) => !i.addendumSupported).map((i) => i.chipLabel),
      ["Trading and distribution", "Life sciences", "Real estate and infrastructure", "Technology and startups"],
    );
  });
});
