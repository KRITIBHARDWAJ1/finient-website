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
  const component = readFileSync(new URL("../src/components/home/hero-video.tsx", import.meta.url), "utf8");

  it("serves a 16:9 film and its poster from public/, within the size budget", () => {
    assert.equal(film.width / film.height, 16 / 9);
    const video = statSync(new URL(`../public${film.src}`, import.meta.url));
    assert.ok(statSync(new URL(`../public${film.poster}`, import.meta.url)).size > 0);
    // 6 MiB: the watermark-free export (2 Dec 2026) is 5.98 MB as supplied. It carries no content
    // credentials, so it can be compressed later without loss of provenance (TD-26).
    assert.ok(video.size <= 6 * 1024 * 1024, `film is ${video.size} bytes; compress it (TD-26) before raising the budget`);
  });

  it("is always muted, looping and inline, with no controls or autoplay attribute (playback starts from code)", () => {
    for (const attr of ["muted", "loop", "playsInline", 'preload="none"', 'aria-hidden="true"', "video.muted = true"]) {
      assert.ok(component.includes(attr), attr);
    }
    assert.ok(!/\bcontrols\b/.test(component.replace(/no controls/g, "")), "no controls");
    assert.ok(!/autoPlay/.test(component), "no autoplay attribute: playback waits for page load, visibility and motion preference");
    assert.ok(component.includes("prefers-reduced-motion: reduce"));
  });

  it("keeps the watermark corner unmasked and the entrance motion opt-in", () => {
    const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
    const masks = [...css.matchAll(/(?<!-webkit-)mask-image:\s*([^;]+);/g)].map((m) => m[1].replace(/\s+/g, " "));
    assert.ok(masks.length >= 2, "hero film masks found");
    for (const mask of masks) {
      // Either a top-edge fade only, or an ellipse centred on the bottom-right corner (opaque there).
      assert.ok(/^linear-gradient\(to bottom, transparent 0, #000 \d+%\)$/.test(mask) || /^radial-gradient\(ellipse [\d% ]+ at 100% 100%, #000/.test(mask), mask);
    }
    const motion = css.slice(css.indexOf("@keyframes hero-rise") - 200, css.indexOf("@keyframes hero-rise"));
    assert.match(motion, /prefers-reduced-motion: no-preference/);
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
