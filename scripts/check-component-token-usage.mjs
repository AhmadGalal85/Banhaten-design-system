#!/usr/bin/env node

// Enforces the Banhaten invariant: every design value shipped under registry/
// resolves through a --bh-* / --elevation-* token.
//
// The rule is an allowlist, not a denylist. Anything that looks like a design
// value — a Tailwind utility carrying a numeric scale, a Tailwind arbitrary
// value, a CSS length/color declaration, a numeric layout value in a JSX style
// object — is a failure unless it routes through a token or appears in the
// exception ledger below. Adding a component cannot widen the hole; only an
// explicit ledger entry can.

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const globalCssPath = path.join(repoRoot, "registry", "styles", "globals.css");
const maxReportedFailures = 120;

// registry/styles/globals.css is where the tokens are *defined*, so it is the
// one place raw values are the point. Everything else under registry/ ships to
// consumers and must resolve through those definitions.
const scopes = [
  {
    name: "component",
    root: path.join(repoRoot, "registry", "components"),
    // Components must not reach for the shadcn compatibility aliases; those are
    // the public surface consumers theme against, not an internal shortcut.
    allowShadcnAliases: false,
  },
  {
    name: "example",
    root: path.join(repoRoot, "registry", "examples"),
    // Examples demonstrate the public API, which includes the shadcn aliases.
    allowShadcnAliases: true,
  },
];

// ---------------------------------------------------------------------------
// Exception ledger
// ---------------------------------------------------------------------------

// Tailwind utilities whose trailing number is a design length. This is an
// allowlist rather than a denylist of structural utilities, because the set of
// things that are *not* a length is open-ended: `grid-cols-3` and `flex-1` are
// counts, and a union member like "quantity-2" is not a utility at all.
// z-index and duration are deliberately absent — dedicated checks above own
// them, and listing them here would double-report the same line.
const lengthUtilityPrefixes = new Set([
  // spacing
  "gap", "gap-x", "gap-y", "space-x", "space-y",
  "m", "mx", "my", "mt", "mb", "ml", "mr", "ms", "me",
  "p", "px", "py", "pt", "pb", "pl", "pr", "ps", "pe",
  // sizing
  "size", "w", "h", "min-w", "min-h", "max-w", "max-h",
  // position
  "inset", "inset-x", "inset-y",
  "top", "bottom", "left", "right", "start", "end",
  // typography
  "leading", "tracking", "indent", "underline-offset",
  // borders, rings, outlines
  "border", "border-x", "border-y", "border-t", "border-b",
  "border-l", "border-r", "border-s", "border-e",
  "divide-x", "divide-y", "outline", "outline-offset",
  "ring", "ring-offset",
  // transforms and effects that take a length
  "translate-x", "translate-y", "blur",
]);

// JSX style-object keys whose bare numbers React serializes to px. A number here
// is a raw length even though no unit appears in the source.
const pxSerializingStyleKeys = new Set([
  "blockSize",
  "borderRadius",
  "bottom",
  "columnGap",
  "gap",
  "height",
  "inlineSize",
  "inset",
  "left",
  "margin",
  "marginBlock",
  "marginBottom",
  "marginInline",
  "marginLeft",
  "marginRight",
  "marginTop",
  "maxHeight",
  "maxWidth",
  "minHeight",
  "minWidth",
  "padding",
  "paddingBlock",
  "paddingBottom",
  "paddingInline",
  "paddingLeft",
  "paddingRight",
  "paddingTop",
  "right",
  "rowGap",
  "top",
  "width",
]);

// CSS custom properties are not reliably supported inside media or container
// query conditions, so breakpoint values stay literal and are documented at
// the declaration site.
// Viewport media queries must use a shared --bh-breakpoint-* width (see
// docs/design-system/layout.md): min-width at the breakpoint, or max-width
// 0.02px below it. Container queries are component-local and stay free.
const sharedBreakpoints = [640, 768, 1024, 1280, 1536];
const allowedMediaWidths = new Set(
  sharedBreakpoints.flatMap((width) => [String(width), (width - 0.02).toFixed(2)]),
);

function findOffScaleMediaWidths(line) {
  if (!line.trimStart().startsWith("@media ")) return [];
  return [...line.matchAll(/\((?:min|max)-width:\s*([\d.]+)px\)/g)]
    .map((match) => match[1])
    .filter((width) => !allowedMediaWidths.has(width));
}

function isApprovedQueryBreakpoint(line) {
  const trimmedLine = line.trimStart();
  return trimmedLine.startsWith("@media ") || trimmedLine.startsWith("@container ");
}

