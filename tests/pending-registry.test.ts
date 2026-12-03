import { strict as assert } from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { PENDING_IDS, isPendingId } from "../src/content/pending.ts";
import { confirmed, isConfirmed, isIsoDate, isPending, pending } from "../src/lib/content/field.ts";
import { parsePendingDoc } from "../src/lib/content/pending-doc.ts";
import type { PendingId } from "../src/content/pending.ts";

// docs/pending-data.md is a client file kept locally and never committed, so it is
// absent in CI and fresh clones. The sync checks run only where the file exists.
const docUrl = new URL("../docs/pending-data.md", import.meta.url);
const docPresent = existsSync(docUrl);
const docText = docPresent ? readFileSync(docUrl, "utf8") : "";
const docItems = parsePendingDoc(docText);
const docIds = docItems.map((item) => item.id);
const skipSync = docPresent
  ? false
  : "docs/pending-data.md not found (client file kept locally, not in Git); registry sync checks skipped";

describe("pending registry matches docs/pending-data.md (TD-10)", { skip: skipSync }, () => {
  it("has no duplicate IDs on either side", () => {
    assert.equal(new Set(PENDING_IDS).size, PENDING_IDS.length, "duplicate in src/content/pending.ts");
    assert.equal(new Set(docIds).size, docIds.length, "duplicate in docs/pending-data.md");
  });

  it("lists every document ID, and nothing extra", () => {
    const registry = new Set<string>(PENDING_IDS);
    const doc = new Set(docIds);
    assert.deepEqual(docIds.filter((id) => !registry.has(id)), [], "in pending-data.md but missing from the registry");
    assert.deepEqual([...registry].filter((id) => !doc.has(id)), [], "in the registry but not in pending-data.md");
  });

  it("keeps the document's order", () => {
    assert.deepEqual([...PENDING_IDS], docIds);
  });

  it("includes the five items added by the PDF compliance audit, each quoting the brief's bracketed text", () => {
    const audit: Record<string, string> = {
      A16: "[X]** lenders",
      B12: "[Add one line on the partners' combined years of experience and number of businesses served.]",
      B13: "[Year]** CFO practice begins serving SMEs",
      B14: "[2026]** Finient Growth Advisory LLP formed",
      B15: "[20+]** reviews",
    };
    for (const [id, briefText] of Object.entries(audit)) {
      assert.ok(isPendingId(id), `${id} missing from the registry`);
      const row = docText.split("\n").find((line) => line.startsWith(`| ${id} |`));
      assert.ok(row, `${id} missing from pending-data.md`);
      assert.ok(row.includes(briefText), `${id} row should quote the brief: ${briefText}`);
    }
    assert.equal(PENDING_IDS.length, 93); // 90 after the audit + B16, C9, A17 (Addenda 2–3, 2026-11-27)
  });

  it("every item has a priority marker or is already received", () => {
    const unmarked = docItems.filter((item) => item.priorities.length === 0 && item.status !== "Received");
    assert.deepEqual(unmarked.map((item) => item.id), []);
  });
});

describe("parsePendingDoc", () => {
  const sample = [
    "| # | Item | Pri | Status |",
    "|---|---|---|---|",
    "| A1 | Fee policy | 🔴 | Requested |",
    "| D3 | Colour codes: **Received** | — | Received |\r",
    "| F6 | Checklists | 🟠/🟡 | Requested |",
    "| H1 | Portal choice | FEAT-07 | ⚪ |",
    "| Not | a row |",
  ].join("\n");

  it("reads IDs, priorities (most urgent first) and statuses", () => {
    assert.deepEqual(parsePendingDoc(sample), [
      { id: "A1", priorities: ["blocks-launch"], status: "Requested" },
      { id: "D3", priorities: [], status: "Received" },
      { id: "F6", priorities: ["phase-1-build", "phase-2"], status: "Requested" },
      { id: "H1", priorities: ["phase-3-optional"], status: null },
    ]);
  });
});

describe("Field helpers", () => {
  it("builds pending values, with brief text only when given", () => {
    assert.deepEqual(pending("B4", "[25+]"), { kind: "pending", id: "B4", briefText: "[25+]" });
    assert.deepEqual(pending("D6"), { kind: "pending", id: "D6" });
  });

  it("rejects IDs that are not in the registry", () => {
    assert.throws(() => pending("B99" as PendingId), RangeError);
    assert.equal(isPendingId("I7"), true);
    assert.equal(isPendingId("I8"), false);
  });

  it("tells pending and confirmed values apart", () => {
    const p = pending("A10");
    const c = confirmed(42);
    assert.equal(isPending(p), true);
    assert.equal(isConfirmed(p), false);
    assert.equal(isConfirmed(c), true);
    assert.equal(isPending(c), false);
  });

  it("accepts only real YYYY-MM-DD dates", () => {
    assert.equal(isIsoDate("2026-03-31"), true);
    assert.equal(isIsoDate("2028-02-29"), true);
    assert.equal(isIsoDate("2026-02-30"), false);
    assert.equal(isIsoDate("2026-3-31"), false);
    assert.equal(isIsoDate("31-03-2026"), false);
  });
});
