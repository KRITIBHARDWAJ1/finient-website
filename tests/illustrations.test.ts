import { strict as assert } from "node:assert";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { ILLUSTRATIONS } from "../src/content/illustrations.ts";

const root = new URL("../", import.meta.url).pathname;
const read = (path: string) => readFileSync(join(root, path), "utf8");

function sourceFiles(dir: string): string[] {
  return readdirSync(join(root, dir)).flatMap((name) => {
    const path = join(dir, name);
    return statSync(join(root, path)).isDirectory() ? sourceFiles(path) : /\.(tsx?|css)$/.test(name) ? [path] : [];
  });
}

describe("illustrations", () => {
  const entries = Object.entries(ILLUSTRATIONS);

  it("are small WebP files that exist", () => {
    for (const [id, { src }] of entries) {
      const bytes = readFileSync(join(root, "public", src));
      assert.equal(bytes.subarray(8, 12).toString("ascii"), "WEBP", id);
      assert.ok(bytes.length < 200_000, `${id} is ${bytes.length} bytes`);
    }
  });

  it("describe the scene only: no names, roles, credentials or the firm", () => {
    for (const [id, { alt }] of entries) {
      assert.ok(alt.length > 20, id);
      assert.ok(!/finient|partner|team|client|advisor|adviser|\bCA\b|chartered|accountant|testimonial/i.test(alt), `${id}: ${alt}`);
    }
  });

  it("are used only through src/content/illustrations.ts", () => {
    for (const file of sourceFiles("src").filter((f) => !f.endsWith("content/illustrations.ts"))) {
      assert.ok(!read(file).includes("/images/illustrations/"), file);
    }
  });

  it("appear at most three times on the homepage, without captions", () => {
    const bands = read("src/components/home/bands.tsx");
    assert.ok((bands.match(/<Illustration\b/g) ?? []).length <= 3);
    assert.ok(!/figcaption/.test(read("src/components/home/illustration.tsx")));
  });
});
