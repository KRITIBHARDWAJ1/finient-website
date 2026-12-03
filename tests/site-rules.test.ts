import { strict as assert } from "node:assert";
import { existsSync, readFileSync, statSync } from "node:fs";
import { describe, it } from "node:test";
import { HOME_BANDS } from "../src/content/home.ts";
import { SERVICES } from "../src/content/services/index.ts";
import { LIVE_ROUTES, isRouteLive } from "../src/lib/routes.ts";
import { assertNotPendingAtLaunch, isLaunchBuild } from "../src/lib/launch.ts";
import { HOMEPAGE_SECTORS, INDUSTRIES } from "../src/content/industries.ts";
import { INTERNAL_ROUTES } from "../src/lib/internal-routes.ts";

describe("route registry: no dead links (TD-24, REF-02)", () => {
  it("treats only built pages, anchors and external links as live", () => {
    assert.equal(isRouteLive("/"), true);
    assert.equal(isRouteLive("/?utm=x"), true);
    assert.equal(isRouteLive("#main"), true);
    assert.equal(isRouteLive("tel:+910000000000"), true);
    assert.equal(isRouteLive("mailto:x@y.z"), true);
    assert.equal(isRouteLive("https://example.com"), true);
    assert.equal(isRouteLive("/careers"), false);
    assert.equal(isRouteLive("/industries#logistics"), true);
    assert.equal(isRouteLive("/results"), false);
    assert.equal(isRouteLive("/tools/emi-calculator"), true);
    assert.equal(isRouteLive("/tools/projection-playground"), false);
  });

  it("lists every service page as live once built (T5), and each has a page file", () => {
    for (const s of SERVICES) {
      assert.equal(isRouteLive(s.href), true, s.href);
      assert.ok(existsSync(new URL(`../src/app${s.href}/page.tsx`, import.meta.url)), `${s.href}: no page file`);
    }
    assert.equal(isRouteLive("/us-tax-outsourcing#seat-pricing"), true);
  });

  it("lists only routes that have a page file", () => {
    for (const route of LIVE_ROUTES) {
      const file = route === "/" ? "../src/app/page.tsx" : `../src/app${route}/page.tsx`;
      assert.ok(existsSync(new URL(file, import.meta.url)), `${route}: live but no page file`);
    }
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

describe("hero film (TD-26)", () => {
  const hero = HOME_BANDS.find((b) => b.type === "hero");
  assert.ok(hero && hero.type === "hero");
  const { film } = hero;
  const component = readFileSync(new URL("../src/components/home/hero-film.tsx", import.meta.url), "utf8");
  const MB = 1_000_000;

  it("serves 16:9 web encodes with first-frame posters, within the size budget", () => {
    for (const [encode, width, budget] of [
      [film.desktop, 1280, 2 * MB],
      [film.mobile, 960, 1 * MB],
    ] as const) {
      assert.equal(encode.width, width);
      assert.equal(encode.width / encode.height, 16 / 9);
      const size = statSync(new URL(`../public${encode.src}`, import.meta.url)).size;
      assert.ok(size < budget, `${encode.src} is ${size} bytes; re-encode at a higher CRF (TD-26) before raising the budget`);
      assert.ok(statSync(new URL(`../public${encode.poster}`, import.meta.url)).size > 0);
    }
  });

  it("is muted, looping, inline and decorative, with no controls", () => {
    for (const attr of ["muted", "loop", "playsInline", "autoPlay", 'preload="metadata"', 'aria-hidden="true"', "video.muted = true"]) {
      assert.ok(component.includes(attr), attr);
    }
    assert.ok(!/\bcontrols\b/.test(component.replace(/no controls/g, "")), "no controls");
  });

  it("attaches no video source with reduced motion or Save-Data, and pauses off screen", () => {
    assert.match(component, /if \(!box \|\| !video \|\| reducedMotion\.matches \|\| prefersSaveData\(\)\) return;\n\n\s+video\.muted = true;\n\s+video\.src =/);
    assert.match(component, /IntersectionObserver/);
    assert.match(component, /else video\.pause\(\)/);
  });
});

describe("homepage industries (Addendum 2)", () => {
  it("uses Addendum 2's five sectors, in its order and wording, with no substitutions", () => {
    assert.deepEqual(HOMEPAGE_SECTORS.map((s) => s.name), ["Manufacturing", "Services", "Logistics", "Education", "Performing arts"]);
  });

  it("describes a sector only with its own /industries row, word for word, and links to that row", () => {
    for (const sector of HOMEPAGE_SECTORS) {
      if (!sector.slug) {
        assert.equal(sector.watch, undefined, sector.name);
        continue;
      }
      const row = INDUSTRIES.find((r) => r.slug === sector.slug);
      assert.ok(row, sector.name);
      assert.equal(sector.watch, row.watch);
    }
    assert.deepEqual(HOMEPAGE_SECTORS.filter((s) => s.slug).map((s) => s.slug), ["manufacturing", "logistics", "education"]);
  });

  it("keeps the brief's eight-row industries table unchanged for the Industries page", () => {
    assert.equal(INDUSTRIES.length, 8);
  });
});
