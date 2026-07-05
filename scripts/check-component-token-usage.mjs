#!/usr/bin/env node

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const componentsRoot = path.join(repoRoot, "registry", "components");
const maxReportedFailures = 120;

const checks = [
  {
    label: "raw color literal",
    pattern: /#[0-9A-Fa-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\(/,
  },
  {
    label: "raw length or duration",
    pattern: /(^|[^\w-])(?:[1-9]\d*|0?\.\d+)(?:px|rem|ms)\b/,
    allowLine: isApprovedMediaQueryBreakpoint,
  },
  {
    label: "raw Tailwind arbitrary length or duration",
    pattern: /_(?:[1-9]\d*|0?\.\d+)(?:px|rem|ms)\b/,
    allowLine: isApprovedMediaQueryBreakpoint,
  },
  {
    label: "raw opacity declaration",
    pattern: /\bopacity:\s*(?:0|1|0?\.\d+)\s*;/,
  },
  {
    label: "raw brightness filter",
    pattern: /\bbrightness\(\s*(?:[0-9.])/,
  },
  {
    label: "raw Tailwind tracking reset",
    pattern: /\btracking-\[0px\]/,
  },
  {
    label: "raw Tailwind line-height",
    pattern: /\bleading-5\b/,
  },
  {
    label: "raw Tailwind ring width",
    pattern: /\bring-(?:1|2|3|4)\b|\bring-offset-(?:1|2|3|4)\b/,
  },
  {
    label: "raw Tailwind z-index utility",
    pattern:
      /(^|[\s"'`])(?:[^\s"'`]+:)*z-(?:0|10|20|30|40|50)\b|(^|[\s"'`])(?:[^\s"'`]+:)*z-\[[0-9]+\]/,
  },
  {
    label: "raw Tailwind duration",
    pattern: /\bduration-\d+\b/,
  },
  {
    label: "raw Tailwind opacity",
    pattern: /(?<!--bh-)opacity-(?:0|50|55|60|70|100)\b/,
  },
  {
    label: "raw compact spacing utility",
    pattern: /\b(?:px|pe)-0\.5\b|\bpx-1\b/,
  },
  {
    label: "raw icon size utility",
    pattern: /\bsize-(?:3|3\.5|4|6)\b/,
  },
  {
    label: "component-local color-mix percentage",
    pattern: /\bcolor-mix\([^;\n]*\b(?:[1-9]\d*|0?\.\d+)%/,
  },
  {
    label: "legacy --ds-* fallback",
    pattern: /\bvar\(\s*--ds-[a-z0-9-]+\s*,/i,
  },
];

function isApprovedMediaQueryBreakpoint(line) {
  // CSS custom properties are not reliably supported in media query conditions.
  // Keep breakpoint pixels literal, and document the exception at component sites.
  return line.trimStart().startsWith("@media ");
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) return walk(fullPath);
    if (!/\.(?:css|tsx)$/.test(entry.name)) return [];
    return [fullPath];
  });
}

function shouldSkipLine(line) {
  const trimmed = line.trimStart();

  return (
    trimmed === "" ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/*") ||
    trimmed.startsWith("*")
  );
}

const failures = [];

for (const filePath of walk(componentsRoot)) {
  const relativePath = path.relative(repoRoot, filePath);
  const lines = readFileSync(filePath, "utf8").split(/\r?\n/);

  lines.forEach((line, index) => {
    if (shouldSkipLine(line)) return;

    for (const check of checks) {
      if (check.allowLine?.(line)) continue;
      if (check.pattern.test(line)) {
        failures.push(`${relativePath}:${index + 1}: ${check.label}: ${line.trim()}`);
      }
    }
  });
}

if (failures.length > 0) {
  console.error("Component token usage check failed:");
  for (const failure of failures.slice(0, maxReportedFailures)) {
    console.error(`- ${failure}`);
  }

  if (failures.length > maxReportedFailures) {
    console.error(`- ...and ${failures.length - maxReportedFailures} more failures.`);
  }

  process.exit(1);
}

console.log("Component token usage check passed.");
