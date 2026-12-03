/**
 * The "try the tool" card: when it shows, how its dismissal is remembered,
 * and which tool each page suggests.
 */
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { TOOLS } from "../src/content/tools.ts";
import {
  PROMPT_DISMISSED_KEY,
  TOOL_PROMPTS,
  isPromptDismissed,
  rememberPromptDismissed,
  scrollProgress,
  shouldShowPrompt,
} from "../src/lib/ui/tool-prompt.ts";

const src = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

class MemoryStore {
  private readonly items = new Map<string, string>();
  getItem(key: string) {
    return this.items.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.items.set(key, value);
  }
}

describe("tool prompt: trigger", () => {
  it("measures progress through the scrollable height", () => {
    // 3,000px page in a 1,000px window: 2,000px to scroll.
    assert.equal(scrollProgress(0, 1000, 3000), 0);
    assert.equal(scrollProgress(1000, 1000, 3000), 0.5);
    assert.equal(scrollProgress(2000, 1000, 3000), 1);
    assert.equal(scrollProgress(2600, 1000, 3000), 1, "overscroll is clamped");
  });

  it("treats a page that doesn't scroll as unread", () => {
    assert.equal(scrollProgress(0, 1000, 800), 0);
    assert.equal(scrollProgress(0, 1000, 1000), 0);
  });

  it("shows from halfway down, unless dismissed or over the form or footer", () => {
    const base = { progress: 0.5, dismissed: false, overForbidden: false };
    assert.equal(shouldShowPrompt({ ...base, progress: 0.49 }), false);
    assert.equal(shouldShowPrompt(base), true);
    assert.equal(shouldShowPrompt({ ...base, progress: 0.9 }), true);
    assert.equal(shouldShowPrompt({ ...base, dismissed: true }), false);
    assert.equal(shouldShowPrompt({ ...base, overForbidden: true }), false);
  });

  it("steps aside for the footer and every form, and never takes focus", () => {
    const card = src("src/components/tools/scroll-prompt-card.tsx");
    assert.match(card, /const AVOID = "footer, form, \[data-prompt-avoid\]"/);
    assert.ok(!/\.focus\(|autoFocus|role="dialog"|aria-modal/.test(card), "not a dialog, no focus moves");
    assert.match(card, /aria-live="polite"/);
    assert.match(card, /e\.key === "Escape"/);
  });

  it("slides in only when motion is allowed", () => {
    const css = src("src/app/globals.css");
    const block = css.slice(css.indexOf("@keyframes tool-prompt-in") - 200);
    assert.match(block, /^[\s\S]*?@media \(prefers-reduced-motion: no-preference\) \{\s*@keyframes tool-prompt-in/);
  });
});

describe("tool prompt: dismissal memory", () => {
  it("is remembered for the rest of the visit", () => {
    const store = new MemoryStore();
    assert.equal(isPromptDismissed(store), false);
    rememberPromptDismissed(store);
    assert.equal(isPromptDismissed(store), true);
    assert.equal(store.getItem(PROMPT_DISMISSED_KEY), "1");
  });

  it("uses session storage, not anything that outlives the visit", () => {
    const card = src("src/components/tools/scroll-prompt-card.tsx");
    assert.match(card, /window\.sessionStorage/);
    assert.ok(!/localStorage|document\.cookie/.test(card));
  });

  it("carries on quietly when storage is blocked", () => {
    const blocked = {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {
        throw new Error("SecurityError");
      },
    };
    assert.equal(isPromptDismissed(blocked), false);
    assert.doesNotThrow(() => rememberPromptDismissed(blocked));
    assert.equal(isPromptDismissed(undefined), false);
  });
});

describe("tool prompt: which tool each page suggests", () => {
  it("maps pages to tools as agreed", () => {
    assert.deepEqual(TOOL_PROMPTS, {
      home: "/tools/finance-health-check",
      "capital-advisory": "/tools/business-loan-eligibility",
      "cfo-services": "/tools/finance-health-check",
      compliance: "/tools/compliance-calendar",
    });
    for (const href of Object.values(TOOL_PROMPTS)) assert.ok(TOOLS.some((t) => t.href === href), href);
  });

  it("each page renders its own suggestion", () => {
    const pages: Record<keyof typeof TOOL_PROMPTS, string> = {
      home: "src/app/page.tsx",
      "capital-advisory": "src/app/capital-advisory/page.tsx",
      "cfo-services": "src/app/cfo-services/page.tsx",
      compliance: "src/app/compliance/page.tsx",
    };
    for (const [page, file] of Object.entries(pages)) assert.match(src(file), new RegExp(`<ToolPrompt page="${page}" />`), file);
  });

  it("never appears on a tool's own page", () => {
    for (const tool of TOOLS) assert.ok(!/ToolPrompt|ScrollPromptCard/.test(src(`src/app${tool.href}/page.tsx`)), tool.href);
    assert.ok(!/ToolPrompt|ScrollPromptCard/.test(src("src/components/tools/tool-page.tsx")));
    assert.ok(!/ToolPrompt|ScrollPromptCard/.test(src("src/app/layout.tsx")), "not site-wide");
  });
});
