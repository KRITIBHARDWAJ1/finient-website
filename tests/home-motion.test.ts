import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import {
  HERO_INTRO_ATTRIBUTE,
  HERO_INTRO_SCRIPT,
  HERO_INTRO_STORAGE_KEY,
  markIntroPlayed,
  shouldPlayIntro,
  type IntroEnvironment,
} from "../src/lib/motion/hero-intro.ts";
import { CHECKLIST_THRESHOLD, checklistState } from "../src/lib/ui/checklist.ts";

/** A minimal browser for the inline script: session storage, media queries, Save-Data and <html>. */
function fakeBrowser({ reducedMotion = false, saveData = false, storage = new Map<string, string>() } = {}) {
  const attributes = new Map<string, string>();
  const window = {
    sessionStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => void storage.set(key, value),
    },
    matchMedia: (query: string) => ({ matches: reducedMotion && query.includes("reduce") }),
    navigator: { connection: { saveData } },
  };
  const document = { documentElement: { setAttribute: (name: string, value: string) => void attributes.set(name, value) } };
  const runScript = () => new Function("window", "document", HERO_INTRO_SCRIPT)(window, document);
  return { window, attributes, storage, runScript };
}

describe("hero intro: once per session", () => {
  it("plays on the first visit of a session", () => {
    const browser = fakeBrowser();
    browser.runScript();
    assert.equal(browser.attributes.get(HERO_INTRO_ATTRIBUTE), "play");
  });

  it("does not play again once marked as played in the same session", () => {
    const browser = fakeBrowser();
    browser.runScript();
    markIntroPlayed(browser.window.sessionStorage);
    assert.equal(browser.storage.get(HERO_INTRO_STORAGE_KEY), "played");

    const laterVisit = fakeBrowser({ storage: browser.storage });
    laterVisit.runScript();
    assert.equal(laterVisit.attributes.has(HERO_INTRO_ATTRIBUTE), false);
  });

  it("never plays with reduced motion or Save-Data", () => {
    for (const options of [{ reducedMotion: true }, { saveData: true }]) {
      const browser = fakeBrowser(options);
      browser.runScript();
      assert.equal(browser.attributes.has(HERO_INTRO_ATTRIBUTE), false, JSON.stringify(options));
    }
  });

  it("shows the hero at once when session storage is unavailable", () => {
    const browser = fakeBrowser();
    browser.window.sessionStorage.getItem = () => {
      throw new Error("blocked");
    };
    assert.doesNotThrow(() => browser.runScript());
    assert.equal(browser.attributes.has(HERO_INTRO_ATTRIBUTE), false);
    assert.doesNotThrow(() =>
      markIntroPlayed({
        setItem: () => {
          throw new Error("blocked");
        },
      }),
    );
  });

  it("makes the same decision inline as in shouldPlayIntro", () => {
    for (const reducedMotion of [false, true]) {
      for (const saveData of [false, true]) {
        for (const storedValue of [null, "played"]) {
          const env: IntroEnvironment = { reducedMotion, saveData, storedValue };
          const storage = new Map<string, string>(storedValue ? [[HERO_INTRO_STORAGE_KEY, storedValue]] : []);
          const browser = fakeBrowser({ reducedMotion, saveData, storage });
          browser.runScript();
          assert.equal(browser.attributes.get(HERO_INTRO_ATTRIBUTE) === "play", shouldPlayIntro(env), JSON.stringify(env));
        }
      }
    }
  });
});

describe("'Sound familiar?' checklist meter", () => {
  const ticks = (...on: number[]) => Array.from({ length: 6 }, (_, i) => on.includes(i));

  it("lights the closing line at two ticks, as the line itself says", () => {
    assert.equal(CHECKLIST_THRESHOLD, 2);
    assert.equal(checklistState(ticks()).lit, false);
    assert.equal(checklistState(ticks(4)).lit, false);
    assert.equal(checklistState(ticks(0, 5)).lit, true);
    assert.equal(checklistState(ticks(0, 1, 2, 3, 4, 5)).lit, true);
  });

  it("fills one bar per tick, from the top, whichever items are ticked", () => {
    assert.deepEqual(checklistState(ticks(3)).bars, ["filled", "empty", "empty", "empty", "empty", "empty"]);
    assert.deepEqual(checklistState(ticks(1, 4)).bars, ["lit", "lit", "empty", "empty", "empty", "empty"]);
    assert.equal(checklistState(ticks(1, 2, 4)).count, 3);
  });

  it("keeps the meter as long as the list", () => {
    assert.equal(checklistState(ticks()).bars.length, 6);
  });
});