// Custom properties injected at runtime rather than declared in CSS. These are
// real contracts with a provider, so the closure check cannot see their
// definition — but the namespace is owned externally and cannot be typo'd into
// a Banhaten token by accident.
const runtimeCustomPropertyPrefixes = [
  "--radix-", // set by Radix primitives on their own elements
  "--color-", // generated by ChartContainer from its `config` prop
];

function isRuntimeProvidedCustomProperty(customProperty) {
  return runtimeCustomPropertyPrefixes.some((prefix) =>
    customProperty.startsWith(prefix),
  );
}

// Script timings that are behavior rather than motion: they count real time
// or pace an interaction, so no stylesheet token owns them. Any other timing
// must wait for the running CSS motion (registry/hooks/use-motion-end.ts)
// instead of copying a motion token's value into script, where a theme that
// retunes the token can no longer reach it.
const approvedScriptTimings = [
  "ADVANCE_MS", // approval-questions: pause before sliding to the next question
  "TICK_MS", // approval-card: the auto-approve countdown counts real seconds
];

// Artwork whose colors are the picture itself: third-party payment marks and
// the fictional company logos. Like an image file, their fills stay fixed in
// every theme, so no token can own them. Only raw colors are excused, and only
// in these files; their sizes still resolve through tokens.
const artworkColorFiles = new Set([
  "registry/components/company-logo.tsx",
  "registry/components/payment-icon.tsx",
]);

// ---------------------------------------------------------------------------
// Checks
// ---------------------------------------------------------------------------

const checks = [
  {
    label: "raw color literal",
    pattern: /#[0-9A-Fa-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\(/,
    allowFile: (relativePath) => artworkColorFiles.has(relativePath),
  },
  {
    label: "raw length or duration",
    pattern: /(^|[^\w-])(?:[1-9]\d*|0?\.\d+)(?:px|rem|ms|s)\b/,
    allowLine: isApprovedQueryBreakpoint,
  },
  {
    label: "raw Tailwind arbitrary length or duration",
    pattern: /_(?:[1-9]\d*|0?\.\d+)(?:px|rem|ms)\b/,
    allowLine: isApprovedQueryBreakpoint,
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
    label: "script copy of a motion duration",
    pattern: /\b[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*_MS\s*=\s*\d|\$\{[^}]+\}ms\b/,
    allowLine: (line) =>
      approvedScriptTimings.some((name) => line.includes(name)),
    scopes: ["component"],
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
    scopes: ["component"],
  },
];

// A Tailwind utility carrying a trailing numeric scale, e.g. gap-6, size-4,
// leading-5, p-3. Variant prefixes (sm:, hover:, [&_svg]:) are skipped by the
// leading boundary, and arbitrary values are excluded by the trailing boundary.
const numericUtility =
  /(?<![\w:/[-])(-?[a-z][a-z0-9]*(?:-[a-z0-9]+)*)-(\d+(?:\.\d+)?)(?![\w./%\]-])/g;

function findNumericUtilityFailures(line) {
  const found = [];

  for (const match of line.matchAll(numericUtility)) {
    const [utility, prefix, rawValue] = match;

    // Zero needs no token, and only length-bearing utilities carry design values.
    if (Number(rawValue) === 0) continue;
    if (!lengthUtilityPrefixes.has(prefix.replace(/^-/, ""))) continue;

    found.push(utility);
  }

  return found;
}

// A JSX style object entry whose value is a bare number React will serialize to
// px, e.g. style={{ left: 225, top: 164 }}. Invisible to any unit-based regex
// because no unit appears in the source at all.
//
// Scoped to actual `style={{ ... }}` regions. A plain object literal that
// happens to carry a `width` key is a data descriptor, not a style — the
// registry's own TableColumn.width is one — and those are the component's
// public API rather than a hardcoded design value. The trade-off is that a
// style object fed from a variable (`style={{ width: column.width }}`) cannot
// be judged here; that contract belongs to the component's types.
const styleObjectNumber =
  /(?<![\w"'`])([A-Za-z][A-Za-z0-9]*)\s*:\s*(-?\d+(?:\.\d+)?)\s*(?=[,}])/g;

function findStyleObjectFailures(line, insideStyleObject) {
  if (!insideStyleObject && !line.includes("style={{")) return [];

  const region = insideStyleObject ? line : line.slice(line.indexOf("style={{"));
  const found = [];

  for (const match of region.matchAll(styleObjectNumber)) {
    const [, key, rawValue] = match;

    if (Number(rawValue) === 0) continue;
    if (!pxSerializingStyleKeys.has(key)) continue;

    found.push(`${key}: ${rawValue}`);
  }

  return found;
}

// Tracks whether the *next* line continues an unterminated `style={{ ... }}`.
function updateStyleObjectDepth(line, depth) {
  const start = line.indexOf("style={{");
  const region = depth > 0 ? line : start === -1 ? "" : line.slice(start);
  if (!region) return depth;

  const opened = (region.match(/\{/g) || []).length;
  const closed = (region.match(/\}/g) || []).length;
  return Math.max(0, (depth > 0 ? depth : 0) + opened - closed);
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) return walk(fullPath);
    if (!/\.(?:css|tsx?)$/.test(entry.name)) return [];
    return [fullPath];
  });
}

