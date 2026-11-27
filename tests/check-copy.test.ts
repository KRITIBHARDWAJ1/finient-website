import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { checkPaths, checkText } from "../scripts/check-copy.mjs";
import { BANNED_WORDS } from "../scripts/copy-rules.mjs";

const rulesHit = (text: string) => checkText(text).map((p: { req: string }) => p.req);

describe("copy check rules", () => {
  it("has exactly the 16 banned words from the brief (GEN-17, p.3)", () => {
    assert.equal(BANNED_WORDS.length, 16);
  });

  it("flags every banned word, including inflections", () => {
    for (const w of BANNED_WORDS) {
      assert.ok(rulesHit(`We ${w} things.`).includes("GEN-17"), `missed "${w}"`);
    }
    assert.ok(rulesHit("Navigating GST is hard").includes("GEN-17"));
    assert.ok(rulesHit("a seamless, robust journey").filter((r) => r === "GEN-17").length === 3);
  });

  it('allows "current ratio and leverage" (CAP-06, p.14) but not leverage elsewhere', () => {
    assert.deepEqual(rulesHit("Current ratio and leverage: current assets against current liabilities."), []);
    assert.ok(rulesHit("We leverage our network.").includes("GEN-17"));
  });

  it("flags unprovable claims (GEN-15)", () => {
    for (const text of ["The best CFO firm", "India's No. 1 advisor", "a leading firm", "lowest interest rate"]) {
      assert.ok(rulesHit(text).includes("GEN-15"), text);
    }
  });

  it("flags loan promises (GEN-16)", () => {
    for (const text of ["Get sanctioned in 48 hours", "guaranteed approval", "Instant loan approval", "approval within 2 days"]) {
      assert.ok(rulesHit(text).includes("GEN-16"), text);
    }
  });

  it("allows the approved not-a-CA-firm disclaimer only (GEN-01)", () => {
    assert.deepEqual(rulesHit("Finient Growth Advisory LLP is not a firm of Chartered Accountants and does not provide audit."), []);
    assert.ok(rulesHit("Finient Chartered Accountants").includes("GEN-01"));
  });

  it("allows Addendum 2's associates intro, which describes people, not the firm (GEN-01)", () => {
    assert.deepEqual(rulesHit("Chartered Accountants and specialists who work with our team on client engagements."), []);
    assert.ok(rulesHit("We are Chartered Accountants for growing businesses.").includes("GEN-01"));
  });

  it("flags reference-site mistakes and Dev notes (REF-02, GEN-19)", () => {
    assert.ok(rulesHit('<a href="#">More</a>').includes("REF-02"));
    assert.ok(rulesHit("Customer Name, CEO").includes("REF-02"));
    assert.ok(rulesHit("Dev note: two tabs").includes("GEN-19"));
  });

  it("does not flag the brief's approved copy or Tailwind class names", () => {
    const approved = [
      "From books to bank to board. One finance partner for your business.",
      "We approach lenders that fit your profile.",
      "A partner calls back within one working day. No obligation.",
      'className="leading-10 tracking-tight"',
    ];
    for (const text of approved) assert.deepEqual(rulesHit(text), [], text);
  });

  it("reports 1-based line and column", () => {
    const [p] = checkText("ok line\n  so seamless");
    assert.equal(p.line, 2);
    assert.equal(p.column, 6);
  });

  it("passes on the current site source (src/)", () => {
    const { files, problems } = checkPaths(["src"]);
    assert.ok(files > 0);
    assert.deepEqual(problems, []);
  });
});
