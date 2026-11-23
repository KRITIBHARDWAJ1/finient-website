#!/usr/bin/env node
// Automated copy check (TD-08). Scans site source for wording the client
// brief rules out: banned words, unprovable claims, loan promises and
// reference-site mistakes. Exits 1 if anything is found.
//
//   npm run check:copy            scan the default folders
//   node scripts/check-copy.mjs path/to/file-or-folder ...
//
// Content files live under src/content/ (no CMS), so the default scan covers them.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { RULES } from "./copy-rules.mjs";

const DEFAULT_TARGETS = ["src"];
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".md", ".mdx", ".json", ".css", ".html", ".txt"]);
const SKIP_DIRS = new Set(["node_modules", ".next", ".git", "out", "build", "coverage"]);

/** How far either side of a match to look for an `allow` phrase. */
const ALLOW_WINDOW = 60;

/**
 * Check one piece of text. Returns a list of problems with 1-based line and
 * column numbers. Pure function: used by the CLI and the unit tests.
 */
export function checkText(text, file = "<text>") {
  const problems = [];
  const lineStarts = [0];
  for (let i = 0; i < text.length; i++) if (text[i] === "\n") lineStarts.push(i + 1);

  for (const rule of RULES) {
    rule.pattern.lastIndex = 0;
    for (const match of text.matchAll(rule.pattern)) {
      const start = match.index;
      const context = text.slice(Math.max(0, start - ALLOW_WINDOW), start + match[0].length + ALLOW_WINDOW);
      if (rule.allow.some((re) => re.test(context))) continue;

      let line = 0;
      while (line + 1 < lineStarts.length && lineStarts[line + 1] <= start) line++;
      problems.push({
        file,
        line: line + 1,
        column: start - lineStarts[line] + 1,
        rule: rule.id,
        req: rule.req,
        match: match[0],
        message: rule.message,
      });
    }
  }
  return problems.sort((a, b) => a.line - b.line || a.column - b.column);
}

function* walk(path) {
  const stats = statSync(path);
  if (stats.isFile()) {
    if (EXTENSIONS.has(extname(path))) yield path;
    return;
  }
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    if (entry.isDirectory() && SKIP_DIRS.has(entry.name)) continue;
    yield* walk(join(path, entry.name));
  }
}

export function checkPaths(paths, root = process.cwd()) {
  const problems = [];
  let files = 0;
  for (const target of paths) {
    for (const file of walk(resolve(root, target))) {
      files++;
      problems.push(...checkText(readFileSync(file, "utf8"), relative(root, file).replaceAll("\\", "/")));
    }
  }
  return { files, problems };
}

const isCli = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCli) {
  const targets = process.argv.slice(2);
  const { files, problems } = checkPaths(targets.length ? targets : DEFAULT_TARGETS);

  for (const p of problems) {
    console.error(`${p.file}:${p.line}:${p.column}  ${p.req}  "${p.match}"  ${p.message}`);
  }
  if (problems.length) {
    console.error(`\nCopy check failed: ${problems.length} problem(s) in ${files} file(s).`);
    process.exit(1);
  }
  console.log(`Copy check passed: ${files} file(s), ${RULES.length} rules.`);
}