// SVG path data such as "1.6s.6" is a curve command, not a duration.
const iconPathLine = /^export const \w+Icon = \/\*#__PURE__\*\/ (?:line|solid)\("[^"]*"(?:, "[^"]*"(?:, [\d.]+)?)?\)$/;

function shouldSkipLine(line) {
  const trimmed = line.trimStart();

  return (
    trimmed === "" ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/*") ||
    trimmed.startsWith("*") ||
    iconPathLine.test(trimmed)
  );
}

const failures = [];
const scopedSources = new Map();

for (const scope of scopes) {
  for (const filePath of walk(scope.root)) {
    const relativePath = path.relative(repoRoot, filePath);
    const source = readFileSync(filePath, "utf8");
    scopedSources.set(filePath, { scope, source });

    let styleObjectDepth = 0;

    source.split(/\r?\n/).forEach((line, index) => {
      const insideStyleObject = styleObjectDepth > 0;
      styleObjectDepth = updateStyleObjectDepth(line, styleObjectDepth);

      if (shouldSkipLine(line)) return;

      const location = `${relativePath}:${index + 1}`;

      for (const check of checks) {
        if (check.scopes && !check.scopes.includes(scope.name)) continue;
        if (check.allowFile?.(relativePath.split(path.sep).join("/"))) continue;
        if (check.allowLine?.(line)) continue;
        if (check.pattern.test(line)) {
          failures.push(`${location}: ${check.label}: ${line.trim()}`);
        }
      }

      for (const width of findOffScaleMediaWidths(line)) {
        failures.push(
          `${location}: media query width ${width}px is not a shared breakpoint: ${line.trim()}`,
        );
      }

      for (const utility of findNumericUtilityFailures(line)) {
        failures.push(
          `${location}: untokenized Tailwind scale "${utility}": ${line.trim()}`,
        );
      }

      for (const entry of findStyleObjectFailures(line, insideStyleObject)) {
        failures.push(
          `${location}: untokenized numeric style value "${entry}": ${line.trim()}`,
        );
      }
    });
  }
}

assertComponentCustomPropertyClosure(scopedSources, failures);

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

console.log(
  `Component token usage check passed (${scopedSources.size} files across ${scopes.length} scopes).`,
);

// Every custom property a registry file reads must be defined somewhere the
// consumer will actually receive — globals.css or a shipped registry file.
// This covers all --* properties, not just --bh-*/--elevation-*, because the
// expanded tier re-aliases tokens into private namespaces.
function assertComponentCustomPropertyClosure(sources, failures) {
  const definitions = new Set(
    [
      ...readFileSync(globalCssPath, "utf8").matchAll(
        /(--[A-Za-z][A-Za-z0-9_-]*)\s*:/g,
      ),
      ...[...sources.values()]
        .map(({ source }) => source)
        .join("\n")
        .matchAll(/(--[A-Za-z][A-Za-z0-9_-]*)["']?\s*:/g),
    ].map((match) => match[1]),
  );
  const missing = new Map();

  for (const [filePath, { source }] of sources) {
    source.split(/\r?\n/).forEach((line, index) => {
      for (const match of line.matchAll(
        /var\(\s*(--[A-Za-z][A-Za-z0-9_-]*)\s*(,)?/g,
      )) {
        const [, customProperty, hasFallback] = match;
        if (
          hasFallback ||
          customProperty.endsWith("-") ||
          isRuntimeProvidedCustomProperty(customProperty) ||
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
      `${locations[0]}: undefined custom property ${customProperty}` +
        (locations.length > 1 ? ` (${locations.length} references)` : ""),
    );
  }
}
