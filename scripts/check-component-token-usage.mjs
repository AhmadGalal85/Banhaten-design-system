#!/usr/bin/env node

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const componentsRoot = path.join(repoRoot, "registry", "components");
const globalCssPath = path.join(repoRoot, "registry", "styles", "globals.css");
const maxReportedFailures = 120;

const checks = [
  {
    label: "raw color literal",
    pattern: /#[0-9A-Fa-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\(/,
  },
  {
    label: "raw length or duration",
    pattern: /(^|[^\w-])(?:[1-9]\d*|0?\.\d+)(?:px|rem|ms|s)\b/,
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
    label: "raw SVG stroke width",
    pattern:
      /strokeWidth\s*=\s*(?:\{|["'])\s*\d|strokeWidth\s*:\s*\d|stroke-width\s*:\s*\d/,
  },
  {
    label: "raw underline offset",
    pattern: /text-underline-offset\s*:/,
    allowLine: (line) => line.includes("var("),
  },
  {
    label: "raw letter spacing",
    pattern: /letter-spacing\s*:/,
    allowLine: (line) => line.includes("var(") || line.includes("inherit"),
  },
  {
    label: "unbounded transition",
    pattern: /\btransition-all\b|\btransition\s*:\s*all\b/,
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
  {
    label: "internal shadcn compatibility alias",
    pattern:
      /(?:^|[\s"'`])(?:[a-z-]+:)*(?:bg|text|border|ring)-(?:primary|secondary|destructive|success|warning|foreground|background|muted|accent)(?:$|[\s"'`/])|var\(--(?:primary|secondary|destructive|success|warning|foreground|background|muted|accent)(?:\)|-)/,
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
const componentFiles = walk(componentsRoot);
const componentSources = new Map(
  componentFiles.map((filePath) => [filePath, readFileSync(filePath, "utf8")]),
);

for (const filePath of componentFiles) {
  const relativePath = path.relative(repoRoot, filePath);
  const lines = componentSources.get(filePath).split(/\r?\n/);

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

assertComponentCustomPropertyClosure(componentSources, failures);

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

function assertComponentCustomPropertyClosure(sources, failures) {
  const definitions = new Set([
    ...readFileSync(globalCssPath, "utf8").matchAll(/(--(?:bh|shadow)-[A-Za-z0-9_-]+)\s*:/g),
    ...[...sources.values()]
      .join("\n")
      .matchAll(/(--(?:bh|shadow)-[A-Za-z0-9_-]+)["']?\s*:/g),
  ].map((match) => match[1]));
  const missing = new Map();

  for (const [filePath, source] of sources) {
    const lines = source.split(/\r?\n/);
    lines.forEach((line, index) => {
      for (const match of line.matchAll(/var\(\s*(--(?:bh|shadow)-[A-Za-z0-9_-]+)\s*(,)?/g)) {
        const [, customProperty, hasFallback] = match;
        if (
          hasFallback ||
          customProperty.endsWith("-") ||
          definitions.has(customProperty)
        ) continue;

        const locations = missing.get(customProperty) || [];
        locations.push(`${path.relative(repoRoot, filePath)}:${index + 1}`);
        missing.set(customProperty, locations);
      }
    });
  }

  for (const [customProperty, locations] of [...missing.entries()].sort()) {
    failures.push(
      `${locations[0]}: undefined Banhaten custom property ${customProperty}` +
        (locations.length > 1 ? ` (${locations.length} references)` : ""),
    );
  }
}
